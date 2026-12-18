"""Compare a reference jaw with two candidates at identical pixel coordinates."""
import argparse
import csv
import json
import math
from pathlib import Path
from statistics import median


def compare(rows):
    """Rows contain frame, x, reference y, baseline y and candidate y, all in pixels."""
    frames = {}
    for frame, x, ref, old, new in rows:
        if not all(math.isfinite(v) for v in (x, ref, old, new, old-ref, new-ref)):
            raise ValueError(f"Frame {frame} contains a non-finite coordinate or gap")
        points = frames.setdefault(frame, {})
        if x in points:
            raise ValueError(f"Frame {frame} repeats x={x}")
        points[x] = (abs(old-ref), abs(new-ref))
    if not frames:
        raise ValueError("No measured points")
    columns = next(iter(frames.values())).keys()
    gaps = [[], []]
    improved, worse, tied = [], [], []
    for frame, points in sorted(frames.items()):
        if points.keys() != columns:
            raise ValueError(f"Frame {frame} uses different x samples")
        old, new = zip(*points.values())
        gaps[0].extend(old)
        gaps[1].extend(new)
        a, b = median(old), median(new)
        if b < a:
            improved.append(frame)
        elif b > a:
            worse.append(frame)
        else:
            tied.append(frame)
    return dict(frames=len(frames), points=len(gaps[0]),
                baseline_median_px=median(gaps[0]), candidate_median_px=median(gaps[1]),
                improved=len(improved), worse_frames=worse, tied_frames=tied)


def read_csv(path):
    with path.open(encoding="utf-8-sig", newline="") as source:
        rows = csv.reader(source)
        if next(rows, []) != ["frame", "x", "reference", "baseline", "candidate"]:
            raise ValueError("Expected CSV header frame,x,reference,baseline,candidate")
        for row in rows:
            try:
                frame, x, ref, old, new = row
                yield int(frame), float(x), float(ref), float(old), float(new)
            except ValueError as exc:
                raise ValueError(f"Invalid CSV row {rows.line_num}") from exc


def from_masks(paths, center, inner, outer):
    from PIL import Image

    if center is None or not 0 <= inner <= outer <= center:
        raise ValueError("Specify --center and use 0 <= inner <= outer <= center")
    size = None
    traces = []
    for path in paths:
        with Image.open(path, formats=["PNG"]) as image:
            if size is None:
                size = image.size
            if image.size != size or center + outer >= image.width:
                raise ValueError(f"Check image dimensions and sample range for {path.name}")
            # Fully opaque RGBA masks with black backgrounds use luminance.
            alpha = image.convert("RGBA").getchannel("A")
            channel = image.convert("L") if alpha.getextrema() == (255, 255) else alpha
            hit = channel.point(lambda v: 255 if v >= 128 else 0)
            edge = {}
            for x in range(center - outer, center + outer + 1):
                if abs(x - center) < inner:
                    continue
                bounds = hit.crop((x, 0, x + 1, image.height)).getbbox()
                if bounds is None or bounds[3] == image.height:
                    raise ValueError(f"{path.name} has no clear lower boundary at x={x}")
                edge[x] = bounds[3] - 1
            traces.append(edge)
    return [(0, x, *(trace[x] for trace in traces)) for x in traces[0]]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    source = parser.add_mutually_exclusive_group(required=True)
    source.add_argument("--csv", type=Path)
    source.add_argument("--masks", nargs=3, type=Path, metavar=("REF", "OLD", "NEW"))
    source.add_argument("--demo", action="store_true")
    parser.add_argument("--center", type=int, help="Jaw center x in registered masks")
    parser.add_argument("--inner", type=int, default=20)
    parser.add_argument("--outer", type=int, default=60)
    args = parser.parse_args()
    if not args.masks and (args.center is not None or args.inner != 20 or args.outer != 60):
        parser.error("Sampling options apply only to --masks. CSV rows are already sampled.")
    try:
        if args.demo:
            rows = [(f, x, y, y + 2, y + f) for f in (0, 1, 3)
                    for x, y in [(-1, 10), (0, 11), (1, 10)]]
        elif args.csv:
            rows = read_csv(args.csv)
        else:
            rows = from_masks(args.masks, args.center, args.inner, args.outer)
        print(json.dumps(compare(rows), indent=2, allow_nan=False))
    except ImportError:
        parser.error("PNG input requires Pillow. Install it with python -m pip install Pillow")
    except (OSError, ValueError, csv.Error) as exc:
        parser.error(str(exc))


if __name__ == "__main__":
    main()
