# What makes a turn read as 2.5D

For the subsequent solid-head experiment, see [Hybrid head](hybrid.md). Its [measurement procedure](trace.md) also works on layered turns rendered at a fixed camera.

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

## Check a turn against measured poses

The table shows mean horizontal vertex displacement in local model units. It uses only the `Angle` deform binding, sampled at pitch zero. These are offsets from rest. A pixel coordinate on screen also includes the rest location, parent matrices and camera. The mean depends on mesh density. Use these samples to check a port of these rigs and compare motion patterns on new characters.

| Puppet | Mesh | −24° | −16° | −8° | 0° | +8° | +16° | +24° |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Hikari V3 | Face 1011 | -10.59 | -7.12 | -3.59 | 0.00 | 3.61 | 7.14 | 10.62 |

| Hikari V3 | Nose 1012 | -21.84 | -14.71 | -7.43 | 0.00 | 7.43 | 14.70 | 21.82 |

| Hikari V3 | Right white 1014 | -14.16 | -9.64 | -4.92 | 0.00 | 6.99 | 14.07 | 21.24 |

| Hikari V3 | Left white 1015 | -21.24 | -14.06 | -6.98 | 0.00 | 4.80 | 9.42 | 13.85 |

| Hikari V3 | Mouth cavity 40001 | -21.04 | -14.22 | -7.21 | 0.00 | 7.23 | 14.27 | 21.13 |

| Hikari V3 | Fringe 1035 | -14.25 | -9.65 | -4.90 | 0.00 | 4.79 | 9.39 | 13.81 |

| Hikari V3 | Rear hair 1008 | -2.73 | -3.89 | -3.11 | 0.00 | 2.26 | 2.22 | 0.28 |

| Riko After Hours | Face 1011 | -11.29 | -7.60 | -3.83 | 0.00 | 3.83 | 7.58 | 11.26 |

| Riko After Hours | Nose 1012 | -21.87 | -14.73 | -7.44 | 0.00 | 7.44 | 14.72 | 21.84 |

| Riko After Hours | Right white 1014 | -13.94 | -9.49 | -4.84 | 0.00 | 6.99 | 14.08 | 21.25 |

| Riko After Hours | Left white 1015 | -21.28 | -14.09 | -7.00 | 0.00 | 4.80 | 9.42 | 13.86 |

| Riko After Hours | Mouth cavity 40001 | -18.52 | -12.51 | -6.34 | 0.00 | 6.36 | 12.56 | 18.59 |

| Riko After Hours | Fringe 1035 | -15.26 | -10.15 | -5.05 | 0.00 | 5.09 | 10.25 | 15.41 |

| Riko After Hours | Rear hair 1008 | -1.55 | -1.91 | -1.46 | 0.00 | 1.20 | 1.42 | 0.82 |

At +16°, Hikari's nose travels 14.70 units while the face mesh averages 7.14. The back hair averages 2.22. If those parts all move exactly the same distance, check for a parent-only translation or an ignored mesh binding. If the nose runs ahead twice as far as expected, check for a second parallax correction. The two eye whites exchange which travels farther when the turn reverses. That asymmetry is one reason a simple horizontal pan feels flat.

### Reproduce the measurement on another head

Run from the skill folder. Set the path and part ID. In the stock Pip exercise, part 104 is the visor. Its X travel at +15° is about 12.42. Use a puppet with fully keyed linear fields. The sampler rejects unsupported interpolation.

```python
import sys
from pathlib import Path
import numpy as np
sys.path.insert(0, "scripts")
from rig_probe import read_inp
from sweep import sample

puppet = read_inp(Path("pip-take-01/Pip.inp").read_bytes())[0]
angle = next(p for p in puppet["param"] if p["name"] == "Angle")
bind = next(b for b in angle["bindings"]
            if b["node"] == 104 and b["param_name"] == "deform")
grid = np.asarray(bind["values"])
for yaw in [-24, -16, -8, 0, 8, 15, 16, 24]:
    dx = sample(angle, bind, (yaw, 0), grid)[:, 0]
    print(yaw, round(float(dx.mean()), 2))
```

### Separate the optional V31 pass from the approved turn

The alternative `depth/apply.py` pass limited its extra motion at 28°. Its multiplier was `sin(min(abs(yaw), 28°)) / sin(22.5°)`. At +22.5° it added 3.7 units at the bridge and up to 5.1 at the tip. It narrowed the far socket by another 4.5%, widened the near socket by 4.5%, tucked the far ear and reduced that ear's opacity by 10%. The yaw-zero column stayed intact across pitch. This was a separate experiment. The V28-head path restored the earlier Angle table. Applying this patch to Star Select would change the measured values above.

## Hair and ears

Keep the crown attached to the skull, the face-framing locks separate and the back mass behind the neck. Riko's crown motion samples part 1035 near the ear roots. The far ear narrows by up to 12% and shifts inward by up to 3.5 model units. After Hours adds a separate alert/swivel field with a pinned base. Its long locks 61010 and 61011 and back hair 1008 receive increasing travel toward the tips. The side lock should cross a cheek at a different rate from the distant hair.

The full Riko builder treated long hair as three motion problems. On yaw and roll, it clamped the donor lookup Y to [−585, −326] and multiplied by `1 − smoothstep(−410, −230, y)`. The scalp follows the turn and the waist-length tips are released from it. On shared body controls it sampled the combined back-hair and torso vertices. For strand physics it mapped the whole length into the donor's bounding box, then multiplied the result by 1.15. The translucent duplicate of the bangs followed the same foreground field as the main fringe.

At the ears, the builder fit a local affine field to the nearest 18 donor vertices around each root (−46, −530) or (46, −530). For each pose, solve the displacement against [x − rootX, y − rootY, 1] by least squares, then evaluate that same basis at the new ear vertices. The constant row carries the socket and the other rows carry local rotation, stretch and shear. A separate ear flick should taper to zero at that attachment.

Start with all springs off. Once the neutral, pitch and yaw drawings hold, drive the roots with the head, then add delayed motion toward the free ends. Test a stop and a direction reversal. If the whole scalp floats, the root weights or parent space need work.
