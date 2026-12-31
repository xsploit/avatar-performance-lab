# Animation and modeling notebook

The [searchable catalog](catalog.html) also includes every linked study from the earlier rigging chapters. The notes below separate observations from creator descriptions, suggestions and leads. Dates, availability and product behavior can change. A link records provenance, not a license to redistribute a model.

For the local measurements behind the eye, full-body contact and MotionBricks experiments, see [performance tests on the exported actors](performance.md). The notes include the failed walk and the checks that missed it.

## Face shape through a turn

Start with the [matched jaw and camera studies](cases.md). Hold the pose and move the camera, then reverse the test. Protect a view the modeler has never used for fitting.

| Source | Evidence | What to look for |
| --- | --- | --- |
| [Asuna · contour extraction](https://x.com/slot_asuna_ai/status/2133557607961133330) | Sample | In the eight-second turn, compare the source, the 50% foreground contour and the 8-bit mask. The prompt proposes fitting the existing mesh and downweighting inconsistent views. The clip demonstrates extraction. Final mesh accuracy remains open. |
| [Ai-Hakase · head fitting overview](https://x.com/ai_hakase_/status/2134032272886006251) | Commentary | This post embeds Asuna’s turn above. Count it as one demonstration. Look at the face in the middle panel and then cover the source image. Which features can you still locate from the red outline alone? |
| [Ai-Hakase · prompt breakdown](https://x.com/ai_hakase_/status/2134032274005864448) | Commentary | The proposed fit combines per-frame camera estimates, silhouettes, facial landmarks and head sections. Keep the artist’s topology and weight uncertain views less. The thread reports no measured improvement on unseen angles. |
| [Asuna · first silhouette check](https://x.com/slot_asuna_ai/status/2133552122608427289) | Sample | Compare the bare head in matching before and after masks at fixed angles. Mark the pinched outline in a still, then replay the turn to catch a pop. |
| [Silhouette constraints · ICCV 2005](https://people.inf.ethz.ch/pomarc/pubs/SinhaICCV05.pdf) | Reference | A silhouette constrains the exterior. Measure internal features such as the eyelid recess or lip seam with separate landmarks and side views. |
| [Lida · head-relative corrections](https://x.com/LidaMidorin/status/2133550404466020353) | Sample | Check both signs at 30°, 45°, 60° and 90°. Inspect lash and lid changes with the hair hidden. The example also adjusts the chin for elevation. Its 1.05 mm offset belongs to that head. |
| [Lida · Studio](https://github.com/Lida-V/3DCharaMakeStudio) | Project | Find the camera and head transforms before reproducing a correction in a new viewer. |
| [Lida · workflow collection](https://github.com/Lida-V/3DCharaMakeSkills-Lida) | Guide | Check the source basis and the exported viewer before porting a driver. |
| [Lida · eye geometry](https://github.com/Lida-V/3DCharaMakeSkills-Lida/blob/main/skills/lida-avatar-workflow/references/en/eye-modeling.md) | Guide | Track the far canthus, lid margin and iris exposure separately through a turn. |
| [Lida · mouth shapes](https://github.com/Lida-V/3DCharaMakeSkills-Lida/blob/main/skills/lida-avatar-workflow/references/en/mouth-shapes.md) | Guide | Keep a profile view beside the front view while changing lip depth. |
| [Lida · expression adjustment](https://github.com/Lida-V/3DCharaMakeSkills-Lida/blob/main/skills/lida-avatar-workflow/references/en/expression-adjustment.md) | Guide | Test a blink while crossing between neighboring correction angles. |
| [Lida · automation](https://github.com/Lida-V/3DCharaMakeSkills-Lida/blob/main/skills/lida-avatar-workflow/references/en/automated-checks.md) | Guide | Save the failure frame and its two neighbors beside the check result. |
| [Ignat · shape versus texture](https://x.com/ignattoo/status/2133351104792416732) | Sample | Freeze a profile before projecting face color. Look for a real nose, lip and chin boundary in the untextured view. |
| [Ignat · setup](https://x.com/ignattoo/status/2133351536549843444) | Creator | Five reference renders, height measurements, landmarks, depth and face projection were reported. Keep one more camera as a blind check. |
| [Ruutaq · passes 27 and 97](https://x.com/ruutaq/status/2133528608690086153) | Creator | Compare the same landmark at the same angle in both passes. The author reports 420 revisions. Save a checkpoint when an observable fault disappears. |
| [TY · Blender demonstration](https://x.com/dycwjb5992363/status/2133472721027916073) | Lead | Check how the far eye and jaw share the contour in a turned pose. |
| [TY · quality checks](https://github.com/ycwdjb599-hub/anime-character-studio/blob/main/skills/anime-character-studio/references/quality.md) | Guide | Write one failing view and one view to protect before editing the mesh. |
| [TY · Anime Character Studio](https://github.com/ycwdjb599-hub/anime-character-studio) | Project | Use the view checklist to audit a new character rather than copying face-specific corrections. |
| [Trimesh · plane sections](https://trimesh.org/section.html) | Reference | Compare both meshes in the same rest coordinates. Preserve gaps where the skin is open. See the 66-section jaw study in the production records. |
| [Open3D · surface distance queries](https://www.open3d.org/docs/release/tutorial/geometry/distance_queries.html) | Reference | With an independent 3D reference, check surface distances after registration. A second render of the same candidate cannot establish ground truth. |

### Would the jaw correction survive another camera angle?

This is a proposed lab test for an existing anime head. It needs an independent reference turn. Rendering the same VRM twice can reveal a regression, but it cannot tell you which view resembles the intended character.

1. **Reserve the test views.** For example, fit the front, both 45° views and both profiles. Keep ±30° and ±60° out of the fit. If you only have a front drawing, mark the missing views as unknown.
2. **Check registration.** Freeze the expression and hide the hair on both heads where possible. Pair each source frame with its soft mask at the same resolution and crop. Draw the 50% contour back on the source. A shifted edge at both the skull and neck is a reason to check alignment before moving vertices.
3. **Separate silhouette from depth.** Match the camera for each view and reuse it for both candidates. Trace the cheek and chin in image space. Compare jaw widths at fixed heights in mesh space. Record the nose tip, lid corners and mouth separately. A silhouette can match while the eye socket is too shallow.
4. **Try one local edit.** Preserve vertex order and the current rig. Reduce the influence of a view when the reference changes identity or a lock of hair hides the cheek. Save the reason. Check the edited region for a new kink in adjacent sections.
5. **Score the held-out views.** For the lower jaw, give `outline.py` the same visible image columns for reference, baseline and candidate. Save the median pixel error and every worse frame. Inspect those angles and their neighbors during a blink and a spoken vowel. Reject a prettier front view if it introduces a visible pop in the turn.

Try the scoring step from the repository root with `python skills/anime-avatar-transfer/scripts/outline.py --demo`. In this synthetic example the median error drops from 2 px to 1 px, yet frame 3 gets worse. That is the frame to inspect first. For a real turn, use `--csv` with columns `frame,x,reference,baseline,candidate`. The last three values are lower-edge y coordinates in pixels. Use the same set of columns across frames within each comparison.

## Face Lab from toyxyz and the exported head

When the eyes look right on a face study, check the full character before tuning expressions. The two example files below carry different controls.

| Source | Evidence | What to look for |
| --- | --- | --- |
| [toyxyz · modeling notes](https://x.com/toyxyz3/status/2138197822147297465) | Creator | Links the Anime Character AI Guide to a character modeling demonstration. |
| [Cube to Card Bunny](https://x.com/toyxyz3/status/2137095017416331304) | Sample | The opening starts with a cube. Around five seconds the wireframe shows the loops around the shoulders, torso and upper legs with the arms angled down. Inspect those loops again under load on a real rig. |
| [toyxyz · base body first](https://x.com/toyxyz3/status/2137095019941208493) | Creator | The author describes giving the model topology guidance and asking for the underlying body first. |
| [Anime Character AI Guide](https://github.com/toyxyz/Anime-Character-AI-Guide) | Project | Fit the face and body, then refine the silhouette before adding clothing and hair. The repository distinguishes its software license from the terms for presets and meshes. |
| [Forearm and hand construction](https://github.com/toyxyz/Anime-Character-AI-Guide/blob/22ed72c23f65a1c6ffe12110f6e3625a2ecdfd8e/Guide.md) | Guide | When lowering an arm, distribute twist along the forearm. Check that the wrist transition preserves the spacing between fingers, with the glove hidden. |
| [Joining the head and body](https://github.com/toyxyz/Anime-Character-AI-Guide/blob/22ed72c23f65a1c6ffe12110f6e3625a2ecdfd8e/Face_Lab/Wrap/README.md) | Guide | Follow the shared neck ring from 12 to 24 edges after subdivision. Check the jaw and nape from both sides. Remeasure eyelid and mouth contours after smoothing. |
| [Face controls](https://github.com/toyxyz/Anime-Character-AI-Guide/blob/22ed72c23f65a1c6ffe12110f6e3625a2ecdfd8e/Face_Lab/Model/Face_Sliders.glb) | Measured | Ten morph targets have nonzero position offsets. Only one is named Blink. Check independent left and right control before planning a wink. |
| [Fitted body](https://github.com/toyxyz/Anime-Character-AI-Guide/blob/22ed72c23f65a1c6ffe12110f6e3625a2ecdfd8e/Face_Lab/Wrap/Body_Fitted.glb) | Measured | The 13 meshes include separate left and right eye whites, irises, pupils, highlights, lashes and brows. This example has zero skins, animation clips or morph targets. |
| [Blink and mouth export](https://github.com/toyxyz/Anime-Character-AI-Guide/blob/22ed72c23f65a1c6ffe12110f6e3625a2ecdfd8e/Face_Lab/Engine/export.js) | Code | Inspect how the exporter adjusts the depth of overlapping strokes during a blink when other shapes are active. Test blink with the cheek raised as well as in neutral. |
| [Mouth fold test](https://github.com/toyxyz/Anime-Character-AI-Guide/blob/22ed72c23f65a1c6ffe12110f6e3625a2ecdfd8e/Face_Lab/Engine/check_morph.cjs) | Code | For a linear mouth morph, the signed area of a projected triangle varies quadratically. Check the endpoints and any interior minimum for a fold. Check depth separately in profile. |

**File check at `22ed72c`.** We compared local POSITION arrays in primitive order. All 19,266 position entries in the slider file at neutral matched [Face.glb](https://github.com/toyxyz/Anime-Character-AI-Guide/blob/22ed72c23f65a1c6ffe12110f6e3625a2ecdfd8e/Face_Lab/Model/Face.glb) exactly. Counting offsets longer than 0.000001 model units, Blink moved 4,622 entries across skin, eye whites and liner. The iris, pupil and highlight entries stayed still. Mouth_Open moved 5,265 entries. These counts describe stored offsets. Test lid closure and tooth visibility in the target renderer.

**Keep the same face for a mouth comparison.** The [open-mouth example](https://github.com/toyxyz/Anime-Character-AI-Guide/blob/22ed72c23f65a1c6ffe12110f6e3625a2ecdfd8e/Face_Lab/Model/Mouth_Open.json) changes the jaw, eye spacing and mouth width relative to the [neutral settings](https://github.com/toyxyz/Anime-Character-AI-Guide/blob/22ed72c23f65a1c6ffe12110f6e3625a2ecdfd8e/Face_Lab/Model/Face.json). To isolate motion, vary only Mouth_Open on the slider file. Recheck the same control on the joined character after export.

## Can a Face Lab blink transfer to a joined body?

A new fit can change the mesh layout. Before subtracting two poses to build an expression, compare the named parts, vertex order and triangle connections. Equal vertex counts alone missed a change in both eye whites.

| Source | Evidence | What to look for |
| --- | --- | --- |
| [Face Lab · joined export](https://github.com/toyxyz/Anime-Character-AI-Guide/blob/22ed72c23f65a1c6ffe12110f6e3625a2ecdfd8e/Face_Lab/Wrap/fit.cjs) | Tested | At revision `22ed72c`, call `fit(input, 'final')`, then `glb(connect(result))`. Read the GLB back. Each call produced one static fit. |
| [Temple loop selection](https://github.com/toyxyz/Anime-Character-AI-Guide/blob/22ed72c23f65a1c6ffe12110f6e3625a2ecdfd8e/Face_Lab/Wrap/wrap.js#L403-L415) | Tested | The fitter uses space around the eye to decide whether to remove a pair of rows. For expression work, make that decision once on the neutral head. |
| [Eye white triangulation](https://github.com/toyxyz/Anime-Character-AI-Guide/blob/22ed72c23f65a1c6ffe12110f6e3625a2ecdfd8e/Face_Lab/Wrap/wrap.js#L1572-L1621) | Tested | The stitching between the eye opening and the inner surface depends on distances along the rim. Keep the neutral connections while moving the points. |
| [Oral parts and eye layers](https://github.com/toyxyz/Anime-Character-AI-Guide/blob/22ed72c23f65a1c6ffe12110f6e3625a2ecdfd8e/Face_Lab/Wrap/wrap.js#L1673-L1699) | Tested | Opening the mouth adds upper teeth, lower teeth and tongue meshes. Keep them in the neutral asset if they need to animate. |

**Stock export.** Using the supplied `Model/Face.json` with default body settings, we varied only `blink` and `mouthGap`. Moving from (0, 0) to (0.98, 0) changed the connected skin from 15,124 to 15,204 vertices. Each eye white stayed at 709 vertices but its index buffer changed. Moving from (0, 0) to (0, 0.16) took the part count from 13 to 16. Neither operation created animation tracks or morph targets.

**Temporary experiment.** In a separate copy we kept the neutral temple choice (`reduce = true` for this example), reused each eye’s neutral `station` values only for stitching and retained both dental meshes and the tongue at zero opening. We fit neutral first. All 13 exports had the same 16 named parts, vertex counts and per-part triangle index buffers. These checks establish structural compatibility for this example. They leave the anatomical correspondence and visual quality to be checked.

**Does a halfway shape help?** We compared linear interpolation with an independent fit at the same parameter. The table gives the largest distance between corresponding vertices in mm. A 100% blink means 0.98 and a 100% mouth opening means 0.16. The extra shape is at 50% on each separate control.

| Part and sample | Endpoints only | With halfway shape |
| --- | ---: | ---: |
| Right lashes at 25% blink | 2.54 | 0.76 |
| Right lashes at 75% blink | 4.17 | 2.77 |
| Connected skin at 75% blink | 3.14 | 3.52 |
| Connected skin at 75% mouth opening | 0.83 | 0.22 |
| Tongue at 75% mouth opening | 1.22 | 0.09 |

The 13 fits covered neutral, full blink and full opening together, each control separately at 25%, 50%, 75% and 100%, plus blink values 0.637, 0.8 and 0.882. Adding a second blink shape at 0.8 improved peak skin error at 0.735 from 3.52 to 2.43 mm and worsened it at 0.882 from 5.99 to 6.39 mm. Inspect the closing lid and lashes from the side before adopting that shape. These measurements describe agreement with the fitter. We did not judge rendered motion or transfer weights to a production rig.

## Building an anime face from drawings and surface normals

Can you change the shape of the cheek, or only how the light falls on it? The distinction matters most in profile. A normal describes the direction a surface faces. To recover a surface from those directions you also need a camera model, boundaries and a way to handle conflicting estimates.

| Source | Evidence | What to look for |
| --- | --- | --- |
| [Gamemangaanime · cel-shaded character](https://x.com/gamemangaanime/status/2135703201211146331) | Sample | At 0:05–0:14 the creator shows separate drawings and code tables for widths and depths at successive heights. At 0:17–0:23 a face normal map leads into a rotating head. The two-tone shading, outlines and hair highlights come later at 0:26–0:29. At 0:32–0:35 watch the separate hair and costume bones and expression controls. |
| [Creator’s reply on working with an assistant](https://x.com/gamemangaanime/status/2135770280677331203) | Creator | The author emphasizes explicit math and mentions prior work in the repository. The reported 45 minutes describes one attempt. The exact reconstruction code and a controlled model comparison remain unverified. |
| [Quéau and colleagues · normal integration](https://arxiv.org/abs/1709.05940) | Survey | Check how the assumed projection changes the relationship between normals and depth. A front view leaves the far side of the head unknown. |
| [Quéau, Durou and Aujol · depth discontinuities](https://arxiv.org/abs/1709.05965) | Paper | Treat abrupt changes in depth separately. An eyelash, a fringe and the skin behind them can touch in the image while sitting at different depths. |
| [Khronos · glTF 2.0 normal textures](https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html) | Specification | The material expects linear RGB normals in tangent space, relative to the mesh surface. Establish the generated map’s axes and coordinate space before using it. A camera-space estimate cannot go directly into this slot. |

**Try one cheek first.** Match scale and eye height in the front and profile drawings. Trace the cheek and jaw with the hair hidden. Fit a copy of the head using those sections, using the normal estimate only on visible skin. Preserve the eyelid and mouth controls. Compare the original, a shading-only change and the edited geometry at a three-quarter angle kept out of the fit. Check the unlit outline first, then move the key light and replay a blink and a smile. If only the shadow changes, the profile still needs work.

## Sakuya from reference turn to exported dance

Where does the model drift from the drawing during a turn? Which movements survive when you take the character out of the creator’s viewer?

| Source | Evidence | What to look for |
| --- | --- | --- |
| [IHayato · Sakuya comparison](https://x.com/IHayato/status/2135910145607737441) | Sample | At 0:15 the reference views are labeled 20°, 36°, 52°, 60° and 84°. At 0:17–0:25 watch the red differences around the fringe, cheek and nape. At 0:30–0:32 compare the smile and pout. At 0:35–0:40 the joint overlay shows a separate motion comparison. The clip leaves the fitting algorithm open. |
| [Luna Occulta · character library](https://vibe.co.jp/luna-occulta/fanworks/models) | Reference | Select 咲耶 and expand the specifications. The publisher distinguishes motion stored in Flow_ clips from extra actions and costume adjustments supplied by the viewer. |
| [Sakuya · lightweight viewer](https://vibe.co.jp/luna-occulta/media/models/sakuya-20261218/?quality=low) | Reference | The controls offer fixed views and separate framing for the face, collar and shoulders. Use the same framing for each revision. |
| [Sakuya · lightweight GLB, 20261218](https://kura.vibe.co.jp/model3d/sakuya_20261218_low_f9fe282c.glb) | Measured | The file has 92 skin joints and 20 clips. In Flow_Dance the ponytail, side locks, ribbons and hem have their own rotation tracks. See the measurement below. |
| [Luna Occulta · MCP guide](https://vibe.co.jp/luna-occulta/fanworks/mcp) | Guide | The documented list_assets and get_asset tools retrieve existing assets in several resolutions. The guide does not document a tool that fits your drawing to a mesh. |

**Read the red areas carefully.** At 0:20 the fringe hides much of the profile. By 0:23 the eye is visible and differences remain behind the ear. Repeat the comparison with the hair hidden before sculpting the cheek. Keep one intermediate angle out of the adjustments and check it again with the hair restored.

**Check the exported motion.** We inspected the lightweight file’s animation data independently of the viewer. In `Flow_Dance`, 5 ponytail, 6 side lock, 8 ribbon and 2 hem joints share 33 samples from 0 to 1 second. For each joint, normalize the local rotation quaternions and compare each key to the first with `2 × acos(min(1, abs(dot(q0, qi))))`. Converted to degrees, the largest deviation per joint ranged from 0.86° to 8.12°. All 21 final rotations matched their first keys exactly.

**Check the loop boundary.** The pose repeats, but the speed can change. On `Hair_Side_NegX_01` the last step into the loop boundary covers 0.042° and the first step out covers 0.171°. Both take 1/32 second. Check the rendered tips across the seam before judging whether that change is visible. To test live physics separately, interrupt the dance with a different pose and watch the tips settle against the shoulders.

## A VRoid turntable and a facial performance

Use both views of the same build to isolate a problem. A haircut can hold its shape through a full rotation and still cover an eye when the actor dips their head.

| Source | Evidence | What to look for |
| --- | --- | --- |
| [TornHamstring · Lilac Bob](https://x.com/TornHamstrings/status/2135020082426490919) | Sample | The 16-second turntable pairs a head close-up with a full-body view. Compare the two profiles around 4.7 and 10 seconds, then check the back of the bob and the bag strap around 7.3 seconds against the design sheet. The arms barely move, so shoulder deformation remains untested. |
| [Studio Yebisu · head turn and blink](https://x.com/studio_yebisu/status/2135221481101807632) | Sample | Watch the far eye narrow as the face turns and the pale lock crosses the cheek. Around 4.4 seconds the eyes close as the chin dips. Step through the reopening to check the lash line against the lids. The clip stops short of a full profile. |

TornHamstring says they supplied a VRoid base and asked the AI to work part by part. They speculate that persistent mode helped. There is no comparison run. Studio Yebisu reports a week of Blender experience and credits an AI agent. The clip leaves the base mesh, facial rig and rendering method unspecified.

**Try this on an existing actor.** Save a neutral orbit with a synchronized face crop. Then lock the camera, turn the head both ways, dip the chin, blink and return to neutral. Compare frames at matching angles. If a gap appears in both passes, inspect the underlying shape and hair placement. If it appears only in motion, replay the same pose with hair physics paused, then isolate the neck weights and facial controls. Recheck the original angles after each change.

## Testing a facial control on an existing VRM

**Test what the camera sees when two controls run together.** A closed mouth at rest conceals a broken lip closure. Hold the jaw open, add the closure control, and compare the lip edges from the same camera. Keep the chin lowered as the lips meet.

| Source | Evidence | What to look for |
| --- | --- | --- |
| [HOS Giken · FacialForge demo](https://x.com/hos_giken/status/2134619838614003944) | Sample | At 0:44–0:50 compare the Blender preview with the five reference views. Check whether the mouth corners hold their shape as the head turns. |
| [FacialForge · Blender and Codex](https://github.com/hossan-tk9004/FacialForge) | Project | The v0.36.0 beta uses MetaHuman expressions and neutral views of the target character to prepare reference images. Review them before sculpting individual shape keys. |
| [FacialForge · pose definitions](https://github.com/hossan-tk9004/FacialForge/blob/40f8a97a4dcffc382dc39b9c3b153385aed8de54/ue_capture.py) | Source code | The 52 channel names, neutral pose and combined jaw and lip pose are separate. Check the names against the exported player. |
| [FacialForge · lip closure calculation](https://github.com/hossan-tk9004/FacialForge/blob/40f8a97a4dcffc382dc39b9c3b153385aed8de54/shape_revisions.py#L235-L270) | Source code | Check which objects receive the closure shape. The calculation uses the basis plus the combined pose minus the open jaw. |
| [FacialForge · sculpt and review](https://github.com/hossan-tk9004/FacialForge/blob/40f8a97a4dcffc382dc39b9c3b153385aed8de54/README/UserGuide.md) | Project documentation | Inspect the front, both 45° views and both profiles. The tool derives `mouthClose` from `jawOpen` and a pose with the jaw lowered and lips together. |
| [pillo916 · expression and hair studies](https://x.com/aigamedev916/status/2134577699754737746) | Sample | Image 2 separates lids, brows and combined poses. Image 3 compares the front with two 42° views. The author proposes shaping the front hair first on the next attempt. Save both side views to catch regressions. |

### Five-view expression check on two finished actors

**Local test, 20 December 2026.** We used the channel list at revision `40f8a97` to exercise the existing SixLayer exports in Three VRM with Three.js r170. We did not run the FacialForge sculpting agent. Both players exposed 52 of 52 names once we capitalized the first letter, such as `JawOpen`. Direct lookups with the source spelling returned zero matches on both files.

We reset the expression weights between poses, drove each channel alone at one and rendered 640 × 640 orthographic views at 0°, ±45° and ±90°. We counted a pixel when any RGB channel changed by more than 4/255 relative to neutral. All five neutral views returned to baseline after the sweep on each actor.

| Actor | Controls changing any front pixels | Controls changing any pixels across five views | Front pixels changed by adding closure at half / full jaw |
| --- | ---: | ---: | ---: |
| Hikari SixLayer 01 | 40/52 | 51/52 | 0 / 0 |
| Hinata SixLayer 02 | 52/52 | 52/52 | 671 / 986 |

For the last column we compared an open jaw with the same jaw plus `MouthClose`, both weights set to 0.5 or both set to 1. Hikari showed zero additional pixels above threshold at every angle. Her `JawOpen` drives a separate speech mesh as well as the face. Her `MouthClose` only targets the face. Hinata’s lips moved but still left a visible gap at full weight. Pixel counts detect change. Inspect the silhouette and lip contact separately.

### Closing the lips while the jaw stays down

**Follow-up on a Hikari copy, 20 December 2026.** In Blender 5.2 we supplied an open pose and a second pose with the same jaw drop and the lips together. We ran FacialForge’s `derive_mouth_close` on the visible speech surfaces. The add-on calculates the difference between those poses. We authored the shapes, repaired the joins and built the interior separately. Hinata was a comparison only.

Start by finding what actually draws the mouth. In this export, strips of colored triangles spanned an opening in the face. Moving the older teeth behind them had no visible effect. We tested two copies. One kept the illustrated surface. The other replaced the interior strips with a recessed cavity, an upper tooth row and a tongue. The second copy showed dark marks on the cheek until we moved the cavity floor back and changed how the triangles met at the corners.

* **Check the border in motion.** Match the face’s boundary vertices, skin weights and expression offsets. We joined 80 samples to 44 original boundary vertices and carried eight eye and cheek offsets across the seam. The face edge, ink edge and mouth corners matched in 622 sampled states per export. The samples included isolated controls and 231 jaw and closure pairs with other facial controls active.
* **Test the actual lip contact.** Across 101 matching jaw and closure values, the largest coordinate gap between the opposed lip samples was under 0.001 mm. The chin stayed 6.22 mm below rest at full closure. In all five views the combined pose and the paired controls produced the same image within the 4/255 threshold.
* **Check for folds separately.** Matching edges still allowed a fold under the nose on “oo.” After adjusting the inner skin rings, Blender found no nonshared triangle crossings in 82 selected poses of the deeper copy or at any of the 600 sampled frames of the ten-second animation. We checked the speech skin against itself and the other four surfaces, the lip ink against teeth and tongue, and teeth against tongue. We excluded triangle pairs sharing a vertex position. A small step in the lower chin outline remained near profile.
* **Limit the correction in the player.** On this rig use `0 ≤ MouthClose ≤ JawOpen ≤ 1`. Excess closure can turn the lips inside out. For manual posing, use the combined `JawOpenLipsTogether` slider alone. Test the mix again with the actual speech driver. These were scripted poses and a silent vowel sequence. Live tracking and speech timing remain untested.

## Eye layers and gaze during a head turn

When the white of an eye appears to slide, isolate three things first. Where did the iris move? Did the eyelid change the visible opening? Did the white itself deform? A screenshot alone can make all three look alike.

| Source | Evidence | What to look for |
| --- | --- | --- |
| [폼폼 · six-layer Blender eye](https://x.com/opg_092/status/2134199579554017649) | Sample | Pause at 0:11 for the exploded mesh. The white, iris with pupil, lid shadow, highlights, lashes and eyelid crease are separate. The diagram assigns 1,408 of 2,564 triangles to the lashes. At 0:32 compare the highlight depth with the iris. Check the assembled face at 0:42. Test eye bones and `lookLeft` separately when adapting this design. |
| [Ibushi Maru · one illustration in parts](https://x.com/ibushi_maru/status/2134140573712003493) | Creator | The author describes using Astra to animate separated artwork with code. Compare the two eyes as the face turns, especially where the far lashes meet the outline. |
| [Face Gaze · interactive view](https://face-gaze.ibushimaru.chatgpt.site/) | Sample | In version 1.1, dragging up and right changed the cheek outline, exposed one ear and narrowed the far eye. Reset, then try moving the gaze separately. This illustrates the projection a viewer sees. It does not establish how the back of a head is built. |
| [Sayaka · StandRig update](https://x.com/sayaka_aiart/status/2134176030479012276) | Creator | The author identifies the second clip with the wide turn as Live2D. Use the first clip for the StandRig comparison. The reported Rust speedup needs a matched workload before it can inform a performance budget. |
| [StandRig · layered artwork and pose grid](https://github.com/sayaka-aiart/StandRig/blob/159639bb3e1584e3bcf1d26c1c9792ee52514d46/README.en.md) | Project | A generic 3D head guides 25 editable 2D poses over ±40° yaw and ±30° pitch. Start with separated PSD layers. Check the projected head beside the resulting art meshes at the same angle. |
| [StandRig · side hair and missing artwork](https://github.com/sayaka-aiart/StandRig/blob/159639bb3e1584e3bcf1d26c1c9792ee52514d46/docs/HEAD-XY.md#L54-L58) | Guide | Preserve the near lock’s width over the ear. Adjust the far lock toward the cheek below eye level. Watch for a dent at the temple or a tip crossing the mouth. The guide warns at line 103 that a turn can expose missing paint. |
| [StandRig · what survives the IK step](https://github.com/sayaka-aiart/StandRig/blob/159639bb3e1584e3bcf1d26c1c9792ee52514d46/docs/GEOMETRY.md#L195) | Guide | In this projection workflow the skeleton and IK generate candidate keys. Playback uses the saved mesh keys and optional draw order and color keys. Keep the authoring request if the pose will need solving again. A low average projection error can still hide one wrong eyelid. |

### Check eyelid closure with the lashes hidden

A closed eye can look convincing while a thin strip of iris remains visible under the lashes. Use the eyelid landmarks to transfer the motion, then inspect the exported mesh without the parts that usually conceal the seam.

| Source | Evidence | What to look for |
| --- | --- | --- |
| [Daichi · four panels comparing VRM eye workflows](https://x.com/LxGtUGtlRSh8yXW/status/2134108119794143248) | Lead | Panel two contrasts a fitted deformation mask with separate eye structures. The post labels the illustrations as AI-generated. Treat the proposed speed and quality rankings as hypotheses until both methods have been tested on the same head. |
| [Charakuru 2.0 · eyelid transfer](https://github.com/nanocle/Charakuru/blob/v2.0.0/docs/expression-authoring.ja.md) | Guide | Fit eight points at the corners and along both lids to a skin mask. Specify which pieces follow the transfer. Check standard and smiling closures separately, including winks. |
| [Lida · eyelid contact and rendering](https://github.com/Lida-V/3DCharaMakeSkills-Lida/blob/main/skills/lida-avatar-workflow/references/en/eye-modeling.md#check-eyelid-contact-and-rendering) | Guide | Compare matching frames with and without lash geometry. Identify the lids, socket wall, iris and white separately. Look for penetration as well as gaps at intermediate closure. |
| [VRM 1.0 · expression bindings](https://github.com/vrm-c/vrm-specification/blob/master/specification/VRMC_vrm-1.0/expressions.md) | Reference | Check which targets the player drives and how the blink override interacts with emotions. A working expression name alone tells you little about surface contact. |
| [Lida · Studio follow-up](https://x.com/LidaMidorin/status/2134117632957919259) | Creator | Lida points to the separate Studio application in a reply. Distinguish that software from the workflow documentation when comparing tools. |

**Local test, 19 December 2026.** We reopened two VRM exports in Three VRM. For each one, we combined three head angles (−46°, 0°, +46°) with nine gaze directions. With both eyes closed, we rendered the same pose before and after hiding the iris, reflections and white one at a time. We counted pixels whose largest RGB channel difference exceeded 12 on an 8-bit scale at 884 × 296. We repeated the test with lashes and creases hidden. First check that each part makes a measurable difference in an open eye.

| Closed-eye test | Visible lashes | Hidden lashes and creases |
| --- | ---: | ---: |
| First rig | 0 of 27 | 0 of 27 |
| Second rig, original blink | 0 of 27 | 6 of 27 |
| Second rig, corrected blink | 0 of 27 | 0 of 27 |

The counts are poses with a visible contribution from a hidden eye component. On the second rig we fitted a curve to the closed lower lid and adjusted the upper fold in the blink targets by up to 0.32 mm. The neutral front render matched exactly. A second 1,552 × 406 check covered horizontal gaze at seven angles through ±60° and both winks. Count only the closed side during a wink. The displacement is specific to this mesh. A clean visibility test can still miss triangles crossing inside the lid, so check mesh contact separately.

### Test the gaze driver before rebuilding the eye

**Local measurement, 19 December 2026.** We checked three loaded VRMs outside episode playback. With the head fixed and automatic tracking off, we compared two independent inputs against neutral. First set both normalized eye bones to +0.21 radians around local Y. Reset, then set only `lookLeft` to 1. After each update, transform skinned vertices into the raw head bone’s local frame. Count vertices whose displacement exceeds 0.01 mm. Restore neutral and verify the initial positions return.

| Rig | Eye-white vertices moved by bone rotation | Eye-white vertices moved by `lookLeft` |
| --- | --- | --- |
| Hikari Cel 09 | 0 of 290 | 89 of 290 |
| Hinata 04B | 0 of 546 | 0 of 546 |
| Vera | 0 of 546 | 0 of 546 |

Both inputs moved all 722 sampled Hikari iris vertices. On that rig, `lookLeft` also moved 858 of 1,351 lash vertices. An artist may move the rim and lashes together to shape the opening. Inspect the central white and rim separately before removing a binding. These counts describe geometry only. A texture offset or occlusion can change the image without moving a vertex.

**Next check.** Hold the gaze target fixed, turn the head in both directions and blink halfway through each turn. Repeat with a flat material. Track the two lid corners, pupil center and lash edge. Check whether the lid shadow and highlight disappear under the closing lid. If a bone and an expression both drive the iris, test each alone before enabling them together.

## When a smile already moves the eyelids

Watch the wink with the hair on, then inspect the underlying profile in the earlier turntable. The creator credits Blender, a homemade tool, Claude Opus 5.6 and GPT-6.3 Astra. The clips show the result. They leave the construction method, tracking input and VRChat playback unverified.

| Source | Evidence | What to look for |
| --- | --- | --- |
| [Zannenin · finished head and expressions](https://x.com/Vtuber7144/status/2137321491888996686) | Sample | At 3.85 s one lid closes while the other eye and the smile stay open. At 8.75 s the open mouth breaks the profile outline and a tooth stays visible. At 8.90 s the near lid closes during the turn. |
| [Zannenin · earlier comparison without hair](https://x.com/Vtuber7144/status/2137183061737664582) | Sample | The left panel is labeled as a supplied video and the right as the current 3D model. Pause near 2 and 6 s to compare the eye, nose tip, lip and chin from opposite sides. The panels alone cannot isolate a shader change from a mesh change. |
| [Stream World · local and public versions](https://github.com/zanneninsan/CharactorCameoPJ/blob/2c76387351205c4f4e7101f7f8d03f5cf2afa10e/apps/zannenin-stream-world/README.md#L104-L113) | Project documentation | This separate project has a downloadable codebase. The public demo loops a script with a reduced VRM. Its local controls include tracking. We could not establish that this player drove the new clip. |
| [Stream World · webcam mapping](https://github.com/zanneninsan/CharactorCameoPJ/blob/2c76387351205c4f4e7101f7f8d03f5cf2afa10e/apps/zannenin-stream-world/public/js/facetrack.js#L94-L128) | Source inspection | The input stage smooths head angles and passes independent blink values, a smile and five vowel weights onward. Check the later player stage before attributing lag to the tracker. |
| [Stream World · expression mixer](https://github.com/zanneninsan/CharactorCameoPJ/blob/2c76387351205c4f4e7101f7f8d03f5cf2afa10e/apps/zannenin-stream-world/public/js/avatar.js#L222-L312) | Source inspection | The player smooths emotion and vowel weights separately. It scales each blink by `1 − 0.7 × happy` because the smile already narrows the eyes. Test this assumption on the receiving face. |

### How much blink does a smile contribute?

We read the VRM 1.0 expression bindings in two Master 02 exports. For each eye, let **B** be the position changes from its full unilateral blink and **H** those from full `happy`, summing each preset’s weighted morph targets on the named mesh. Keep vertices where **B** moves more than 0.1 mm in mesh space. Flatten those XYZ vectors and compute `dot(H, B) / dot(B, B)`. A coefficient of 1 means the smile contributes a full blink’s worth of motion along that direction. Other movements can still differ.

| Actor and mesh | Vertices, left / right | Smile alone, left / right | Smile plus 0.30 blink, left / right |
| --- | ---: | ---: | ---: |
| Hikari Master 02 · Face | 1,166 / 1,170 | 0.820 / 0.818 | 1.120 / 1.118 |
| Hinata Master 02 · Head | 2,863 / 2,169 | 0.117 / 0.120 | 0.417 / 0.420 |

The last column simulates a full wink at full happiness using the published multiplier. We evaluated raw mesh deltas and excluded separate decoration meshes. Neither actor’s `happy` preset overrides blink. The coefficients measure movement along the blink shape, not the fraction of iris covered. We did not run the creator’s tracker or change either rig.

For a visual check, hold the camera and smile fixed. Test each eye alone and both together. Hide the lashes to check the gap between the lids, then restore them and turn to profile. Tune the blend per actor against a visible seam, iris exposure or lid overlap. Keep the open eye in view during a wink.

## Painted parts, hair and movement

Use one turned blink to test the hair, cheek and lid together before making an entire cast.

| Source | Evidence | What to look for |
| --- | --- | --- |
| [Dextune · split a drawing](https://x.com/dextune/status/2133426968519475562) | Creator | The linked tool describes 38 RGBA parts. Inspect underpaint at cheek, neck and shoulder seams. Check mask order again after import. |
| [NanoLive2D Studio · guide](https://github.com/Return7-T/nano-live2d-studio/blob/main/README.en.md) | Guide | Check the deliverable type and editable layers before planning a route from the PSD or runtime ZIP into your rig. |
| [Eta1ia · HairDeck example](https://x.com/eta1ia/status/2133532131313995939) | Lead | Try the side locks on a duplicate head. Preserve the painted fringe while testing clearance at temple, crown and collar. |
| [HairDeck · model card](https://huggingface.co/hyz317/HairDeck) | Reference | Inspect hair strips, colors and spring chains as separate outputs. Compare both sides of an asymmetric part. |
| [HairDeck · code](https://github.com/hyz317/HairDeck) | Project | The documented avatar route uses a supplied body and VRM 0.x. For a VRM 1.0 actor, verify the hair weights and secondary motion after transfer. |
| [Adnyer · Tripo hair, tip 17](https://x.com/SU_adnyer/status/2133872402484597062) | Creator | The artist describes rebuilding a bob from flat hair strips in Blender. The editor uses a lock ID stored on the vertices to pick a lock, recolor it and fade the color toward the roots. |
| [Original bob · front and turn](https://x.com/SU_adnyer/status/2133872402484597062/photo/1) | Sample | The artist reports five connected regions on this particular Tripo output, one front, three side and one back. Count connected regions before assuming a painted line marks a selectable strand. |
| [Color ID pass · front and back](https://x.com/SU_adnyer/status/2133872402484597062/photo/2) | Sample | The artist labels 110 rebuilt locks. The flat colors reveal overlaps and show where neighboring locks end. Use a temporary ID palette to check selection from the side and behind. |
| [Three picks and a group · root fade](https://x.com/SU_adnyer/status/2133872402484597062/photo/3) | Sample | The stills compare three selected locks with a group near the ears. The creator reports that colors survive VRM export. Reopen the file in a second viewer to verify color, then check editable IDs and spring weights separately. |
| [Asuna · wig patterns and Bézier locks](https://x.com/slot_asuna_ai/status/2133865060334543240) | Creator | The author reports that the Astra 6.3 build failed. Use the illustrated patterns to mark roots, tips and cross sections. Check the silhouette of one fitted lock from three angles before repeating the design. |
| [DEXTUNE · HairFlow-NPR](https://x.com/dextune/status/2133827102910845292) | Creator | The example targets solid hair meshes, including Tripo output. Look for strand direction across the existing shape. Check temple gaps separately in silhouette. |
| [HairFlow-NPR · Blender 5.1 overview](https://github.com/silkkk0812-ops/HairFlow-NPR) | Project | The project lists 20 presets and local reference color matching. Keep lighting and pose fixed when comparing either with the original paint. |
| [HairFlow-NPR · UV and material assignment](https://github.com/silkkk0812-ops/HairFlow-NPR/blob/365510dfb5c8fa775dac1b220bcb4fc6fa623983/hairflow_npr/engine.py#L116-L259) | Code | Use a single-user copy and a fresh UV name. Auto mode can reuse an existing UV layer. The material pass records the previous face material and smoothing before assigning its own. |
| [HairFlow-NPR · shared crown](https://github.com/silkkk0812-ops/HairFlow-NPR/blob/365510dfb5c8fa775dac1b220bcb4fc6fa623983/hairflow_npr/engine.py#L327-L333) | Code | The first material pass estimates the crown from the combined selection. Include the fringe, bob and side locks together. Check whether the highlight lines up across their seams. |
| [HairFlow-NPR · viewing angle](https://github.com/silkkk0812-ops/HairFlow-NPR/blob/365510dfb5c8fa775dac1b220bcb4fc6fa623983/hairflow_npr/shader.py#L334-L363) | Code | The rim changes with the viewing direction. For a VRM experiment, bake only fixed strand color into a copy of the original atlas. Recreate the rim in MToon and check it again as the camera moves. |
| [Lida · secondary motion](https://github.com/Lida-V/3DCharaMakeSkills-Lida/blob/main/skills/lida-avatar-workflow/references/en/secondary-motion.md) | Guide | Hold the skull still and test the fringe. Repeat after enabling the destination spring solver. |
| [Nagi · separate head and body sheets](https://x.com/ai_shacho_ceo/status/2133597146318565659) | Creator | Four views of the haired head and four of the outfit expose details hidden under the hair. Match the neck landmarks and scale when joining them in Blender. |
| [Nagi · dance timing](https://x.com/ai_shacho_ceo/status/2133543658523935063) | Sample | Watch the mouth corner during the wink. Replay the phrase with a still camera to distinguish character motion from framing. |

**Proposed hair test for a multi-part VRM.** In one inspected VRM, five hair meshes shared a single base-color texture and each used only `TEXCOORD_0`. A texture edit could therefore affect several pieces. Keep the original export for comparison. With the springs paused, orbit from the front through both profiles in flat silhouette first. A gap visible here needs a change to the shape or placement of a lock. Then repeat with shading in Blender and in the target viewer after export. Watch for a rim frozen in the texture or doubled by the viewer. Finally, restore the springs and check the same turn in motion. The HairFlow code review above covers the Blender side. This export test is still open.

## Tool-assisted production

These are starting points for an assistant working with an artist. Tool access, outputs and check results should be recorded separately.

| Source | Evidence | What to look for |
| --- | --- | --- |
| [Stefan · game and art tool directory](https://x.com/Stefan_3D_AI/status/2132073866931712415) | Lead | Start with one modeling or inspection task. The list mixes editors, integrations and collections with different dependencies. |
| [Theo · earlier discussion](https://x.com/theo/status/2132728018254930356) | Lead | Archived link from the research discussion. No modeling claim here depends on its content. |
| [Ziwen Xu · modeling workflow](https://x.com/ziwenxu_/status/2133468243016749331) | Lead | Try the workflow on a rigid prop with known dimensions before adapting it to a moving character. |
| [Z-stack · vehicle skill](https://github.com/duolahypercho/z-stack/blob/main/plugins/z-stack/skills/car/SKILL.md) | Guide | Plan aligned front, back and side views. Keep a three-quarter view for validation. |
| [Z-stack · game workshop](https://github.com/duolahypercho/z-stack/blob/main/plugins/z-stack/skills/car/references/game-workshop.md) | Guide | Inspect inner surfaces and pivots separately. Freeze UVs before baking from the high detail master. |
| [Tripo · H3.5](https://developers.tripo3d.ai/en/docs/h35-model) | Reference | The project prepared a multiview dry run. No output quality claim follows from a request template. |
| [Tripo · API pricing](https://developers.tripo3d.ai/en/pricing) | Reference | Confirm the relevant account, current quote and number of variants before running a paid batch. |
| [Blender Skills · tested revision](https://github.com/EL4CTEO/blender-skills/tree/164b01d081a3a45920402b527c0dddb4b02a3b14) | Field note | Camera framing was exercised on the actor. Clothing, hair and shader exercises used separate sample meshes. |
| [VRM Add-on for Blender · 4.10.5](https://github.com/saturday06/VRM-Addon-for-Blender/releases/tag/v4.10.5) | Field note | The camera study used Blender 5.2. Compare the actual evaluated shape keys against weighted expression bindings. |
| [Unity MCP · 10.3.0](https://github.com/CoplayDev/unity-mcp/releases/tag/v10.3.0) | Field note | The bridge was exercised in an isolated Unity 6000.2.6f2 project. Recheck the rig in the actual target project. |

## Tools from the two 3D roundups

The two lists share the Blender bridge. The suggestions below describe possible uses. Only the entries marked as field notes describe local experiments.

| Source | Evidence | What to look for |
| --- | --- | --- |
| [m4lka · 20 repositories](https://x.com/m4lkxx/status/2133447448286613669) | Sample | The links resolved at review. The montage gives no accuracy benchmark. Trimesh was used for jaw sections. |
| [Dumble · 17 repositories](https://x.com/Y0urDumble/status/2133611052323541323) | Sample | The links resolved at review. The footage alone does not identify the tool used for each shot. |
| [mcp-for-blender · m4lka and Dumble](https://github.com/ahujasid/mcp-for-blender) | Field note | The MCP for Blender 2.6.7 bridge was used for scene inspection. Keep a script that can repeat the check offline. |
| [FreeCAD · m4lka](https://github.com/FreeCAD/FreeCAD) | Lead | Mechanical drawings for set pieces. |
| [openscad · m4lka](https://github.com/openscad/openscad) | Lead | Parametric solids. |
| [cadquery · m4lka](https://github.com/CadQuery/cadquery) | Lead | Model a mic mount in Python. |
| [manifold · m4lka](https://github.com/elalish/manifold) | Lead | Boolean operations on solids. |
| [gaussian-splatting · m4lka](https://github.com/graphdeco-inria/gaussian-splatting) | Lead | Capture a real location. |
| [Hunyuan3D-2 · m4lka](https://github.com/Tencent-Hunyuan/Hunyuan3D-2) | Lead | Textured prop generation. |
| [TRELLIS · m4lka](https://github.com/microsoft/TRELLIS) | Lead | Image-based 3D drafts. |
| [nerfstudio · m4lka](https://github.com/nerfstudio-project/nerfstudio) | Lead | Reconstruct scenes from photographs. |
| [TripoSR · m4lka](https://github.com/VAST-AI-Research/TripoSR) | Lead | Rough prop from a photo. |
| [three.js · m4lka](https://github.com/mrdoob/three.js) | Lead | Custom browser stage. |
| [supersplat · m4lka](https://github.com/playcanvas/supersplat) | Lead | Inspect a reconstructed set. |
| [model-viewer · m4lka](https://github.com/google/model-viewer) | Lead | Quick GLB previews. |
| [gsplat · m4lka](https://github.com/nerfstudio-project/gsplat) | Lead | GPU splat rendering. |
| [lygia · m4lka](https://github.com/patriciogonzalezvivo/lygia) | Lead | WGSL material experiments. |
| [LivePortrait · m4lka](https://github.com/KlingAIResearch/LivePortrait) | Lead | Portrait animation reference. |
| [Open3D · m4lka](https://github.com/isl-org/Open3D) | Lead | Surface distances after alignment. |
| [meshlab · m4lka](https://github.com/cnr-isti-vclab/meshlab) | Lead | Inspect and clean meshes. |
| [InstantMesh · m4lka](https://github.com/TencentARC/InstantMesh) | Lead | Alternate views for prop drafts. |
| [trimesh · m4lka](https://github.com/mikedh/trimesh) | Field note | Cut matched horizontal sections of two unposed heads with the same world transform. |
| [unreal-mcp · Dumble](https://github.com/chongdashu/unreal-mcp) | Lead | Unreal scene controls. |
| [hyperframes · Dumble](https://github.com/heygen-com/hyperframes) | Lead | HTML video graphics. |
| [remotion · Dumble](https://github.com/remotion-dev/remotion) | Lead | React video graphics. |
| [FFmpeg · Dumble](https://github.com/FFmpeg/FFmpeg) | Lead | Encode and inspect takes. |
| [ToonCrafter · Dumble](https://github.com/Doubiiu/ToonCrafter) | Lead | Illustrated in-betweens. |
| [opentoonz · Dumble](https://github.com/opentoonz/opentoonz) | Lead | Draw and time 2D shots. |
| [rapier · Dumble](https://github.com/dimforge/rapier) | Lead | Rigid-body prop tests. |
| [Babylon.js · Dumble](https://github.com/BabylonJS/Babylon.js) | Lead | Browser 3D scenes. |
| [Depth-Anything-V2 · Dumble](https://github.com/DepthAnything/Depth-Anything-V2) | Lead | Estimate depth from a still. |
| [spark · Dumble](https://github.com/sparkjsdev/spark) | Lead | Display Gaussian splats. |
| [supervision · Dumble](https://github.com/roboflow/supervision) | Lead | Track detections in video. |
| [mediapipe · Dumble](https://github.com/google-ai-edge/mediapipe) | Lead | Face, hand and pose landmarks. |
| [godot-mcp · Dumble](https://github.com/Coding-Solo/godot-mcp) | Lead | Godot editor controls. |
| [material-maker · Dumble](https://github.com/RodZill4/material-maker) | Lead | Surface materials for sets. |
| [MMAudio · Dumble](https://github.com/hkchengrex/MMAudio) | Lead | Generate sound against a shot. |
| [ACE-Step · Dumble](https://github.com/ACE-Music/ACE-Step) | Lead | Music experiments. |

## Editors and production tools from Stefan’s list

These are the remaining 17 projects from the 20-tool directory. Search the preceding lists for the Blender bridge, three.js and Godot MCP. The repository links resolved at review. These exercises are suggestions.

| Source | Evidence | What to look for |
| --- | --- | --- |
| [Claude-Code-Game-Studios](https://github.com/Donchitos/Claude-Code-Game-Studios) | Lead | Separate the art brief, rig change and review. Give reviewers the protected pose. |
| [awesome-gamedev-agent-skills](https://github.com/gamedev-skills/awesome-gamedev-agent-skills) | Lead | Pick the skill for the actual editor. Start from a copy of the project. |
| [threejs-game-skills](https://github.com/majidmanzarpour/threejs-game-skills) | Lead | Try a small browser scene for testing camera direction and timing. |
| [blender-skills](https://github.com/EL4CTEO/blender-skills) | Lead | Inspect the camera and freeze a pose before changing the sculpt. See the pinned revision for the tested scripts. |
| [unity-mcp](https://github.com/CoplayDev/unity-mcp) | Lead | Use an isolated project to inspect imported materials and animations. |
| [godot](https://github.com/godotengine/godot) | Lead | Build a simple scene with one light and a known camera. |
| [phaser](https://github.com/phaserjs/phaser) | Lead | Test timing for a sprite-based dialogue scene. |
| [bevy](https://github.com/bevyengine/bevy) | Lead | Compare a custom shader against a fixed unlit reference in Rust. |
| [ComfyUI](https://github.com/Comfy-Org/ComfyUI) | Lead | Keep the generation graph and inputs with a new set of painted plates. |
| [TRELLIS.2](https://github.com/microsoft/TRELLIS.2) | Lead | Compare a rigid prop draft with a held-out view. Check the renderer and model terms separately. |
| [jsfxr](https://github.com/chr15m/jsfxr) | Lead | Generate a temporary cue to test visual timing. |
| [tiled](https://github.com/mapeditor/tiled) | Lead | Plan 2D blocking around chairs and props. |
| [ldtk](https://github.com/deepnight/ldtk) | Lead | Block scene entrances and character positions. |
| [ai-game-devtools](https://github.com/Yuan-ManX/ai-game-devtools) | Lead | Look for a specific missing operation before adding another tool. |
| [magictools](https://github.com/ellisonleao/magictools) | Lead | Find alternate exporters and verify their current support. |
| [3d-resources](https://github.com/devanshutak25/3d-resources) | Lead | Check each asset’s source and usage terms before including a prop. |
| [awesome-gamedev](https://github.com/Calinou/awesome-gamedev) | Lead | Cross-check software options for a portable sample scene. |

## Finding tools by task

| Source | Evidence | What to check |
| --- | --- | --- |
| [offsyntax · game development resources](https://x.com/offsyntax/status/2134386081701228681) | Directory | Look up the task first, then read a few relevant originals before picking a tool. |

The [searchable catalog](catalog.html) covers all 46 links in this collection. For hand motion, see the Handcraft measurements below under **Finger animation and prop contact**. TRELLIS.2 already appears in the modeling references. The other entries below are leads for specific questions. Check each asset’s terms and supported formats before bringing it into a production.

### Characters, sets and lighting

| Source | Evidence | Question to try |
| --- | --- | --- |
| [Humanoit](https://github.com/azakhary/humanoit) | Project | Compare eye motion in the editor and a GLB export. Check the exported hierarchy before assuming VRM compatibility. |
| [SkinTokens and TokenRig](https://github.com/VAST-AI-Research/SkinTokens) | Project | Try skeleton and weight prediction on a new mesh. Compare its elbow bend with the hand-weighted version. |
| [Mesh2Motion](https://mesh2motion.org) | Lead | Test one reach on two body shapes and measure wrist drift. |
| [AccuRIG](https://actorcore.reallusion.com/auto-rig) | Lead | Inspect thumb placement before accepting a generated hand skeleton. |
| [Mixamo](https://www.mixamo.com) | Lead | Track planted feet through a turn after retargeting. |
| [Poly Haven](https://polyhaven.com) | Lead | Reuse a single lighting environment for material comparisons. |
| [ambientCG](https://ambientcg.com) | Lead | Match texel scale on a table and a small prop in the same close-up. |
| [ToxSam · 3D asset registry](https://github.com/ToxSam/open-source-3D-assets) | Directory | Check the scale, origin and handle diameter of a candidate prop. |
| [Kenney](https://kenney.nl/assets) | Lead | Block out a room to check camera and actor clearance. |
| [Tidewater](https://github.com/dgreenheck/tidewater) | Lead | Study how overlapping rooftops separate the foreground and skyline. |
| [Clearwater](https://github.com/Aureliengmz/clearwater) | Lead | Inspect how shallow water reads near a character’s feet. |
| [Speedball GI](https://github.com/norio/speedball-gi) | Lead | Compare indirect light on the face with the same exposure and camera. |
| [Shadertoy](https://www.shadertoy.com) | Lead | The site presented a browser challenge during this review. Verify a specific shader before relying on it. |
| [Godot Shaders](https://godotshaders.com) | Directory | Check outlines on the far eyelash as the head turns. |
| [EmberGen · VDB examples](https://jangafx.com/software/embergen/download/free-vdb-animations) | Lead | Time smoke against the shot and check that it leaves the eyes readable. |
| [Effekseer](https://effekseer.github.io/en/) | Lead | Time a particle reaction to the frame of impact. |
| [Keijiro Takahashi](https://github.com/keijiro) | Directory | Check each graphics experiment’s render pipeline and Unity version. |
| [Three.js Playground](https://github.com/ryanfitzpatrickio/threejs-playground) | Lead | Isolate one rendering effect before adding the actor. |
| [Tokyo Platform](https://github.com/norio/tokyo-platform) | Lead | Study human scale and sightlines in a station environment. |
| [Bruno Simon · Folio 2025](https://github.com/brunosimon/folio-2025) | Lead | Trace camera follow behavior around obstacles. |
| [Godot demo projects](https://github.com/godotengine/godot-demo-projects) | Directory | Reproduce an import issue in a minimal scene. |

### Interaction, sound and inspection

| Source | Evidence | Question to try |
| --- | --- | --- |
| [Game UI Database](https://www.gameuidatabase.com) | Directory | Compare subtitle placement in dialogue and wide shots. |
| [Interface In Game](https://interfaceingame.com) | Directory | Inspect the transition into and out of dialogue. |
| [Game Accessibility Guidelines](https://gameaccessibilityguidelines.com) | Reference | Check speaker identification with sound muted. |
| [Game-icons.net](https://game-icons.net) | Lead | Test whether control icons read at phone size. |
| [Lospec](https://lospec.com) | Lead | Reduce a scene to a few colors and check silhouette contrast. |
| [Game Programming Patterns](https://gameprogrammingpatterns.com) | Reference | Trace which system owns an interaction when a gesture is interrupted. |
| [The Level Design Book](https://book.leveldesignbook.com) | Reference | Check how blocking guides the eye to a speaker. |
| [Red Blob Games](https://www.redblobgames.com) | Reference | Compare routes around chairs before solving the final seated pose. |
| [The Book of Shaders](https://thebookofshaders.com) | Reference | Experiment with the transition width of a cel shadow. |
| [Inigo Quilez](https://iquilezles.org) | Reference | Compare distance functions for simple prop shapes. |
| [Sonniss · GameAudioGDC](https://sonniss.com/gameaudiogdc/) | Directory | Audition short chair and fabric sounds against dialogue. |
| [Freesound](https://freesound.org) | Directory | Keep the creator, recording page and usage terms with each selected take. |
| [OpenGameArt](https://opengameart.org) | Directory | Trace individual credits before combining assets. |
| [ChipTone](https://sfbgames.itch.io/chiptone) | Lead | Prototype a short interface cue that leaves room for speech. |
| [Tiled](https://www.mapeditor.org) | Lead | Sketch a top-down plan for actor positions and camera lanes. |
| [LDtk](https://ldtk.io) | Lead | Separate set boundaries from interaction markers. |
| [TrenchBroom](https://trenchbroom.github.io) | Lead | Block out a stairwell and check overhead clearance. |
| [Blockbench](https://blockbench.net) | Lead | Make a simple stand-in prop with a known grip width. |
| [Material Maker](https://www.materialmaker.org) | Lead | Keep UVs fixed while comparing changes in fabric roughness. |
| [glTF Transform](https://gltf-transform.dev) | Lead | Compare extensions, morph targets and joint data before and after optimization. |
| [RenderDoc](https://renderdoc.org) | Lead | Inspect a draw call when an eyelash vanishes at a particular angle. |
| [Claude Game Pipeline](https://github.com/msveshnikov/claude-game-pipeline) | Lead | Check which generated artifacts are inspected before handoff. |
| [Awesome 3D Skills](https://github.com/zhuyansen/awesome-3d-skills) | Directory | Follow the original project link and verify its supported host versions. |

## Animation tools by task

Start with a shot that exposes the problem. For a stiff smile, keep the recording and camera fixed. Check the mouth timing, then inspect how far each corner moves and whether the lower lids and cheeks follow. Frame interpolation and restoration act on the rendered result. A reusable VRM needs the movement in its geometry and controls.

| Source | Evidence | What to look for |
| --- | --- | --- |
| [Elessar · 20 animation tools](https://x.com/elessarxi/status/2133847046826168372) | Creator | The author recommends starting with ToonCrafter, Anime.js and Real-ESRGAN. These cover drawn in-betweens, timing and restoration. The list supplies no controlled comparison of avatar performance. |

The entries below link to the projects. Suggestions are experiments. We checked the repositories and did not run a twenty-tool benchmark.

**Drawing and timing**

| Project | Evidence | Suggested check |
| --- | --- | --- |
| [OpenToonz](https://github.com/opentoonz/opentoonz) | Project | Draw a pair of eyelid extremes and check their timing in a short exposure sheet. |
| [Krita](https://github.com/KDE/krita) | Project | Paint the intended mouth corners over a problematic still for comparison with the rig. |
| [Pencil2D](https://github.com/pencil2d/pencil) | Project | Sketch a silent reaction in a few poses before committing to keyframes. |
| [Synfig](https://github.com/synfig/synfig) | Project | Try a vector brow arc with independently controlled endpoints. |
| [LibreSprite](https://github.com/LibreSprite/LibreSprite) | Project | Use for deliberate pixel-art expressions or sprite references. |

**Generated motion**

| Project | Evidence | Suggested check |
| --- | --- | --- |
| [ToonCrafter](https://github.com/Doubiiu/ToonCrafter) | Project | Generate in-betweens from two drawings. Check pupil shape and lash continuity against both endpoints. |
| [AnimateDiff](https://github.com/guoyww/AnimateDiff) | Project | Explore a motion idea in generated footage before authoring repeatable curves. |
| [Animated Drawings](https://github.com/facebookresearch/AnimatedDrawings) | Project | Archived by its owner. Study how a segmented drawing follows a skeleton. |
| [MagicAnimate](https://github.com/magic-research/magic-animate) | Project | Compare pose-driven footage with the subject image during head turns. |
| [AnimateDiff-Evolved](https://github.com/Kosinkadink/ComfyUI-AnimateDiff-Evolved) | Project | Inspect motion settings in a ComfyUI experiment and log the model versions. |

**Programming and playback**

| Project | Evidence | Suggested check |
| --- | --- | --- |
| [Anime.js](https://github.com/juliangarnier/anime) | Project | Prototype a timed cue editor. An application still needs to map each value to the actor. |
| [PixiJS](https://github.com/pixijs/pixijs) | Project | Overlay 2D landmarks on a rendered take to compare eye lines. |
| [GSAP](https://github.com/greensock/GSAP) | Project | Scrub a repeatable sequence of expression weights in a browser test. |
| [Motion](https://github.com/motiondivision/motion) | Project | Prototype the timing of an interactive expression inspector. |
| [Lottie Web](https://github.com/airbnb/lottie-web) | Project | Test a small vector expression overlay outside the 3D model. |

**Finishing and speech**

| Project | Evidence | Suggested check |
| --- | --- | --- |
| [Real-ESRGAN](https://github.com/xinntao/Real-ESRGAN) | Project | The project lists realesr-animevideov3 for animation. Compare iris highlights and line thickness frame by frame after restoration. |
| [waifu2x](https://github.com/nagadomi/waifu2x) | Project | Compare line work before and after image enlargement. Keep the source for comparison. |
| [RIFE](https://github.com/hzwer/ECCV2022-RIFE) | Project | Check interpolated frames around rapid eyelid closure for ghost lashes. Retain native frame timing when testing a rig. |
| [Rhubarb Lip Sync](https://github.com/DanielSWolf/rhubarb-lip-sync) | Project | Export timed mouthCues in JSON for a prerecorded line. Inspect the closed-mouth cue on P, B and M. Map the six basic and three optional shapes to the character before comparing with existing lip sync. |
| [AnimeGANv2](https://github.com/TachibanaYoshino/AnimeGANv2) | Project | Use a stylization test to check palette and line drift across adjacent frames. |

## Angelo 3.2 and existing VRM actors

**Test facial input and hair preservation separately.** The two actors we checked have matching face targets. A rig can pass that check and still lose spring settings. The [walk replays](performance.md) measure the effects of simplifying stiffness and starting at a camera cut.

| Source | Evidence | What to check |
| --- | --- | --- |
| [Jack Vinijtrongjit · Angelo 3.2](https://x.com/juminoz/status/2135004079701275063) | Creator | The launch post groups facial capture, spring preview and speed claims together. Ask which device supplies each channel and which hardware ran the benchmark. |
| [Angelo · release overview](https://angelo.studio/whats-new) | Reference | The reported size and graphics comparisons accompany M5 Max and Metal measurements. Benchmark the same file and settings on the intended Windows machine before budgeting frame time. |
| [Angelo · facial capture and VRM](https://angelo.studio/docs/facial-capture-vrm) | Guide | The Windows webcam path uses OpenCV and MediaPipe. It provides 16 facial values and three head angles. The guide describes separate inputs for full ARKit capture. Audio drives 18 speech shapes. |
| [Angelo · versioned sources](https://angelo.studio/source) | Reference | Select Angelo-3.2.0-source.tar.xz. The SHA-256 of the reviewed archive starts with eac7e306250a5ff8. Compare the full digest with the publisher’s listing. |
| [Angelo · repository](https://github.com/call-me-sensei-app/angelo) | Project | At inspection on 21 December the main branch still matched v3.0.0. We used the publisher’s 3.2.0 source archive for this review. |

**What we checked.** We verified the published SHA-256 for the 3.2.0 archive and read the files under `scripts/addons_core/angelo_agent/`. The tests used the two original VRM files and our existing player. We did not install Angelo.

- **Face.** Read the shape dictionary in `face_webcam_mocap.py` and `SPEECH_SHAPES` in `face_audio_lipsync.py`. Hikari Master 02 and Hinata SixLayer 02 each have exact mesh target matches for 16/16 webcam and 18/18 speech names. Each match has a position delta above 0.0000001 model units on at least one vertex. The lists overlap. A name match alone says nothing about how convincing a blink looks.
- **Binding.** The sandbox looks up Blender shape keys by name. On these files the mesh target is `jawOpen`, while the registered VRM expression is `JawOpen`. All tested names follow that initial-capital change between the two interfaces. Check both after import and inspect one eyelid and one jaw control separately before recording.
- **Hair.** In `vrm_sandbox.py`, the importer takes stiffness, drag, gravity power and hit radius from the first joint of each spring. The sandbox reuses the settings down the bone tree. `AngeloVRMSpringBoneItem` in `vrm_props.py` limits stiffness to 4. Keep a copy of each joint’s original values and compare them after export.
- **Collision.** The same importer reads collider groups into metadata, then assigns generated labels to individual colliders. Check that each chain has the right memberships in the preview. In `vrm_spring_solver.py` an empty group selection tests against every collider. This solver moves spring tips against spheres and capsules. Arm contact with the torso needs its own test.

## Review the parts hidden by the finished silhouette

| Source | Evidence | What to look for |
| --- | --- | --- |
| [Asuna · hair bundles pulled apart](https://x.com/slot_asuna_ai/status/2134941478279692309) | Sample | The second image spreads the locks away from the head. The author identified a common origin at the crown. Mark intended roots on the scalp, isolate each clump, then reassemble and check for gaps over the temples. |
| [Asuna · line drawings from several views](https://x.com/slot_asuna_ai/status/2134936189060743545) | Sample | Follow a single lock through the front, side and back drawings. Compare its root, bend and tip before adjusting the entire hairstyle. Reserve one oblique view for review. |
| [Towa · eye breakdown](https://x.com/towa_aidev/status/2135034043423191429) | Sample | The second plate separates the white, iris, pupil, glint, upper and lower lashes and brow. Move the iris alone, then hold a smile through a turn. Inspect the far eye for a floating lash or a moving white. |
| [폼폼 · torso retopology](https://x.com/opg_092/status/2134952460208963936) | Creator | The comparison shows a denser torso and the author reports cleaner shading. Test identical shoulder rotations in wireframe and flat light. Check the armpit crease with the arm down as well as raised. |
| [Lida · first four character steps](https://x.com/LidaMidorin/status/2134985228372586672) | Creator | The author groups setup and processing by step. Keep an intermediate render for each so the first change to the jaw, shoulders or eyelids is easy to locate. |
| [Dextune · Live2D Forge](https://x.com/dextune/status/2134876526445273154) | Creator | Follow the project link to check which player reads the result. |
| [Live2D Forge · authoring guide](https://github.com/pengx17/live2d-forge/blob/main/SKILL.md) | Project | The documented output is a K2D2 avatar for a WebGPU viewer. Borrow its isolated mask repairs and blind review. Give the reviewer a clean render without the previous verdict. Test any required exchange format separately. |

## Timing, backgrounds and finishing an anime shot

The 15 projects in the roundup cover different stages. Ten were already indexed here. Those are OpenToonz, ToonCrafter, AnimateDiff, LivePortrait, Real-ESRGAN, RIFE, ComfyUI, Remotion, GSAP and Three.js. The table adds the other five and specific timing references. A generated in-between can help with a drawing. It cannot recover the spring history needed when a 3D shot starts mid-action.

| Source | Evidence | Suggested check |
| --- | --- | --- |
| [N01ennn · 15 animation projects](https://x.com/N01ennn/status/2135010302752162148) | Creator | Treat this as a reading list. The dashboard clip does not establish an end-to-end render, GPU cost or license for a production. |
| [FramePack](https://github.com/lllyasviel/FramePack) | Project | For generated video, compare the same eye and hair detail at the start and end. The project’s 1,800-frame example assumes 30 fps. |
| [Anime4K](https://github.com/bloc97/Anime4K) | Project | Check fine lashes, highlight edges and line width on the same animation with playback upscaling enabled and disabled. |
| [Style2Paints](https://github.com/lllyasviel/style2paints) | Project | Try line-art colorization on two expressions with one palette. Check whether the iris and hair shadows retain their colors. |
| [IC-Light](https://github.com/lllyasviel/IC-Light) | Project | Use a relit still as a lighting reference. Recreate the rim light in the renderer and test how it moves around the nose and fringe. |
| [Video2X](https://github.com/k4yt3x/video2x) | Project | Test enlargement and temporal interpolation separately. Inspect the original frame before and after a blink. |
| [Remotion · current frame](https://www.remotion.dev/docs/use-current-frame) | Guide | A sequence can report frame zero after the episode has started. Keep an absolute actor clock when changing shots. |
| [Remotion · pricing](https://www.remotion.dev/pricing) | Reference | Check the current terms for your team and use before estimating production costs. |
| [GSAP · Timeline](https://gsap.com/docs/v3/GSAP/Timeline/) | Guide | Seek the camera track to a cut and compare it with playback from the beginning. Check the actor independently. |
| [Three.js · AnimationMixer](https://threejs.org/docs/pages/AnimationMixer.html) | Guide | Use setTime for the clip. Advance the spring simulation separately and compare the first frame with continuous playback. |
| [Maxdkhye · procedural shaders](https://x.com/Maxdkhye/status/2134886120349684142) | Creator | Pick a background effect and hold the face still. Watch the hair outline and pupils for changes when the background moves. |
| [Shader Skills](https://github.com/gokayfem/shader-skills) | Project | The full repository documents 275 GLSL function names in 25 modules, 43 studies and two WebGPU worlds. Start with one WebGL2 study. Bundle its dependencies and check it before integrating it into a scene. |

**Proposed lighting test.** Render a rainy window behind the actor. Capture the same turn with the effect off, frozen and moving. Compare the cheek outline, strands against bright glass and black levels inside the eye. Measure total GPU frame time at the same resolution and browser settings. A 60 fps shot has 16.67 ms for the entire frame. We have not measured this effect on either actor.

## Keeping an anime face readable in profile

Freeze a speaking pose and move the camera. Does the mouth disappear before the cheek hides it? An expression rig can play the right vowel at the right time and still produce an unreadable silhouette. Studio Orange describes two separate adjustments for *Trigun Stampede*. The first changes how the head looks from the active camera. The second reshapes the speaking mouth for that view. The interviews below include before-and-after examples in Japanese.

| Source | Evidence | What to look for |
| --- | --- | --- |
| [Orange · Camera-O-Matic development](https://cgworld.jp/article/202304-triguns1.html) | Interview | The team prepared about 50 angle-dependent variations. Large hair changes drew attention during quiet dialogue, so they kept those changes small. |
| [Orange · lip sync and capture](https://cgworld.jp/article/202304-triguns2.html) | Interview | Compare the three views of the same open mouth. The near and far corners move differently. The team edited seven mouth shapes on a five-row, nine-column grid of views. |
| [Orange · shot review](https://cgworld.jp/article/202304-triguns3.html) | Interview | Inspect the thickness of the far lip at a three-quarter angle. Animators still adjusted individual shots after the automatic pass. |
| [High Score Girl · face placement](https://cgworld.jp/feature/201812-animecg-book-2.html) | Case study | The paired renders show a different solution. Artists repositioned drawn features, switched to a profile texture and adjusted the contour with morphs. Check the result from the shot camera and the front. |

**Proposed VRM test.** Keep the approved head and facial performance intact. Make separate target drawings for front, three-quarter and profile views in both directions. Start with a closed mouth, an open vowel and a smile. Draw the cheek line, far eyelid, nose tip and visible mouth corners at each angle.

1. Freeze time, lens and lighting. Move the camera around the posed head. Repeat with the fringe hidden to distinguish hair occlusion from a missing mouth line.
2. Compute the camera direction in the head's local space. Blend small corrective shapes for the contour and far eye, then apply a mouth correction weighted by both view and speech shape. Keep gaze independent. Render two cameras at the same timestamp without advancing physics twice.
3. Scrub both ways through intermediate views that were left out of fitting. Check for sudden changes in iris width, a second lip edge, sliding bangs and a shifting chin. Verify the original front view with the correction enabled. Finally play one line with a blink and a reaction in profile.

## Choosing tools for an anime shot

The [m4lka roundup](https://x.com/m4lkxx/status/2134911788139384975) lists 20 projects. Fourteen already appear elsewhere in this notebook. These six fill different roles. The comparisons are proposed tests, and the hardware figures below come from the projects.

| Source | Evidence | What to look for |
| --- | --- | --- |
| [Tahoma2D](https://github.com/tahoma2d/tahoma2d) | Project | Draw a profile mouth over three frames. Compare a held drawing with a new drawing on every frame. |
| [ControlNet](https://github.com/lllyasviel/ControlNet) | Project | Guide one drawing with a pose pass and another with depth. Measure how much the jaw and eye positions vary across seeds. |
| [StoryDiffusion](https://github.com/HVision-NKU/StoryDiffusion) | Project | Try three storyboard panels. Check the hair part, eyeline and outfit at the reverse angle. |
| [LatentSync](https://github.com/bytedance/LatentSync) | Project | Compare video lip sync against the original rig's mouth line on a rapid turn. Inspect closed consonants at full resolution. |
| [Talking Head Anime 3](https://github.com/pkhungurn/talking-head-anime-3-demo) | Project | Use the manual poser to explore expression and head rotation from one drawing. Check how far the visible ear and far eye stay coherent. |
| [Style-Bert-VITS2](https://github.com/litagin02/Style-Bert-VITS2) | Project | Change the speaking style for one line and realign the mouth cues to the new recording. Check where the stressed syllable lands. |

[ToonCrafter](https://github.com/Doubiiu/ToonCrafter) documents up to 16 frames at 512 × 320 and roughly 24–27 GB of GPU memory in the reference implementation. It mentions lower-memory community results separately. [FramePack](https://github.com/lllyasviel/FramePack) reports a 6 GB minimum for a 1,800-frame example. Its reported seconds per frame measure generation time. For either tool, test one difficult transition against the original drawings before committing a whole scene.

## Secondary motion after a footfall

Watch a heel strike twice. First follow the root, shoulders and feet to check the walk. Then follow a point on the skin and a nearby garment seam through the next few frames. If they separate, check which deformation each mesh receives before changing the bounce.

| Source | Evidence | What to look for |
| --- | --- | --- |
| [McK · Jigglemaker setup](https://www.youtube.com/watch?v=IGPo2I5GBTQ) | Sample | Vesper Hemlock starts with a Tripo model and a Puppet Studio walk. This short introduces the Blender panel. The longer lesson below shows the simulation. |
| [McK · Jigglemaker walkthrough](https://www.youtube.com/watch?v=b9Henf7b4K8) | Sample | At 2:16 check the fit from the front and side in the rest pose. At 3:24 compare damping with stiffness. At 5:39 inspect the custom proxy and its Pin group. At 8:57 compare the same walk immediately after foot contact. |
| [JiggleMaker · modes and demo](https://superhivemarket.com/products/jigglemaker) | Reference | The demo offers preset meshes. The full edition also builds a proxy from a vertex group or accepts a custom mesh. A preset still needs fitting to the actor. |
| [Blender · Surface Deform](https://docs.blender.org/manual/en/latest/modeling/modifiers/deform/surface_deform.html) | Reference | The detailed mesh follows a simpler target. If binding fails, inspect the target for concave faces, overlapping vertices and edges shared by more than two faces. |
| [Blender · cloth pinning](https://docs.blender.org/manual/en/latest/physics/cloth/settings/shape.html) | Reference | Pin weights control how closely the simulated vertices follow their attachments. The influence group on the visible mesh controls where that movement appears. |
| [VRM 1.0 · spring joints and collider groups](https://github.com/vrm-c/vrm-specification/blob/master/specification/VRMC_springBone-1.0/README.md) | Reference | The runtime evaluates joint chains and their assigned collider groups. A Blender cloth cache and Surface Deform binding do not travel in this extension. |

**Isolate the failure.** If the proxy falls away, check the pins and armature. If it moves alone, check the Surface Deform target, binding and influence weights. If a shoulder moves with it, inspect the influence boundary and binding distance. If motion lasts too long, test damping first. Clear the bake and replay from the cache start with the same lead-in after each change.

**Test the exported actor separately.** On a copy, compare the base walk, Blender simulation and the VRM in its target player with the same camera and timing. Measure the delay to the first peak after heel strike, time to settle and any skin showing through the garment. Check each spring's collider group indices even when the file contains colliders. This tutorial demonstrates the Blender result. It leaves real-time performance and garment clearance in a VRM player open.

## Kimodo motion on a VRM skeleton

Check the destination bones before judging a generated motion. A successful export can send an arm gesture to the wrong side or a head turn into a hair chain.

| Source | Evidence | What to check |
| --- | --- | --- |
| [Stefan · lighter Kimodo setup](https://x.com/Stefan_3D_AI/status/2134698401338098055) | Lead | The memory claim covers the encoder and motion model. Measure peak usage with the actual scene loaded. |
| [Qwen adapter and GLB tools](https://github.com/ubaada/kimodo-qwen-adapter/tree/9d78389a1478e1e622adf80adf9448e449cb5973) | Project | Generate a master motion once, then bake it onto each skeleton. The master stores rotations and root motion at 30 fps. |
| [Model card and weights](https://huggingface.co/ubaada/kimodo-qwen3-0.6b-adapter) | Author benchmark | The 64-prompt retrieval test compares the default settings with the Llama baseline. It does not score feet or hand contact. |
| [Precision grid](https://github.com/ubaada/kimodo-qwen-adapter/blob/9d78389a1478e1e622adf80adf9448e449cb5973/assets/quant_grid.svg) | Author benchmark | The 32-prompt sweep reports 0.85 GB with both components at four bits. The script loads the motion model before converting it. Allow for a higher startup peak. |
| [Interactive precision comparison](https://huggingface.co/spaces/ubaada/kimodo-qwen-demo) | Demo | Compare the same action across settings. Look for changes in direction, hand position and planted feet. |
| [Joint matching and animation baking](https://github.com/ubaada/kimodo-qwen-adapter/blob/9d78389a1478e1e622adf80adf9448e449cb5973/kimodo_glb.py#L415-L485) | Source code | Numeric keys in `--bone-map` index the first skin’s joint list. A scene node number can refer to a different joint. |

**Local test, 20 December 2026.** We ran the mapper and animation-only baker at revision `9d78389` on three VRM 1.0 files. We compared each automatic pairing with the avatar’s declared humanoid roles. On Hikari SixLayer 01 and Hikari Depth, all 22 pairings matched. On Hinata SixLayer 02, the mapper returned 11 pairs and none matched. It picked a hair tip for the head and the left upper arm for the right upper arm.

For an explicit map, look up each humanoid role in `extensions.VRMC_vrm.humanoid.humanBones`. Find the role’s node in `skins[0].joints` and use its **position in that array** as the key. Use the script’s SOMA label as the value. For these rigs, VRM `spine`, `chest` and `upperChest` map to `Spine1`, `Spine2` and `Chest`. Keep left and right separate. Rebuild the map after any export that reorders joints.

**How to repeat the check.** Start with a neutral frame. In the next 22 frames, rotate one source joint at a time by 12° around global Z, keeping the other global rotations at identity. Bake, reload the animation and compare each intended target’s world rotation with its neutral frame. With explicit maps, all 22 targets on each actor reproduced the pulse within 0.01° and the translation track targeted the hips. This tests routing only. We did not run model inference or measure GPU memory. Before accepting a clip, check hand clearance, planted feet and target mesh intersections through the motion.

## Charbaby for a rigged rider

[Charbaby](https://github.com/directed-games/charbaby) builds realistic characters locally from reference views. Its documented delivery formats are GLB, FBX and USD. The [project roadmap](https://github.com/directed-games/charbaby/blob/cc93f6225e5e929a9e40f76e92c49c9fb28e04a9/docs/ROADMAP.md) distinguishes engineering checks from visual review.

**Source comparison at `cc93f622`.** The BVH mapping names 53 bones. All 30 finger names match the Vitruvian builder's Mixamo table, three per digit on both hands. The builder maps 52 bones and creates the root separately. This comparison covers the name tables only. We did not run a character build, test a skinned glove or measure brake contact.

| Source | Evidence | What to look for |
| --- | --- | --- |
| [BVH retargeter](https://github.com/directed-games/charbaby/blob/cc93f6225e5e929a9e40f76e92c49c9fb28e04a9/src/charbaby/anim/retarget.py) | Source code | Reports mapped and unmapped joints. The default translation scale is 0.01 for centimetres. A metre-based recording needs a different scale. |
| [Vitruvian skeleton](https://github.com/directed-games/charbaby/blob/cc93f6225e5e929a9e40f76e92c49c9fb28e04a9/blender/build_vitruvian_cc0.py) | Source code | The left and right index chains have separate proximal, middle and distal segments. The mapping cannot establish whether the visible glove follows them. |
| [Body collision and hand presets](https://github.com/directed-games/charbaby/blob/cc93f6225e5e929a9e40f76e92c49c9fb28e04a9/src/charbaby/rig/collision_shapes.py) | Source code | The fitter for 22 body capsules estimates missing endpoints from body bounds and uses Z for height. A complete list can conceal an unmapped joint or a Y-up input. Preset finger curl and thumb opposition describe hand shapes. A moving brake lever also needs a contact target. |
| [Garment weights](https://github.com/directed-games/charbaby/blob/cc93f6225e5e929a9e40f76e92c49c9fb28e04a9/src/charbaby/wardrobe/transfer_weights.py) | Source code | Transfers four influences per garment vertex and smooths adjacent weights. An index curl with the middle finger held still can reveal glove weight spill. |
| [Blender pose evaluation](https://github.com/directed-games/charbaby/blob/cc93f6225e5e929a9e40f76e92c49c9fb28e04a9/blender/rom_pose_eval.py) | Source code | Exports the evaluated vertices for each pose. A wrist target can be correct while a fingertip or cuff intersects a prop. |
| [Opus 5.6 film and driving workflow](https://github.com/mromidev/opus-5.6-workflow) | Author breakdown | The author used MetaHuman for the film hands and game driver, and lists Kimodo for body motion. The characters are omitted. For a rider, review the grip in a close camera and the body in a chase camera. The tool list gives no evidence of moving brake contact. |

**A useful distinction.** On a brake pull, the palm can remain fixed on the grip while the index pad moves with the lever. Measuring each contact in its own moving frame separates a loose grip from a finger that misses the blade. The closest fingertip alone cannot rule out a middle segment passing through the blade.

## Keeping the same instrument across a cut

A concert edit passed an arm clearance check on one stage and still switched from a red guitar to a black one in the next angle. The clearance check asked whether the forearm went through the guitar. It never asked which guitar the next camera showed.

| Source | Evidence | What to look for |
| --- | --- | --- |
| [Seeco · Anime Studio reel](https://x.com/seeconvm/status/2136205325078290732) | Sampled video | The reel pairs the bicycle sequence with a storyboard tool and the rooftop sequence with ComfyUI. Treat these as suggestions for achieving a look. |
| [Anime Studio · clip credits](https://www.senyo-labs.xyz/anime-studio) | Publisher disclosure | The gallery credits the original creators separately. Its editors chose the tool pairings and made their own demonstrations from finished footage. A pairing cannot establish how the original shot was made. |
| [Anime Studio · shot planning and model sheets](https://github.com/seeconever/anime-studio/blob/5e97faa1dc9b174b859abc9b3598cc43304578ea/skills/anime-studio/SKILL.md) | Skill text | The guide groups 18 tools by task. It recommends returning to one character sheet for new views and writing down what the viewer learns from each shot. For a performance, decide what the close camera reveals that the wide shot missed. |
| [DirectorSKILL · continuity bible](https://github.com/wuwangzhang1216/DirectorSKILL/blob/dbe209a94fb1858ce496dd1a2c65778c99d7d614/references/continuity-bible.md) | Planning templates | The prop record includes identity, scale, holder, hand, orientation and changes of state. The shot record tracks screen direction, gaze, camera height and lighting. These are fields for review. The templates do not inspect a 3D scene. |

**A two-camera test to try.** Pick a strum that crosses an edit. Render both cameras over the same half-second of motion, including the frames normally trimmed away.

1. At one shared song frame, compare the resolved mesh and material IDs, strap anchors, neck direction and fret under the index finger. Two different meshes can share a filename. Under colored lights, check a neutral material pass before blaming a color change on the asset.
2. Check the last displayed frame of the wide shot and the first of the close-up. Follow the pick through the strings. The stroke should continue through the cut unless the music calls for a reversal. Check an onstage screen against the same clock, allowing for any deliberate delay.
3. Inspect the forearm and fingers against the instrument geometry from the side. Keep separate results for object identity, motion timing and penetration. If the guitarist deliberately changes instruments, record where the swap happens.

## Reading the hair and jaw during a head turn

| Source | Evidence | What to look for |
| --- | --- | --- |
| [Tea & Cake Games · anime head turn](https://x.com/TeaAndCakeGames/status/2136273569214513469) | Sampled video and creator notes | Around 3 seconds the far eye narrows. Near 5 seconds the nose defines the profile and a lock of hair overlaps the jaw. Around 8 seconds the bob breaks into uneven tips at the nape. The opposite ear appears near 10 seconds. The author describes blocking proportions, simplifying facial planes, grouping hair and detailing clothing in stages. The clip shows the head. It does not establish edge flow, clothing fit, skin weights or live hair dynamics. |

**A modeling check to try.** Keep the approved jaw and render the same turn three times. Start with the bare head, add the rear hair mass, then add the fringe and side locks. Keep the light, lens and expression fixed. If the cheek changes only in the third pass, hide the side locks again at that frame. An unchanged skin contour points to occlusion. If the skin vertices moved, inspect shared weights and corrective shapes. Finally, repeat the turn with a blink and an open vowel to check the eyelids and jaw in motion.

## What a side silhouette can miss

| Source | Evidence | What to look for |
| --- | --- | --- |
| [StudioYebisu · using OpenCV during model review](https://x.com/studio_yebisu/status/2136767093563634000) | Creator commentary | StudioYebisu describes giving an agent depth information during revisions. The post leaves the depth source unspecified. |
| [凡ジニア · diagnostic sheet](https://x.com/gznnk_/status/2136648780338618635/photo/1) | Original image and creator report | The creator reports using OpenCV with Opus. The sheet compares jaw contours across angles, isolates hair, eyes and face, and circles a dent on shaded and plain surfaces. The false-color panels have no distance scale. |
| [Blender · render passes](https://docs.blender.org/manual/en/4.5/render/layers/passes.html) | Renderer manual | Render Z for the distance to the visible surface and Normal for surface orientation. A hair strand in front of a cheek can occupy that pixel in the depth pass. Repeat with the hair hidden to inspect the skin. |
| [OpenCV · absolute difference](https://docs.opencv.org/4.x/d2/de8/group__core__array.html) | API reference | Compare aligned arrays with absdiff. A difference between binary masks counts changes in coverage. To measure depth, supply actual depth values in a shared coordinate system and exclude pixels where either surface is absent. |

**Local check on two versions of one VRM.** We matched face triangles by vertex index and compared rest positions. Of 2,266 face-skin vertices, 1,107 moved toward the midline by up to 1.216 mm. No vertex changed height or front-to-back position. The earlier face-fit morph at full weight reproduced the later base positions exactly. The separate mouth and iris positions stayed fixed.

We projected the face skin alone at 10 pixels per millimeter onto a 2,100 × 2,100 orthographic grid. We filled the triangles, compared the two masks with OpenCV and counted nonzero differences. The front changed by 10,452 pixels. Both 90° profiles changed by **zero** pixels. At 45° the largest vertex change split into 0.86 mm across the image and 0.86 mm along the viewing axis. These are vertex displacements, independent of which surface is nearest the camera.

When reviewing a jaw edit, pair the silhouette with a second view or corresponding 3D points. In this case the profile hid the entire edit along the viewing axis. Keep the expression and camera fixed between versions. Check lip motion separately during speech.

## Checking a drawn face in profile

| Source | Evidence | What to look for |
| --- | --- | --- |
| [Ryan Tsai · building Redline from a drawing](https://x.com/ryantsai_16/status/2136430443474129117) | Creator notes and sampled video | Tsai recommends marking the exact defect on a render and checking larger shape problems before fine details. In the sampled pose, one gloved hand rests on the hip while the other turns palm up. This shows the design in a pose. The shot alone cannot establish whether the face holds up through speech and head turns. |
| [Turn an anime character into 3D](https://ryantsai.gumroad.com/l/anime-character-to-3d) | Creator’s public listing | The free guide lists ten prompts for references including untextured heads, hair and expressions, two ComfyUI workflows for rotating the head and body, and fifteen checks. Tsai describes using image models, Python and Blender. He excludes his own scripts. We did not inspect the download or run the workflows. |

**A test for a sliding mouth.** Freeze the performance on one vowel. Render the front, both three-quarter views and both profiles with a fixed lens. Mark the mouth corners and the midpoint of the lip seam on the approved model. Track the same surface points as the camera turns. A corner can disappear behind the cheek. If the painted line slides away from a visible marker, check the projection and masks before moving any vertices.

Now hold the camera still and play a line with a closed consonant, a rounded vowel and a smile. Compare the same frames with the proposed correction on and off. For an eye-only change, check that the mouth still follows the original motion in every view. A test that only counts visible mouth pixels will miss a misplaced smile.

## Comparing a rendered shot with a playable camera

The useful comparison starts where the player moves off the original camera path. Does a paw still meet the bark? Does a reflected hand still reach the glasses? A matching frame establishes the look. A second viewpoint can reveal a missed contact.

| Source | Evidence | What to look for |
| --- | --- | --- |
| [Daniel Zambrini · original forest shot](https://x.com/DanielZambrini/status/2135352552531108343) | Author breakdown | The creator describes Python scripts, a procedural forest, articulated paws and offline lighting in Blender Cycles. Watch the paws at the transition from the hollow to the mossy branch. |
| [Daniel Zambrini · playable forest](https://x.com/DanielZambrini/status/2135886080750637205) | Gameplay recording | The creator describes a JavaScript game after iterating on the render. Compare the bark, foreground motion and visibility of the paws through a climb. The post leaves open which assets or scripts carried over. |
| [Squirrel View](https://claude.ai/artifact/F2Au7njwoLB661AeyX8pJ6) | Demo menu | The public menu estimated a 450 MB load and specified a mouse and keyboard. We checked the menu only. The recorded climb gives no frame-time measurement. |
| [Alex · abandoned nightclub](https://x.com/alexfredo87/status/2135927136422953289) | Walkthrough | Follow the floor highlights as the camera approaches the stairs. The lit patch on the dance floor gives a fixed landmark for comparing angles. |
| [Alex · mirror and facial animation](https://x.com/alexfredo87/status/2135983428591812779) | Author demo | Alex credits a custom Three.js facial system. At 0:07–0:10, watch the character lift sunglasses from the sink. Compare the near hands with the reflection as the glasses leave the camera view and settle on her face. The clip does not identify the rig or solver. |
| [Éclipse](https://eclipse.al3d.chatgpt.site/) | Demo controls | The browser demo offers a replayable mirror intro, a 36-second guided tour and free exploration. Its controls separate camera motion, bloom and film grain. The intro paused in our background tab, so the observations above come from the recordings. |

**A rider test to try.** Record one braking approach, takeoff and landing. Replay that same motion from the helmet and chase cameras. At lever pull, compare palm contact with the grip and index contact with the lever. At touchdown, compare shoe position with the pedal. Then move the chase camera sideways and repeat. Keep the rig and motion fixed so camera effects cannot hide a missed contact.

## How Éclipse handles the mirror shot

**Watch the hands at 0:07–0:10 in the mirror clip above.** One pair of sunglasses supplies two hinge targets. The character reaches for them while the camera and the reflection see the same pose. This is a useful example of holding a prop during a scripted action. It establishes neither arbitrary grasping nor whole-body collision avoidance.

The links below identify the public browser scripts reviewed for this build. Their version strings matched the first 12 hex digits of each file's SHA-256 digest. A later deployment can replace those files. Alex describes Three.js in his post. The published page creates its own WebGL 2 renderer. The authoring tools may differ from the playback code.

| Source | Evidence | What to look for |
| --- | --- | --- |
| [Éclipse · moving the glasses](https://eclipse.al3d.chatgpt.site/prologue.js?v=38a5adf71807) | Source code | Lines 107–180 move one frame toward its seated position on the head. Each hand gets a hinge location in that frame. The wrist target accounts for the offset between the palm and the pinch. Captured elbow directions guide how the arms bend. |
| [Éclipse · preserving a grip](https://eclipse.al3d.chatgpt.site/motion.js?v=282e8f08dec0) | Source code | Lines 92–121 hold a chosen contact point steady while adjusting wrist orientation and solving the elbow. The loop allows up to seven passes. Finger curling is a separate step. On a bike, give the index pad its own moving lever target while the palm stays on the bar. |
| [Éclipse · feet and stairs](https://eclipse.al3d.chatgpt.site/body.js?v=2a120ae7eb31) | Source code | The walking controller adapts ankle trajectories to limb reach before a two-segment leg solve. It compensates at the neck when the player looks down. Check both soles through an elevation change before judging head motion. |
| [Éclipse · face playback](https://eclipse.al3d.chatgpt.site/cast.js?v=c4d1f6b364cd) | Source code | The opening samples a recorded take at 30 Hz for 330 ticks. The default material mode enables projection when the camera data exists. This is an 11-second performance. The sample rate alone says nothing about display frame rate. |
| [Éclipse · facial detail across views](https://eclipse.al3d.chatgpt.site/skin.js?v=b21355f1a2d3) | Shader source | Lines 104–122 interpolate matching vertices. Lines 169–270 use the recorded head-relative camera to project portrait detail. The eye region transitions back to independent materials under dark lenses. Check an uncovered blink and a profile turn before trusting this treatment for a live actor. |
| [Éclipse · rendering passes](https://eclipse.al3d.chatgpt.site/renderer.js?v=1a283709f2a1) | Source code | The author credits Cycles for static lighting. The browser draws reflected views and fog at separate resolutions. On High, the mirror uses the base width and height, the floor uses 61% of each and fog uses 50%. Those ratios describe render targets, not measured speedups. |
| [Éclipse · floor reflections](https://eclipse.al3d.chatgpt.site/surfaces.js?v=7bdb9305316c) | Shader source | Compare the sharp reflection where a partition touches the tiles with the softer reflection farther away. The shader uses reflected depth and roughness to vary blur, and checks what the room actually exposes to daylight. |
| [Éclipse · light and camera](https://eclipse.al3d.chatgpt.site/atmosphere.js?v=b2e507df7e6a) | Shader source | Trace depth-limited fog, bloom, the AgX color lookup and grain separately. Compare the same view with bloom and grain disabled to judge how much detail is already present in the geometry and lighting. |

**A face test to try.** Replay the same blink and jaw movement from front, three-quarter and profile cameras. Compare geometry alone with projected detail on the same vertices. If a second lash appears only with projection enabled, check the portrait mask and source camera before changing the eyelid rig.

## Posing two actors and moving neighboring strands in Unity

Pin the hands together and move one character’s torso. Watch the elbows and wrists from the side, then check whether the fingers still meet halfway between poses. A convincing pose at each end can hide a gap during playback.

| Source | Evidence | What to look for |
| --- | --- | --- |
| [Yan-K · Avatar Toolbox 2.0 demo](https://x.com/YanKMW/status/2135654098024505558) | Sample | Compare the hair handles at 0:23 with the skirt chains at 0:28. Around 0:38 the two characters have separate arm controls at their joined hands. The shader comparison at 0:48 is a different tool. |
| [Yan-K · clarification on posing](https://x.com/YanKMW/status/2135667619114123366) | Creator | The author described the demonstrated release as a still-pose editor. Check the installed version before relying on clip editing. |
| [Avatar Toolbox · BOOTH listing](https://yan-k.booth.pm/items/8191277) | Product listing | The Unity editor package includes separate tools for posing, materials and physics conversion. Check its version against the release below. |
| [Avatar Toolbox · 2.1.0 release](https://github.com/Yan-K/AvatarToolbox/releases/tag/2.1.0) | Release | The code references below use this release, revision `807db94`. |
| [Pose Editor · clip keys](https://github.com/Yan-K/AvatarToolbox/blob/807db943906b01c2030744f07aab8fe82f17c67d/Packages/com.yank.avatartoolbox/Editor/PoseEditor/PoseStage.Keys.cs#L213-L240) | Source code | In 2.1.0 Auto Key gathers changed actors that have a writable pose clip. Check the active clip in Unity’s Animation window or Timeline for each character. |
| [Pose Editor · strand placement](https://github.com/Yan-K/AvatarToolbox/blob/807db943906b01c2030744f07aab8fe82f17c67d/Packages/com.yank.avatartoolbox/Editor/PoseEditor/PoseActor.Neighbours.cs#L209-L223) | Source code | Many hair bones share a root. The editor samples one fifth of the way down each resting strand to tell them apart. |
| [Pose Editor · neighbor influence](https://github.com/Yan-K/AvatarToolbox/blob/807db943906b01c2030744f07aab8fe82f17c67d/Packages/com.yank.avatartoolbox/Editor/PoseEditor/StrandRow.cs#L36-L54) | Source code | Influence falls off along connected strands with a cosine curve. The reach control changes how far a pull spreads. This is an editing operation. It does not establish collision clearance during playback. |

**Test the export.** Pose a hand near a lock of hair, then key a head turn away from it. Reopen the clip without the posing tool and inspect the wrist, fingertips and hair at the beginning, middle and end. Repeat with runtime springs on. If the hair moves twice, check whether both the clip and the player drive the same joints. If the tips pass through the shoulder, inspect contact separately from how neighboring locks follow the drag.

## Finger animation and prop contact

Handcraft can add finger motion to an existing reach. Keep the wrist under the body solver’s control when the hand must stay on a handle. Test each side separately. An action can reach the correct joints and still close the fingers through the space reserved for a prop.

| Source | Evidence | What to check |
| --- | --- | --- |
| [Handcraft · interactive library](https://kevintngo.github.io/handcraft/) | Demo | Compare the finger layer with the full interaction. The latter includes the reference performance with wrist and prop motion. |
| [Handcraft · tested revision](https://github.com/kevintngo/handcraft/tree/af2c578e6489afe88bf5dcc092a5da5cac11be68) | Project | Each of 64 actions has a left and right version at 60 fps. The GLB stores the wrist channels separately. |
| [Handcraft · joint mapping](https://github.com/kevintngo/handcraft/blob/af2c578e6489afe88bf5dcc092a5da5cac11be68/retarget/adapter.js) | Source code | Compare the resolved joints with VRM humanoid roles. For the VRM 1 thumb, use metacarpal, proximal and distal in that order. |
| [Handcraft · finger fitting](https://github.com/kevintngo/handcraft/blob/af2c578e6489afe88bf5dcc092a5da5cac11be68/retarget/fit.js) | Source code | The fitter estimates finger dimensions from weighted vertices and reduces interference between fingers. It receives no target prop geometry. |
| [Handcraft · action timings](https://github.com/kevintngo/handcraft/blob/af2c578e6489afe88bf5dcc092a5da5cac11be68/library/catalog.json) | Data | Look up the action’s contact frames and participating fingers before measuring the grip. Frame numbers start at zero. |

**Local test, 20 December 2026.** We used Handcraft `af2c578` with Three.js 0.187.0 on Hikari SixLayer 01 and Hinata SixLayer 02. The automatic mapper agreed with both VRMs on every wrist and finger joint (16 per hand). Hinata’s first thumb joint has “proximal” in its name but occupies the metacarpal role. All 30 finger joints on each actor had vertices with at least 57% direct weight.

We fit the 64 finger actions separately on each of four hands using those verified joint assignments. All 256 runs produced 15 changing rotation curves at 60 fps with unit quaternions within 0.00001. The wrist layer was off. This checks the motion data. We measured the mesh on one action, `Pinch`, where the character picks up a bead.

**Median distance between thumb and index finger during the hold** (millimeters, frames 64–118 inclusive)

| Rig | Left | Right |
| --- | ---: | ---: |
| Handcraft reference | 14.84 | 14.84 |
| Hikari SixLayer 01 | 13.33 | 13.33 |
| Hinata SixLayer 02 | 14.57 | 3.24 |

To reproduce, apply the joint rotations to the rest hierarchy, then skin each mesh using its inverse bind matrices and vertex weights. For each fingertip, keep triangles whose three vertices each have at least 57% weight on its distal joint. Measure the nearest vertex on either tip to a triangle on the other tip in both directions. Take the smaller distance per frame, then the median across the 55 frames. This estimates the opening. It cannot tell whether the bead is centered, slipping or intersecting a triangle.

A simpler vertex-to-vertex check also caught Hinata’s asymmetry (14.61 vs 3.32 mm). Raising the weight cutoff to 75% gave the same vertex medians. Disabling fitting made the vertex medians drop to 0.43 and 0.67 mm. Keep fitting enabled for this test. Before using the right hand in a close-up, fit the pad targets to the actual bead and inspect both contact and release. For arm and wrist clearance, see [the body contact tests](performance.md).

## Checking grip rotation and collisions between frames

A hand can land on the right spot with the thumb pointing the wrong way. Track both the palm and a second point on the thumb side of the glove. Define their expected positions independently in the stick’s coordinate system. Give the lower hand a moving target during an intentional slide.

| Source | Evidence | What to look for |
| --- | --- | --- |
| [alucardio · Lyra and twelve animation resources](https://x.com/alucardiox/status/2138309945195970583) | Creator | The opening shows a running pose. The author lists animation and review projects. We could not verify which tools produced each shot. |
| [Blender Procedural Animation](https://github.com/remi-kailli/blender-procedural-animation-skill) | Project | Review consecutive frames around weight transfer. A contact sheet sampled several frames apart can hide a bad transition. |
| [Hands and grips](https://github.com/remi-kailli/blender-procedural-animation-skill/blob/66dc2e977c1fe51909d8094ee3bf30cf3f02d93e/skills/three-d-hands-contacts/SKILL.md) | Guide | Check which way the palm and thumb face in the rest pose. Mark approach, hold and release separately. |
| [Contact audit](https://github.com/remi-kailli/blender-procedural-animation-skill/blob/66dc2e977c1fe51909d8094ee3bf30cf3f02d93e/skills/three-d-hands-contacts/scripts/audit_contacts.py) | Tested | Checks a supplied point, expected anchor and directions on one track. Supply a second track for the thumb side. The caller provides any surface clearance data. |
| [Mesh clearance](https://github.com/remi-kailli/blender-procedural-animation-skill/blob/66dc2e977c1fe51909d8094ee3bf30cf3f02d93e/skills/three-d-hands-contacts/scripts/clearance_check.py) | Tested | Compares evaluated objects across groups. The command line advances in whole frames. Call the check on explicitly evaluated subframes for fast motion. |
| [GameRig](https://github.com/Arminando/GameRig) | Project | Rigify feature set for a single deformation hierarchy. Check the imported arm against the Blender pose around a bent elbow and a rotated forearm. |
| [NVIDIA Kimodo](https://github.com/nv-tlabs/kimodo) | Project | Can constrain hand and foot positions and rotations. Test actual glove contact again on the target skeleton. See the Kimodo and Handcraft studies above for retargeting. |

**Rotating grip test at `66dc2e9`.** We supplied synthetic samples at frames 1, 1.5 and 2 with a 2 mm position tolerance. A flipped palm normal at 1.5 triggered a 180° direction error. In another run the hand turned 180° around the palm normal. The palm track passed with zero position and angle error. A second point 30 mm off that axis missed its anchor by 60 mm at 1.5. A thumb-side marker on the palm avoids confusing finger curl with wrist twist.

**Clearance test in Blender 5.2.** All nine bundled cases passed. We then moved a sphere of radius 25 mm past an identical sphere at the origin. Its center traveled from (−70, 32, 0) to (70, 32, 0) mm in one frame. With a 4 mm tolerance and separate groups, frames 1 and 2 were clear. At 1.5 the checker reported one crossing. Putting both spheres in the same group hid it. For a sleeve and torso in one object, test disjoint regions of the deformed mesh separately. Half frames can still miss shorter contacts.

## Checking jersey stretch and sleeve contact

A hand can stay on a stick while the sleeve cuts through the chest. Keep the grip check and measure garment deformation separately.

| Source | Evidence | What to look for |
| --- | --- | --- |
| [Lida Midorin · HaloEngine demo](https://x.com/LidaMidorin/status/2138314486478217644) | Creator | The author describes a custom engine and mentions finite elements. The clip shows a moving character in false colour. The meaning of those colours and the solver responsible for that shot remain unverified. |
| [Rapier · continuous collision detection](https://rapier.rs/docs/user_guides/javascript/rigid_body_ccd/) | Guide | A swept rigid collider can catch a fast puck passing a post between time steps. Check deformed clothing independently. |
| [NVIDIA · PhysicsNeMo](https://docs.nvidia.com/physicsnemo/latest/overview.html) | Guide | A framework for training and running physics models. Before adding a learned correction, specify its inputs, training examples and a held-out motion. |

**Local experiment.** We left the hand targets and body animation unchanged. For each pose we applied the garment's original shape keys and skin weights, joined coincident vertices with matching weights and shape offsets, then constrained edge lengths. The sleeve and chest were two regions of one mesh. We separated nearby pairs using the posed arm and spine for direction and used glove padding volumes near the cuffs. We converted the resulting displacements back through the blended skin matrices so the rendered character kept its original skeleton. This was a position-based correction built for this garment. We did not run HaloEngine or train a model.

**What failed.** An early pass reduced the number of overstretched edges by 30% while introducing sleeve crossings on five previously clear frames. A narrower inspection region also missed contact near the armhole. Keep the original pose, record which frames got worse and inspect the same frames again with a wider region.

**What we measured.** Three skating drills each contributed 240 poses at 60 Hz. The first two guided adjustments. We ran the third with the settings frozen. Across all 720 poses, the mean number of edges exceeding 140% of rest length fell from 562 to 355 among 10,834 measured edges at least 7 mm long. The worst edge still reached 3.74 times rest length. For the final comparison, Blender triangle overlap tests counted sleeve and torso crossings in 55, 93 and 81 original poses and zero corrected poses in each drill. On the third drill alone the mean overstretched edge count fell from 548 to 347.

**Limits.** On this skater we selected torso triangles whose vertices lay within 230 mm of the rest-pose midline and sleeve triangles entirely beyond 266 mm. The intervening strip stayed out of the test. Establish new boundaries on other garments. Colouring vertices by the most stretched incident edge makes hot spots easy to locate but exaggerates their area. Discrete checks leave contacts between samples, adjacent folds and other motions unresolved.

## Does the joint keep its shape after contact correction?

| Source | Evidence | What to look for |
| --- | --- | --- |
| [Norris Hu · joint collapse during rigging](https://x.com/HuNorris15105/status/2138240457335304628) | Creator | The author attributes sunken joints to a mix of automatic intersection fixes and skin weights. Compare the same bend with each correction enabled separately. Inspect smaller joints too. |

**Local check on the jersey above.** In the first drill we marked three closed loops per sleeve at 350, 400 and 450 mm from the rest midline. We kept the same triangle-edge interpolation fractions for every pose. For each ordered loop, take half the magnitude of the sum of successive 3D point cross products, including the closing pair. Compare this projected area with and without correction at the same pose.

Frame 133 of 240 had fewer overstretched edges (676 to 346) and fewer edges compressed below half length (276 to 193). Yet the three loops on one sleeve retained just 77%, 82% and 89% of their respective original projected areas. This flags a pose for visual review. A folded or twisted loop can also reduce projected area. This measurement alone cannot establish volume loss, faulty weights or which correction caused the change.

For diagnosis, compare skinning alone, the original pose shapes, length constraints alone and the full contact pass. Inspect the neighbouring frames with the same camera and mark intended padding compression separately.

## What a rigging clip can establish

| Source | Evidence | What to look for |
| --- | --- | --- |
| [Jag the Hero · simulated Cubism editor](https://x.com/JagTheHero/status/2138344651262423078) | Creator | The title bar explicitly identifies a scripted simulation. An editor recording alone cannot establish authorship. For functional review, agree on a few poses and replay them in the delivered runtime. |
| [Realistic](https://github.com/Haoming9527/realistic) | Guide | Show a reviewer matching angles without version labels. Ask which hand seems to slip and at what moment. Recheck the repaired view and one previously good view. |
| [Three.js DevTools MCP](https://github.com/DmitriyGolub/threejs-devtools-mcp) | Project | Inspect the scene tree and materials in the running viewer. Record which asset and animation are loaded before comparing screenshots. |
| [img2threejs](https://github.com/img2threejs/img2threejs) | Project | A reference for building editable props from a photo. Measure the grip cross-section separately before using a prop as a contact target. |
| [Three.js graphics skills](https://github.com/scottstts/Threejs-Awesome-Graphics-Agent-Skills) | Guide | Use the lighting checks when a contact looks different across cameras. Keep the pose and prop fixed for the comparison. |
| [Photorealistic Materials](https://github.com/cbevss/claude-photorealistic-materials) | Guide | Check roughness and other material inputs when highlights make a glove look detached. Check for a gap in an unlit or wireframe view. |

The Lyra roundup also points to MCP for Blender, Blender Skills, Humanoit and Handcraft, already indexed here. For the rig itself, reopen the delivered file, test an unfamiliar pose, then return to neutral. This checks what the recipient can animate. It cannot tell you who authored the asset.

## Checking motion against video from multiple angles

Ryan Florence keeps the reference video in view while he orbits the 3D performer. The front view lets you check timing. A second angle exposes choices about depth that the reference camera could never confirm. The editor timecodes below refer to its own timeline.

| Source | Evidence | What to look for |
| --- | --- | --- |
| [AIGC左君 · mannequin reference](https://x.com/JunjunAi123/status/2133132524519920074) | Sample | Around 0:02 the dancer balances on one foot with the other heel tucked back. Check which foot supports the weight before comparing arm poses. |
| [Florence · solo playback](https://x.com/ryanflorence/status/2133958599965909104) | Sample | At frame 60 (1.00 s) compare the pointing hand above the open palm. At frame 806 (13.43 s) the character faces away from the viewer while the reference stays frontal. The 60 fps timeline distinguishes Animator and Agent keys. |
| [Questions behind the experiment](https://x.com/ryanflorence/status/2133961430710022475) | Creator | Florence explored inverse kinematics, skin weights, baking and video motion capture. Mentioning a tool in a question leaves its actual use unconfirmed. |
| [Editor design and feedback](https://x.com/ryanflorence/status/2134131509430989170) | Creator | Florence designed the studio and asked the agent to add ways to operate the editor, inspect its own results and bring in motion capture. The reply leaves the pose estimation method unspecified. |
| [Rendering technology](https://x.com/ryanflorence/status/2134111438037999898) | Creator | Florence identifies WebGPU and custom tooling. The renderer choice alone tells us little about how he solved joint rotations. |
| [Release plans](https://x.com/ryanflorence/status/2133983090502676830) | Creator | Asked about open sourcing the editor, Florence declined and described using it mostly through prompts. Treat the demo as a design reference. |
| [Trio · reference frames](https://x.com/ryanflorence/status/2133961726618141071/photo/1) | Sample | The sheet samples three dancers every 20 frames through frame 380. Mark changes in formation and supporting leg for each dancer separately. |
| [Trio · pose checks](https://x.com/ryanflorence/status/2133969638476464631/photo/1) | Sample | Each row pairs the source with front and rear three-quarter renders. Compare the outside dancers’ bent knees and extended legs at F505, then check their feet as they rise at F555 and F568. |
| [Trio · playback](https://x.com/ryanflorence/status/2133978313853161939) | Sample | At 7.07 s the oblique view separates the dancers in depth. The timeline shows three tracks. Review spacing in motion between the sampled poses. |
| [Florence’s source credit](https://x.com/ryanflorence/status/2134002245465460829) | Creator | Florence credits the Golden choreography video for the trio. The solo mannequin belongs to a separate experiment. |
| [Golden · official choreography](https://www.youtube.com/watch?v=QtCbNDLeQGo&t=61s) | Lead | Florence’s link starts at 1:01. Align the first shared pose before comparing frame numbers across the reference and the editor. |

**Proposed VRM check.** Record one arm raise, head turn and return to rest. At the first visible neck or shoulder seam, freeze the evaluated pose and capture front, profile and rear three-quarter views. Include the frames immediately before and after. Keep the reference beside the matching camera. Use the other cameras to inspect depth and contact.

Switch to a flat, unlit material and compare the two edges of the seam. If they separate as the arm rises, compare the joint weights on either side. If they stay together and the line disappears, inspect normals and shading. If the color break survives with only the base texture enabled, inspect the texture borders. Change one thing and replay the same frames. Keep the camera and simulation state fixed between passes as described below.

## Checking joint motion and skin deformation separately

A wrist can stay on its target while the forearm pinches. Compare joint positions against the motion reference, then inspect the same pose in a surface-normal view. In this view, color describes the direction a surface faces. Look for an abrupt change in the gradient near the wrist. Confirm it in the shaded render and measure the mesh before changing any weights.

| Source | Evidence | What to look for |
| --- | --- | --- |
| [Marco · multi-sport anatomy demo](https://x.com/menrva33/status/2137319759200895113) | Sample | Pause around 0:10 for the labeled muscle regions, 0:29 for the skateboard stance and 0:39 for runners side by side. Track the planted foot, line of the shoulders and direction of the forearm separately. |
| [Marco · release and validation status](https://x.com/menrva33/status/2137139331361816813) | Creator | The author describes verification in progress. Treat the anatomy overlay as a visualization. The posts alone cannot establish capture accuracy or the availability of a working package. |
| [Concert performance and two matching turntables](https://x.com/syanal364639/status/2137134773365784882) | Sample | Compare the overhead reaches at 0:11 and 0:19 with the arm extended at 0:26. In the companion turntables, pause near 1.5 s for the profile and 3 s for the back. Compare the same contour in color and in the normal view. |

The concert creator reports using a bare VRoid base, Blender and a custom toon shader in Unreal Engine 5.3.2. They describe switching from four still views to a color turntable for texture and a normal turntable for shape. They also describe preparing 30 expression turns and using Kimodo after a traced motion looked jerky. The posted views let us inspect the result. They do not isolate the contribution of each step. A rendered normal view also needs camera and coordinate information before it can guide reconstruction.

### A fixed-wrist test in a VRM player

We repeated the same wrist rotation on two pairs of VRM 1.0 exports in three-vrm. Hold the arm in its rest pose, rotate the normalized left hand by 1.38 radians about X and compare positions in world space. Keep the middle 60% of the forearm by distance along its axis. Require at least 90% total forearm weight per vertex, counting the new helper joints together with the original bone. Compare each sample to its own rest position.

| Rig | Matched vertices | Original surface travel | With twist | Absolute change in radius with twist |
| --- | ---: | ---: | ---: | ---: |
| A | 133 | 0.00 mm | 28.49 mm | 0.44 mm |
| B | 215 | 0.05 mm | 23.48 mm | 0.39 mm |

The last three columns are 95th percentiles. Both wrist centers stayed fixed. The arm surfaces turned while retaining nearly the same radius. The radius is each vertex’s perpendicular distance from the elbow-to-wrist axis. These figures measure one pose on two meshes. They are unsuitable as universal targets.

For a separate collision check, group the twist weights by anatomical region **before** deciding which triangles belong to the arm. Otherwise a vertex that used to have a single 0.9 forearm influence can disappear from a 0.72 cutoff test when split across two helpers at 0.45 each. Preserve each region’s total influence and compare the number of eligible vertices across exports.

## Using a rough 3D shot to guide video generation

Jay E of RoboNuggets shows a robot working among satellite dishes. A rough animation (previsualization, or previs) sets the camera path, action and timing. A still guides the look. The useful question for avatar work is which parts of the performance survive the change in appearance.

| Source | Evidence | What to look for |
| --- | --- | --- |
| [RoboNuggets · Astra and C++ walkthrough](https://www.youtube.com/watch?v=UYVDOcW9WvE) | Creator | At 4:17 Jay explains his choice of C++ for drafting shots. At 5:28 he explains how he connects Astra to a video generator. The talk gives no matched speed comparison with Blender or Three.js. |
| [Preparing the reference still · 7:01](https://www.youtube.com/watch?v=UYVDOcW9WvE&t=421s) | Creator | He takes a frame from the draft, develops it into a film still and supplies both the still and the moving draft as references. Taking the still from the shot gives both inputs the same starting composition. |
| [Robot comparison · 7:26](https://www.youtube.com/watch?v=UYVDOcW9WvE&t=446s) | Sample | Watch the diagonal wipe around 7:29. The angular surfaces on the left become weathered orange metal on the right. Follow the edges of the robot across the wipe. This example leaves facial acting, finger contact and consistency across cuts untested. |
| [Checking the color correction · 12:18](https://www.youtube.com/watch?v=UYVDOcW9WvE&t=738s) | Creator | Recoloring the walkers’ lights also changed warm light in the windows. Jay describes catching that spill and revising the edit. At 13:00 he recommends returning to the draft when the motion itself is wrong. |

**Proposed avatar test.** Use one short take in which a seated speaker picks up a phone, turns to profile and finishes a line. Keep the original dialogue and mark the first grip, closest elbow pass and last mouth closure.

1. Render the same poses from the intended camera and a side camera. Where the forearm overlaps the ribs on screen, inspect the deformed meshes for intersections. Fix any penetration in the source motion before generating footage.
2. Pair the moving shot with a still from that angle, using the approved 2D design to guide the face and hair. Keep the original 3D render for comparison.
3. Check the marked moments and the frames on either side. Does the phone stay in the hand as the fingers disappear behind it? Does the mouth close on the same sound? Check an untouched area too, such as the listener’s face. Record where the generated footage first diverges from the draft.

## Matched render passes for avatar inspection

| Source | Evidence | What to look for |
| --- | --- | --- |
| [Astra 3D Studio](https://github.com/0xCodez/astra-3d-studio) | Source review | The project demonstrates scene studies across Three.js, Blender and Unreal. For a character review, borrow the matched final, clay and wireframe views. Character weights, blink timing and expression coverage still need separate tests. |
| [Capture runner](https://github.com/0xCodez/astra-3d-studio/blob/5bcce5b57e8434bf8b8678474783c2036f58b2b3/tools/capture.mjs) | Source review | The renderer waits for the page to signal readiness and records an image digest for each pass. For a spring-driven face, settle the simulation once and hold that state through all three draws. Repeating a timestamp alone can leave hair in different positions. |
| [Capture checks](https://github.com/0xCodez/astra-3d-studio/blob/5bcce5b57e8434bf8b8678474783c2036f58b2b3/tools/capture-verify.mjs) | Source review | The validator rejects duplicate images and checks that camera, scene checks, physics and backend agree. Its camera test expects perspective. For orthographic portraits compare projection and camera matrices directly, then check bone transforms and morph weights. |
| [Silk deformation shader](https://github.com/0xCodez/astra-3d-studio/blob/5bcce5b57e8434bf8b8678474783c2036f58b2b3/examples/flags/silk.js) | Experiment idea | The hanging panel varies motion with distance below its anchors. Try a similar falloff on a ribbon or a lock of hair. Test the root against the scalp during a head turn, and measure the tip after the head stops. The cloth example alone gives no evidence of hair collision handling. |

**Local avatar check.** We adapted the three-pass idea in a separate Three.js viewer. Two VRMs at frontal and 40-degree views produced 12 images. Each triplet had identical camera and projection matrices, mesh transforms and morph weights, and three different image digests. Clay made the shape of the nose easier to see. The finished view exposed how much of the far iris the fringe covered. The wire overlay showed the triangle layout around the eyelid. To test movement, run a separate gaze sweep and a blink at each angle. A clean still cannot establish either.

## Matched poses and modeling iterations

| Source | Evidence | What to look for |
| --- | --- | --- |
| [4komaAI · versions 1, 3 and 5](https://x.com/4komaAI/status/2133018943942217925) | Sample | 30 s 2160p60 turntable. Compare the three full bodies at 0–12 s, fringe at 14 s, profile at 16 s, rear braid at 20 s and crown at 26 s. The author allowed installed Blender add-ons and speculates about hair. No specific add-on is confirmed. No moving rig test here. |
| [4komaAI · reference sheet](https://pbs.twimg.com/media/HZoA2w9aIAAw0cF.jpg?name=orig) | Sample | Three aligned body views, close face views, expressions, head construction, proportions, swatches and garment breakdown. The polygon numbers are targets on the sheet. |
| [bdsqlsz · reference calibration](https://x.com/bdsqlsz/status/2132888863458869557) | Sample | Inspect all four images. Separate head and body alignment, then compare profile masks and lash boundaries. Triangle and topology claims were not independently tested. |
| [bdsqlsz · stills versus runtime](https://x.com/bdsqlsz/status/2132900303876096224) | Creator | Test broken joins and frozen shading by moving the actor and changing the light. |
| [bdsqlsz · quality checks](https://x.com/bdsqlsz/status/2132901274404458641) | Creator | Set observable acceptance criteria before changing geometry. |
| [bdsqlsz · external validation](https://x.com/bdsqlsz/status/2132901542797922557) | Creator | A second system checks the output. Prefer rerunnable tests with a visible counterexample. |
| [bdsqlsz · stage timing](https://x.com/bdsqlsz/status/2133113633316253780) | Creator | Eight stages of 15–30 minutes are the author's estimate for that example. |
| [bdsqlsz · release status](https://x.com/bdsqlsz/status/2132904447156404580) | Creator | Compatibility testing was ongoing at posting. Check the actual repository and license before use. |
| [bdsqlsz · model choice](https://x.com/bdsqlsz/status/2133149264851390700) | Creator | The author considers the workflow portable. No cross-model comparison was provided here. |
| [bdsqlsz · context](https://x.com/bdsqlsz/status/2133182488088563807) | Creator | Follow-up about the game project. Treat clipping claims as unverified until animated tests are available. |
| [ignattoo · iteration comparison](https://x.com/ignattoo/status/2132624989899698673) | Creator | One image versus five views and several revisions. Separate the value of extra evidence from changing the prompt. |
| [ignattoo · reference instructions](https://x.com/ignattoo/status/2132625027832967526) | Creator | Use a top view for crown depth and three-quarter views for cheek and ear placement. |
| [nagi_aiwatch · Sumire](https://x.com/nagi_aiwatch/status/2132449523977060765) | Creator | Control chin radius numerically. Change one section at a time while protecting the front view. |
| [nagi_aiwatch · curves and materials](https://x.com/nagi_aiwatch/status/2132691787584319614) | Creator | The author describes headless Blender, generated curves and shader nodes. Compare painted detail before substituting a procedural surface. |
| [nagi_aiwatch · process](https://x.com/nagi_aiwatch/status/2132694942803988816) | Creator | Carry forward the working script and iterate from the last accepted render. |
| [nagi_aiwatch · effort](https://x.com/nagi_aiwatch/status/2132700446599102746) | Creator | Twelve exchanges and about three hours reported for this character. No general budget follows. |
| [0xCodder · revised brief](https://x.com/0xCodder/status/2132592070002979173) | Creator | Separate the master reference from the editable candidate. |
| [0xCodder · detailed brief](https://x.com/0xCodder/status/2132592347904880887) | Creator | Record the chosen reference views, materials and acceptance tests. |
| [0xCodder · scope](https://x.com/0xCodder/status/2132621625984266614) | Creator | This example starts with a 3D reference. Single-view reconstruction is a different problem. |
| [hajimetwi3 · four views](https://x.com/hajimetwi3/status/2131734608668700809) | Creator | Make a turnaround and check identity across generated views before modeling. |

## Rigged portraits and Gaussian splatting

| Source | Evidence | What to look for |
| --- | --- | --- |
| [Christof Salis · HumanOrbit Expression Studio](https://x.com/christofsalis/status/2133110248026386445) | Sample | The creator credits Astra with assistance. Watch the squint at 4 s, brow raise at 8 s and gaze control at 24 s. At 39–42 s he toggles between the portrait and the gray GNM v3 rig while holding a puckered mouth. The interface labels the portrait 3DGS. |
| [Salis · second portrait](https://x.com/christofsalis/status/2133134131261259981) | Sample | Watch the brow and cheek change at a three-quarter view around 10–15 s. Follow the smile through the turn back to center. Test the same expression on multiple identities. |
| [Salis · performance transfer and editing](https://x.com/christofsalis/status/2133286476389790157) | Sample | At 5 s check how eyelid closure, cheeks and nose move together. At 15–20 s the source stays on frame 812 while jaw, smile and camera angle change. This demonstrates editable playback. Capture latency and sustained live frame rate remain unmeasured. |
| [Salis · fitting the base head](https://x.com/christofsalis/status/2133285671229911380) | Creator | Salis reports fitting an existing head to a synthetic portrait using his own trained facial landmark predictor. Reproduction would need a similar fitting step. |
| [Salis · starting points](https://x.com/christofsalis/status/2133230402492142065) | Creator | He suggests fitting a parametric head such as GNM or FLAME to landmarks. Check the target eye shape and jaw silhouette before transferring human proportions to a drawing. |
| [Salis · lighting limitation](https://x.com/christofsalis/status/2133203514146898191) | Creator | At the time of the demo the author said the portrait could not be relit. Test lighting separately before using the technique in a moving scene. |
| [Google · GNM v3](https://huggingface.co/google/gnm-v3) | Reference | Public parametric human head model. The model card documents what the weights provide. The creator's portrait fitting and appearance renderer are separate steps. |
| [Qian et al. · GaussianAvatars](https://shenhanqian.github.io/gaussian-avatars) | Reference | Published approach that attaches small colored 3D elements to individual mesh triangles. Use it to study how surface detail follows a moving mesh. Salis has not confirmed an identical implementation. |
| [Bark · paired facial animation](https://x.com/barkmeta/status/2133268645539106935) | Sample | Watch the gaze and blink around 18.5–19.5 s. Paired footage alone leaves the source rig, rendering method and direction of transfer unresolved. |
| [Sean Shadmand · question about motion transfer](https://x.com/sshadmand/status/2133321548467732483) | Lead | Could a rig be driving a photo? Freeze the source, edit the jaw, turn the camera, then toggle mesh and final render at the same pose. This distinguishes editable controls from a synchronized video comparison. |

For an illustrated actor, start with the existing head and a short recorded blink, smile and surprised reaction. Pose the mesh from the original controls. Compare the mesh and the detail layer at the same frame from the front and both three-quarter views. Track lid margins, iris occlusion, cheek lift and hairline slip. Keep the 3D body and evaluate any custom face renderer separately from standard VRM playback.

## Performance and illustration

| Source | Evidence | What to look for |
| --- | --- | --- |
| [Mankyu · 24-second Live2D-style reel](https://x.com/manaimovie/status/2133180966571258316) | Sample | 14–18 s shows the cheek gesture, blink and wink. 20–23 s moves through stylized pupils, laughing lids and a wink. The clip shows timing, not an interactive runtime test. |
| [Mankyu · earlier movement](https://x.com/manaimovie/status/2132469072839500277) | Sample | Compare sleeve, waist and tail phase against a held camera. The shot crops out the face. |
| [Mankyu · painted surface](https://x.com/manaimovie/status/2132477793233731631) | Creator | The author attributes detail partly to the source drawing. Preserve approved line work. |
| [Mankyu · earlier failures](https://x.com/manaimovie/status/2132681027105808676) | Creator | Supply the character sheets and a short list of failures to resolve. |
| [Mankyu · separate 3D actor](https://x.com/manaimovie/status/2132462354898239747) | Creator | This is the 3D example paired with the four-minute walkthrough. |
| [Mankyu · tool reply](https://x.com/manaimovie/status/2132487103795831195) | Creator | Early comment about Blender. The subsequent breakdown is more specific about the stages. |
| [Mankyu · tool clarification](https://x.com/manaimovie/status/2132626296689811740) | Creator | The creator says Tripo was not used in that version. |
| [Mankyu · iteration history](https://x.com/manaimovie/status/2132679811130909145) | Creator | Keep earlier attempts and explain the remaining visible defect. |
| [Mankyu · four-minute 3D breakdown](https://x.com/manaimovie/status/2132791365281120381) | Sample | 0:05 six views, 0:25 turn samples, 0:45–1:05 section depths, 1:25 iris color, 1:45 profile mouth, 2:05 hair cross-sections, 2:45 highlights, 3:05 hair bones, 3:25 expressions, 3:53 timing. Distinct from the 2D-style clip. |
| [Dstudio · mouth repair](https://x.com/Dstudio_ai/status/2132516993626743005) | Creator | Check the closed silhouette and half-open mouth after auto-rigging. |
| [Dstudio · Tripo dance](https://x.com/Dstudio_ai/status/2132741370423243087) | Creator | Stage, effects and camera can mask facial errors. Also inspect an uncut unlit pose. |
| [Misakago · small angle](https://x.com/misakagogogo/status/2131961229275197692) | Creator | A 15-degree turn can reveal drift early. Check the far eye, fringe and lip center. |
| [makeryinc · layered loop](https://x.com/makeryinc/status/2131618364045074517) | Creator | Parts, PSD, mesh deformation and physics. Compare position and velocity where the 12-second loop joins. |
| [onofumi · Tripo and Charakuru](https://x.com/onofumi_AI/status/2132425995718434940) | Creator | Check eye bones in the destination, then verify gaze and blink together. |
| [shmopixbzn · browser presentation](https://x.com/shmopixbzn/status/2132580779712557136) | Creator | Keep model, lighting and framing fixed before making a renderer comparison. |
| [shmopixbzn · pipeline](https://x.com/shmopixbzn/status/2132583075552878937) | Creator | Identify the generation, conversion and display stages separately. |
| [shmopixbzn · surface detail](https://x.com/shmopixbzn/status/2132583234688909417) | Creator | Baked fur illustrates why a texture cannot prove strand dynamics. |

## Surcen’s VRoid and Blender tools

We checked the 15 product listings in Surcen’s roundup. The tests in the last column are suggestions. The eye experiment below used our own Blender and three-vrm setup.

| Source | Evidence | What to look for |
| --- | --- | --- |
| [Surcen · VRoid and Blender roundup](https://x.com/SurcenVtuber/status/2133906376254734718) | Creator description | The author groups ten tools that run outside Blender and five Blender add-ons. Check each tool’s supported file format and editor version. |
| [Surcen · Image to VRMA](https://surcen.booth.pm/items/8893102) | Product listing | Use a still for a pose study. Check the unseen elbow and wrist in profile before using the pose as a reference. |
| [Surcen · Chest Fit](https://surcen.booth.pm/items/8806604) | Product listing | Place a grid on the garment to make texture stretch visible. Compare the resting pose with a reach. |
| [Surcen · Reference Overlay](https://surcen.booth.pm/items/7763258) | Product listing | Lock the reference to the skull and nose bridge. Leave the pupils out of the alignment so the overlay can reveal gaze drift. |
| [Surcen · VRoid Thumbnails](https://surcen.booth.pm/items/8800249) | Product listing | Find the intended source project by its preview, then check its version before exporting. |
| [Surcen · VRM Material Effects Editor](https://surcen.booth.pm/items/8706892) | Product listing | Check a translucent accessory against the iris, fringe and lashes. Turn the head to expose sorting errors. |
| [Surcen · Custom Item Slot Changer](https://surcen.booth.pm/items/8698281) | Product listing | After moving an item, check the editing panel, visibility, physics and export. The author warns that switching slots can affect editability. |
| [Surcen · Parameter Clipboard](https://surcen.booth.pm/items/8697578) | Product listing | Compare transferred face and body settings on a copy of the VRoid project. Measure eye spacing again after the transfer. |
| [Surcen · Custom Item Thumbnail Labeler](https://surcen.booth.pm/items/8704307) | Product listing | Label similar clothing variants so the tested garment can be identified in a larger library. |
| [Surcen · Custom Item Base Template Remover](https://surcen.booth.pm/items/9220426) | Product listing | Test the cleaned item on a duplicate project. Check the silhouette and material list after reopening. |
| [Surcen · Real-time Multi-Angle Preview](https://surcen.booth.pm/items/8578917) | Product listing | The listing limits this plug-in to VRoid Studio 1.26.0 on Windows. For other versions, capture matched views in the destination renderer. |
| [Surcen · VRM Edge Trim](https://surcen.booth.pm/items/9396821) | Product listing | Check generated ruffles at the seam, under a raised arm and through a seated pose. Inspect the extra geometry after export. |
| [Surcen · Spring Bone Preview](https://surcen.booth.pm/items/8575815) | Product listing | Compare a fast turn and stop in Blender and in the player. Measure the tip relative to the head to isolate spring motion. |
| [Surcen · VRM Toggle Helper](https://surcen.booth.pm/items/8651657) | Product listing | The listing specifies VRM 0.x and MToon. Check the model version before planning accessory toggles. |
| [Surcen · VRM Collider UX](https://surcen.booth.pm/items/8656776) | Product listing | Inspect the referenced bone, group, offset and exported radius. Check a side lock against the cheek and shoulder at maximum turn. |
| [Surcen · Multi Angle Photoshoot](https://surcen.booth.pm/items/8690977) | Product listing | Render front, three-quarter and profile views of the same gaze. Keep the expression, light and simulation state fixed between cameras. |

### When the whites appear to follow the pupils

A sideways glance exposed a pink patch beneath one actor’s iris. The original white surface stayed still during gaze, but its texture contained skin color. A second problem showed up in motion. The controller multiplied gaze by the square of the open-lid fraction, so half-closed eyes kept only a quarter of the intended horizontal displacement.

1. Lock the head and camera. Hide the iris and highlights. Check the surface behind them from both sides. A white surface should extend under the entire path of the iris.
2. Give the sclera its own material. Keep the iris and painted pupil together on a separate surface. Let lid shapes change the visible opening. Keep the gaze target active through a blink.
3. With blink held constant, compare each vertex in head space against the same pose at neutral gaze. Test inward, outward, up and down on each eye at 0%, 25%, 50%, 75%, 90% and 100% closure. Across those 48 tests the gaze control moved neither sclera nor the opposite iris. Each tested iris moved at least 3.9 mm. This is a measurement on one rig, not a target for eye size or travel.
4. Reopen the export. Inspect the whites at either corner, the glints against the upper lid and the first frame after reopening. Check the controller separately if the exported shapes work in isolation but the pupil still snaps back in motion.

## Mazat and imported VRM characters

Try a round trip without edits before changing a finished actor. Mazat preserved the face of one custom VRM 1.0 character in our test. The editor recognized only some of its controls, and the metadata changed. Keep the original file and compare three things separately.

| Source | Evidence | What to look for |
| --- | --- | --- |
| [Pauly · Mazat announcement](https://x.com/PaulyEulerA/status/2133976256299573458) | Creator description | The demo introduces an editor for rigged anime, chibi and PS2-style game characters. Check whether a feature shown on a template also works on an imported rig. |
| [Mazat Studio](https://mazat.maravilla.fun/studio/) | Editor | Try a built-in character, then open a copy of a self-contained VRM and compare the available categories. |
| [Mazat · MCP tools](https://github.com/maravillalabs/mazat/blob/235ef9f24057759fb42347df7ea4d60bb1aef7cd/tools/mcp.js#L173-L222) | Local test | The server listed eight tools. We called inspect_avatar and matched all 18 material names in the input. The listing identifies which meshes use a material. A shared material can affect more pieces than its name suggests. |
| [Imported part detection](https://github.com/maravillalabs/mazat/blob/235ef9f24057759fb42347df7ea4d60bb1aef7cd/src/compose.js#L357-L386) | Local test | editableParts found nine used materials with base textures. Our character lacked the expected Face node and iris naming pattern. A working eye rig can still fail the editor’s face check. |
| [Editor category rules](https://github.com/maravillalabs/mazat/blob/235ef9f24057759fb42347df7ea4d60bb1aef7cd/src/editor.js#L400-L415) | Source review | Face detection also gates Hair and Body on imports. The test character qualified for Clothes, Shading and Motion. Check these conditions before spending time renaming materials or rebuilding a rig. |
| [VRM packing and project source](https://github.com/maravillalabs/mazat/blob/235ef9f24057759fb42347df7ea4d60bb1aef7cd/src/avatar.js#L81-L164) | Local test | Both projectSource and the export path wrote a blank author entry and omitted version, avatarPermission, commercialUsage, allowRedistribution and modification on the test file. Check credit and permissions against the source before sharing an export. |

1. **Rig data.** At commit `235ef9f` we used Node 24, an import recipe, `compose` and `packAvatar`. The embedded binary matched byte for byte. All 54 humanoid bones, 139 expressions, 531 morph bindings and 22 spring chains survived. We tested the code path locally, without uploading the actor.
2. **Visible motion controls.** Load both files in fresh instances of the same three-vrm player. Hold the camera, light and pose constant. Render rest, a smiling open vowel, a rounded vowel and a closed-eye laugh at 0°, 45° and 76°. The twelve 384 × 384 image pairs had zero differing pixels. This checks static poses. Play a head turn and stop separately to test spring timing.
3. **Editability and credit.** Record which categories open and compare the original and exported VRM metadata. A perfect render match cannot tell you whether the artist can keep editing or whether the credit survived.

## Rigify controls for a VRM actor

**Use the generated rig for posing in Blender. Keep the original VRM skeleton for delivery.** In our test a hand moved correctly in Blender, yet the exported file assigned that hand to a head control. Check the role of each bone after export, even when the exporter reports success.

| Source | Evidence | What to look for |
| --- | --- | --- |
| [nanoskript · vrm-rigify](https://github.com/nanoskript/vrm-rigify) | Project | Generate a control armature from an imported VRM. Rebind a copy of the meshes and check modifier order. The author flags naming conflicts with Rigify controls. |
| [Stable 0.4.0 · rig generation](https://github.com/nanoskript/vrm-rigify/blob/8a9b6042befb800ef61386b2a828e23d520fce95/vrm_rigify/__init__.py#L468-L499) | Code | Trace the metarig mapping, deform-bone renames and expression copy. A control with the right name can still have deformation disabled. |
| [0.4.1-rc.1 · finger and secondary bone changes](https://github.com/nanoskript/vrm-rigify/blob/c872fe0daab1b6d6b96f7e884362016c4d2afbfc/vrm_rigify/__init__.py) | Preview code | Compare rest axes before reusing finger curves. The preview fits the bend axis from the palm and transfers bone roll on selected chains. |
| [Preview test harness](https://github.com/nanoskript/vrm-rigify/blob/c872fe0daab1b6d6b96f7e884362016c4d2afbfc/tests/test_harness.py) | Tests | Check weighted groups, control dimensions, eye rest angles, bone roll and curl direction. Count how many fingers were actually exercised. |

### Why a moving wrist can pass a broken rig

**Local test, 20 December 2026.** We ran Blender 5.2.0 LTS and VRM Add-on 4.10.5 in isolated background sessions on copies of Hikari SixLayer 01 and Hinata SixLayer 02. Both imported with 54 assigned humanoid roles. We ran the stock stable checks, then ran individual checks from the preview harness against each build so that a widget failure would not hide later failures.

- **Hikari.** Stable covered all 70 weighted groups. The head widget measured 338 mm across for a 502 mm head-weighted span. The preview’s bone-roll test also flagged finger axes in the stable rig. The preview build passed the roll and curl checks.
- **Hinata.** Stable missed eight weighted groups with her original names. They were the chest, head, hips, neck, eyes and shoulders. Prefixing all joint names cleared that check but both builds then fitted just 15 metarig bones. The upper-arm control lined up with the shoulder, the hand with the forearm, and the curl check found no usable finger masters. A wrist movement alone would have missed this error.
- **Role-based rename.** On a fresh copy we matched the 54 humanoid roles by their VRM identifiers and gave just those nodes Hikari’s VRoid-style names. We verified that the binary data and all other JSON fields were unchanged. The preview fitted all 54, covered all 69 weighted groups and produced ten finger masters. This experiment reused names only. Preserve a reverse map for clips and scripts that address bones by name.

### Check the mesh and the exported file separately

We redirected the existing armature modifiers on 15 Hikari meshes and 12 Hinata meshes to the preview rigs. We retained the weights. The left-hand IK control moved by (−50, −80, −120) mm in armature space. Among vertices with more than 80% weight on that hand, median displacement was 152.64 mm on Hikari and 152.89 mm on the renamed Hinata. The opposite hand stayed still. Resetting the control returned the vertices to their rebound positions. Relative to the original imported rest meshes, maximum differences were 0.108 mm and 0.868 mm respectively.

In a separate stress test we fitted the head control’s display width and height to 105% of the head-weighted span and crown offset. Both widget checks passed. We moved the left-hand IK target from rest toward the midpoint of the chest bone. With no collision solver, Blender’s BVH overlap test returned these counts of triangle pairs between the left forearm or hand and the trunk.

| Actor | Rest | 65% | 80% | 90% | 100% | Reset |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Hikari | 0 | 0 | 0 | 24 | 124 | 0 |
| Hinata with role-based names | 0 | 99 | 81 | 93 | 104 | 0 |

Each corner needed more than 72% weight on a bone in the selected region. These counts depend on triangulation. They measure overlap in deliberately difficult poses, not depth or frequency during ordinary animation. Keep the [independent contact and foot checks](performance.md) after posing.

The generated armatures carried matching morph binding records for all 391 Hikari and 421 Hinata expressions. Both started with **zero assigned VRM humanoid roles**. We selected only the generated rig and its rebound meshes for direct VRM export. Hikari’s export was cancelled. Hinata’s file retained 421 expression entries but only 15 humanoid roles and none of her six spring chains. Its `leftHand` pointed to `MCH-ROT-head`. We rejected that file.

### Bake Rigify motion onto the original VRM skeleton

**The original avatars played the corrected motion without a live contact solver.** We tested a seven-second greeting with a wave, a deliberately deep reach into the chest and an open palm. We sampled both endpoints at 60 Hz for 421 poses per actor. The generated rigs stayed in Blender. Only the motion went into the VRMA files.

1. **Measure the transfer before solving contact.** Match bones by humanoid role. Remove each generated bone’s rest rotation from its evaluated world rotation, then express the result relative to its humanoid parent. Simply applying those rotations to the original skeleton lost up to 41.40 mm at Hikari’s wrist and 88.52 mm at Hinata’s. The segmented arm on the generated rig changed length during the reach.
2. **Reconstruct the elbow.** Keep the original upper arm and forearm lengths. Project the generated elbow onto the plane perpendicular to the shoulder-to-wrist line to get the bend direction. Solve the two lengths toward the wrist in that plane. Resolve forearm roll about the resulting axis. In an early pass Hinata’s wrist was in position while the forearm twisted nearly 180° and pinched the elbow. Inspect the profile during the entire gesture.
3. **Separate contact changes from transfer error.** Solve against each actor’s posed surfaces before export. Both hands were free to move. Contact correction moved a wrist by up to 71.00 mm on Hikari and 66.19 mm on Hinata. A fixed prop would require a separate grip test.
4. **Reopen and compare.** We loaded each original, byte-checked VRM with Three VRM and its own VRMA with Three VRM Animation. Each clip carried 52 bone rotation tracks, hip translation and 13 expression curves. Replaying through the animation mixer reproduced solved joint positions within 0.001 mm and the tested expression weights within 0.000004 at the keys. Foot bone origins moved less than 0.003 mm over this standing take.

| Actor | Peak wrist error before contact | Poses with arm/body crossings before contact | After VRMA reload | Crossings at additional midpoints |
| --- | ---: | ---: | ---: | ---: |
| Hikari | <0.001 mm | 110 / 421 | 0 / 421 | 0 / 420 |
| Hinata | 0.711 mm | 300 / 421 | 0 / 421 | 0 / 420 |

An independent triangle test checked arms and hands against trunk and leg regions. A separate arm-against-arm check also found zero crossings on reload. These tests count poses with at least one strict triangle crossing. They exclude mixed seams, coplanar touch, complete containment and loose accessories. A clear sample can still show a stiff wrist, a shoulder cutout or a hovering palm. The test did not establish sole contact, spring fidelity, prop handling or performance on other clips.

## Arm twist and clearance in anime-body

A hand can stay on its target while the skin around the forearm changes. Check both before adjusting the elbow or widening a stance. The [Hikari and Hinata contact tests](performance.md) cover a separate question about surfaces crossing.

| Source | Evidence | What to look for |
| --- | --- | --- |
| [anime-body v0.1.0 release](https://github.com/aigamedev916/anime-body/releases/tag/v0.1.0) | Local test | We checked the data file and WebAssembly module against the release checksums. Use the matching web code and keep the body parameters fixed. The generator supplies a base body without hair or clothing. |
| [Arm helper bones and weights](https://github.com/aigamedev916/anime-body/blob/v0.1.0/body_gen/README.md) | Implementation notes | Some bones undo part of the upper arm or forearm roll. Others copy a fraction of hand roll. Follow the skin weights to see which vertices respond. |
| [Preview pose and clearance code](https://github.com/aigamedev916/anime-body/blob/v0.1.0/web/pose.js) | Source and local test | Compare `moves` with the same pose and different twist shares. Test `room` separately. It estimates clearance from limb slices and selected body points, skips the arms-up pose and has no garment or prop input. |
| [GLB and VRM conversion](https://github.com/aigamedev916/anime-body/blob/v0.1.0/body_convert/README.md) | Export inspection | The VRM uses aim and roll constraints. A GLB player needs to interpret the extra twist data. Check the posed mesh in the intended player after import. |
| [Model Data Terms 1.0](https://github.com/aigamedev916/anime-body/blob/v0.1.0/LICENSE-MODEL.md) | Author terms | The code has an Apache 2.0 license. The generator data and resulting models have separate terms. Credit published works and keep standalone model files out of public downloads, including modified or dressed versions. The Japanese text governs. |

### Does the skin move with the wrist fixed?

We ran the v0.1.0 browser library under Node 24 with default parameters and the 70k setting. The model had 84,012 triangles in total. For the second pass we set every `bone_twist_share` to zero, preserving parents, weights and pose. We compared the same vertices using `placed` before and after that change.

Select vertices with at least 90% combined weight on bones whose names start with `leftLowerArm`. Keep those whose rest positions project onto the middle 60% of the elbow-to-wrist segment. This leaves 345 vertices. Sort their 3D travel distances and take the value at zero-based index `floor(0.95 × count)`.

| Preview pose | Left wrist joint travel | Forearm surface travel, 95th percentile |
| --- | ---: | ---: |
| Arms out | 0 mm | 0 mm |
| Stand | 0 mm | 0.04 mm |
| Walk | 0 mm | 12.13 mm |
| Sit | 0 mm | 17.07 mm |

The seated forearm’s mean distance from its bone axis changed by only 0.17 mm. Skin can travel around the arm while its thickness barely changes. These measurements establish motion of the skin. They cannot show whether pinching improved or a sleeve crossed the torso.

**Preview versus export.** The default walk received no clearance adjustment. With only `body_fat_pct` changed to 50, the preview opened the left and right upper arms by 2.83° and 7.13° respectively. The default VRM export had 54 humanoid bones and 36 node constraints (32 roll, 4 aim). The GLB carried 36 `extras.twist` entries. Neither export contained animation clips. We inspected the files and ran the preview math. Playback in a separate importer remains untested.

**Next test on an existing actor.** Hikari Master 02 and Hinata Master 02 each had 54 humanoid bones, zero VRM node constraints and no extra skin joints under either shoulder. On a duplicate, pin the palm to a prop, vary the roll distribution and compare a marked sleeve seam, elbow crease and wrist silhouette on the same frames. Then check the dressed mesh for crossings. Keep the original grip and shoulder motion as controls.

## VRoid arm shapes on an existing VRM

When a face, costume and performance already work, try borrowing proportions before replacing the body. In one test, a VRoid export supplied the shape of the upper arms. The target kept its own mesh connectivity, textures, skeleton, weights and face controls. The experiment used two local exports and Blender. The Studio bridge below is an option for authoring more reference shapes.

| Source | Evidence | What to look for |
| --- | --- | --- |
| [VRoid Studio MCP bridge](https://github.com/mcjo79/vroid-mcp) | Project documentation | This community bridge uses a BepInEx plugin in Studio. Check the tested editor version and try a duplicate project before batching edits. We did not run the plugin. |
| [Bridge tool reference](https://github.com/mcjo79/vroid-mcp/blob/main/docs/REFERENCE.md) | Reference | Inspect the available controls on the open character. Export a neutral body and a single changed slider with identical mesh reduction and visibility settings. Compare the actual vertices and saved dimensions. |
| [Pixiv · VRM export and editable projects](https://vroid.pixiv.help/hc/en-us/articles/15760756822297-I-want-to-learn-more-about-the-VRM-export-feature) | Reference | Retain the editable .vroid project when exporting. An exported VRM does not reopen as a native Studio character with its original authoring controls. |
| [Pixiv · Using a VRM in Dress-up](https://vroid.pixiv.help/hc/en-us/articles/39513464329881-What-is-VRM) | Reference | Dress-up can take a VRM as an avatar for fitting outfits. Keep that operation separate from sculpting the underlying body. |
| [VRoid Hub API and SDK](https://developer.vroid.com/en/api/) | Reference | The documented Hub interface covers avatar access. For local body modeling, check the editor or work from an export. |

**Match arms in bone space.** Start with two straight horizontal T-poses. Locate the upper-arm and elbow pivots from the humanoid bindings and inverse bind matrices. Check handedness using the named bones. In this pair the left arm pointed along opposite X directions, and depth also needed reversing. Use the shoulder-to-elbow distance as one unit. Exclude sleeves, hair and torso intersections from the skin sections.

**Fit the cross sections.** Cut triangles at 70 positions from 0.17 to 1.315 arm lengths. At each cut, record the upper, lower, front and back limits relative to the bone. Smooth the profiles, then blend the center offsets and radius ratios into the target. Limit the gain and fade the effect into the chest and forearm. Apply the same displacement field on the adjoining fabric panel. Transform normals by the inverse transpose of the local deformation gradient. Check for flipped faces and retain a zero-to-one shape key for review.

**What changed in this test.** At nine extra cut positions per side between 0.225 and 1.0, the mean absolute difference across the four limits fell from 11.8 to 5.3 mm after scaling to the target arm length. These samples use the same pair as the fit. They measure agreement with the reference in the rest pose, without establishing anatomical accuracy or better motion. Only the position and normal arrays of the skin and adjoining panel changed. A crease remained at high elevation.

**Check movement separately.** Compare the same frame at rest, horizontal, overhead and during a turn. Initialize both sets of spring bones after positioning the characters. Otherwise hair and clothing can start on opposite trajectories. If a crease appears only on a reach, inspect the bend weights and try a corrective driven by arm elevation before changing the resting silhouette again.

## Keeping a character consistent across reference images

When a new outfit changes the face, check which image the generator saw first. SleepyZone Character Studio keeps an ordered set of identity images separate from styling choices. Its method works with an agent’s existing image tools. A character card is useful for visual comparison. It contains no measurements of bone placement, skin weights or expressions in motion.

| Source | Evidence | What to check |
| --- | --- | --- |
| [SleepyZone · Character Studio announcement](https://x.com/zone__online/status/2134679154184634503) | Creator | The author describes using the same local library from an agent and the DeepSeek Harness plugin. |
| [Character Studio · method](https://github.com/sleepy-zone/sleepy-character-lab/tree/a97e6b0953599c8e01885fda8bbd40e379964e83/skills/sleepy-character-studio) | Documentation | Decide whether the deliverable is a character reference, a reusable styling asset or a scene render. |
| [Character Studio · library records](https://github.com/sleepy-zone/sleepy-character-lab/blob/a97e6b0953599c8e01885fda8bbd40e379964e83/skills/sleepy-character-studio/references/data-model.md) | Schema | The first of up to six reference IDs is primary. Keep its source image when changing a character card. |
| [Character Studio · validation](https://github.com/sleepy-zone/sleepy-character-lab/blob/a97e6b0953599c8e01885fda8bbd40e379964e83/skills/sleepy-character-studio/references/validation.md) | Documentation | Place identity before selected assets and choose at most one item per asset type. |

**Proposed check for a VRM.** Put the approved neutral front view first. Keep the three-quarter view, profile and back as separate references. Change only the outfit, then compare the two front views at the same eye spacing. Check the jaw, eyelids and hairline before rebuilding geometry. Reserve a second angle for a blind comparison after the change. We reviewed the method and schema without running an image generation job.

## Building a character from multiple views

| Source | Evidence | What to look for |
| --- | --- | --- |
| [LANDO · six views and a turnaround](https://x.com/land0jp/status/2134271231612649817) | Creator | This Blender experiment bypasses Tripo. Four T-pose views plus a top and bottom view supply palm and sole references. The artist adds a generated turn, splits hair into fringe, left, right and back, then adjusts the part at the crown. At 0:07 compare the two raised hands in the reference and the result. The author leaves out the measurement procedure. |
| [LANDO · credits for the eyes and hair](https://x.com/land0jp/status/2134271619019452537) | Reference | This reply points to the six-layer eye and Miura’s reference sheets. It connects the examples without independently verifying the resulting topology. |
| [Miura · reference angles](https://x.com/YouMiurakKRF/status/2132633238791458907) | Creator | The artist describes using PixAI concept art, many angles and strongly shaded clay renders. Compare the root of a lock against a fixed skull landmark before trusting a shaded groove as a part boundary. |
| [Tripo hashtag](https://x.com/hashtag/Tripo?src=hashtag_click) | Lead | Search results change. The two posts below identify the specific workflows found here. |
| [Sayaka · Smart Mesh P2.0 production sequence](https://x.com/sayaka_aiart/status/2103669362196619546) | Creator | Paid partnership. The creator downloads the generated mesh, cleans up parts and topology, then reimports it for Smart UV and texturing. Head and body assembly, rigging, expressions and secondary motion still follow. Compare the untextured neck boundaries before committing to UVs. |
| [Adnyer · Tripo hair, tip 02](https://x.com/SU_adnyer/status/2128436588367532347) | Creator | An independently generated fringe can carry a second scalp shell. Hide the main skull and inspect the underside of the bangs. Mark the unwanted shell separately from the root overlap needed to cover the part. |
| [Guruten · character assembly](https://x.com/guruten2012/status/2134186754072777170) | Sample | The standing viewer shows a clothed model with a height scale. The creator describes bones as the next step. A neutral pose leaves elbow weighting and sleeve clearance untested. |
| [Guruten · earlier desktop comparison](https://x.com/guruten2012/status/2134181605367505173) | Creator | The quoted post describes bringing the character and reference cards together on desktop after running into manual adjustment limits in Muse. Keep the card and the mesh available for separate inspection. |
| [Hakura · outfit sheets 02–16](https://x.com/haku_Degozaimas/status/2134193564238368963) | Sample | The first sheet separates a sports outfit into a main silhouette, individual garments, accessories and detail views. Use the fifteen-image collection for design reference. A garment sheet leaves the back surfaces, seams and deformation weights to the modeler. |

**Proposed comparison.** Keep the same approved head and the same camera. Try a continuous hair mesh and a version with separate fringe, sides and back. Inspect the untextured roots first, then compare the ear on both sides through a turn. Replay a shoulder lift and a fast stop to expose hair passing through the neck. Reserve an independently drawn angle for judging identity. A turnaround generated from the input sheet can help guide construction but cannot independently confirm the result.

## Choosing a Tripo experiment

**Two ways to build the same actor.** Tripo’s game character tutorial and Charakuru both generate the head and body separately. This gives the face its own detail budget. In Tripo’s tutorial the artist compares several P2 heads, repairs just the bow with Edit Mesh, assembles the parts outside Studio and brings them back for automatic body rigging. Charakuru guides the artist through reference checks, mesh approval, fitting and a VRM export with facial expressions and eye controls.

**How to compare them.** Save each first export before touching up the face. Use the same lens and the same recorded blink, glance and spoken line. Check which controls actually move the eyes. In the [Hikari playback study](cases.md), the first minute carried gaze through expression tracks even though the model had weighted eye bones. Test automatic camera gaze separately so it cannot mask a missed glance.

What do you want to find out about the character? Use the approved drawing as the identity reference. When possible, reserve an independent three-quarter view and a short performance for evaluation. If the drawing is the only available reference, label the generated views as inferred.

| Question | Route to try | What could fool you |
| --- | --- | --- |
| Do the proportions read in 3D? | Start from a description or a single full-body image. Inspect the bare mesh from behind. | A convincing front can hide an invented hairstyle or an unfinished costume. |
| Do extra views help? | Supply two to four matching views. If starting from one picture, review the generated sides and back before requesting geometry. | A model may faithfully reproduce inconsistent reference sheets. |
| Is the face actually sculpted? | Compare a high-detail H3.5 head against a P2 head using the same references, scale, lens and flat material. | A projected nose or mouth may look convincing until the color is disabled. |
| Can it act? | Test a full-body P2 mesh with a motion clip, or use Charakuru’s separate head and body approach below for a VRM. | A humanoid skeleton can pass a walk test even if the eyes and mouth barely move. |
| Can we preserve an approved performance? | Try a new hairpiece or costume on a copy of the existing rig. Check attachment points, weights and collisions in Blender. | A replacement mesh does not automatically inherit the old vertex order or expression bindings. |
| Is an existing asset salvageable? | Import a copy, isolate parts, repair hidden surfaces, simplify or retexture only where needed, then recheck the export. | A texture upgrade cannot repair a broken silhouette. Segmentation can expose holes. |

**Compare costs at the same stage.** In the December 2026 Studio price table, H3.5 costs 30 base credits per generation and P2 costs 100. A pair of P2 meshes therefore starts at 200 for geometry alone. Image creation, UVs, materials, rigging and retries can change the total. Studio MCP shares Studio credits. Its documentation excludes web trials and free retries. Check current pricing and usage before budgeting a run.

| Source | Evidence | What to look for |
| --- | --- | --- |
| [Tripo · H Series](https://www.tripo3d.ai/product-doc/studio/ai-3d-models/h-series-hd-model) | Reference | H3.5 creates triangles. A dense sculpt can serve as the visual reference for a lighter deforming mesh. |
| [Tripo · P Series](https://www.tripo3d.ai/product-doc/studio/ai-3d-models/p-series-smart-mesh) | Reference | Compare quad flow near eyelids, mouth corners and shoulders at the same pose. Count the faces on the result. |
| [Tripo · segmentation](https://www.tripo3d.ai/product-doc/studio/module-post-processing/segmentation) | Reference | Compare generating parts up front with segmenting a finished model. Inspect the surface underneath each removable piece. |
| [Tripo · Studio credits](https://www.tripo3d.ai/product-doc/studio/getting-started/pricing-credits) | Reference | Price one mesh separately from the complete avatar. Review the cost of each follow-up job. |
| [Facial Animation · Blender and Unity](https://github.com/mdj128/facial-animation) | Project | An alternative for testing a prepared speaking head before manually attaching it to a rigged body. Inspect mouth depth and dental placement before judging lip sync. |

Search the [library](catalog.html) for “Tripo” to find the separate multiview, rigging and Studio MCP references.

## Fitting a new outfit to an existing actor

**Keep a copy of the approved body beside the new outfit.** Compare the face, shoulder width and limb lengths before accepting an automatic assembly. Fit the clothing to that body. Once the pieces line up, test a walk with the upper arm swinging past the sleeve and the elbow passing the waist.

| Source | Evidence | What to look for |
| --- | --- | --- |
| [Karasukami · modular character summary](https://x.com/karasukami_ai/status/2134606778491130059) | Commentary | This points to Siro’s example below. Count them as one project. |
| [Karasukami · article and tutorial index](https://karasukami.com/en/news/siro3dcg-tripo-agentic-canvas-blender-dressup-3d-character/) | Secondary source | Follow the original tutorial to see which parts still needed hand fitting. |
| [Siro 3D CG · outfit example](https://x.com/siro3dcg/status/2134225900963242106) | Creator | The creator generated parts separately in Tripo Agentic Canvas and assembled them in Blender. |
| [Siro 3D CG · dressing an AI character](https://www.youtube.com/watch?v=rRUCTnlhrQY) | Tutorial transcript | At 4:25 the head, body, clothes and shoes enter assembly. At 4:39–4:56 the proportions fail. At 5:19–5:42 Blender proportional editing and Connected Only help isolate nearby strands. At 6:24–6:36 the walk exposes arm intrusion. At 7:16 the creator reuses the head and body for a second outfit. |
| [Siro 3D CG · example files](https://siro-azarasi.booth.pm/items/9312668) | Listing | The listing offers uniform and casual versions in VRM and Blender formats. Files and skin weights were not inspected. |
| [Tripo · Agentic Canvas guide](https://www.tripo3d.ai/product-doc/studio/agentic-canvas/agentic-canvas-guide) | Documentation | Use Control mode to inspect each part before spending credits on downstream steps. |
| [Nabetaro · first refinement](https://x.com/_nbtr/status/2134324903654703173) | Creator | The initial post describes refining a Tripo and Charakuru avatar in Blender with Astra. |
| [Nabetaro · three stages of refinement](https://x.com/_nbtr/status/2134631088895279392) | Creator | The creator reports another half day of adjustment while retaining existing bones. The raised-arm comparison is useful for the sleeve opening and shoulder contour. Bone retention alone says little about weight quality. |

For an existing VRM, test only the replacement clothes and shoes first. Preserve the original skeleton, compare both armpits from the side and repeat the test after export. The wardrobe visibility checks below cover a different failure mode.

## Gen3DtoVRM wardrobe switching

**Reuse the actor and test one removable piece first.** Changing hair or clothing can preserve a carefully tuned face, skeleton and expression set. Check whether the player can hide the entire piece, including its outline, while the facial controller runs.

| Source | Evidence | What to look for |
| --- | --- | --- |
| [ArachniJinVT · Gen3DtoVRM 2.02](https://x.com/ArachniJinVT/status/2134712179211567530) | Creator | The announcement introduces wardrobe changes, expression adjustments, SpringBone setup and browser previews. Verify the delivered VRM in the intended player. |
| [Gen3DtoVRM · BOOTH listing](https://booth.pm/ja/items/8892966) | Product documentation | The author describes a T-pose humanoid mesh and a permitted VRM 1.0 reference. Image-to-mesh generation happens externally. Wardrobe can export per combination or use binary custom expressions and material changes in one file. |
| [VRM 1.0 · binary expressions](https://github.com/vrm-c/vrm-specification/blob/master/specification/VRMC_vrm-1.0/expressions.md) | Reference | A binary weight of 0.50 stays off. Test 0.51, then zero. Check the rendered surface as well as the expression value. |

### Hair visibility in a live player

**Local player test, 20 December 2026.** We added a synthetic binary expression in memory to Hikari SixLayer 01 and Hinata SixLayer 02. It drove the base color alpha of a tail hair material from one to zero. We used the lab’s Three VRM player with Three.js r170. This first test isolated player behavior. The next section covers the downloaded add-on.

- **Check alpha and material sharing.** An opaque material remained visible on both actors. With alpha masking at 0.5, Hikari’s four primitives shared one material and its opacity reached −3. Giving each primitive its own material and binding produced the expected zero. Check for duplicate applications before splitting materials in a production asset.
- **Check the outline and the scalp.** Hinata’s fill reached zero while the separate MToon outline stayed at one. We synchronized the outline opacity to the fill and updated its shader uniforms. Removing the ponytail also exposed a dark patch at the root. Inspect the uncovered surface before approving a hairstyle.
- **Keep the wardrobe choice outside face animation.** The live face controller cleared the selection on all 120 steps per actor. Reapply it after the face controller, update the VRM, synchronize the outline and render. With the selection restored, both actors matched an independently hidden material reference on 120 of 120 frames each. Switching back restored opacity to one for the next 120 steps each.

The image check compared the same pose at 640 × 640 from a rear three-quarter view. It counted pixels where any RGB channel differed by more than four levels out of 255. Hiding the target changed 13,107 pixels on Hikari and 22,093 on Hinata in the static control. The test covers one hair group per actor. Garment fit, skin weights, spring collisions and mouth or eyelid generation still need separate checks. When a player lacks the required material controls, try one VRM per outfit.

### What survived the Gen3DtoVRM 2.02 export?

**For a color change, keep the original mesh.** We tested the downloaded add-on in Blender 5.2 LTS with VRM Add-on 4.10.5 on 20 December 2026. We called the Wardrobe assembly and export functions in background mode on copies of two finished actors. Each variant used the same skinned ponytail geometry with separate materials. One had a cool accent so we could see which variant was active.

- **Hinata SixLayer 02** exported directly. The export retained 54 humanoid bone assignments, 421 existing expressions and six spring chains with the same joint counts. The ponytail lost some outline definition.
- **Hikari SixLayer 01** failed the material check on six unlit materials. Temporary MToon definitions allowed export. All 54 humanoid assignments and 391 existing expressions survived, but the mouth line and parts of the hair turned white. In the front view, 95,759 pixels exceeded the threshold above. Restoring the six material definitions alone left 30,599 changed pixels. Hikari had no VRM spring chains before or after export.
- **Both exports** added a binary `HairSwitch`. We compared bone names and the morph target names and weights of every original expression. Those checks passed even on the visibly damaged export. Compare pictures as well as rig data.

Version 2.02 switched these materials to alpha masking at 0.5 and disabled their generated MToon outlines. The extra outline synchronization from the synthetic test was unnecessary here. The default stayed visible at 0.49 and 0.50. The accent appeared at 0.51 and 1.0. Returning to zero restored the default. For each actor the face controller cleared the switch on 120 of 120 steps. Reapplying it after the face update and before `vrm.update()` matched the control with the inactive variant explicitly hidden on all 120 frames.

**Separate color-only test.** We transferred the exported accent RGB to a binary material-color expression on each original VRM. We kept alpha at one, gave each affected primitive its own material and left the binary mesh and texture data unchanged. Both default views on both actors had zero pixels above the same threshold. The accent held for 120 steps per actor and returned to the original color for the next 120. This shortcut covers recoloring. A different hairstyle or garment still needs a geometry switch, exposed-surface inspection and motion tests. We did not test automatic rig generation or the full interactive workflow.

## Charakuru 2.0 and camera gaze

Can an exported character track the camera without overriding a recorded glance? Separate the generated mesh, the controls stored in the VRM and the application choosing a target. Compare the [Hikari playback measurements](cases.md) before adding another eye controller.

| Source | Evidence | What to look for |
| --- | --- | --- |
| [Isk真白 · Charakuru overview](https://x.com/iskunzhenbai/status/2133450247531794681) | Lead | The translated post describes a 90-minute build and camera gaze. Trace the timing to the release notes and the gaze behavior to the viewer. |
| [Charakuru · project](https://github.com/nanocle/Charakuru) | Project | Claude Code or Codex follows the authoring procedures. The user reviews intermediate results. Tripo Studio spends credits to generate the meshes. |
| [Nano · v2.0.0 release and download](https://github.com/nanocle/Charakuru/releases/tag/v2.0.0) | Creator | The author timed one full run at 1.5 hours. The earlier five-hour figure was an estimate. The notes give no comparative token counts. |
| [Charakuru · illustrated tutorial](https://github.com/nanocle/Charakuru/blob/v2.0.0/docs/tutorial.md) | Guide | The agent prepares four views each of the head with hair and the T-posed body. Inspect both meshes separately, then check scale, shoulder motion, expressions and a recorded clip. |
| [Charakuru · VRM expression mapping](https://github.com/nanocle/Charakuru/blob/v2.0.0/docs/vrm-expression-integration.md) | Reference | The guide maps 26 authored keys to 13 preset and 18 custom expressions. A compound emotion can reuse the same shapes as its components. Inspect overrides when blink, gaze or speech disappears. |
| [Charakuru · license for v2.0.0](https://github.com/nanocle/Charakuru/blob/v2.0.0/LICENSE) | Reference | Nano describes the kit as source-available. Sections 2–4 cover usage and redistribution. Section 6 addresses outputs separately. Use the upstream download for the kit. |

**What we inspected.** The release archive matched GitHub’s published SHA-256 digest `bfc440780d2ba1010171309bfbc43f7e2499c61e6bcd115a6d33e9c74cf9ba57`. This was a source inspection. We did not run a timed generation or evaluate a finished Charakuru avatar.

- **Geometry and materials.** The release ZIP’s `public/production.mjs` sets one P2 candidate per part, head and body, each targeting 20,000 quad faces. It requests 4096-pixel textures for up to five groups covering hair, face, upper body, lower body and accessories. The groups are independent of spring assignments. In `scripts/tripo-project.mjs`, a smaller texture can trigger a warning and still pass. Inspect the exported maps.
- **Revisions.** The tutorial allows a head or body retry before finishing. Later, `scripts/requests/remake.mjs` supports restarting a copy at several stages, including rigging or expressions. Keep the approved branch for comparison.
- **Rig.** In the release ZIP, `scripts/expression-gaze.py` assigns the selected iris, pupil and glint geometry to the eye bones. Lids stay independent. Default travel is roughly 12° outward, 8° inward and 8° vertically. Refit these limits to the visible opening on your character.
- **Viewer.** In `public/app/three/stage.mjs` the active camera supplies the gaze target. The animation preview in `public/preview-avatar.mjs` disables automatic targeting and creates a rotation proxy for the clip. An exported rig still needs a viewer or animation to decide where to look.
- **Verification.** `scripts/verify-gaze.mjs` checks for weighted vertices and measures both bone rotations in four directions. A passing result can still leave a glint behind or a pupil visible through a closed lid. Inspect both eyes in motion.

## Checking a generated character in Blender

A hand can follow the right path while the shaft cuts through a glove. To test the grip, compare the surfaces after the bones and shape keys have moved them. To test skating, track the part of the blade that should touch the ice. A stationary ankle alone cannot establish blade contact.

| Source | Evidence | What to look for |
| --- | --- | --- |
| [CheshireMew · character-3d](https://github.com/CheshireMew/character-3d) | Project | Blender tools and instructions for an assistant working from art or an existing model. Start with an approved version and keep the original available for comparison. |
| [Repairing generated meshes](https://github.com/CheshireMew/character-3d/blob/5b5115cb8fca28b7c9dc37fa9e4d878d5b449695/references/generated-models.md) | Guide | For a Tripo import, separate errors in the silhouette from painted artifacts before choosing what to edit. |
| [Reference overlay](https://github.com/CheshireMew/character-3d/blob/5b5115cb8fca28b7c9dc37fa9e4d878d5b449695/scripts/reference_overlay.py) | Code | Align a render using stable points outside the feature under test. Aligning on the jaw can conceal the jaw error you want to measure. |
| [HairLab constraints](https://github.com/CheshireMew/character-3d/blob/5b5115cb8fca28b7c9dc37fa9e4d878d5b449695/scripts/hairlab/solver.py) | Code | The solver checks sampled locks against the head, neighboring locks and an eye ellipse. Try one fringe in front and profile views before rebuilding a hairstyle. |
| [Fitting skin weights](https://github.com/CheshireMew/character-3d/blob/5b5115cb8fca28b7c9dc37fa9e4d878d5b449695/scripts/skin_tools.py) | Tested | Supply target vertex positions and the predictions of candidate bones across poses. Reserve other poses for validation. |
| [Motion checks](https://github.com/CheshireMew/character-3d/blob/5b5115cb8fca28b7c9dc37fa9e4d878d5b449695/scripts/production_audit.py) | Tested | The motion report samples whole frames, measures world-space drift of a bone head and checks specified pairs of distinct mesh objects. |

**Local test at `5b5115c`.** In Blender 5.2 we ran `motion_report` on a stationary stickhandling clip at 30 fps. For frames 1–180, we paired the skinned body, including the gloves, separately with the shaft, grip tape, end knob and blade. No pair intersected at a sampled frame. As a positive control we placed a duplicate shaft through the chest in an unsaved scene. The checker flagged all three frames tested, beginning on frame 1.

**What this missed.** The sleeves and torso belong to the same mesh. The function rejected a body-to-itself pair. For that case, select disjoint triangle regions in the rest pose, keep the selection through skinning and check the exported motion at whole and half frames. Inspect adjacent frames around any hit. A moving hand also needs a grip target relative to the shaft, since a good grip travels through world space.

**Separate numerical check.** We supplied `fit_weights` with five synthetic poses, five candidate bones and a three-influence limit. It recovered the known 25%, 60% and 15% influences and matched two withheld poses within 1e-12 in the test coordinates. The artist still has to specify how a real sleeve or eyelid should deform.

## Three Tripo workflows for a character

Choose by what you want to keep. For one replacement part on an approved rig, try **Agentic Canvas** in Control mode. For a new avatar with a VRM export, use **Charakuru**. For repeated mesh tests with the same four views, save a **ComfyUI** graph. These are separate workflows from [McK’s channel](https://www.youtube.com/@mck3D/videos). The videos show specific runs. The checks below are suggested acceptance tests.

| Source | Evidence | What to look for |
| --- | --- | --- |
| [McK · Agentic Canvas](https://www.youtube.com/watch?v=1salcINZ4B8&t=234s) | Guide | Sponsored. At 3:54 he repairs individual pieces. At 5:25 he supplies a full character as a fit reference. The automatic assembly still needs manual scaling and alignment in Blender at 5:51. His simpler mesh needed less cleanup. |
| [Tripo · game character walkthrough](https://www.tripo3d.ai/tutorials/agentic-canvas-game-character) | Documentation | Phase D shows how to swap just the head. Keep the complete character available to check the scale of each part. |
| [Tripo · Astra character workflow](https://www.tripo3d.ai/blog/gpt-6-astra-3d-character-workflow) | Guide | A separate example fits head and hair to a fixed clothed body in Blender before rigging. Test a wave before committing to longer motion. |
| [McK · Charakuru and P2](https://www.youtube.com/watch?v=o9ESyinhV1w&t=240s) | Guide | Sponsored. Four views of the head with hair and four of the body with clothes form two independent sets. At 5:01 he compares several candidates per part. At 8:55 he reports neck separation and weight issues. See the Charakuru 2.0 section above for default candidate counts. |
| [McK · ComfyUI](https://www.youtube.com/watch?v=zYqVG1xoe_c&t=285s) | Guide | Multiview at 4:45 and task IDs at 9:05. The extension has since retired Refine and Stylize. |
| [Tripo · embedded example graphs](https://github.com/Tripo-Developer/ComfyUI-Tripo/tree/6097ab207f9ae38d6457b3f28a7d4069dfe92d3b/workflows) | Project | In this revision, the graph in `multiview_to_model.png` leaves `image_right` empty. Add a fourth loader for the opposite profile. The graph in `retarget.png` contains rig and conversion nodes but lacks a retarget node. Check node types before running. |
| [Comfy · Partner Nodes](https://docs.comfy.org/tutorials/partner-nodes/overview) | Documentation | Built-in partner nodes spend Comfy credits. The separate Tripo extension uses a Tripo API key. Confirm which node you loaded before queuing. |

**Suggested Canvas prompt for a replacement part**

> Use the existing character as a scale and fit reference. Work on the selected garment alone. Preserve the neckline, arm openings, hem, construction and colors across front, left, back and right views. Pause for approval of all four views. Then generate one separate textured mesh with a clean inner edge at each opening. Stop before assembly and rigging.

In Blender, fit the part to a copy of the approved rig. Transfer weights from the corresponding body surface as a starting point. Compare the rest pose, raised arms, elbow bend and torso twist from the front, side and back. Check the neck and underarms in wireframe. If the gap appears only in motion, check joints and weights before generating more geometry.

| Source | Evidence | What to look for |
| --- | --- | --- |
| [McK · retopology](https://www.youtube.com/watch?v=V9iRr6Sf3kk&t=149s) | Guide | Eye and mouth loops at 2:29, then shoulders, elbows and wrists at 3:33. |
| [McK · texture transfer](https://www.youtube.com/watch?v=hdlwLMUWuPk&t=220s) | Guide | Keep vertex order on the duplicate bake cage. Bake diffuse color without direct or indirect lighting. Inspect fingers and clothing seams at 7:52. |
| [McK · Puppet Studio](https://www.youtube.com/watch?v=bGeShIGoaQo&t=131s) | Guide | Check wrist depth in profile, then compare a bend with the weight map. |
| [McK · rigging add-ons](https://www.youtube.com/watch?v=ycsUyabsaWk&t=176s) | Guide | Separate a misplaced finger joint from a binding error. Inspect hand weights after attachment transfer. |
| [McK · Auto-Rig Pro](https://www.youtube.com/watch?v=rQqTLJGctVs&t=76s) | Guide | Locate the shoulder inside the clothing silhouette and orbit to verify finger depth. |
| [McK · Faceit](https://www.youtube.com/watch?v=FSCjDZKQiY8&t=77s) | Guide | Check face topology and separate eye geometry before setting landmarks. |
| [McK · facial shapes](https://www.youtube.com/watch?v=mY5Qrpcrf18&t=223s) | Guide | Test a single blink, mirror it and check gaze separately at 5:16. |

## Tripo tools for character generation and motion repair

For an expressive VRM, start with the Charakuru checkpoints above. For a rig that already has a good face but pulls at the chest, inspect Bakboem’s weight scripts first. Changing the image generator will tell you little about a problem that appears only when the arm lifts.

| Source | Evidence | What to look for |
| --- | --- | --- |
| [Florence · twelve Tripo tools](https://x.com/flxrnc/status/2135027601240478079) | Lead | Paid partnership. The video introduces Charakuru and AI Character Pipeline around 16–21 seconds. The samples show different characters. There is no matched pose or weight comparison. |
| [Tripo for Codex](https://developers.tripo3d.ai/en/docs/codex-plugin) | Guide | Follow the request from Codex to the Tripo generation task and the downloaded model. Record the service and settings that actually made the mesh. |
| [MCP for Blender](https://github.com/ahujasid/mcp-for-blender) | Project | Control an existing Blender scene. Use the same camera and lighting to inspect two imports. |
| [Tripo for Blender](https://github.com/Tripo-Developer/tripo-3d-for-blender) | Project | Generate from text or an image through the Tripo API in Blender. Use the bridge below to transfer an existing asset. |
| [ComfyUI-Tripo](https://github.com/Tripo-Developer/ComfyUI-Tripo) | Project | Save separate outputs around segmentation, mesh completion, retopology and UV generation. Find the first stage that changes the silhouette or splits a seam. |
| [Tripo bridge for Unity](https://www.tripo3d.ai/blog/tripo-dcc-bridge-for-unity) | Guide | Check the material in the target render pipeline and verify that the selected animations arrived. |
| [Tripo bridge for Unreal](https://www.tripo3d.ai/blog/tripo-dcc-bridge-for-ue) | Guide | Match the plug-in to the editor version. Inspect the model and imported animation assets separately. |
| [Tripo export guide](https://www.tripo3d.ai/help/features/how-to-export-and-import-to-dcc-tools) | Guide | The roundup’s Roblox link goes to a general export page. Check the destination and file format before transfer. |
| [Roblox Studio transfer instructions](https://www.tripo3d.ai/blog/how-to-make-roblox-ugc) | Guide | Check the connection in Tripo Studio, the desktop bridge and the Roblox Studio plug-in. Marketplace validation is a separate step. |
| [Tripo CLI](https://developers.tripo3d.ai/en/docs/cli) | Guide | Check the environment and credit balance with the diagnostic command before submitting a generation. |
| [Charakuru](https://github.com/nanocle/Charakuru) | Project | Review the separate head and body candidates before assembly. Test expression combinations and camera gaze after VRM export. |
| [Bakboem · AI Character Pipeline](https://github.com/bakboem/ai-3d-character-pipeline) | Project | One clothed mesh goes through Tripo rigging, Blender cleanup, Mixamo baking and GLB motion repair. Check VRM expressions and springs independently if adapting those steps. |
| [TripoSR](https://github.com/VAST-AI-Research/TripoSR) | Project | Inspect a reconstruction from a single image, especially the unseen side. Rigging and deformation tests come later. |
| [Tripo Studio MCP](https://github.com/Tripo-Developer/Tripo-Studio-MCP) | Project | This integration signs in to a personal Studio account through OAuth. Check which account owns the generation before comparing costs. |

**Source inspection, 21 December 2026.** These links pin one revision of Bakboem’s code. We inspected the scripts and ran an independent [seam and thigh-weight check](performance.md) on two VRM revisions. We did not run the upstream character build.

| Source | Evidence | What to look for |
| --- | --- | --- |
| [Chest and neck weights](https://github.com/bakboem/ai-3d-character-pipeline/blob/db5cb0411cfb82bd47880fe29d4b5c11997ab2e4/stage3-refine/blender/torso_weights.py) | Reference | Lift one arm and watch the center of the chest and the neck. Measure how far clavicle and upper-arm influence extends toward the spine before choosing a falloff for this body. |
| [Arm weights and UV seams](https://github.com/bakboem/ai-3d-character-pipeline/blob/db5cb0411cfb82bd47880fe29d4b5c11997ab2e4/stage3-refine/blender/arm_weights.py) | Reference | The experimental script groups parts by UV island and checks nearby vertices within 0.00001 model units. Its rigid shoulder rule is for armor. Keep flexible skin and sleeves separate. |
| [Foot rest axes](https://github.com/bakboem/ai-3d-character-pipeline/blob/db5cb0411cfb82bd47880fe29d4b5c11997ab2e4/stage3-refine/glb/align_feet.ts) | Reference | When a shared clip tilts both boots, inspect foot and toe axes. Compare rest vertices before and after compensating the inverse bind matrices. |
| [Hand sockets](https://github.com/bakboem/ai-3d-character-pipeline/blob/db5cb0411cfb82bd47880fe29d4b5c11997ab2e4/stage3-refine/glb/set_hand_sockets.ts) | Reference | Align hand bones before transferring prop anchors between outfits. Inspect fingertip contact with the prop in profile. |
| [Mixamo animation bake](https://github.com/bakboem/ai-3d-character-pipeline/blob/db5cb0411cfb82bd47880fe29d4b5c11997ab2e4/stage4-mixamo/mixamo_char_bake.py) | Reference | Compare world-space motion on matching bones when transferring a T-pose clip to an A-pose rig. The script sets the scene to 30 fps. Verify sample times before evaluating a 60 fps render. |
| [Foot grounding](https://github.com/bakboem/ai-3d-character-pipeline/blob/db5cb0411cfb82bd47880fe29d4b5c11997ab2e4/stage5-motion-repair/foot_ground.py) | Reference | Measure low points on the deformed foot and toe surfaces. The two-bone leg solve preserves the knee plane and foot orientation. Check horizontal foot drift separately. |
| [Wrist twist](https://github.com/bakboem/ai-3d-character-pipeline/blob/db5cb0411cfb82bd47880fe29d4b5c11997ab2e4/stage5-motion-repair/twist_clamp.mjs) | Reference | The script isolates twist around local +Y and overwrites the clip file. Confirm the bone axis and test a copy. Compare forearm volume and palm direction through a full turn. |

## Production tools and case studies

| Source | Evidence | What to look for |
| --- | --- | --- |
| [Hikari Studio](https://github.com/xsploit/hikari-studio) | Project | Trace a named controller through the runtime, including effects and speech. |
| [Avatar Performance Lab](https://github.com/xsploit/avatar-performance-lab) | Project | Earlier field guide, Pip exercise, control atlas and deformation chapters. |
| [LangCore preview](https://langcore-live2d-studio.togetherconsider.workers.dev) | Lead | Check that the deployed preview corresponds to the source revision studied. |
| [LangCore · splitting](https://github.com/Misakago/langcore-live2d-studio/blob/main/.agents/skills/nb3-live2d-studio/references/nb3-part-decomposition.md) | Guide | Build parts with underpaint for motion. |
| [LangCore · turning](https://github.com/Misakago/langcore-live2d-studio/blob/main/docs/FACE_TURN.md) | Guide | Compare signed turns and partial occlusions. |
| [live2d-from-image](https://github.com/shino369/live2d-from-image) | Lead | Check whether output is editable and test closure and hair masks. |
| [live2d-from-image demo](https://shino369.github.io/live2d-from-image/) | Lead | Compare the sample and a fresh input using the same head turn. |
| [mvrks · image-to-live2d](https://github.com/mvrks-inc/image-to-live2d) | Lead | Trace the art, rig and runtime boundaries. |
| [Tripo · game character workflow](https://www.tripo3d.ai/tutorials/mesh-game-character-p-2) | Guide | Steps 3–5 compare head meshes and repair a bow locally. Steps 6–10 cover UVs, materials, automatic rigging and motion tests. Check whether another view reveals a defect after a texture repair. |
| [Sorceress · studio entry](https://sorceress.games/3d-studio) | Lead | Compare joint editing, rest pose and twist behavior. |
| [Sorceress · historical client 1](https://sorceress.games/_next/static/chunks/2hm5m3a12axrq.js) | Lead | Versioned browser reference. Bundles can expire. See the studio entry for current behavior. |
| [Sorceress · historical client 2](https://sorceress.games/_next/static/chunks/2kt8oewf37bme.js) | Lead | Historical joint editing reference only. No third-party code is bundled. |
| [Live2D Euclid demonstration](https://www.dcexpo.jp/archives/2015/en/10253.html) | History | Historical hybrid character research. |
| [Live2D Euclid suspension notice](https://www.live2d.jp/news/euclid_suspension/) | History | Check tool availability before designing a production pipeline around an old demo. |
| [3D model creators · overview](https://www.youtube.com/watch?v=5HivjKiUmVs) | Guide | Inspect graphic facial features during off-axis movement. |
| [3D model creators · 2:31](https://www.youtube.com/watch?v=5HivjKiUmVs&t=151s) | Guide | Freeze the transition into profile and inspect silhouette and readability. |
| [Image Blaster](https://github.com/neilsonnn/image-blaster) | Lead | Explore multi-angle backgrounds independently from a deformable actor. |
| [Image Blaster · WorldViewer](https://github.com/neilsonnn/image-blaster/blob/main/app/src/components/WorldViewer.tsx) | Lead | Review camera conventions before compositing an actor into a world. |
| [Hikari channel](https://www.youtube.com/@hikarichan4u) | Project | Compare short-form framing to episode composition. |
| [Earlier Hikari Short](https://www.youtube.com/shorts/D9R6GCygj7I) | Lead | Archived link. Unavailable in this check. No visual conclusion. |
| [Hikari · Shadow Demon](https://www.youtube.com/shorts/WEl9IGASagQ) | Output | Check face readability at phone size with gameplay below. |
| [Neuro and Evil · upgrades](https://www.youtube.com/watch?v=muCljGPwlYo) | Performance | Separate game event timing, agent choices and visible reactions. |
| [Neuro SDK](https://github.com/VedalAI/neuro-sdk) | Guide | Read public game integrations as examples of cue sources. |
| [Neuro SDK · actions](https://github.com/VedalAI/neuro-sdk/blob/main/API/SPECIFICATION.md) | Guide | Separate requests from validated events before triggering a gesture. |
| [Neuro SDK · event selection](https://github.com/VedalAI/neuro-sdk/blob/main/API/BEST_PRACTICES.md) | Guide | Keep routine events silent and design a few visible reactions. |
| [Neuro SDK · voice](https://github.com/VedalAI/neuro-sdk/blob/main/API/VOICE_CHAT.md) | Guide | Check overlaps and interruptions against the audio clock. |
| [ffplayout](https://github.com/ffplayout/ffplayout) | Lead | For a continuous show, test transitions between recorded pieces and live windows. |
| [Continuum](https://github.com/calderbuild/continuum) | Lead | Investigate playout separately from rigging and rendering. |

## Rigging and format references from production notes

| Source | Evidence | What to look for |
| --- | --- | --- |
| [Tripo multiview reconstruction](https://www.tripo3d.ai/product-doc/studio/model-generation/multi-view-to-3d) | Reference | Keep the side and rear consistent with the front. Compare the raw silhouette before accepting topology, rig or textures. |
| [GDC talk on directing an anime look in 3D](https://www.gdcvault.com/play/1022031) | Reference | Review the art direction of a 3D anime render. Test a head turn with lighting fixed and inspect the line weight. |
| [MeshTalk and separating speech movement from upper-face performance](https://arxiv.org/abs/2104.08223) | Reference | When studying speech, compare lower-face articulation and independent upper-face motion during the same phonemes. |
| [Joint audio and text cues](https://arxiv.org/abs/2112.02214) | Reference | Contrast the same audio with and without semantic cues. Mark gestures that are tied to meaning rather than loudness. |
| [VRM Animation overview and portable motion](https://vrm.dev/en/vrma/) | Reference | Keep the avatar, performance and player-specific effects as separate deliverables. |
| [VRMC_vrm_animation 1.0 extension specification](https://github.com/vrm-c/vrm-specification/tree/master/specification/VRMC_vrm_animation-1.0) | Reference | Follow humanoid, expression and gaze assignments to their target nodes before assuming a track is missing. |
| [Tripo humanoid rigging and animation](https://www.tripo3d.ai/product-doc/studio/module-post-processing/rigging-animation) | Reference | Try an alternate body on a copy and verify elbow bends, bind pose and preserved face targets after export. |
| [Tripo Studio MCP guide](https://www.tripo3d.ai/product-doc/studio/mcp/mcp-guide) | Reference | Check the specific operation, account and cost before using a generation service. Keep the accepted mesh intact. |
| [Sorceress 3D Studio joint placement and twist controls](https://sorceress.games/pages/3d-studio) | Reference | Check joint placement and twist helpers at half reach, then inspect the actual skinned outline in profile. |
| [Bunraku learned mesh deformation research](https://bunraku-live2d.github.io/) | Reference | Compare a deformation learned from examples with a held-out yaw and blink. |
| [Bunraku project repository](https://github.com/SparcAI-Inc/Bunraku) | Reference | Record the revision and input license before attempting a learned deformation experiment. |
| [Inkinesis part ownership and reported limitations](https://codewayco.github.io/inkinesis-webpage/#limitations) | Reference | Inspect limitations on part ownership when several pieces share one drawing. |
| [Cubism semi-automatic facial motion](https://docs.live2d.com/en/cubism-editor-manual/face-auto-edit/) | Reference | Check the lash curve at full contact and the quarter-closed lid after automating facial keys. |
| [Cubism 3D rotation expressions](https://docs.live2d.com/en/cubism-editor-manual/apply-3d-rotation-expression/) | Reference | Compare the far eye contour and brow placement on both diagonal head turns. |
| [CLI-Anything Live2D authoring skill](https://github.com/HKUDS/CLI-Anything/blob/main/live2d/agent-harness/cli_anything/live2d/skills/SKILL.md) | Reference | Trace what the command-line tool can author versus what requires the editor or runtime. |
| [Inkinesis downloadable avatar examples](https://github.com/codewayco/Inkinesis/releases/tag/avatars-v2) | Reference | Use a supplied example to distinguish a broken runtime from a problem in a custom puppet. |
| [Live2D Agent Kit authoring skill](https://github.com/Ariakage/live2d-agent-kit/blob/main/SKILL.md) | Reference | Historical authoring workflow. Original URL did not resolve in the current check. |
| [Pink Sakura gesture verification examples](https://github.com/Ariakage/live2d-agent-kit/blob/main/examples/pink-sakura/verification/gestures-20261022/README.md) | Reference | Historical gesture reference. Inspect the midpoint of an elbow raise and the settle. Link unresolved. |
| [Cubism PSD preparation tutorial](https://docs.live2d.com/en/cubism-editor-tutorials/psd/) | Reference | Lock the original canvas registration before exporting painted parts. |
| [Cubism artwork separation](https://docs.live2d.com/en/cubism-editor-manual/divide-the-material/) | Reference | Leave real underpaint beneath brows, fringe, sleeves and the moving jaw. |
| [Cubism draw order and occlusion](https://docs.live2d.com/en/cubism-editor-manual/draworder/) | Reference | Review how iris, lashes and hair change visibility across a turn. |
| [VTube Studio lip sync](https://github.com/DenchiSoft/VTubeStudio/wiki/Lipsync) | Reference | Compare phoneme timing with onset, seal, rounding and cheek recovery on the same voice line. |
| [Live2D official sample models](https://www.live2d.com/en/learn/sample/) | Reference | Check sample terms and use the model to isolate physics and export problems. |
| [Cubism PSD import](https://docs.live2d.com/en/cubism-editor-manual/psd-import/) | Reference | Reimport a single corrected plate and verify its pivot, masks and dimensions. |
| [Potrace](https://potrace.sourceforge.net/) | Reference | Trace a silhouette mask and simplify only after checking the smallest visible gaps. |
| [MINT · historical address](https://github.com/Inochi2D/mint) | Reference | Unresolved historical converter address. See the separate MINT project below. |

## Additional format checks

| Source | Evidence | What to look for |
| --- | --- | --- |
| [VRM 1.0](https://github.com/vrm-c/vrm-specification/tree/master/specification/VRMC_vrm-1.0) | Reference | Humanoid node assignments, presets, custom expressions and overrides. |
| [MToon 1.0](https://github.com/vrm-c/vrm-specification/tree/master/specification/VRMC_materials_mtoon-1.0) | Reference | Compare the renderer with authored shade, rim and outline behavior. |
| [Spring bones](https://github.com/vrm-c/vrm-specification/tree/master/specification/VRMC_springBone-1.0) | Reference | Check secondary joints, gravity, colliders and solver ownership. |
| [MINT · InsanityLabs](https://github.com/InsanityLabs/MINT_Moc3_INochi_Translator) | Reference | Alternative converter reference for permitted source rigs. Verify deformation and masks on the resulting model. |
| [VRMA 1.0 · expression and gaze mapping](https://github.com/vrm-c/vrm-specification/blob/master/specification/VRMC_vrm_animation-1.0/README.md) | Reference | Inspect the translation X component for expression weights and the local rotation of the lookAt node for eye direction. |
