"""Sweep explicitly selected additive, linear, fully keyed local mesh deformers.
Print the lowest signed-area ratio for each part. Requires numpy and scipy.
"""

from argparse import ArgumentParser
from itertools import product
from pathlib import Path
import numpy as np
from fields import check_area
from rig_probe import read_inp


def segment(p, index, x):
    low, high = p["min"][index], p["max"][index]
    if not np.isfinite(x) or not low <= x <= high:
        raise ValueError(f"{x} outside {p['name']} axis {index}")
    if low == high:
        return 0, 0, 0.0
    t = (x - low) / (high - low)
    knots = p["axis_points"][index]
    i = int(np.searchsorted(knots, t))
    if i == 0:
        return 0, 0, 0.0
    if i == len(knots):
        return i - 1, i - 1, 0.0
    return i - 1, i, (t - knots[i - 1]) / (knots[i] - knots[i - 1])


def sample(p, b, xy, grid):
    i, j, t = segment(p, 0, xy[0])
    a, c, s = segment(p, 1, xy[1])
    if (
        p.get("merge_mode", "Additive") != "Additive"
        or b.get("interpolate_mode") != "Linear"
        or not np.all(b["isSet"])
    ):
        raise ValueError(
            f"{p['name']} needs a full renderer for this interpolation or blend"
        )
    return (1 - s) * ((1 - t) * grid[i, a] + t * grid[j, a]) + s * (
        (1 - t) * grid[i, c] + t * grid[j, c]
    )


def check(model, nodes, axes):
    p, _, _ = read_inp(Path(model).read_bytes())
    params = {a["name"]: a for a in p["param"]}
    parts = {}
    stack = [p["nodes"]]
    while stack:
        n = stack.pop()
        stack.extend(n.get("children", []))
        if n.get("mesh"):
            parts[n["uuid"]] = n
    cases = {}
    for spec in axes:
        nm, values = spec.split("=", 1)
        if nm in cases or nm not in params:
            raise ValueError(f"Duplicate or unknown parameter {nm}")
        vals = [list(map(float, one.split(","))) for one in values.split("/")]
        if len(vals) == 1:
            vals.append([params[nm]["defaults"][1]])
        if len(vals) != 2:
            raise ValueError("Use X list or X list/Y list")
        cases[nm] = list(product(*vals))
        for x, y in cases[nm]:
            segment(params[nm], 0, x)
            segment(params[nm], 1, y)
    failed = False
    hits = set()
    for uid in nodes:
        node = parts[uid]
        mesh = node["mesh"]
        rest = np.asarray(mesh["verts"]).reshape(-1, 2)
        tables = {}
        for nm, grid in cases.items():
            param = params[nm]
            for b in param["bindings"]:
                if b["node"] == uid and b["param_name"] == "deform":
                    hits.add(nm)
                    v = np.asarray(b["values"])
                    samples = np.array([sample(param, b, xy, v) for xy in grid])
                    tables[nm] = tables.get(nm, 0) + samples
        if not tables:
            raise ValueError(f"No selected deformers target {uid}")
        minimum = float("inf")
        count = 0
        for ix in product(*(range(len(a)) for a in tables.values())):
            delta = sum(a[i] for i, a in zip(ix, tables.values()))
            ratio, where = check_area(rest, mesh["indices"], delta)
            count += 1
            if ratio < minimum:
                minimum = ratio
                worst = where[-1], {nm: cases[nm][i] for nm, i in zip(tables, ix)}
        print(
            f"{uid} {node['name']} | {count} samples | min {minimum:.5f} | triangle {worst[0]} | {worst[1]}"
        )
        failed |= minimum <= 0
    if hits != set(cases):
        raise ValueError(f"No selected mesh uses {set(cases) - hits}")
    return failed


if __name__ == "__main__":
    ap = ArgumentParser(description=__doc__)
    ap.add_argument("model")
    ap.add_argument("--nodes", required=True, type=int, nargs="+")
    ap.add_argument(
        "--axis",
        action="append",
        required=True,
        help="Name=x1,x2/y1,y2 in physical units. Omit /y to use the default.",
    )
    opt = ap.parse_args()
    raise SystemExit(int(check(opt.model, opt.nodes, opt.axis)))
