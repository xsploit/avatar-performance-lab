# What survived the Hikari and Riko experiments

Use [Rig records in the library](catalog.html) for the individual controls, drivers, presets, speech shapes and rendered poses. These are historical measurements and proposed routes for one cast. A later build may solve one problem while preserving an older render path. Choose by the required effect, not the largest version number.

## Which baseline answers which question?

| Study | What it actually establishes | Limit |
| --- | --- | --- |
| Original Studio V3 | Inochi2D puppet with painted contours, two-axis keys and physics. The familiar visual reference. | “Live2D” in the discussion described the look. A Cubism-specific tool cannot assume this is a Cubism project. |
| Atelier 05 and Performance 06 | Original voice and recorded acting played through a 3D mapper. Useful for measuring where movement stops. | Player effects and mapped VRMA tracks differ. |
| Acting Atlas 07 | Source, mapper and isolated vertex probes across a solo show and 12 short chapters. | Shorts were diagnostic replays. Only the solo episode had the original 06 export. |
| Actor 09 | Iris travel on fitted surfaces, driven torso and planted feet. | The poll also contains newly directed acting. Exclude it from a claim of identical motion. |
| Fusion 10–12 and Live3D 01–02 | Experiments drawing individual Inochi meshes and masks against a 3D rig, then transferring selected body fields. | Custom extension and renderer. An ordinary VRM player uses fallback geometry. |
| Studio Head 04, Fused 05, 06 and 06B | Head-shape transfer, expression fit and an independently adjustable neutral brow line. | Strong frontal agreement did not settle the moving profile, hairline or upper eyelid. |
| Seated 01 and After Hours | Chair, pelvis, hand and foot targets, shared audio and eyelines. | Seated drape and baked contacts are pose-specific. |
| Podcast 03–08 | Original guest artwork, paired materials, shoulders, profiles and fitted depth. | Some corrections are authored for a small set of cameras, with remaining wig and silhouette complaints. |
| Actor 09 Cel 03–06 and Hair 09 | Alternative with a proper 3D head, smoother tracking, illustrated details and measured shoulder corrections. | The 3D actor, Blender composite and portable VRM do not share every effect. |
| Cel 07, Cel 08 and Director 01 | Two jaw shapes compared with the source puppet. Director retained the revised face and added controls. | Shape, expression playback and rendering each need their own check. |
| Eye Atelier, Hikari 01 and Hinata 01–02 | Isolating six eye layers exposed a blink leak on Hinata when lashes were hidden. The corrected export passed the same views. | Pixel visibility alone cannot establish surface contact. |
| Avatar Motion, Rooftop and MotionBricks | [Test the baked performance](performance.md) against the source, with independent arm, leg and foot checks. | The walk with no support window is unscored. The seated VRMA retained 7.58 mm of peak slip. |

## Jaw shape and camera angle

**Which jaw follows the source?** On the same 58 near-front frames of *Real Talk*, compare the Inochi2D jaw with Cel 07 and Cel 08. Each panel was 960 × 1080. At each horizontal offset from 20 to 60 pixels on both sides of the registered center, measure the absolute vertical gap to the original. This gives 82 samples per frame, 4,756 altogether. The pooled median fell from 2.206 to 0.864 pixels. The 90th percentile fell from 5.179 to 2.718 pixels.

Cel 08 had a smaller median in 50 frames. Cel 07 was closer in **861, 862, 863, 877, 881, 882, 883 and 886**. Frame 865 was used for tuning. The three short groups of frames come from one take. They say little about profiles, different camera distances or a different character. See [the outline exercise](outline.md) to run the same calculation with your own measurements.

**Where did the volume change?** Intersect the unposed face skin with 66 horizontal planes, 1 mm apart in the same coordinate system. At 7.5 mm above the lowest vertex the older and newer widths were 41.2 and 38.7 mm. At 40.5 mm they were 139.8 and 141.3 mm. A uniform scale would miss that reversal. Keep open sections open and inspect detached pieces before treating a width as a cheek measurement.

**Did the approved face survive export?** The Director 01 asset labeled Cel 09 matched Cel 08 at all 2,623 face-skin positions, 3,942 triangles and 253 named position-delta arrays in the inspected primitive. It had 48 more shape targets. That check establishes continuity of this mesh. Compare actual expression weights and rendered frames separately.

**Why two nominally symmetric cameras disagreed.** At frame 3473 the head was already turned. Cameras at −42° and +42° saw it at roughly −55.1° and +28.7° relative to the face. Pairing −42° with +68° put both views near 55°. In the 30-render study, compare closed lids at frame 3465, opening at 3468 and wide eyes at 3473. The far iris narrowed near 55°. At a side view the lip line almost disappeared and the fringe join stood out. Preserve the front, then test the far lid and lip depth before adding hair or adjusting light.

**Check the evaluated Blender curves.** A one-second test started at 14.20 s with 60 samples and one boundary key. Sum the weighted expression contributions per mesh and shape, clamp to the supported range and compare against the evaluated keys. All 557 tested shape values matched expectations at each of the 61 samples and 491 keys varied. This check covered the Blender import. The original runtime supplied additional lighting and effects.

## Who controls the gaze?

An actor can have eye bones while the performance moves the iris through shape keys. Check both routes before adding automatic eye contact. The [Charakuru review](research.md) shows how two viewers can assign different targets to the same rig.

**Hikari Director 01.** On the Cel 09 face, each eye bone had full weight on 361 of the 722 iris vertices. We inspected the first minute of the Real Talk source animation and the Director export. Each had 3,601 samples including the end key at 60 seconds. Neither clip contained an eye-bone rotation track. In both clips, eight `EyeLook` and eight `GazeFine` expression tracks varied. Each mapped to a shape with nonzero position changes on 361 iris vertices. These checks establish which data is present. They do not measure screen-space eye contact or prove a double movement occurred.

**Try this on your own actor.** Pick a glance away from camera, a hold and a blink. Keep the head pose, light and framing fixed. Record the same moment with the following settings.

| Recorded gaze | Camera targeting | What to inspect |
| --- | --- | --- |
| Off | Off | Establish pupil centers relative to the eye corners. Keep blink and lid controls active. |
| On | Off | Verify that the glance reaches the intended partner and the return happens on cue. |
| Off | On | Move the target and check the iris, glint, lid intersection and convergence in both eyes. |
| On | On | Look for a larger excursion, a canceled glance or an abrupt snap during the handoff. |

If the last test loses the intended performance, let the recording direct gaze during dialogue and blend toward a camera target only on an explicit cue. Repeat in the delivery viewer. A player that ignores custom expressions may need a different export.

## Three different measurements

**Historical inventory.** Atlas 07 covered 51,979 frames at 60 Hz, 227 beats including 118 Hikari speaking beats, and 22 moods. The source had 132 parameters across 142 scalar axes and 33 physics drivers. The [library](catalog.html) includes those axes and drivers, the 108 Atelier expression studies, 22 mood rows, 22 live emote summaries, nine speech cues and 49 pose measurements. A live emote and a mood are different records. The emote summaries pick up to six large deltas per emote. Different units make them unsuitable for ranking perceptual importance.

**Repeatable mapper check.** On the 18,620-frame Performance 06 solo capture, the [probe](performance.md) individually held each of 51 input columns at its first sample, with absolute tolerance 0.000001. The two unmodified passes matched. 43 columns changed at least one returned weight, bone, hair or effects value. Eight produced no change in those groups. The library contains all 51 results, including the destination paths. Different neutral definitions can change these counts.

| Input | Frames with output differences | Interpretation |
| --- | ---: | --- |
| Horizontal gaze | 18,016 | Inspect both inward and outward eye weights |
| Mouth opening (VB Mouth.y) | 15,494 | Check aperture and corners after the nonlinear mapper |
| Brow L Angle | 16,434 | Initial sample is nonzero. Do not compare counts from a zero baseline directly. |
| Eye Star, Eye Heart, Anime Blush Lines | 432 / 312 / 5,440 | Returned as effects. A weights-only probe misses them. |
| Angle X Cheek Squish, Arm R Fit, Arm R Lift, Arm R Elbow | 0 each | Priority candidates. Their source curves varied. The arm still has other pose, gesture and wrist routes. |
| Jaw Open, Power, Pitch, VFX Sparkles | 0 each | Check dominated inputs, upstream prosody and downstream consumption. The player reads raw sparkles directly. |

In this capture `Jaw Open` is derived from opening and competes with it in a maximum. A zero result when holding it low does not prove a broken jaw. The source already spends pitch and stress on facial and body accents. Send a controlled input through the whole player before adding a second reaction.

**Fresh binding check.** The 06 pair had 54 bones, 108 bound expressions, 136 individual bindings, 52 expression tracks and 35 rotations. The separate Cel 06 pair had 54 bones, 328 bound expressions, 681 bindings, 240 expression tracks, 44 rotations and hip translation. The latter has working track references for `ShoulderDrape` and both `EyeBlink` sides. Requiring the exact preset `aa` fails on that take because the clip has no matching channel. That alone does not imply missing speech. Check the custom mouth channels. With `--ranges` the first maximum was 1.95 seconds for both blink keys. The custom `ChinRelease` peaked at 0.94668 around 57.117 seconds. Compare 57.0–57.4 seconds with chin shapes on and off before diagnosing a stuck jaw. These measures test wiring, not acting quality.

## Failure record and next experiments

### “The same voice, but she moves differently”

In an early comparison, one opening line used 27.3 degrees of scripted yaw, a wink and star eyes, while the original spanned 1.7 degrees and had neither effect. Keep the take as well as the audio. In the source solo performance, gaze could lead the turn by roughly 70–80 ms. Torso yaw, roll and pitch trailed by about 190, 150 and 240 ms respectively. Hair responded to delayed yaw velocity. These are historical calibration points. Derive new timing from the character's own take.

The historical blink rose over 75 ms, held near peak for 37 ms and released over 159 ms. A wink or joyful closure suppressed nearby automatic blinks. Test the signed lid, crease, lash and iris on both eyes. Avoid blinking a second time in the destination. For live reactions, score the silent listener, surprise, confusion, glance to partner, interruption and return to rest as carefully as speech.

### “The mouth opens, then stops”

The Atlas neutral-form test stepped opening from 0.72 to 1.00. The painted aperture grew from 129 to 179 pixels. The 3D aperture only grew from 147 to 150 pixels in that crop. A larger overall gain would worsen the earlier overshoot. Fit contours on form keys −1, −0.5, 0, 0.5, 1 and opening keys 0, 0.16, 0.42, 0.72, 1. Test the interpolated cells, teeth band, tongue depth and rounded OH. Keep the lip spring separate from voiced energy and let the seal override both.

### “Always surprised” and “the hair is pulling the face”

06B changed the rest brow independently of brow expression. Measure brow-to-eye distance in neutral first. Preserve the dynamic arc and use lid widening, cheek displacement, gaze and pupil changes for the transient. Do not use the widest reference as rest.

Hair 09 muted 83 hair inputs across 17 sampled poses and tested maximum travel. The measured face, eye and mouth vertices stayed fixed. This redirected investigation to hairline contact, painted shadows and visibility. That experiment does not clear every build or camera. In Podcast 07 the far lid could escape the skull silhouette. Curving the edge into the temple and fitting lashes, brow, iris and white separately helped. Podcast 08 borrowed the depth of a closed donor while preserving frontal contours. Turning still exposed problems. Test the rejected angles before accepting an attractive front.

### “The shoulders float”

The Cel 05 correction separated tracking for skull, shoulders, hair and speech. Blink changes stopped moving the skull. Aggressive smoothing also weakened nod peaks. Cel 06 added 13 shoulder channels and preserved 272 prior animation channels. It traced the original exposed arm edges, added density around the cap and solved each side separately in rig space.

The saved Cel 06 contour report compares 1,716 frames at 1080p. It samples the visible shoulder along normals at 16 directions, excluding captions. Median absolute outline error fell from 12.53 to 1.45 px. The 95th percentile fell from 19.04 to 4.35 px. These are observed on-screen edges at this framing. Hair can hide them. Extreme raises and arbitrary capture were outside the check. The comparison tool's point distance uses a different metric.

### “The guest looks washed out”

Podcast 05 reused Riko's original Iris01 puppet and 41 named two-axis inputs. It retained 37 head layers, with aperture, hair and cavity masks. A tail had both recorded and simulated motion. Keeping the pivot's recorded pose and applying the residual to the vertices avoided a second whole-tail rotation. The same shading family worked with actor-specific pigments. Podcast 06 blended the animated collar into rolling shoulder caps across 600 poses. Guest reference curves were archived separately from the baked meshes. Editing those curves alone did not rebuild the shot.

### “It works in our preview only”

The experimental hybrid carried its INP and an optional deformation layer in a glTF container. The body study evaluated selected bind-space offsets from rest before skinning and disabled replaced garment controls. Its hand-authored depth, ink, sprites and masks needed a custom player. Keep the base avatar and alternate renderer separately testable. If a target ignores extensions, compare the fallback directly.

## How to add a finding

Record the asset revision and runtime, fixed input, hypothesis, intervention, matched frames, positive and negative controls, measured result, visible trade-off and next falsifying pose. For outside work add the canonical URL, specific time or image, creator attribution and evidence class. Retain a superseded link with a note. Keep private art, raw voice, session logs and model binaries outside a public skill.
