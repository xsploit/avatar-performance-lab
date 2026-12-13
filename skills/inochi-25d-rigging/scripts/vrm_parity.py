"""Audit a VRM 0.x or 1.0 file for standalone viewer parity with Live2D / Studio renders.

Checks binary structure, unit-length normals, humanoid bone count, expression coverage,
Face vs Body MToon skin ramp parity, unbaked rest-pose studio fit targets, and iris emission.
Uses only the Python standard library and NumPy.
"""

from __future__ import annotations

import argparse
import json
import struct
import sys
from pathlib import Path

import numpy as np


def load_vrm(path: Path) -> tuple[dict, bytes]:
    raw = path.read_bytes()
    if raw[:4] != b"glTF":
        raise ValueError(f"{path}: not a GLB/VRM file")
    version, total = struct.unpack_from("<II", raw, 4)
    if version != 2 or total != len(raw):
        raise ValueError(f"{path}: invalid GLB header length")
    jlen, jtype = struct.unpack_from("<I4s", raw, 12)
    if jtype != b"JSON":
        raise ValueError(f"{path}: missing JSON chunk")
    g = json.loads(raw[20 : 20 + jlen])
    blen, btype = struct.unpack_from("<I4s", raw, 20 + jlen)
    if btype != b"BIN\x00":
        raise ValueError(f"{path}: missing BIN chunk")
    b = raw[20 + jlen + 8 : 20 + jlen + 8 + blen]
    return g, b


def read_accessor(g: dict, b: bytes, acc_idx: int) -> np.ndarray:
    a = g["accessors"][acc_idx]
    v = g["bufferViews"][a["bufferView"]]
    dt = {5126: "<f4", 5123: "<u2", 5121: "u1", 5125: "<u4"}[a["componentType"]]
    cols = {"VEC3": 3, "VEC4": 4, "SCALAR": 1, "VEC2": 2}[a["type"]]
    off = v.get("byteOffset", 0) + a.get("byteOffset", 0)
    return np.frombuffer(b, dt, a["count"] * cols, off).reshape(-1, cols)


def audit_vrm(path: Path) -> dict:
    g, b = load_vrm(path)
    issues: list[str] = []
    warnings: list[str] = []

    blen = len(b)
    for i, bv in enumerate(g.get("bufferViews", [])):
        if bv.get("byteOffset", 0) + bv["byteLength"] > blen:
            issues.append(f"bufferView[{i}] out of bounds")

    non_unit_normals = 0
    non_finite = 0
    for mi, m in enumerate(g.get("meshes", [])):
        for pi, pr in enumerate(m.get("primitives", [])):
            for attr in ("POSITION", "NORMAL"):
                if attr not in pr.get("attributes", {}):
                    continue
                arr = read_accessor(g, b, pr["attributes"][attr])
                if not np.isfinite(arr).all():
                    non_finite += 1
                if attr == "NORMAL":
                    norms = np.linalg.norm(arr, axis=1)
                    if norms.min() < 0.98 or norms.max() > 1.02:
                        non_unit_normals += 1
    if non_finite:
        issues.append(f"{non_finite} POSITION/NORMAL accessors contain NaN or Inf")
    if non_unit_normals:
        issues.append(f"{non_unit_normals} NORMAL accessors are not unit length [0.98, 1.02]")

    exts = g.get("extensions", {})
    vrm_version = "1.0" if "VRMC_vrm" in exts else ("0.0" if "VRM" in exts else "unknown")

    humanoid_bones = 0
    expression_groups = 0
    skin_ramps: list[dict] = []
    iris_emission: list[dict] = []

    if vrm_version == "1.0":
        vrm1 = exts["VRMC_vrm"]
        humanoid_bones = len(vrm1.get("humanoid", {}).get("humanBones", {}))
        preset = vrm1.get("expressions", {}).get("preset", {})
        custom = vrm1.get("expressions", {}).get("custom", {})
        expression_groups = len(preset) + len(custom)
        for mat in g.get("materials", []):
            name = mat.get("name", "")
            if "iris" in name.lower():
                ef = mat.get("emissiveFactor", [0.0, 0.0, 0.0])
                iris_emission.append({"name": name, "emissiveFactor": ef})
                if max(ef) <= 0.0:
                    warnings.append(f"{name}: zero emissiveFactor (iris may look dull without Studio shader)")
    elif vrm_version == "0.0":
        vrm0 = exts["VRM"]
        humanoid_bones = len(vrm0.get("humanoid", {}).get("humanBones", []))
        expression_groups = len(vrm0.get("blendShapeMaster", {}).get("blendShapeGroups", []))
        for mp in vrm0.get("materialProperties", []):
            name = mp.get("name", "")
            fp = mp.get("floatProperties", {})
            vp = mp.get("vectorProperties", {})
            lname = name.lower()
            if "skin" in lname and ("face" in lname or "body" in lname):
                skin_ramps.append(
                    {
                        "name": name,
                        "shadeShift": fp.get("_ShadeShift"),
                        "shadeToony": fp.get("_ShadeToony"),
                        "indirect": fp.get("_IndirectLightIntensity"),
                    }
                )
            if "iris" in lname:
                em = vp.get("_EmissionColor", [0.0, 0.0, 0.0, 1.0])
                iris_emission.append({"name": name, "emissionColor": em})
                if max(em[:3]) <= 0.0:
                    warnings.append(f"{name}: zero _EmissionColor (iris may look flat without Studio shader)")

        face_skins = [s for s in skin_ramps if "face" in s["name"].lower()]
        body_skins = [s for s in skin_ramps if "body" in s["name"].lower()]
        for fs in face_skins:
            for bs in body_skins:
                if fs["shadeShift"] is not None and bs["shadeShift"] is not None:
                    delta_shift = abs(float(fs["shadeShift"]) - float(bs["shadeShift"]))
                    if delta_shift > 0.25:
                        warnings.append(
                            f"Skin _ShadeShift mismatch ({fs['name']}={fs['shadeShift']} vs "
                            f"{bs['name']}={bs['shadeShift']}); body/neck may drop into harsh shadow"
                        )
                if bs["indirect"] is not None and float(bs["indirect"]) < 0.2:
                    warnings.append(
                        f"{bs['name']} has low _IndirectLightIntensity ({bs['indirect']}); "
                        f"side/overhead light can darken chest and neck"
                    )

    if humanoid_bones < 54:
        warnings.append(f"Only {humanoid_bones} humanoid bones mapped (expected >= 54)")

    # Check unbaked studio rest-pose fit targets (e.g. AH_studioFaceFit / studioFaceFit)
    unbaked_fit_targets: list[dict] = []
    for mi, m in enumerate(g.get("meshes", [])):
        tnames = m.get("extras", {}).get("targetNames", [])
        for ti, tname in enumerate(tnames):
            if "studiofacefit" in tname.lower():
                max_delta = 0.0
                pos_accs = set()
                for pr in m.get("primitives", []):
                    pos_accs.add(pr.get("attributes", {}).get("POSITION"))
                    targets = pr.get("targets", [])
                    if ti < len(targets) and "POSITION" in targets[ti]:
                        dp = read_accessor(g, b, targets[ti]["POSITION"])
                        max_delta = max(max_delta, float(np.abs(dp).max()))
                entry = {
                    "mesh": mi,
                    "target_index": ti,
                    "name": tname,
                    "max_delta_m": round(max_delta, 5),
                    "shared_pos_accessor": len(pos_accs) == 1 and len(m.get("primitives", [])) > 1,
                }
                unbaked_fit_targets.append(entry)
                if max_delta > 1e-5:
                    warnings.append(
                        f"Mesh[{mi}] target[{ti}] ({tname}) has non-zero delta ({max_delta:.5f} m); "
                        "standalone viewers start in the un-fitted rest pose unless baked"
                    )

    return {
        "file": str(path),
        "vrm_version": vrm_version,
        "bytes": path.stat().st_size,
        "meshes": len(g.get("meshes", [])),
        "materials": len(g.get("materials", [])),
        "humanoid_bones": humanoid_bones,
        "expression_groups": expression_groups,
        "skin_ramps": skin_ramps,
        "iris_emission": iris_emission,
        "studio_fit_targets": unbaked_fit_targets,
        "issues": issues,
        "warnings": warnings,
    }


def main() -> None:
    parser = argparse.ArgumentParser(description="Audit VRM standalone viewer parity with Live2D / Studio.")
    parser.add_argument("vrm", type=Path, help="Path to .vrm file")
    parser.add_argument("--json", action="store_true", help="Emit JSON report")
    args = parser.parse_args()

    report = audit_vrm(args.vrm)
    if args.json:
        print(json.dumps(report, indent=2))
    else:
        print(
            f"{report['file']} | VRM {report['vrm_version']} | {report['bytes']:,} bytes | "
            f"{report['humanoid_bones']} bones | {report['expression_groups']} expressions | "
            f"{report['meshes']} meshes"
        )
        for iss in report["issues"]:
            print(f"  [ERROR] {iss}")
        for warn in report["warnings"]:
            print(f"  [WARN]  {warn}")
        if not report["issues"] and not report["warnings"]:
            print("  [PASS]  No structural or standalone parity warnings found.")
    if report["issues"]:
        sys.exit(1)


if __name__ == "__main__":
    main()
