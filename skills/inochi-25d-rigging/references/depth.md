# What makes a turn read as 2.5D

The face is drawn in layers. Each vertex has a rest position and a displacement at each authored pose. The nose travels around the apparent front of the skull. The far cheek narrows, one iris compresses, both eyelids follow their sockets and the back hair lags. A small turn can convey depth while keeping both eyes readable.

## Read the coordinates before transferring movement

The Riko master uses `world = (pixel − [959, 1430.6]) / 2.10` with positive Y downward. For example the shoulder at [778, 805] falls at about [−86.19, −297.90]. These constants belong to one master. Paint coordinates, cropped texture UVs, world coordinates and a node's local coordinates answer four different questions.

Compose each world matrix as `M_parent @ M_local`. Use a homogeneous point with w = 1 for position and a vector with w = 0 for offsets. When fitting new vertices to a transformed parent, convert world rest positions with its inverse. For column-vector deltas use the inverse linear block only. Parent translation added twice makes a detached-looking head.

The INP Angle grid stores normalized knots. Recover physical values with `min + knot × (max − min)`. This project's 11 yaw stops decode to approximately −45, −33.75, −30, −22.5, −11.25, 0, 11.25, 22.5, 30, 33.75 and 45 degrees. The five pitch stops span −30 to 30. A uniform index step produces the wrong interpolation. Bracket the actual knots, interpolate along each axis and then interpolate between those two results. Check the binding's interpolation mode and missing-key flags.

## Transfer a sculpted turn

1. Evaluate the donor and new rest meshes in the same units. Use separate landmark registrations for skull, each socket, nose, mouth and body. `build_riko_v31.py` uses `skull_query` and `map_bbox` for the head and individual plates. Its normalized box mapping works for similar orientations. With different tilts use three or more corresponding landmarks per region.
2. For every target point, find a triangle in the corresponding donor surface and solve `q = a·v0 + b·v1 + c·v2` where the weights sum to 1. Sample each deform key using the same weights. Outside the local hull, the Riko builder falls back to three nearest vertices weighted by inverse squared distance. Review these vertices explicitly. A triangulation can bridge two disconnected fingers, a mouth opening or the space between ears. Split those charts or use the authored triangle indices.
3. For different local scales or rotations, transform the sampled vectors back into the target frame. Keep the displacement gain near one when both rigs already share world units. Measure the near and far eye widths before multiplying by a scale again.
4. Rebuild topology-dependent bindings together. A texture can be swapped in place only when the old UV support still covers the drawing. Any change in vertex order, count or connectivity needs a matching update at every affected key.

### Working example

Run from the skill's `scripts` folder. The demonstration samples an affine field and tests a deliberately flipped triangle. The same functions accept arrays from a real INP. Here `d` is donor rest XY and `v` is a donor binding with shape [X keys, Y keys, vertices, 2].

```python
import numpy as np
from fields import register, weights, transfer, check_area

q = register(target_xy, donor_marks, target_marks)
table = weights(d, q)
outside = np.flatnonzero(table[2])
delta = transfer(v, table)
ratio, where = check_area(target_xy, target_triangles, delta)
if ratio <= 0:
    raise ValueError(("foldover", where))
```

`python fields.py` runs the complete small example. `attachment` fits a local affine motion around a root. It estimates translation and the local change of direction from a neighborhood using least squares. For an ear, sample the crown. For a tail, sample the hip. For a rigid accessory, retain translation and rotation and limit shear rather than extending the fitted map far from its samples.

## How Hikari's centerline was shaped

The Studio reference is `core/vfx_rig.py → apply_kuroama_v30`. The following are corrections to a specific existing yaw field. Applying them to the final donor again will overshoot.

- Let `s = sin(yaw) / sin(45°)` on this ±45° grid, and `m = |s|`. The code uses radians inside sine. Neutral gives zero.
- Nose 1012 gains horizontal offset `s × (11.5 + 2.4 × tip)`, where tip rises from bridge to tip with a 1.1 power. A small `−0.6 × m × (1 − tip)` vertical correction helps the bridge. Compare the tip against the midpoint of the two eyes.
- Mouth parts move together by `4.4 × s − 0.16 × m^1.15 × (x − mouthCenterX)`. This shifts the center while narrowing the width. Follow with a tapered chin displacement, a far-ear tuck and separate highlight parallax.
- Cheek squash uses smooth vertical locks and a localized Gaussian around each cheek. Keep the chin, upper eye boundary and outer silhouette stable. A hard cutoff changes slope and makes a sharp dent.

For a new character without a compatible donor, draw neutral and shallow ±15° references at one scale. Match the nose bridge, inner and outer canthi, lip corners, cheek boundary and hairline. Fit these landmarks to a coarse mesh, then shape the missing pitch and combined corner poses by hand. Use a 3D reference for relative travel. Test ±8°, ±16° and ±24° first. The larger angles are stress tests. If an occluded surface becomes visible, supply the missing drawing before extending the range.

## Hair and ears

Keep the crown attached to the skull, the face-framing locks separate and the back mass behind the neck. Riko's crown motion samples part 1035 near the ear roots. The far ear narrows by up to 12% and shifts inward by up to 3.5 model units. After Hours adds a separate alert/swivel field with a pinned base. Its long locks 61010 and 61011 and back hair 1008 receive increasing travel toward the tips. The side lock should cross a cheek at a different rate from the distant hair.

Start with all springs off. Once the neutral, pitch and yaw drawings hold, drive the roots with the head, then add delayed motion toward the free ends. Test a stop and a direction reversal. If the whole scalp floats, the root weights or parent space need work.
