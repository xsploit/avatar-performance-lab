# Build an actor that holds up in motion

## Decide where the drawing has to work

| Delivery | Start with | Break it early |
| --- | --- | --- |
| Desk conversation, fixed view | Original painted layers, native deformers, masks and physics | Blink while speaking at both extremes of the host's turn |
| Seated reverse shots | Body and chair in 3D with a fitted head, authored occlusion and a tested angle range | Freeze a syllable and orbit past the intended camera on each side |
| Walk-around asset | Continuous skull, real eyelids or fitted lash surfaces, hair volume, rigged body and portable materials | Turntable in the destination viewer with custom extensions disabled |
| Existing performance in another medium | Unchanged audio, sampled take and synchronized controls | Replay one line, one listening beat and one extreme expression |

Use the user's chosen format when specified. Deliver source, editable rig, baked motion and runtime dependencies distinctly. An overlay can be a valid shot technique. Call out the angle where it breaks.

## Prepare comparable views

1. Choose the identity master. Preserve expression-neutral front art, side views, three-quarter views, rear and crown when available. Add close-ups of the hair part, eye corners, hands, shoes, clasps and seams. Note anatomical left and screen left. Do not mirror an asymmetric bow, fringe or stocking. Record which views are drawn, generated, inferred or rendered.
2. Match head height, eye line, chin, shoulder line, pelvis and ground. Record units, viewport, projection, focal length or orthographic scale, and pose. A hand-drawn sheet may disagree with itself. Mark which view governs depth and which governs the front contour. Check measured proportions against any printed guides.
3. Open [Pose comparison](compare.html). Pair stable landmarks in the same order. A long baseline reduces sensitivity to a misplaced click. For a head compare two fixed skull marks. Use ear attachments only when both are visible and stationary. For shoulders use torso anchors. An alignment based on the eyes would erase an eye-spacing error.
4. Sample held-out features. Track the chin, nose tip, inner and outer canthi, upper and lower lid peaks, pupil centers, brow ends, lip corners, neck and shoulder outline. Keep signed horizontal and vertical errors. Report the residual distance divided by the reference anchor separation. Compare projection and camera alignment before changing a sculpt. A two-point similarity transform cannot fix perspective.
5. Keep the previous and new candidates on the same turntable. Frame the entire body, then repeat close to the head. Compare equal signed angles and identical lights. Check at normal speed and scrub through breaks. Lock the camera and animate the actor separately. A still turntable says nothing about skinning.

For a new drawing use a prompt like “Same character in one neutral pose, orthographic front, subject-left profile, rear, matching eye and crown heights. Preserve the side of the clasp. Separate detail panel for the fringe, sideburn roots and shoes.” Check each output against the master before modeling. For an existing design hand the modeler the rejected examples and one precise change at a time.

## Layered artwork and native rigs

- Save a registered master canvas. Name every part by anatomical side, function and parent. Preserve the offset of every crop. Include underpaint behind the fringe, mouth opening, shoulder, collar and sleeves. Toggle each occluder against bright and dark backgrounds. A matte fringe can come from straight versus premultiplied alpha, sampler bleed or edge mips.
- Split rear hair, scalp, side volume, fringe, ties and wisps by motion. Split eyes into aperture, white, iris, highlight, line, lash and closure. Separate mouth cavity, tongue, teeth, upper and lower edges, corners and the closed seam. Keep brow visibility a deliberate choice. Give jewelry a rigid root and free tip.
- To segment artwork with a generator, ask for the registered parts of one region per pass. Preserve the source's unoccluded pixels. Recover missing paint behind overlaps separately. Check that reassembly at neutral survives a difference view before adding deformations. A generated replacement must not silently change the identity.
- Preserve the editable PSD, Cubism project or Inochi source. For conversion, record parameter IDs, defaults, actual min/max, signed axes, two-axis grids, pivots, interpolation, masks, ordering, physics and blend modes. Map by behavior, then verify the four diagonals, not just the cardinal keys. Missing grid points can flatten a turn. Rebuild missing motion from the correct rest mesh and its actual parent transform.
- Place vertex density where a crease, lip seal or contour changes direction. Keep silhouette bands even. Interpolate adjacent keys at quarter steps and check triangle orientation and alpha holes. If a shape is intentionally collapsed at closure, inspect surrounding frames before treating that as a geometry defect.
- Test one arm overhead, halfway and relaxed. Attach adjacent pieces along a shared overlap band, fading the deformation down the upper arm. Rotate sleeves with the arm while protecting the collar. A floating cap or visible pivot at midpoint needs an intermediate key or continuous skin.

## Shape a genuine 3D head

Build cross sections at the crown, hairline, brow shelf, eye line, bridge, cheeks, nose tip, lip line, jaw and chin. Measure width from the front and center depth plus forward/back extent from the profile. Interpolate rings. Sculpt the three-quarter planes locally so the near cheek leads and the far one recedes. Keep sockets, bridge, lips, ears and back of skull volumetric. Save the original base and named corrections in separate collections.

When a usable 3D head already exists, fit vertical landmarks and width to the approved drawing while retaining the donor's front-to-back relief. Sample the fitted surface at each target landmark. Bridge old socket holes on a temporary sampling surface. Fade the depth correction around temples, eyelids, hairline and chin. Reattach the eye and mouth surfaces in the corrected local frame. Confirm that speaking does not pull the nose or leave the teeth behind.

For a hybrid head, keep one head-space frame for paint and solids. Store triangle index and barycentric weights on the undeformed surface for feature roots. Evaluate that triangle on the animated face. Use its tangent frame to orient lashes and locks, with small local offsets for ink. If topology changes, rebind. Compose in one depth space where possible. With separate passes, match camera, depth, alpha convention, antialiasing and color transforms. Test the far lash against the forehead silhouette and the far iris against the aperture. A deeper forehead alone can expose a second face.

Use camera-dependent corrective shapes for directions the normal mesh cannot hold. Evaluate view direction in head space, ease between keys, clamp outside the validated range and suppress the hidden side. Check a stationary actor under a moving camera as well as a turning head. A camera-specific mouth-width correction may help profile readability. Provide a portable base when a viewer cannot reproduce the correction.

## Eyes and mouth

| Symptom | Discriminating test | Repair to try |
| --- | --- | --- |
| Always startled | Compare neutral with expression gains off, then ramp surprise from zero | Lower the rest brow or lid independently. Reserve extra aperture, iris compression and raised inner brow for the transient. |
| Flat stare | Track pupil centers relative to both eye corners through yaw | Slide irises on a fitted surface. Preserve convergence, partial lid cover, asymmetric blink and catchlight placement. |
| Lashes detach | Hold aperture at 1, .5, .25, .1 and 0 during a turn and a smile | Drive the lash with the lid edge, clip white and iris at contact, exchange the open line for a closed curve just once. Check rebound. |
| Cheeks stay frozen | Hold speech and compare neutral, smile and surprised cheek contours | Couple lower lid, cheek, nostril shading and mouth corners with a corrective. Preserve asymmetry and isolate jaw motion. |
| Rubber slit or stalled vowel | Sweep opening at fixed neutral, wide and rounded forms. Measure height and corner width | Sculpt an opening × form grid, oral depth and a separate lip seal. Check the dark strip, visible tongue and teeth at oblique angles. |
| Paint crawls | Hold actor, orbit, then lock the lens and change one morph | Separate unstable UVs, light-dependent ink, depth fighting and view corrections. Render individual layers. |

## Hair, surfaces and export

Build a continuous base volume, overlapping clumps and a few tapered outer strands. Fit the hairline and nape first. Sweep section rings along curves with a transported frame or use shaped cards with thickness where their edges show. Keep roots attached and weight the free ends. Model the rear silhouette as deliberately as the front. Keep the same hair around the orbit. If a style appears to become a ponytail, solo each group and check backface culling, LOD, render order, parent transforms and occlusion before making another mesh.

Test a stopped turn with springs off, then on. Freeze the bones and mute only hair channels. Compare evaluated face, iris and lip vertices in head space. Unintended movement implies shared weights, shape deltas or parenting. If positions match, check contact tint, shadow, outline and overlap. Look for a gap at the temple with the tie hidden. Check dynamics during a cut or seek after resetting spring history.

Start look development unlit. Compare flat pigment, ramp, normals, hair contact, outline and post one pass at a time. Put broad highlights on locks and small accents on polished details. Tune outline color to the local paint. Avoid doubled lines from simultaneous shells and post edges. Match linear and display color conversions across both actors. For a pale guest compare a known swatch, exposure, alpha and rim before changing skin color. Check the material once in the destination after export. Preserve a separate UV set for new baking when illustrated layers share or collapse UVs. Keep intentionally split paint, ink shells, eyes and mouth parts out of blanket welds.

## Body, chair and camera

- Start at the pelvis. Place the hips on the seat with the desired compression, then set both ankle targets and knee directions. Parent actor and chair to a common placement root. Check actual foot support, including chair feet. Keep a standing version for new poses.
- Use forward kinematics for arcs and follow-through. Use inverse kinematics for held contacts. Give wrists explicit targets and elbows pole guides. Blend into contact, pin during the hold, then blend out. Check finger curl, thumb opposition, wrist twist and release at half speed. Bake the solve for a player that lacks constraints. Preserve hip translation and disable a second floor snap.
- Build a smooth neck-to-clavicle-to-deltoid transition. Extract the exposed arm contour at rest, lean, shrug, half reach and raised hand. Measure signed gaps along the local normal. Remesh the cap only if the existing edge flow cannot represent the curve. Fit separate left and right correctives in bind space. Preserve neutral and protect neck, chest and existing arm tracks.
- Check garment clearance over the animated torso, waist, lap and shoulder. Carry both body and garment through poses. A lap drape for one chair needs retesting at another height. Author controls for breath, lean and contact before adding cloth simulation.
- For two speakers, define a shared floor, eye targets and table height. Test both singles, a two-shot, reverse angles and a slow crossing. Inspect the listener as well as the speaker. Keep cutaways out of the diagnostic take.

## Generated geometry and editable handoff

If using Tripo or another service, retain the source sheet, view order, input rights, exact settings, cost, raw result and import scale. Use existing candidates before paying for another run. Compare the same views on each candidate. Inspect the mesh unlit, with silhouette and normal visualization, then with actual textures. Record source image resolution, UV density and imported texture limits separately. A 4K render cannot certify the texture, topology or face rig.

A generated body can be a donor. Save it intact. Verify symmetry, eye sockets, teeth, hands, joint loops, weights, material splits and morph support before replacement. Keep editable masters separate from optimized exports. Analyze the original and candidate at the same distance with the same shader. Validate mesh and skin, expression references, motion, runtime visuals and frame delivery independently.
