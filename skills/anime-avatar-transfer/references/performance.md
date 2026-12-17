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
