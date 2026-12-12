"""Read-only inventory of GLB-backed VRMs or TRNSRTS puppets. Python 3.10+."""

from pathlib import Path
import argparse, hashlib, json, math, struct, sys


def axis(p, i):
    low, high = p["min"][i], p["max"][i]
    return [round(low + (high - low) * a, 6) for a in p["axis_points"][i]]


def vrm(data):
    if len(data) < 20:
        raise ValueError("Truncated GLB")
    version, size, n, kind = struct.unpack_from("<4I", data, 4)
    if version != 2 or size != len(data) or kind != 0x4E4F534A or n > size - 20:
        raise ValueError("Invalid GLB header")
    p = json.loads(data[20 : 20 + n].rstrip(b"\x00 "))
    extensions = p.get("extensions", {})
    key = next((k for k in ("VRMC_vrm", "VRM") if k in extensions), None)
    ext = extensions.get(key, {})
    groups = [
        x.get("name")
        for x in ext.get("blendShapeMaster", {}).get("blendShapeGroups", [])
    ]
    for k in ("preset", "custom"):
        groups.extend(ext.get("expressions", {}).get(k, {}))
    meshes = [
        dict(
            name=m.get("name"),
            targets=max(
                (len(a.get("targets", [])) for a in m.get("primitives", [])), default=0
            ),
        )
        for m in p.get("meshes", [])
    ]
    return dict(
        format=key or "GLB",
        generator=p.get("asset", {}).get("generator"),
        meshes=meshes,
        expressions=groups,
        materials=[m.get("name") for m in p.get("materials", [])],
        images=len(p.get("images", [])),
        issues=[],
    )


def read_inp(data):
    n = int.from_bytes(data[8:12], "big")
    at = 12 + n
    if data[:8] != b"TRNSRTS\0" or data[at : at + 8] != b"TEX_SECT":
        raise ValueError("Expected INP header and TEX_SECT")
    p = json.loads(data[12:at])
    count = struct.unpack_from(">I", data, at + 8)[0]
    at += 12
    for _ in range(count):
        length = struct.unpack_from(">I", data, at)[0]
        at += 5 + length
        if at > len(data):
            raise ValueError("Truncated texture payload")
    return p, count, len(data) - at


def inspect_inp(data, detail):
    p, nt, tail = read_inp(data)
    issues = []
    nodes = {}
    meshes = {}
    controls = {}
    bindings = 0
    todo = [p["nodes"]]
    while todo:
        n = todo.pop()
        u = n["uuid"]
        if u in nodes:
            issues.append(f"duplicate node {u}")
        nodes[u] = n
        todo.extend(n.get("children", []))
        if not n.get("mesh"):
            continue
        m = n["mesh"]
        a = m["verts"]
        b = m["uvs"]
        idx = m["indices"]
        if (
            not a
            or len(a) % 2
            or len(a) != len(b)
            or len(idx) % 3
            or any(i < 0 or i >= len(a) // 2 for i in idx)
        ):
            issues.append(f"bad mesh arrays {u}")
        if not all(map(math.isfinite, a + b)):
            issues.append(f"nonfinite mesh {u}")
        for slot in n.get("textures", []):
            if slot not in (-1, 4294967295) and not 0 <= slot < nt:
                issues.append(f"bad texture {slot} on {u}")
        meshes[u] = len(a) // 2
    for u, n in nodes.items():
        for m in n.get("masks", []):
            if m["source"] not in meshes:
                issues.append(f"missing mask {m['source']} on {u}")
    ids = set(nodes)
    for param in p["param"]:
        name = param["name"]
        if param["uuid"] in ids:
            issues.append(f"duplicate id {name}")
        ids.add(param["uuid"])
        ax, ay = param["axis_points"]
        for grid in (ax, ay):
            if (
                not grid
                or any(not 0 <= a <= 1 for a in grid)
                or any(b <= a for a, b in zip(grid, grid[1:]))
            ):
                issues.append(f"bad axis {name}")
        bound = []
        for b in param["bindings"]:
            u = b["node"]
            prop = b["param_name"]
            v = b["values"]
            bindings += 1
            if u not in nodes:
                issues.append(f"{name} targets missing node {u}")
            if any(
                len(z) != len(ax) or any(len(r) != len(ay) for r in z)
                for z in (v, b["isSet"])
            ):
                issues.append(f"{name} {u} malformed grid")
                continue
            if prop == "deform":
                if any(len(q) != meshes.get(u, -1) for row in v for q in row):
                    issues.append(f"{name} {u} wrong vertex count")
                if any(
                    len(d) != 2 or not all(map(math.isfinite, d))
                    for row in v
                    for q in row
                    for d in q
                ):
                    issues.append(f"{name} {u} invalid delta")
            elif any(not math.isfinite(val) for row in v for val in row):
                issues.append(f"{name} {u} nonfinite key")
            if detail:
                bound.append([u, prop])
        controls[name] = dict(
            x=axis(param, 0),
            y=axis(param, 1),
            default=param["defaults"],
            targets=bound if detail else len(param["bindings"]),
        )
    out = dict(
        format="INP",
        name=p["meta"].get("name"),
        nodes=len(nodes),
        meshes=len(meshes),
        parameters=len(p["param"]),
        bindings=bindings,
        textures=nt,
        trailing_bytes=tail,
        controls=controls,
        issues=issues,
    )
    if detail:
        out["parts"] = [
            dict(
                id=u,
                name=n["name"],
                vertices=meshes.get(u),
                textures=n.get("textures"),
                masks=n.get("masks"),
            )
            for u, n in nodes.items()
        ]
    return out


def inspect(path, detail=False):
    data = path.read_bytes()
    obj = vrm(data) if data.startswith(b"glTF") else inspect_inp(data, detail)
    return dict(file=str(path), sha256=hashlib.sha256(data).hexdigest(), **obj)


if __name__ == "__main__":
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("assets", type=Path, nargs="+")
    ap.add_argument(
        "--detail",
        action="store_true",
        help="Include per-part IDs, masks and binding targets",
    )
    ap.add_argument("--json", action="store_true")
    opt = ap.parse_args()
    results = []
    for asset in opt.assets:
        try:
            results.append(inspect(asset, opt.detail))
        except (
            OSError,
            ValueError,
            IndexError,
            KeyError,
            TypeError,
            struct.error,
        ) as err:
            results.append(dict(file=str(asset), issues=[str(err)]))
    if opt.json:
        print(json.dumps(results, indent=2))
    else:
        for r in results:
            print(r["file"], r.get("format", "unknown"), r.get("sha256", ""))
            if "controls" in r:
                print(
                    " ",
                    *(
                        f"{k}={r[k]}"
                        for k in [
                            "nodes",
                            "meshes",
                            "parameters",
                            "bindings",
                            "textures",
                        ]
                    ),
                )
                for name in [
                    "Angle",
                    "Right Eye Open",
                    "Left Eye Open",
                    "VB Mouth",
                    "Leg R Knee",
                    "V3 Top",
                ]:
                    if name in r["controls"]:
                        print(" ", name, r["controls"][name])
            if "expressions" in r:
                print(
                    " ",
                    r["generator"],
                    "largest target count",
                    max((m["targets"] for m in r["meshes"]), default=0),
                    "expression groups",
                    len(r["expressions"]),
                )
            print(" ", len(r["issues"]), "structural issues", *r["issues"][:10])
    sys.exit(int(any(o["issues"] for o in results)))
