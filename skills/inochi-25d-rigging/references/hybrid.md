# A curved head with illustrated features

The most revealing test in the Neuro study was a turn that already passed every triangle check. The right eye slid underneath the hair. The metal heart faced the camera, and the red ribbon crossed in front of it. Pausing and hiding the hair showed a convincing bare face. The fault was in how the surfaces moved together.

This chapter describes our Studio 12 player. It says nothing about the original performer's private setup. It builds on the [layered turn](depth.md). Keep that path working as an independent fallback.

## Choose what owns the turn

| Path | What turns | What travels to another player |
| --- | --- | --- |
| Layered INP | Authored vertex offsets interpolated over the physical yaw and pitch keys | The supported INP parameters, masks, meshes and drivers |
| Blender guide | A reference volume projects landmarks onto your drawing | Displacements you bake into keys. The guide can stay in Blender |
| Studio 11 and 12 | A live closed mesh, plus curved patches carrying illustrated features | The INP still works alone. The solid head, vertex shader inputs, custom passes and motion mixer need the hybrid player |
| Full VRM | Skinned geometry, morphs, bone rotations and materials | What survives export and is implemented in the receiving viewer. See [VRM](vrm.md) |

In our hybrid, the Studio 10 puppet supplies 91 parts, 147 named parameters and 35 physics drivers. Its SHA-256 is `965e2a372f1291a6c33a15fc4dfdd7539c95968cfb0fa63c0e00e185ed2b6a6b`. The new head appears because the WebGL2 player intercepts the Head part, including mask draws. Opening that INP in an unrelated viewer will show the layered version.

Start by drawing the same neutral pose in both paths. In the hybrid path, take only the **Angle deformation binding** of each mounted part back to the neutral knot. Ours was index (5, 2) in an 11 × 5 grid. Find zero in physical coordinates on your rig. Keep the other expression, translation, opacity and spring bindings. Keep the body on its original angle field. Apply the solid rotation once. A second angle warp produces an exaggerated nose lead and a pinched far eye. A missing parent transform leaves the eyes behind during a shrug.

## Build a usable skull

1. Fit the drawing to an orthographic front camera. Record the cranium center, chin, socket centers, nasal tip, lip seam, cheek contour, tie roots and neck pivot. Save the image-to-model transform. Our Blender object faces −Y, with Z up and distances in meters. Export each vertex as 1,000 × (X, −Z, −Y). Player coordinates are millimeters, right, down and toward the viewer.
2. Start with a closed sphere. Sample horizontal rings with separate lateral radius, front depth and rear depth. Interpolate the sections with smooth tangents. At angle θ around a ring, x = radius × sin θ and z = (front + rear)/2 + (front − rear) × cos θ / 2. Keep the existing seam at the back. Subdivide the nose region if its silhouette facets at the intended resolution.
3. On the front hemisphere, broaden the eye plane, indent each socket, raise each cheek and build the nasal bridge and tip. Taper the offsets to zero at the side using max(0, cos θ). For a smooth local bump use exp(−((x−center)/width)²) on each axis and multiply. In our build the tip used a height of 6.65 around (0, −37) with widths (9, 9). A separate bridge added 3.4 around (0, −51) with widths (8, 21). Adjust the combination against **both** views. Coefficients describe our model scale.
4. Add a fitted rear hair cap and two ears. Inspect a side and rear orbit with the face art disabled. Fit the cap under the forehead. Use separate keys for lower-jaw drop, cheek puff and cheek compression. Taper the jaw effect to zero above the lip region. Our base skull has 8,626 vertices and 17,248 triangles. The cap adds 11,712 triangles and each ear 2,160. Four closed surfaces total 33,280 triangles. A plausible outline in front view cannot certify the back.
5. Inspect manifold edges, normals, duplicate vertices, UV overlap and accidental intersections. Reopen the saved scene before exporting the indexed vertex arrays, morph deltas and anchors. Keep a copy from before procedural rebuilding. A head pivot can legitimately sit above the chin. A ground-plane check designed for standing characters will flag that.

## Project the features

Set the neutral pivot at (0, −72, 0) in our units. In the following pseudocode, angles are radians after applying the input gains. Positive yaw moves the nose toward screen right. Parent roll follows projection.

```text
x, y, z = point - pivot
u = cos(yaw)*x + sin(yaw)*z
w = cos(yaw)*z - sin(yaw)*x
v = cos(pitch)*y - sin(pitch)*w
depth = sin(pitch)*y + cos(pitch)*w
return pivot + (u, v, depth)
```

Our yaw gain was 0.655 and pitch gain 0.54. A 26° control input rotates this solid about 17°. The artwork was designed for conversational angles. The sculpt inspector alone can orbit the entire head. Test the pivot with the camera held still and the parent roll at zero before adding body motion.

| Feature | Studio 12 mounting rule | Failure to check |
| --- | --- | --- |
| Eyes | For side s = −1 on screen left or +1 on screen right, z = 59.5 − 0.209 × (s × x − 40.55). Share each tangent across sclera, iris, masks, glints, lash, closed lash and brow | A detached highlight, a hard eye corner, a second lash through the fringe |
| Nose | Ink sits at z = 75. The solid reaches about 83.46 at the tip. Adjacent skin 15 mm to either side is around 77.15 | Tip can be hard to read under soft lighting |
| Cheeks | The solid carries puff and compression. Illustrated blush and accents sit on z = 65 − 0.25 × (s × x − 44) | A cheek stripe cutting across the face when it turns |
| Mouth | z = 68 − 0.005 × x². Cavity, lip contour, accent and teeth move together | Teeth floating above the lip when syllables close |
| Ear | Recess the ear and tuck the far ear in as yaw increases | A colored sliver outside the cheek |

The front really is curved. Some ink rides simplified patches. These shallower depths help preserve the illustration. **A further experiment** would sample a triangle and normal under the nose ink, bind the graphic barycentrically, then rotate its local tangent with the surface. Preserve its frontal size. Compare the current tip and the new one under the same lighting. Attaching all the eye art directly to the sphere could make the far iris too narrow.

## Make the hair turn with the head

The four front panels share a texture atlas. Keep coincident cut vertices on the same mapping even where separate spring drivers take over. The original turn used a shallow outer patch and a rigid screen-facing heart. By the right extreme the eye moved past the fringe. Pulling the entire wig sideways made the opposite cheek worse.

- **Crown and part.** Interpolate from a shallow upper arc to a broad forehead between y = −199 and −118. Our horizontal forehead depth ranges from 62 to 75 with turn direction, then falls by up to 45 toward the sides. Begin that fall outside the central 30 mm. Carry the roots with the head. Release loose cheek strands progressively below eye height.
- **Bang tips.** Drive the spring from the moving anchor. Evaluate the restraint region in undeformed coordinates, or a swinging tip can escape its own limit. Our rightward correction removes up to 67% of the inward spring displacement in the center strip. The return swing remains free. Use a smooth local lift above the outer lash and let the inner strand pass down the cheek.
- **Heart.** Match a patch to its atlas UVs. Move the center on its own tangent and let the width foreshorten smoothly by up to 19% on this asymmetric side. A narrow transition once produced 20 folded triangles. Broaden the support and check the surrounding strands. Constant width can look as wrong as a crushed ornament.
- **Ribbons.** Draw the receding ribbon behind the fringe, then reduce the contribution of its original front pass. Build the backing to full opacity before losing the visible tail. Keep the near ribbon in front. Verify both directions at the crossover and check that translucent materials do not double-darken.
- **Tails.** Carry the tie first, the long mass second, and the last few centimeters last. Separate the spring's rest position from its inertial offset. A root should settle on its own mark even after a quick reversal.

## Render without doubling the head

Upload the neutral points, three morph deltas and indices once. Combine the morphs before rotation. In the head pass clear the depth buffer for the head, preserve the composed color, use depth writes and an opaque skin pass. Place a slightly expanded ink shell behind the skin. We used a radial expansion of 1.04 model units. Pass projected depth through clip space. Restore blend, depth, program and vertex-array state before drawing illustrated layers.

Use the same surface as the face mask. Skip cap, ears and outline in the mask-only pass. Keep the lid aperture as the iris stencil. For shading, derive the normal from the cross product of screen derivatives of the rotated 3D position. Keep a separate lit sculpt view so that a subtle skin shader cannot hide a geometry error. Reset the renderer's state on the next frame as well as on successful completion.

**Inspect in order.** Neutral artwork, bare face, lit sculpt, cap in profile, fully dressed turn, opposite turn, tilted blink, vowel, fast stop and recovery. Repeat at the final crop. Use [Turn measurements](trace.md) to catch the case where a mathematically valid mesh still covers an eye.
