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
