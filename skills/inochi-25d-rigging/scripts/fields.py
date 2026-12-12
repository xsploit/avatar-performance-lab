"""Reusable 2D deformer math. Requires numpy and scipy. No writes or rig IDs."""

import numpy as np
from scipy.spatial import cKDTree, Delaunay, QhullError


def coords(xy):
    a = np.array(xy, dtype=float)
    if a.ndim != 2 or a.shape[1] != 2 or not len(a) or not np.isfinite(a).all():
        raise ValueError("Need finite N x 2 coordinates")
    return a


def chart(xy, origin, ppu):
    if not np.isfinite(ppu) or ppu <= 0:
        raise ValueError("Pixels per unit must be positive")
    return (coords(xy) - np.asarray(origin)) / ppu


def register(query, source_landmarks, target_landmarks):
    """Map target points to donor coordinates with corresponding landmarks."""
    d, t = map(coords, (source_landmarks, target_landmarks))
    if len(t) != len(d):
        raise ValueError("Landmarks must correspond")
    A = np.c_[t, np.ones(len(t))]
    if min(np.linalg.matrix_rank(A), np.linalg.matrix_rank(d - d.mean(0)) + 1) < 3:
        raise ValueError("Need three non-collinear landmarks")
    matrix = np.linalg.lstsq(A, d, rcond=None)[0]
    if np.linalg.det(matrix[:2]) <= 0:
        raise ValueError("Collapsed or mirrored landmarks. Check left/right naming.")
    return np.c_[coords(query), np.ones(len(query))] @ matrix


def weights(donor, query):
    """Return row indices, row weights and outside-hull flags. Queries in donor space."""
    d, q = map(coords, (donor, query))
    if len(np.unique(d, axis=0)) != len(d):
        raise ValueError(
            "Resolve duplicate donor vertices within a continuous surface first"
        )
    dist, ids = cKDTree(d).query(q, k=min(3, len(d)))
    dist, ids = dist.reshape(len(q), -1), ids.reshape(len(q), -1)
    w = 1 / np.maximum(dist, 1e-4) ** 2
    w /= w.sum(axis=1, keepdims=True)
    inside = np.zeros(len(q), dtype=bool)
    if len(d) >= 3:
        try:
            tri = Delaunay(d)
        except QhullError:
            tri = None
        if tri is not None:
            m = tri.find_simplex(q)
            inside = m >= 0
            tr = tri.transform[m[inside]]
            b = np.einsum("nij,nj->ni", tr[:, :2], q[inside] - tr[:, 2])
            w[inside] = np.c_[b, 1 - b.sum(1)]
            ids[inside] = tri.simplices[m[inside]]
    hit = dist[:, 0] < 1e-10
    if hit.any():
        ids[hit, 0] = cKDTree(d).query(q[hit])[1]
        w[hit] = 0
        w[hit, 0] = 1
    return ids, w, ~inside


def transfer(values, table, linear=None):
    """Apply W to (..., donor vertex, 2). Optional 2x2 acts on column vectors."""
    ids, w, _ = table
    arr = np.asarray(values, float)
    if arr.ndim < 2 or arr.shape[-1] != 2 or not np.isfinite(arr).all():
        raise ValueError("Expected finite XY deltas")
    out = np.einsum("vk,...vkd->...vd", w, arr[..., ids, :])
    return out if linear is None else out @ np.asarray(linear).T


def attachment(anchor, source, delta, points, k=16):
    """Local affine displacement around a moving ear, prop or hip root."""
    base, pts = coords(source), coords(points)
    d = np.asarray(delta, float)
    if d.shape[-2:] != base.shape:
        raise ValueError("Vertex counts differ")
    a = np.asarray(anchor, float)
    near = np.argsort(np.linalg.norm(base - a, axis=1))[:k]
    x = np.c_[base[near] - a, np.ones(len(near))]
    if np.linalg.matrix_rank(x) < 3:
        raise ValueError("Pick a wider root neighborhood")
    return (np.c_[pts - a, np.ones(len(pts))] @ np.linalg.pinv(x)) @ d[..., near, :]


def check_area(vertices, triangles, delta):
    """Return the smallest signed area ratio and its key indices, then triangle."""
    p = coords(vertices)
    tri = np.asarray(triangles, int).reshape(-1, 3)
    if not len(tri) or tri.min() < 0 or tri.max() >= len(p):
        raise ValueError("Bad triangle indices")

    def area(xy):
        a, b, c = np.moveaxis(xy[..., tri, :], -2, 0)
        return (b[..., 0] - a[..., 0]) * (c[..., 1] - a[..., 1]) - (
            b[..., 1] - a[..., 1]
        ) * (c[..., 0] - a[..., 0])

    base = area(p)
    if np.any(np.abs(base) < 1e-10):
        raise ValueError("Degenerate rest triangle")
    d = np.asarray(delta, float)
    if d.shape[-2:] != p.shape or not np.isfinite(d).all():
        raise ValueError("Bad pose grid")
    ratio = area(p + d) / base
    return float(ratio.min()), tuple(
        map(int, np.unravel_index(np.argmin(ratio), ratio.shape))
    )


def example():
    d = np.array([[0.0, 0.0], [2, 0], [2, 2], [0, 2]])
    points = np.array([[0.25, 0.5], [0.85, 0.8], [0.35, 1.6]])
    target = points * 1.4 + [3, 6]
    query = register(target, d, d * 1.4 + [3, 6])
    tab = weights(d, query)
    steps = np.array([-1.0, 0.0, 1.0])[:, None, None, None]
    delta = (d * [0.1, -0.2] + [0.6, 0.4]) * steps
    result = transfer(delta, tab, np.eye(2) * 1.4)
    expected = (points * [0.1, -0.2] + [0.6, 0.4]) * steps * 1.4
    assert np.allclose(result, expected) and np.allclose(query, points)
    assert np.allclose(attachment([1, 1], d, delta, points) * 1.4, expected)
    assert weights(d, [[3.0, 4.0]])[2][0]
    minimum, where = check_area(target, [[0, 1, 2]], result)
    assert (
        minimum > 0
        and check_area(target, [[0, 1, 2]], target[[0, 2, 1]] - target)[0] < 0
    )
    print(
        "Transfer, anchors, extrapolation and inversion test passed. Minimum ratio",
        round(minimum, 4),
    )


if __name__ == "__main__":
    example()
