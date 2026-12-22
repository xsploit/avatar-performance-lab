# Follow a performance from the voice to the screen

A voice file fixes the words and timing. Two controllers can give it different acting. Save the canonical inputs, rest pose, random seed and scene changes along with the original recording. Use one clip with a neutral hold, a line, an interruption or listening beat, a small reaction and a large one. Preserve approved timing for a visual repair.

## Separate the layers

1. **Source.** Inventory actual parameter ranges, defaults, scalar versus two-axis controls, direction and interpolation. Include effects, poses and parameters with no destination yet. Record at the evaluation point that matters. A pre-physics export cannot prove the source's final motion.
2. **Controller.** Identify authored cues, speech analysis, saccades and procedural idle. Mark which already modulate brow, cheek, jaw, neck and chest. Store a separate path for simulation outputs. Running the same speech, blink or spring driver twice exaggerates motion.
3. **Mapper.** Assign every source a destination, units, rest value, sign, response curve and owner. Split bone rotations from expression weights, procedural material uniforms and composited sprites. Document controls that intentionally stay in the player. Preserve left and right names through mirroring.
4. **Export.** Verify expression bindings on the avatar and the actual expression and bone channels in the clip. A registered shape can be unbound. A bound shape can have no track. A track can be constant. A moving channel can terminate at an invisible mesh.
5. **Viewport.** Check the imported unmodified files in the target player, then enable the live controller, animation mixer, spring solver and post effects one at a time. Record the last writer of a disappearing value. Check renderer support for custom expressions, blink overrides, gaze routing, material binds and hip translation.

For each important signal keep a row such as `source | range/rest | owner | target | muted frames changed | visible effect | unsupported fallback`. Record the first divergent stage instead of adding another layer of motion.

## Probe the mapper

From this skill directory, with Node 18 or later, try the following.

```sh
node scripts/probe.mjs --demo
node scripts/probe.mjs ep.json ep.f32 retarget.mjs --key "Angle X Cheek Squish" --require EyeBall
node scripts/probe.mjs ep.json ep.f32 retarget.mjs --rest neutral.json > report.json
```

The demo exercises gaze, an ignored cheek control and an unchanged brow. Supply your own **trusted local** ES module for a real replay. The command imports and executes that code. Never execute a mapper from an unreviewed upload. No input files are modified by the probe. The module may have its own side effects.

- Metadata example `{"fps":60,"length":3,"keys":["Look","Smile"]}`. Samples are little-endian float32, interleaved by frame in key order. This matches the Performance 06 capture. Other formats need an adapter. Supply unique names, one per scalar. Preserve second axes explicitly.
- Export `episode(meta, samples)` returning a synchronous `pose(frameIndex)`. Build a fresh solver per replay. The probe steps in order starting at zero. Expose only final values in `weights`, `bones`, `hair` and `effects`. The groups accept numeric entries or flat numeric vectors. Keep structure stable. Missing sparse values mean zero. For rotations use a consistent representation with quaternion signs made continuous. Euler wraps and equivalent quaternions can otherwise look like motion.
- `Angle X Cheek Squish` is one literal Performance 06 key. Repeat `--key` for additional inputs. Omit it for the complete inventory. The probe runs two matching baselines and one replay per exercised control. RAM grows with frame count and output size. A small representative window is best for a first run. Preserve warmup and delayed state if trimming.
- `--rest` accepts a JSON object such as `{"Look":0,"Smile":0.2}`. Unspecified values fall back to each track's first sample. Freezing an input at its initial value is a sensitivity test, not always a physiological neutral. Use explicit rest values when judging calibration.
- `--epsilon` defaults to 0.000001 absolute output units. Vary it if a very small change is material. Counts refer to frames with any changed output component. A delayed spring can change later frames. A response can also be suppressed by a larger competing input.
- `observed` means some recorded output changed. Inspect named paths and the corresponding render. `no-output-change` means the input differed but this replay showed no effect in the selected output groups. `unexercised` means there was no different sample. Try a controlled sweep before removing a control. `--require NAME` exits 1 for either unmet case, 2 for invalid input. Unrequired findings are informational.

For another controller, adapt its output. This minimal example maps two columns.

```js
export function episode(meta, samples) {
  const get = (i, name) => samples[i * meta.keys.length + meta.keys.indexOf(name)]
  return i => ({
    bones: {head: [0, get(i, 'Look') * 15, 0]},
    weights: {Smile: get(i, 'Smile')}
  })
}
```

For a real rig include the actual mixer, constraints and solver you intend to measure. Do not copy raw inputs into the observed groups. Probe the final destination whenever possible.

## Check exported bindings

Use Python 3.10 or later. No Blender or network access is needed.

```sh
python scripts/check_bindings.py actor.vrm --json
python scripts/check_bindings.py actor.vrm take.vrma --ranges --require EyeBlinkLeft --require EyeBlinkRight
```

Use the avatar's exact expression names. With a clip supplied, each required expression must be bound and targeted. Exit 0 means the supported references and layouts passed, 1 indicates issues and 2 means malformed input, unsupported structure or invocation error. Scope is VRM/VRMA 1.0 binary glTF, embedded data and one clip. This is a focused structural check. Use appropriate validators for the full format and inspect player playback. With `--ranges` the tool also reads expression key minima, maxima and the first maximum time in seconds. It reads translation X and skips spline tangents. A flat run of keys need not be flat between keys with cubic interpolation. Skin movement, final timing, mixer overrides and visual likeness still need playback checks.

## Shape motion at the right layer

- Separate jaw opening, lip form, compression, tongue, lip corners and cheek. A closed consonant should win over jaw energy. Preserve an expressive corner under speech. Sweep form × aperture. An open-mouth texture stretched vertically cannot reproduce narrow, rounded vowels.
- Treat eyelids, iris scale, pupils, brows and cheek as participating parts of a reaction. Allow a brief lid overshoot and recovery. Keep a quiet baseline. Use independent onset and decay. Compare the eyelid silhouette at equal speech phase and yaw.
- Make gaze land somewhere. Pick a world target, resolve eye rotation first, then distribute remaining movement through head, neck, chest and pelvis. Let a listener glance away, anticipate a reply and return. Tie pauses to attention changes. Avoid free-running random noise and permanent surprise.
- Separate authored intent from secondary motion. For a spring, advance the displaced value toward its target with a fixed step and damping. An example acceleration is `w²(target − value) − 2ζw·velocity` for angular frequency w and damping ratio ζ. Substep or use an analytic damped update. Test a sudden reversal, a long hold and a seek. Reset or preroll after discontinuities. Let roots lead tips and let ears, hair and clothing settle at different rates.
- Treat expression presets as coordinated poses. Blend eyelid closure, smile, blush, gesture and timing. Override only the affected controls, release them smoothly and return to the previous state. Preserve micro-movements under a large cue where compatible. Reserve graphic effects for the intended style.

## Diagnose jerkiness

Use the audio clock. At 48 kHz and 60 Hz there are 800 samples per animation interval. Map time to fractional frames and interpolate continuous controls. Use spherical interpolation for rotations and step selectors at authored events. For variable render cadence, run physics at fixed intervals and interpolate the display pose. Avoid smoothing the entire face or feeding a filtered measurement back as a second motion source.

Measure input, mapped channels, solved vertices and displayed frames independently. Compare position, velocity and changes of velocity. Split at intentional cuts. Mask a moving feature in the final frames to catch a frozen actor over an animated background. Confirm a quiet hold with the source before labeling a duplicate frame a hitch. Check frame timestamps and audio onset, playback at native speed, and the encoded file. A 60 fps container, a refresh counter and 60 distinct actor updates are different observations.

A useful test card includes the same crop and timecode, speaker and listener, a held blink at yaw, a stopped turn with hair on and off, a quiet sentence and a strong reaction. Record median, 95th percentile, worst frame and human notes. Keep diagnostic turns separate from the performance cut.

## Starting a shot in the middle of a walk

**Keep the actor running while the camera changes.** A clip seek can put every bone on the correct frame while the hair starts from rest. If shots render in separate jobs, run the preceding motion off camera first. For these two walks, 30 frames of history at 60 Hz brought every measured difference below 0.2 mm. Other motions and rigs need their own check.

**Local replay, 21 December 2026.** We sampled the MotionBricks walk on Hikari Master 02 and Hinata SixLayer 02 with Three.js r170 and Three VRM. Each cell is the largest distance from continuous playback over all tested cuts and spring endpoints, in millimetres relative to the head.

| Actor | Endpoints | Start at cut | 8 frames early | 15 early | 30 early | Replay from zero |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Hikari | 18 | 8.033 | 0.096 | <0.001 | <0.001 | 0 |
| Hinata | 15 | 50.527 | 27.687 | 10.700 | 0.180 | 0 |

1. Sample the walk at frame zero, update the humanoid and world transforms and reset the spring solver in that pose. Advance once per frame at a fixed 1/60 second through frame 510. Save each spring joint’s child position in the raw head bone’s coordinate system.
2. Test frames 60 through 510 at intervals of 30, plus frame 428. For each of those 17 cuts, reset at the chosen earlier frame and replay through the cut. For zero history, measure immediately after the reset. Compare corresponding points by Euclidean distance.
3. At each cut, take the largest error across the points. With no history the median of those maxima was 4.28 mm for Hikari and 37.32 mm for Hinata. The peaks occurred at frames 300 and 270 respectively. Repeating in reverse cut order with the full VRM update reproduced the zero, 15 and 30 frame results.

This measured joint positions offline. To judge visibility, render both takes from the same camera and compare the outline at the first displayed frame. Use the actual preceding motion, including turns or stops. Seeking the action and waiting on a frozen pose gives the hair a different history.

### What changes if the importer simplifies springs?

The [Angelo source review](research.md) prompted a separate test. We loaded copies in memory and varied stiffness alone. We left the Three VRM solver, walk, gravity, drag and collider assignments unchanged. We compared frames 0–510 inclusive to the original continuous run using the same endpoint metric.

| Change to stiffness | Hikari peak | Hinata peak |
| --- | ---: | ---: |
| Rewrite the file in memory without changing settings | 0 mm | 0 mm |
| Give every joint its chain’s first stiffness value | 0.503 mm | 0 mm |
| Also limit that value to 4 | 4.590 mm | 0 mm |
| Restore the original values | 0 mm | 0 mm |

All nine Hikari chains vary by joint and their root values range from 4.25 to 7.8. The largest difference after both changes was at the right fringe on frame 340. At least one endpoint differed by over 1 mm in 396 of 511 frames. Hinata’s six chains each have a constant stiffness below 4, so both substitutions preserved her settings. This isolates the effect of the settings in one player. Angelo’s own import, collisions, display and export still need a round trip.

## Test blinks without the lashes

**Local experiments, 19 December 2026.** Hinata’s closed eyes passed every pose until we hid the lashes and lid creases. A walking clip passed the arm checks even while the actor tumbled. Test one claim at a time and keep the failures alongside the numbers.

On Hikari and Hinata, the six visible parts were the white, iris with pupil, upper lid shadow, main reflections, lashes and lid crease. Hide each part by itself with both eyes open. Verify that pixels change on both sides of the image. Exercise the reflection size (`CatchlightPulse`) and lid shadow (`LidShadeSoft`) independently. Then test eye-bone rotation and gaze expressions separately with the head fixed. A moving iris can conceal a moving eye white.

For the blink test, hold closure at three head angles (−46°, 0°, +46°) and nine gaze directions. Hide the iris, reflections and white one at a time. A change reveals a visible part. Repeat with lashes and creases disabled. In Three VRM, both original exports passed all 27 poses with lashes. Without them, Hikari passed and Hinata leaked in 6 poses. Correcting Hinata’s upper fold in the blink targets cleared all six while preserving the neutral front view. The largest adjustment was 0.32 mm on this rig. See the [eye studies and pixel thresholds](research.md) for the visibility test and wink checks.

## Check both sides of a clothing seam

**Local check, 21 December 2026.** Two copies of a vertex can agree perfectly and still follow the wrong leg. We checked two revisions of one avatar in shorts with identical triangle indices. Both passed the seam check. Only the second passed the thigh check.

| Check | Earlier export | Revised export |
| --- | ---: | ---: |
| Split groups with inconsistent weights, out of 2,666 | 0 | 0 |
| Leg vertices influenced by the opposite thigh, out of 822 | 29 | 0 |
| Distinct positions affected by that influence | 19 | 0 |

1. **Check the split.** Within one 19,365-vertex lower-body mesh primitive, group exact matches in rest position that differ by more than 0.000001 in either UV coordinate. Sum each vertex’s four weights by joint ID before comparing, since slot order can differ. Flag a group if any joint’s weight range exceeds 0.001. This test misses near-coincident points and splits across primitives.
2. **Check the joint.** For connectivity only, round rest positions to five decimal places in model units and join triangles at matching points. Identify the two leg surfaces by inspection, 411 vertices each here. Reuse the same vertex selection on the matching export. Flag summed weight above 0.001 on the opposite upper-leg bone. Exclude the fabric between the legs, which can legitimately follow both thighs.
3. **Check the motion.** Raise one knee at a time with the pelvis fixed, then sit and stand. Watch the other leg and both hems from the front and side. An even seated pose can hide the error because both thighs rotate together.

The counts measure skin weights on the selected surfaces. Inspect the rendered garment separately for holes, pinching and contact with the seat. See the arm and torso scripts in the [Tripo research notes](research.md) for a related check when sleeves pull on the chest.

## Check arms and feet after retargeting

**Check the control rig first.** In the [Rigify tests on Hikari and Hinata](research.md), a wrist moved and reset cleanly even when the upper arm was mapped to the shoulder. Save the original humanoid role-to-bone table. After rig generation, verify the chain from shoulder through fingertips and test a curl toward each palm. Move the wrist toward the chest and check the evaluated skin. Keep the source armature until an exported test has passed the same checks in its destination player.

**Check the elbow in profile even when the wrist lands correctly.** During the Rigify to VRMA test, preserving the original arm lengths fixed the reach but left a severe twist on one forearm. Measure the wrist before contact correction, record how far the solver moves it, then compare the reloaded clip to the solved pose. Each measurement answers a different question.

When a hand crosses the body, first freeze the failing frame. Check whether the wrist missed its target, the elbow took the wrong route or the sleeve crossed the skin. A wrist can hit its target through the thigh. Across six shots including a phone grip, a seated gesture and a walking turn, adding leg surfaces to a torso-only solve removed eight flagged samples on Vera and two on Hinata.

1. **Replay a matched baseline.** Save the original bone motion, root translation, gaze, finger pose, targets and shot boundaries. Reset the solver before each new source pose. Keep timing, wardrobe, grounding and cameras identical between passes. Inspect the front and side from fixed cameras.
2. **Solve the whole pose.** Bind contact surfaces to the dressed actor at rest. Couple pelvis and spine corrections with both limb chains. Respect elbow and knee flexion, reach and planted supports. Pin a grip to a moving prop in prop space. Reject infeasible targets and revise the reach. Feeding a failed pose into the next frame can turn one bad key into a sustained twist.
3. **Check the baked result.** Smooth rotation seeds only inside a shot, then solve contacts again. Reopen the output and intersect the actual deformed triangles independently of the solver. Count each affected frame once. Record the worst body pair, frame, wrist error and any retries. Check the approach and release as well as the hold.
4. **Sample between keys.** In the six-shot test we interpolated local transforms and morph weights at 25%, 50% and 75% between frames within each shot, without running the solver again. The 1,926 extra samples had no detected arm crossings. Faster movement may need denser sampling.

### What the tests covered

| Offline replay | Frames sampled | Frames with arm or hand crossings before | After | Important qualification |
| --- | ---: | ---: | ---: | --- |
| Six selected shots across three actors | 648 | 648 | 0 | These selected shots cannot estimate the rate across an episode. |
| Hikari rooftop, ten VRMA clips | 2,160 | 685 | 0 | The renderer adjusted the top’s armhole. The crouch needed a retry. Check hand distance from the hip before the backflip. |
| Hikari MotionBricks, eight BVHs and eight VRMAs | 4,344 | 2,601 | 0 | The baked replay also checked opposite arms and the floor. One walk failed the motion review. |

A separate check across 29 other time windows found no flagged crossings or solver failures in 649 visible actor poses. Multiple actors can appear in one frame.

The arm test counted proper triangle crossings against the trunk and legs. All three corners had to belong to the tested region with more than 72% skin weight. This leaves many blended shoulder seams out. Touches, coplanar overlap, full containment and collisions between samples can escape detection. Inspect the shoulder silhouette, fingers, hair, loose cloth, chair, table and props separately. We sampled these tests offline at 60 Hz. Live playback speed remains unmeasured.

### Measure foot slip at the sole

A heel can rise over a stationary toe. Track corresponding skinned shoe vertices from frame to frame, weighting those near the floor most heavily. For each stance, accumulate the horizontal displacement vectors and take the largest distance from the start. Summing step lengths instead would count back-and-forth jitter as travel.

For a vertex, let `h` be its height above that shoe’s lowest point, averaged over the two frames. Weight its horizontal displacement by `exp(-h / width)` and divide the weighted sum by the sum of weights. Fit with a 2.4 mm width and measure again at 1.5 mm. This tests sensitivity to the chosen contact area. Also check absolute floor height so a hovering foot cannot pass on drift alone.

| MotionBricks source | Scored stances | Median peak drift before | Median after | Worst after |
| --- | ---: | ---: | ---: | ---: |
| Full BVH takes with root travel | 63 | 22.90 mm | 0.48 mm | 2.24 mm |
| Short VRMA transitions with travel removed | 22 | 382.20 mm | 1.13 mm | 7.58 mm |

Both Hikari motion tests used the SixLayer 01 rig. We sampled the full BVHs (about 120 Hz) and the short VRMAs (30 Hz) at 60 Hz. The local exporter had stripped horizontal travel from these VRMAs. Reconstructing it from foot support accounts for part of their improvement. Some stance boundaries were adjusted by hand. Peak drift fell in all 85 scored stances. In 70 of them it stayed within 1 mm throughout. The worst residual was the left foot in the seated VRMA. The lowest sampled shoe point stayed within 0.36 mm of the floor during marked support, with no sampled sole vertex below it.

**Keep an unscored category.** The VRMA walk tumbled and had no reliable stance. The run turned sharply and the skip pitched forward. The test interpolated isolated upper-body outliers in the run and walk. The presentation cut used the corresponding BVHs for all three actions. Record those substitutions before judging a retargeter or comparing formats.
