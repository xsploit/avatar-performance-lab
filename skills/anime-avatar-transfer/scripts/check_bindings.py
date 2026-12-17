"""Read-only VRM 1.0 expression binding and optional VRMA 1.0 track check.

For self-contained GLB 2.0 files with dense float accessors and one animation.
Checks references and layouts. Optional ranges inspect stored expression keys only. A track can be constant or have no visible effect.
Exit 0 for compatible bindings, 1 for wiring issues, 2 for invalid or unsupported input.
"""

import argparse
import json
import math
import struct
from pathlib import Path


class UnsupportedInput(Exception):
    """A feature outside the checker's supported subset."""


def check(condition, message):
    if not condition:
        raise ValueError(message)


def item(items, index, kind):
    # Negative integers and booleans are valid Python indices, never glTF indices.
    check(isinstance(items, list) and type(index) is int and 0 <= index < len(items),
          f"invalid {kind} index {index!r}")
    result = items[index]
    check(isinstance(result, dict), f"malformed {kind} {index}")
    return result


def load(path, extension, with_payload=False):
    with path.open("rb") as stream:
        size = path.stat().st_size
        magic, version, length, n, tag = struct.unpack("<4sIII4s", stream.read(20))
        check((magic, version, length, tag) == (b"glTF", 2, size, b"JSON")
              and n % 4 == 0 and n + 28 <= size, f"{path.name}: invalid GLB 2.0 header")
        doc = json.loads(stream.read(n).decode("utf-8"))
        binary, tag = struct.unpack("<I4s", stream.read(8))
        check(tag == b"BIN\0" and binary % 4 == 0 and n + 28 + binary == size,
              f"{path.name}: expected one embedded BIN chunk")
        payload = stream.read(binary) if with_payload else None
    vrm = doc.get("extensions", {}).get(extension, {})
    check(doc["asset"]["version"] == "2.0" and vrm.get("specVersion") == "1.0"
          and extension in doc.get("extensionsUsed", []),
          f"{path.name}: expected {extension} 1.0 in glTF 2.0")
    buffers = doc["buffers"]
    buf = item(buffers, 0, "buffer")
    check(len(buffers) == 1 and "uri" not in buf and 0 <= binary - buf["byteLength"] <= 3,
          f"{path.name}: expected one embedded buffer matching BIN length")
    return doc, vrm, payload


def count(doc, index, shape):
    """Check the referenced accessor fits its view without decoding the payload."""
    acc = item(doc["accessors"], index, "accessor")
    if "sparse" in acc:
        raise UnsupportedInput(f"accessor {index}: sparse data are unsupported")
    check(acc["type"] == shape and acc["componentType"] == 5126,
          f"accessor {index}: expected dense float {shape}")
    if "bufferView" not in acc:
        raise UnsupportedInput(f"accessor {index}: implicit zero data are unsupported")
    view = item(doc["bufferViews"], acc["bufferView"], "bufferView")
    width = {"SCALAR": 4, "VEC3": 12, "VEC4": 16}[shape]
    n, stride = acc["count"], view.get("byteStride", width)
    offset, start, size = acc.get("byteOffset", 0), view.get("byteOffset", 0), view["byteLength"]
    check(all(type(i) is int for i in (n, stride, offset, start, size))
          and n > 0 and stride >= width and min(offset, start) >= 0 and view["buffer"] == 0
          and stride % 4 == offset % 4 == start % 4 == 0
          and offset + (n - 1) * stride + width <= size
          and start + size <= doc["buffers"][0]["byteLength"],
          f"accessor {index}: invalid count, stride or buffer range")
    return n


def registrations(vrm):
    expr = vrm.get("expressions", {})
    preset, custom = expr.get("preset", {}), expr.get("custom", {})
    check(not preset.keys() & custom.keys(), "ambiguous preset and custom expression names")
    return preset | custom


def mapped_nodes(doc, entries, occupied=()):
    result = {}
    for name, data in entries.items():
        node = data.get("node")
        item(doc["nodes"], node, f"{name} node")
        check(node not in result and node not in occupied, f"{name}: duplicate node {node}")
        result[node] = name
    return result


def number(x):
    return type(x) in (int, float) and math.isfinite(x)


def morph(doc, bind):
    node = item(doc["nodes"], bind.get("node"), "node")
    mesh = item(doc["meshes"], node.get("mesh"), "mesh")
    check(mesh.get("primitives"), "empty mesh")
    weight = bind.get("weight")
    check(number(weight) and 0 < weight <= 1, "expected a positive morph weight up to 1")
    for prim in mesh["primitives"]:
        target = item(prim.get("targets"), bind.get("index"), "morph target")
        attrs = target.keys() & {"POSITION", "NORMAL", "TANGENT"}
        check(attrs, "missing morph attributes")
        vertices = count(doc, prim["attributes"]["POSITION"], "VEC3")
        for attr in attrs:
            check(attr in prim["attributes"] and count(doc, target[attr], "VEC3") == vertices,
                  f"{attr} morph does not match the base primitive")


def validate_binds(doc, expression, used_materials):
    total = 0
    for key in ("morphTargetBinds", "materialColorBinds", "textureTransformBinds"):
        for bind in expression.get(key, []):
            total += 1
            if key == "morphTargetBinds":
                morph(doc, bind)
                continue
            idx = bind.get("material")
            item(doc["materials"], idx, "material")
            check(idx in used_materials, f"unused material {idx}")
            if key == "materialColorBinds":
                check(bind.get("type") in ("color", "emissionColor", "shadeColor", "matcapColor",
                                            "rimColor", "outlineColor"), "invalid material color type")
                vectors = [bind.get("targetValue")]
                size = 4
            else:
                check("scale" in bind or "offset" in bind, "missing texture scale or offset")
                vectors = [bind.get("scale", [1, 1]), bind.get("offset", [0, 0])]
                size = 2
            check(all(isinstance(v, list) and len(v) == size and all(map(number, v))
                      for v in vectors), f"invalid {key} values")
    check(total, "no morph or material bindings")
    return total


def avatar(path, issues):
    doc, vrm, _ = load(path, "VRMC_vrm")
    bones = mapped_nodes(doc, vrm["humanoid"]["humanBones"])
    check(bones, "missing humanoid bones")
    expressions = registrations(vrm)
    used = {p.get("material") for mesh in doc.get("meshes", []) for p in mesh["primitives"]}
    bound = []
    total = 0
    for name, expression in expressions.items():
        try:
            total += validate_binds(doc, expression, used)
            bound.append(name)
        except ValueError as exc:
            issues.append(f"expression {name}: {exc}")
    if not expressions:
        issues.append("no registered expressions to check")
    return dict(bones=sorted(bones.values()), registered=sorted(expressions),
                bound=sorted(bound), bindings=total)


def expression_range(doc, data, sampler, keys, mode):
    """Read x from translation keys. Skip in/out tangents in cubic samplers."""
    def reader(index, width):
        acc = doc["accessors"][index]
        view = doc["bufferViews"][acc["bufferView"]]
        base = view.get("byteOffset", 0) + acc.get("byteOffset", 0)
        stride = view.get("byteStride", width)
        return lambda i: struct.unpack_from("<f", data, base + i * stride)[0]

    time = reader(sampler["input"], 4)
    x = reader(sampler["output"], 12)
    low, high, previous = math.inf, -math.inf, -1
    for i in range(keys):
        t = time(i)
        value = x(i * 3 + 1 if mode == "CUBICSPLINE" else i)
        check(math.isfinite(t) and t >= 0 and t > previous, "invalid key time")
        check(math.isfinite(value), "non-finite expression key")
        if value > high:
            high, peak_time = value, t
        low = min(low, value)
        previous = t
    return dict(min=low, max=high, firstMaxSeconds=peak_time, keys=keys)


def clip(path, model, issues, ranges=False):
    doc, vrm, data = load(path, "VRMC_vrm_animation", ranges)
    spans = {}
    look_at = False
    bones = mapped_nodes(doc, vrm.get("humanoid", {}).get("humanBones", {}))
    expressions = mapped_nodes(doc, registrations(vrm), bones)
    gaze = mapped_nodes(doc, {"lookAt": vrm["lookAt"]}, bones | expressions) if "lookAt" in vrm else {}
    check(len(doc.get("animations", [])) == 1, "expected one VRMA animation")
    animation = doc["animations"][0]
    rotations, translations, animated, seen = set(), set(), set(), set()
    for i, channel in enumerate(animation["channels"]):
        try:
            target = channel["target"]
            node, prop = target.get("node"), target.get("path")
            item(doc["nodes"], node, "channel node")
            check((node, prop) not in seen, f"duplicate {prop} on node {node}")
            seen.add((node, prop))
            sampler = item(animation["samplers"], channel.get("sampler"), "sampler")
            mode = sampler.get("interpolation", "LINEAR")
            check(mode in ("STEP", "LINEAR", "CUBICSPLINE"), f"unsupported interpolation {mode}")
            keys = count(doc, sampler["input"], "SCALAR")
            values = count(doc, sampler["output"], "VEC4" if prop == "rotation" else "VEC3")
            check(values == keys * (3 if mode == "CUBICSPLINE" else 1), "key count mismatch")
            if node in expressions and prop == "translation":
                if ranges:
                    spans[expressions[node]] = expression_range(doc, data, sampler, keys, mode)
                animated.add(expressions[node])
            elif node in bones and prop == "rotation":
                rotations.add(bones[node])
            elif bones.get(node) == "hips" and prop == "translation":
                translations.add("hips")
            elif node in gaze and prop == "rotation":
                look_at = True
            else:
                raise ValueError(f"unmapped or unsupported {prop} on node {node}")
        except ValueError as exc:
            issues.append(f"channel {i}: {exc}")
    if not (rotations or translations or animated or look_at):
        issues.append("no supported humanoid, gaze or expression channels")
    for name in sorted((rotations | translations) - set(model["bones"])):
        issues.append(f"animated bone {name} missing from avatar")
    for name in sorted(animated - set(model["bound"])):
        issues.append(f"animated expression {name} missing or unbound on avatar")
    return dict(bones=sorted(bones.values()), registered=sorted(expressions.values()),
                rotations=sorted(rotations), translations=sorted(translations),
                animated=sorted(animated), ranges=spans, lookAt=look_at)


def main():
    parser = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    parser.add_argument("avatar", type=Path)
    parser.add_argument("clip", type=Path, nargs="?")
    parser.add_argument("--require", metavar="NAME", action="append", default=[],
                        help="require an exact expression binding and, with a clip, its track (repeatable)")
    parser.add_argument("--json", action="store_true", help="emit names and diagnostics as JSON")
    parser.add_argument("--ranges", action="store_true",
                        help="read stored expression key extrema and first maximum time")
    args = parser.parse_args()
    if args.ranges and not args.clip:
        parser.error("--ranges requires a VRMA clip")
    issues = []
    report = {"scope": "Binding references and track layouts only. Motion and rendering are untested.",
              "issues": issues}
    try:
        model = report["avatar"] = avatar(args.avatar, issues)
        if args.clip:
            tracks = report["clip"] = clip(args.clip, model, issues, args.ranges)
            if args.ranges:
                report["scope"] = "Bindings, track layouts and expression keys. Interpolation and rendering untested."
        for name in sorted(set(args.require)):
            if name not in model["bound"]:
                issues.append(f"required expression {name} missing or unbound")
            elif args.clip and name not in tracks["animated"]:
                issues.append(f"required expression {name} has no valid clip track")
        status = int(bool(issues))
    except (OSError, ValueError, TypeError, KeyError, AttributeError, struct.error,
            OverflowError, UnsupportedInput) as exc:
        issues.append(f"invalid or unsupported input: {exc}")
        status = 2
    report["ok"] = status == 0
    if args.json:
        print(json.dumps(report, indent=2))
    else:
        if "avatar" in report:
            print(f"VRM   {len(model['bones'])} bones, {len(model['bound'])}/{len(model['registered'])} "
                  f"expressions bound, {model['bindings']} binds")
        if "clip" in report:
            print(f"VRMA  {len(tracks['bones'])} bones, {len(tracks['rotations'])} rotations, "
                  f"hips translation {'present' if tracks['translations'] else 'absent'}, "
                  f"{len(tracks['animated'])}/{len(tracks['registered'])} expressions tracked")
            if tracks["lookAt"]:
                print("VRMA  gaze rotation present")
            for name, span in sorted(tracks["ranges"].items()):
                print(f"{name}  {span['min']:.5g} to {span['max']:.5g}  first maximum {span['firstMaxSeconds']:.4f}s")
        for issue in issues:
            print(f"FAIL  {issue}")
        print("FAIL" if status else "PASS", report["scope"])
    return status


if __name__ == "__main__":
    raise SystemExit(main())
