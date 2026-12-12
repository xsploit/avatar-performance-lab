# Keep a prop attached while its owner moves

A prop needs a supporting surface, a rest attachment point, a visibility rule and a definition of what can move independently. Hikari's glasses, headphones and shoulder frog need three different solutions. You can reproduce the small version by changing Pip's beacon. For a new character, measure every attachment point on that character with all motion at rest.

## Decide who carries the weight

| Prop | Parent and reference | Motion it inherits | Independent action |
| --- | --- | --- | --- |
| Glasses | Head, two eye centers, both ears | Bridge angle, lens compression and temple endpoints | Visibility |
| Headphones | Head and crown | Head turn, lean and cup foreshortening | Visibility |
| Bluetooth | Body and shoulder of the top | Shrug, arm fit, breath, body angle and lean | Hop, landing and hat tuck |
| Proposed controller | Torso or a primary wrist | One stable carrying transform | Grip plates, thumbs and button presses |

The controller row is an exercise. The first three are in Hikari's performance rig. For every example, freeze the independent action and first make the prop stay seated through the subject's entire movement.

## Fit a local anchor

Put the support mesh and the attachment point in the same coordinates. Pick a neighborhood near the point, retaining at least three noncollinear vertices. Fit the displacement field near the attachment with weighted least squares. A broader neighborhood smooths noise, but using points across an unrelated joint mixes two motions. Distances alone can select the wrong surface. Select the correct mesh or connected region first.

This example runs with NumPy. The surface translates by (4, −3) and has a small shear. The anchor stays on it. The orientation test shows how to preserve a rigid prop's shape even when the cloth stretches.

```python
import numpy as np

p = np.array([[-8., -6.], [8., -6.], [-8., 6.], [8., 6.]])
q = np.array([2., 1.])
delta = np.column_stack((4 + .10 * p[:, 1], np.full(4, -3.)))
B = np.column_stack((np.ones(len(p)), p - q))
w = (np.sum((p - q)**2, axis=1) + 19**2)**-2.25
A = B * np.sqrt(w[:, None])
coef, _, rank, _ = np.linalg.lstsq(A, delta * np.sqrt(w[:, None]), rcond=None)
if rank != 3:
    raise ValueError("Move the samples off a single line")
anchor = q + coef[0]
assert np.allclose(anchor, [6.1, -2.])
J = np.eye(2) + coef[1:].T
u, _, vt = np.linalg.svd(J)
R = u @ np.diag([1., np.linalg.det(u @ vt)]) @ vt
local_prop = np.array([[-3., 0.], [3., 0.], [0., -7.]])
posed_prop = anchor + local_prop @ R.T
assert np.isclose(np.linalg.norm(posed_prop[1] - posed_prop[0]), 6.)
```

The translation-only version is useful for a sitting animal. Add `coef[0]` to every point and let the animal's own performance supply the rotation. The rigid polar fit above is a transferable extension. In V3 the weighting function uses `(squared_distance + radius²)^−2.25`, with radius 19 for Bluetooth and 52 for headphones. Precompute the local sampling weights at rest. For every key, multiply those weights by the support's displacement array. If the prop already descends from the moving parent, apply only the residual mesh displacement. Applying the parent in both places doubles a lean.

## Glasses with working temples

In `v31-nb3-full/build_glasses.py` the frame is 61301 and the temples are 61302 and 61303. The front and each temple are distinct meshes. The front has zsort −37.6 and the temples are near −12.7 in this project. Confirm that the rims cross the face while each temple disappears behind its corresponding lock of hair.

1. At rest the eye centers are (−38, −445) and (42, −445). Fit a local map at each eye using the supporting whites. Fit the vertical direction on the face and each temple tip on its ear. The glasses follow the skull's turn fields. A blink must never pinch the frame.
2. At each head key let the normalized vector from center A to center B be the horizontal axis. Use its perpendicular as vertical. Reject coincident centers. The length of the span is D. Clamp each fitted horizontal stretch to .60–1.24 and the vertical stretch to .72–1.25.
3. In that basis map four rest X landmarks [−82, −38, 42, 86] to [−44 × scaleA, 0, D, D + 44 × scaleB] with a shape-preserving cubic interpolator. The project used SciPy PCHIP. Place each frame point relative to the first eye and scale its height relative to the original eye line. Project both hinges with the same mapping.
4. For each point on a temple compute its fraction along the hinge-to-tip vector. Clamp to [0,1]. Interpolate the **displacements** of hinge and ear tip with that fraction. Both endpoints remain tied to their hosts. Set every offset to zero where the driving meshes are at rest.
5. The `Glasses` opacity table uses normalized X positions [0, .499, .501, 1] with values [0, 0, 1, 1]. Send 0 or 1. Check ±25° yaw, a tilted blink and downward speech. Slide pupils left and right independently. The frame should stay still.

## Headphones through a turn

The `accessories` pass in `hikari-v3/build.py` mounts part 71200 on head 102 with a 29 × 21 grid. A vertical smoothstep between Y = −515 and −474 distinguishes band from cups. At the neutral pose narrow the band slightly and fit both cups around the ears. Sample mesh 1035 for the head movement.

For the Angle field only, convert each normalized yaw knot k into `turn = 2k − 1`. If `cup` is the smooth mask and `edge` ramps from 0 to 1 between |x| = 75 and 141, the authored correction was

```text
dx = .20 * sampled_dx + turn * (4.8 + 7.5 * cup)
     - .13 * turn² * x - turn * 13.5 * edge * cup
dy = .68 * sampled_dy
```

The squared term pulls both sides toward center as the turn grows. The last term acts strongly near the outer cups. Recalibrate these distances to your crown. Scrub the turn with front hair hidden to spot a gap, then restore hair and check which side should cover the band. Visibility lives on `Starlight Headphones`.

## Give Bluetooth his own performance

The frog is part 71202 on body 104, with a 24 × 23 mesh. The inherited support motion comes from top 1005 at (76, −309). The original character's left shoulder is on the viewer's right. The attachment includes `Arm L Fit` even though the frog is parented to the body. Removing that term can leave him floating during a wave.

A switch named `Bluetooth` controls visibility. The `Wizard Hop` grid has seven signed hop keys and four tuck keys. For hop h use s = max(h, 0) and l = max(−h, 0). Around (95, −313), scale X by `1 + .115l − .035s` and Y by `1 − .18l + .065s`. Rotate by `.14s − .21 × tuck` radians, then move by (17s, −49s). The high, rightmost hat vertices receive up to eight more downward units during tuck. Subtract the original points to store deltas. The shoulder displacement stays active underneath.

At h = 1 the pivot reaches (112, −362) before the shoulder moves it. At h = −1 the frog becomes 11.5% wider and 18% shorter with its pivot back on the shoulder. In the scene viewer compare frames 684, 704 and 720. The hat follows the landing and Hikari's gaze holds on the character. The film chapter gives the performance timing.

## Stage a controller without gluing it to two hands

Choose one owner for the controller transform. Draw a relaxed hand and a grip replacement for each side. Mark two grip sockets on the controller, then solve the wrist positions from those sockets in the owner's coordinate frame. Split rear fingers behind the shell and thumbs in front. Use a separate small press control for each thumb. If an elbow cannot reach, reduce the prop travel or author another pose. Avoid scaling the forearm to bridge the gap.

Check hidden, appearing, held, pressed, released and hidden again. On every state transition verify that the old hand, sleeve, bracelet and mask disappear as a group. Record the controller and both wrist positions at the endpoints and midpoint. A drifting wrist usually means two parent transforms are competing.
