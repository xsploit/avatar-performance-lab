"""Pip, a tiny layered head for learning INP keyforms. No downloads or pre-existing rig."""

from argparse import ArgumentParser
import io, json, math
from pathlib import Path
from PIL import Image, ImageDraw
import numpy as np

SIZE = 512
INK, MINT, BLUSH, FOAM, VIOLET = "#212039", "#78f1d2", "#ff80ab", "#fff5dd", "#8374ec"


def draw_kit(folder):
    # Make an original, fully reproducible set of transparent test fixtures.
    folder.mkdir(parents=True, exist_ok=False)
    specs = []
    scale = 4

    def plate(name, depth, role="solid", side=0):
        im = Image.new("RGBA", (SIZE * scale,) * 2)
        g = ImageDraw.Draw(im)
        specs.append(dict(name=name, depth=depth, role=role, side=side))

        def coord(r):
            return tuple(round(i * scale) for i in r)

        def box(b, rad, fill, stroke=None, w=0):
            g.rounded_rectangle(coord(b), rad * scale, fill, stroke, width=w * scale)

        def oval(b, fill):
            g.ellipse(coord(b), fill)

        def path(xy, c, w):
            g.line(coord(xy), c, width=w * scale, joint="curve")

        def poly(xy, c):
            g.polygon(coord(xy), c)

        def save():
            im.resize((SIZE, SIZE), Image.Resampling.LANCZOS).save(
                folder / (name + ".png")
            )

        return box, oval, path, poly, save

    box, oval, line, poly, save = plate("arc", -45)
    box((96, 99, 416, 354), 123, INK)
    box((111, 112, 401, 353), 111, VIOLET)
    box((126, 131, 386, 371), 97, INK)
    save()
    for s, letter in [(-1, "A"), (1, "B")]:
        box, oval, line, poly, save = plate("pad" + letter, -13, side=s)
        x = 256 + s * 157
        box((x - 38, 204, x + 38, 342), 35, INK)
        box((x - 30, 212, x + 30, 333), 27, VIOLET)
        box((x - 18, 228, x + 18, 318), 18, INK)
        box((x - 8, 242, x + 8, 304), 8, MINT)
        save()
    box, oval, line, poly, save = plate("shell", 0)
    box((86, 124, 426, 394), 121, INK)
    box((94, 132, 418, 386), 113, "#b1abed")
    box((94, 132, 418, 367), 108, FOAM)
    box((128, 173, 189, 180), 3, "#f2b6bd")
    for x in (205, 218, 231):
        oval((x, 171, x + 8, 179), INK)
    save()
    box, oval, line, poly, save = plate("visor", 48)
    box((118, 193, 394, 350), 74, "#c0afca")
    box((118, 186, 394, 343), 74, INK)
    box((129, 197, 383, 307), 56, "#302e51")
    box((184, 205, 232, 211), 3, "#504a72")
    for x in (157, 355):
        box((x - 13, 282, x + 13, 291), 4, BLUSH)
    save()
    for s, letter in [(-1, "A"), (1, "B")]:
        x = 256 + s * 61
        box, oval, line, poly, save = plate("open" + letter, 64, "open", s)
        box((x - 17, 223, x + 17, 281), 17, MINT)
        oval((x - 12, 226, x + 5, 243), "white")
        save()
        box, oval, line, poly, save = plate("shut" + letter, 64, "shut", s)
        line((x - 21, 260, x - 13, 267, x, 270, x + 13, 267, x + 21, 260), MINT, 8)
        save()
    box, oval, line, poly, save = plate("mouth", 70, "mouth")
    box((233, 283, 279, 307), 11, BLUSH)
    box((240, 296, 272, 302), 3, FOAM)
    save()
    box, oval, line, poly, save = plate("beacon", 21, "prop")
    # Anchor at the crown. Local sway is applied about this pivot.
    line((318, 137, 343, 79), INK, 11)
    line((318, 137, 343, 79), BLUSH, 5)
    for r, c in [(45, INK), (34, "#ffca60")]:
        xy = []
        for j in range(10):
            a = math.radians(36 * j - 81)
            radius = r * (0.55 if j % 2 else 1)
            xy.extend([343 + radius * math.cos(a), 78 + radius * math.sin(a)])
        poly(xy, c)
    oval((332, 64, 345, 77), FOAM)
    save()
    (folder / "plates.json").write_text(json.dumps(specs, indent=2), encoding="utf8")


def node(idx, name, z):
    return dict(
        uuid=idx,
        name=name,
        type="Node",
        children=[],
        enabled=True,
        lockToRoot=False,
        zsort=float(z),
        transform=dict(trans=[0.0, 0.0, 0.0], rot=[0.0, 0.0, 0.0], scale=[1.0, 1.0]),
    )


def parameter(idx, name, x, default=0, y=None):
    def axis(values):
        return [(t - values[0]) / (values[-1] - values[0]) for t in values]

    ys = y or [0, 1]
    p = dict(
        uuid=idx,
        name=name,
        is_vec2=y is not None,
        merge_mode="Additive",
        min=[x[0], ys[0]],
        max=[x[-1], ys[-1]],
        defaults=[default, 0],
        axis_points=[axis(x), axis(ys)],
        bindings=[],
    )

    def bind(uid, prop, fn):
        grid = [[fn(a, b) for b in ys] for a in x]
        p["bindings"].append(
            dict(
                node=uid,
                param_name=prop,
                interpolate_mode="Linear",
                isSet=[[True] * len(ys) for _ in x],
                values=grid,
            )
        )

    return p, bind


def yaw_field(v, depth, side, yaw, pitch):
    # Orthographic projection about the head center. Preserve some billboard width.
    a, b = map(math.radians, (yaw, pitch))
    cx, cy = v.mean(axis=0)
    local = v - [cx, cy]
    x = cx * math.cos(a) + depth * math.sin(a)
    z = depth * math.cos(a) - cx * math.sin(a)
    y = cy * math.cos(b) + z * math.sin(b)
    width = 1 - 0.31 * (1 - math.cos(a)) - 0.13 * side * math.sin(a)
    return (local * [width, 1 - 0.2 * (1 - math.cos(b))] + [x, y] - v).tolist()


def build(folder):
    root = node(1, "Root", 0)
    angle, turn = parameter(200, "Angle", [-32, -15, 0, 15, 32], y=[-12, 0, 12])
    la, blink_a = parameter(201, "Eye A", [0, 0.09, 0.16, 0.5, 1], 1)
    lb, blink_b = parameter(202, "Eye B", [0, 0.09, 0.16, 0.5, 1], 1)
    mouth, talk = parameter(203, "Speech", [0, 0.45, 1])
    prop, show = parameter(204, "Beacon", [0, 1], 1)
    sway, spring = parameter(205, "Sway", [-1, 0, 1])
    model = dict(
        nodes=root,
        meta=dict(
            name="Pip",
            version="0.8.6",
            authors=["Avatar Performance Lab"],
            licenseInFile=False,
        ),
        physics=dict(gravity=9.8, pixels_per_meter=1000.0),
        param=[angle, la, lb, mouth, prop, sway],
        animations={},
        automation=[],
    )
    textures = []
    specs = json.loads((folder / "plates.json").read_text(encoding="utf8"))
    if not isinstance(specs, list) or not 1 <= len(specs) < 100:
        raise ValueError("Use a list of 1 to 99 layers")
    seen = set()
    for i, s in enumerate(specs):
        if not isinstance(s, dict):
            raise ValueError(f"Entry {i} must be an object")
        name, role, depth, side = (s.get(k) for k in ("name", "role", "depth", "side"))
        if (
            not isinstance(name, str)
            or type(depth) not in (int, float)
            or type(side) is not int
            or not name.isalnum()
            or name in seen
            or side not in (-1, 0, 1)
            or not -150 <= depth <= 150
        ):
            raise ValueError(f"Check name, side and depth for {name}")
        seen.add(name)
        if role not in ("solid", "open", "shut", "mouth", "prop") or (
            role in ("open", "shut") and not side
        ):
            raise ValueError("Unsupported role or missing eye side")
        with Image.open(folder / (name + ".png")) as original:
            if original.size != (SIZE, SIZE) or original.mode != "RGBA":
                raise ValueError(f"{name} needs a 512-square RGBA PNG")
            bounds = original.getchannel("A").getbbox()
            if not bounds:
                raise ValueError(f"Empty layer {name}")
            l, t, r, b = bounds
            l, t, r, b = l - 2, t - 2, r + 2, b + 2
            rgba = np.array(original.crop((l, t, r, b)), dtype=np.uint16)
        rgba[:, :, :3] = (rgba[:, :, :3] * rgba[:, :, 3:] + 127) // 255
        buf = io.BytesIO()
        Image.fromarray(rgba.astype("uint8")).save(buf, format="PNG")
        textures.append(buf.getvalue())
        v = np.array([[l, t], [r, t], [l, b], [r, b]], float) - SIZE / 2
        uid = 100 + i
        n = node(uid, name, -i)
        n.update(
            type="Part",
            textures=[i, 4294967295, 4294967295],
            blend_mode="Normal",
            tint=[1.0, 1.0, 1.0],
            screenTint=[0.0, 0.0, 0.0],
            opacity=1.0,
            mask_threshold=0.5,
            masks=[],
            mesh=dict(
                verts=v.flatten().tolist(),
                uvs=[0, 0, 1, 0, 0, 1, 1, 1],
                indices=[0, 1, 2, 1, 3, 2],
                origin=[0.0, 0.0],
            ),
        )
        root["children"].append(n)
        turn(uid, "deform", lambda a, b: yaw_field(v, depth, side, a, b))
        if role in ("open", "shut"):
            blink = blink_a if side < 0 else blink_b
            blink(uid, "opacity", lambda x, _: float((x >= 0.16) == (role == "open")))
            if role == "open":
                blink(
                    uid,
                    "deform",
                    lambda x, _: ((v - [0, 11]) * [0, -0.86 * (1 - x)]).tolist(),
                )
        elif role == "mouth":
            talk(
                uid,
                "deform",
                lambda x, _: (
                    (v - v.mean(axis=0)) * [-0.18 * x, -0.72 * (1 - x)]
                ).tolist(),
            )
        elif role == "prop":
            show(uid, "opacity", lambda x, _: float(x))

            def rotate(x, _):
                a = 0.28 * x
                c, sn = math.cos(a), math.sin(a)
                return (
                    (v - [62, -119]) @ np.array([[c - 1, sn], [-sn, c - 1]])
                ).tolist()

            spring(uid, "deform", rotate)
    if not 1 <= len(textures) < 100:
        raise ValueError("Use 1 to 99 distinct layers")

    def u32(x):
        return x.to_bytes(4, "big")

    data = json.dumps(model, allow_nan=False, separators=(",", ":")).encode()
    return (
        b"TRNSRTS\0"
        + u32(len(data))
        + data
        + b"TEX_SECT"
        + u32(len(textures))
        + b"".join(u32(len(t)) + b"\x00" + t for t in textures)
    )


if __name__ == "__main__":
    ap = ArgumentParser(description=__doc__)
    ap.add_argument("folder", type=Path)
    ap.add_argument(
        "--rebuild", action="store_true", help="Repack existing plates, keeping the art"
    )
    args = ap.parse_args()
    if not args.rebuild:
        draw_kit(args.folder)
    data = build(args.folder)
    target = args.folder / "Pip.inp"
    target.write_bytes(data)
    print(target, len(data), "bytes")
