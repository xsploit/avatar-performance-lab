"""Inspect paired iris measurements and project neutral feature anchors. Stdlib only."""
import argparse
import json
import math
from pathlib import Path

DATA = Path(__file__).resolve().parents[1] / "references" / "turns.json"


def finite(value):
    return type(value) in (int, float) and math.isfinite(value)


def coverage(visible, hidden):
    """Return the percent of iris mass retained with the hair switched on."""
    if not (finite(visible) and finite(hidden) and 0 <= visible <= hidden and hidden > 0):
        raise ValueError("Expected 0 <= visible <= hair-hidden and a positive denominator")
    return 100 * visible / hidden


def stream_angle(a):
    """Soft limit for a live performance. Never use this on the measurement poses."""
    if abs(a) <= 13:
        return a
    return math.copysign(13 + 6 * math.tanh((abs(a) - 13) / 6), a)


def project(point, yaw, pitch, pivot=(0, -72, 0)):
    """Turn one model-space anchor. Angles are puppet input degrees, before parent roll."""
    x, y, z = (a - b for a, b in zip(point, pivot))
    h, p = math.radians(yaw * 0.655), math.radians(pitch * 0.54)
    u = math.cos(h) * x + math.sin(h) * z
    w = math.cos(h) * z - math.sin(h) * x
    v = math.cos(p) * y - math.sin(p) * w
    d = math.sin(p) * y + math.cos(p) * w
    return (u + pivot[0], v + pivot[1], d + pivot[2])


def compare(data):
    if not isinstance(data, dict) or not isinstance(data.get("samples"), list) or not data["samples"]:
        raise ValueError("Provide a nonempty samples list")
    seen, rows = set(), []
    for n, sample in enumerate(data["samples"], start=1):
        try:
            pose = sample["pose"]
            if not isinstance(pose, list) or len(pose) != 3 or not all(map(finite, pose)):
                raise ValueError("Expected three finite angles")
            if tuple(pose) in seen:
                raise ValueError("Duplicate pose")
            seen.add(tuple(pose))
            a, b = (coverage(*sample[key]) for key in ("prior", "revised"))
        except (KeyError, TypeError, ValueError) as error:
            raise ValueError(f"Bad sample {n} ({error})") from error
        rows.append(dict(pose=pose, prior_pct=a, revised_pct=b, change_points=b-a))
    return rows


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--input", type=Path, default=DATA, help="Paired captures in turns.json format")
    parser.add_argument("--yaw", type=float, default=26, help="Input yaw for anchor projection only")
    parser.add_argument("--pitch", type=float, default=0)
    parser.add_argument("--stream", action="store_true", help="Soften the example yaw input")
    parser.add_argument("--json", action="store_true")
    args = parser.parse_args()
    if not all(map(finite, (args.yaw, args.pitch))):
        parser.error("Projection angles must be finite")
    try:
        rows = compare(json.loads(args.input.read_text(encoding="utf-8")))
    except (OSError, ValueError, OverflowError) as exc:
        parser.error(str(exc))
    yaw = stream_angle(args.yaw) if args.stream else args.yaw
    # Illustrative anchor positions, before expression, hair correction or rasterization.
    points = {"left_eye": (-40.55, -62, 59.5), "right_eye": (40.55, -62, 59.5),
              "nose_ink": (0, -36, 75), "nose_tip": (0, -36, 83.46),
              "mouth_center": (0, 0, 68)}
    anchors = {k: project(pt, yaw, args.pitch) for k, pt in points.items()}
    if args.json:
        print(json.dumps(dict(samples=rows, example_input=[yaw, args.pitch],
                              example_xyz_mm=anchors), indent=2, allow_nan=False))
        return
    print("Fixed captures   yaw  pitch  roll    prior  revised   change (pp)")
    for row in rows:
        angles = " ".join(f"{a:6g}" for a in row["pose"])
        print(f"              {angles} {row['prior_pct']:7.2f}% {row['revised_pct']:7.2f}% {row['change_points']:+8.2f}")
    print(f"\nExample anchors at input yaw {yaw:.2f}, pitch {args.pitch:.2f} (x, y, depth in mm)")
    for name, xyz in anchors.items():
        print(f"{name:16s}", " ".join(f"{u:8.2f}" for u in xyz))


if __name__ == "__main__":
    main()
