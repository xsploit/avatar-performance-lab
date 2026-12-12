# From a 3D reference to parts that fit

## Make one drawing authoritative

Record the face width at eye level, pupil centers, nose tip, mouth corners, chin, crown, base of each ear, acromion and actual shoulder socket separately, elbows, narrowest wrist cross-sections, hips, knees and ankle creases. Mark both the camera side and the character side. The viewer's left is usually the character's right in the neutral front view. The historic Riko filenames can be misleading. Verify using the rendered left wink and a labeled shoulder, then use stable part IDs.

For a VRM, keep a neutral orthographic camera, scale, lighting and alpha settings fixed. In `riko-rig/render_reference.py` the Blender import uses a temporary GLB copy, lowers the arms by about 65 degrees, projects bones to `plates/points.json` and renders 1600 × 2240 front and shallow-angle references. It isolates materials and samples blinks, joy and vowel shapes. Inspect material names and bone orientation first. Use the geometry and feature spacing for design continuity. Redraw visibly low-resolution surfaces at the final crop size.

For Hikari's eyes, Studio's `core/customizer.py` resolves the embedded base color through the EyeIris and optional EyeHighlight materials. It can split a wide atlas or mirror an eye, trim transparent bounds, fit the existing UV window with a 256-square pair and suppress duplicate highlights. Check the source gaze and catchlight direction before mirroring. An unwrapped garment atlas has seams and arbitrary islands. Bake a frontal view and register that view to the torso before using it as a drawing.

The approved Riko NB3 master uses a relaxed arm hang on a 1920 × 2880 registration grid. Match the stance and joint heights for motion transfer. Preserve the new character's physique and identity. Verify amber irises, ear roots, blunt scarlet bangs, bracelet side, shorts, boots and tail before separating any plates.

## A repeatable art brief

These are adaptable prompts distilled from the process. They are not recovered generation logs.

> Draw the supplied character in a relaxed, straight-on standing pose. Keep the exact eye spacing, face proportions, hair breaks, garment construction and shoe heights from the identity reference. Use the second reference for stance and joint heights only. Show the entire silhouette with breathing room, soft cel shading and clean tapered ink. Keep hands clear of the outfit and the camera orthographic.

> From this locked master, return only [part]. Keep the same canvas, origin, pixel scale, silhouette and light. Complete the hidden area beneath [occluder] far enough to cover [motion]. Draw the exposed contour once. Let the overlap run cleanly under the neighboring plate without a second outline. No labels, guides, floor or cast shadow. Straight-alpha RGBA.

> For the raised arm, draw a single contour from the collarbone overlap to all five fingertips. Keep a soft shoulder cap, rounded elbow and uninterrupted wrist. Match the reference hand angle and stylized finger spacing. The bracelet follows the wrist cross-section. Leave the torso off this plate.

Request a specific layer correction when only one contour fails. Avoid generating a new face between passes. Audit each result individually before requesting more. The original Riko run separated 15 high-level art requests. The registration step split these further. A generated layer count and an engine node count measure different things.

## Occlusion map

| Group | Draw underneath | Keep independent |
| --- | --- | --- |
| Head | Complete skin under eyes, bangs and eyebrows, neck under jaw | Nose line, blush, brows, ear silhouettes, front locks, back mass |
| Each eye | Full iris disk and highlights, opaque art behind the lids | White stencil, iris, upper ink, lower accents, closed ink and expression FX |
| Speech | Face color under the lips, complete oral cavity | Upper/lower lip edges, teeth, tongue, cavity mask and mouth corners |
| Torso | Opaque neutral coverage and shoulder overlap | Neck, collar, tops, hem, bottoms and moving accessories |
| Limbs | Joint coverage behind shoulder and cuffs | Each resting arm, each continuous raised arm, shafts and soles |

Use `layers/manifest.json` to retain crop bounds, scale, dx, dy and anchors. Register opaque cores first, then verify exposed outlines over light, dark and saturated backgrounds. Inspect the edges at display resolution. An overlap score such as an intersection-over-union of 0.92 was useful for the old like-for-like replacements. It cannot judge eye corners, wrist continuity or a deliberately changed skirt shape.

## Color and transparency

Keep PNG masters in straight alpha. For geometric filtering, convert to floating-point premultiplied RGBA by multiplying RGB by alpha once. Warp and resize all channels together. For a straight PNG export recover RGB only where alpha is nonzero and zero invisible pixels. Studio's INP texture path expects premultiplied pixels. Embedding a straight PNG directly can leave pale fringes. Premultiplying a second time produces a dark rim.

A hole that follows a swivel usually means missing underpaint. A line that remains at a stationary arm seam suggests a doubled stroke. A white box around an eye often means opaque background pixels or the wrong mask source. Inspect the individual layer, its neutral stack and a turned pose before changing the shader.
