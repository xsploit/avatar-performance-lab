# Eyelids, expression and speech

## Riko's blink as a worked repair

The original iris still showed at 0.15 open. The lower accents moved through the upper lash. At 0.06 the two ink layers could both be transparent. At zero a much wider, higher, smiling lid replaced them. A closed still hid almost all of this. The most revealing pose was the last sliver at 0.105.

**Find the mask source first.** In Riko the white is both color and stencil. The iris has its own gaze field and remains round behind the lid. A masked draw may use the shape of the source independently of its displayed opacity. Bind the iris and effect layers to closure explicitly. Keep brow expression independent.

| Role | Character right | Character left |
| --- | --- | --- |
| White aperture | 1014 | 1015 |
| Lower accents and any bang copy | 1016 | 1017, 1018 |
| Upper lash and bang copy | 1019, 1020 | 1021, 1022 |
| Iris | 1023 | 1024 |
| Closed lash and bang copy | 1027, 1028 | 1029, 1030 |
| Sparkle, star and heart | 50019, 54016, 54018 | 50020, 54017, 54019 |

IDs belong to this family. The primary and translucent copy have separate masks and opacities. One stale copy can look like a detached eyelash in front of the bangs.

### Build the contact

1. Inspect the lash alone. On these assets, a piece of the old iris survived in the upper-lash texture. `riko_lids.py → trim_lash` clips UV triangles along a measured contour. For a crossing with signed distances d0 and d1, use `t = d0 / (d0 − d1)`. Cache by edge. The identical interpolation row must update rest XY, UV and **every** deform key. Clip once.
2. Fit the closed wing and inner tip to the open span using their ink boundaries. The two crops here were 106/107 pixels wide versus 147 closed. Scaling whole rectangles equally made the lid jump. Trace the main ink ridge, excluding the fine fold above it.
3. Define a common relaxed contact curve. In Riko's Y-down world, `t = (66 − |x|) / 48` and `y = −444.7 + 5.3t + 5.85(1 − ((t − 0.59)/0.49)²)`. Refit on a different face. Bend the upper ink toward that ridge and preserve thickness relative to it. Contract the white to a thin positive-area strip beneath the ink. Raise the lower lid a shorter distance.
4. Refit each turn key to the eye's centerline using a local least-squares field. Evaluate the same horizontal position and tilt for white, both inks and bang copies. Separate Y-dependent translations can pull nearly coincident surfaces apart. Riko's gaze and brow offsets contribute a common socket displacement. The iris still has independent tracking.
5. Give a neutral blink a relaxed arc. A smiling eye adds curvature and a small iris shift. Apply the same curvature to the visible lid, stencil and duplicates. Preserve the wide-eyed expression above 1. In Riko the open control ranges from 0 to 2. Store a key at physical 0.092 as normalized 0.046. Regrid all bindings together, including scalar drivers.
6. Add overlap at contact. Keep open ink fully visible until 0.092 while closed ink rises from 0 at 0.15 to 1 at 0.092. Fade open ink to 0 at 0.06. The white, iris and optical effects reach 0 at 0.092. Lower accents fade earlier. Draw the primary ink over the moving iris. Preserve the half-strength masked copies.
7. Protect narrow boundary triangles. With X fixed, twice the signed area is linear in the three Y values. `protect_corners` projects the proposed Y positions to the nearest solution satisfying a positive-area margin at both smile endpoints. Sweep combined poses as well. The analytical bound alone does not include simultaneous body and head transforms.

The original registration and trimming are artwork-specific. Never apply this contour table to a different character. For a new eye trace fresh guides, check local axes and use actual lid curvature. A procedural contact shape is a guide for deformations, not a replacement for good ink.

## Timing and acting

A good closed-eye drawing can still read as a twitch. Pairing Mode previously stacked independent events for long phrases, camera cuts, glances, laughs and winks. The revised Riko track groups contiguous incidental pulses, rejects those near scripted expressions and uses asymmetric smoothstep easing. Its automatic motion closes for 75 ms, holds for 37 ms and opens over 122 ms. On this particular cut, leave 1.85 s between incidental events and a 0.78 s neighborhood around deliberate eye beats. Keep the gaze random sequence unchanged. Scripted double blinks remain an artistic option.

At 60 fps examine at least one frame before the brow reacts, the speed of descent, the contact, and two frames of recovery. Pairing Mode leads horizontal gaze by about 84 ms and vertical gaze by 72 ms. Use small gaze travel on a close-up. In a wink, inspect the *other* eye for iris drift. In a turn, check the far wing against the hair.

## Speech without a pasted-on mouth

- Keep the blank face continuous through the cheeks. Align the aperture, upper and lower contours, teeth and tongue to one set of mouth corners. Mask the interior. Use thin transparent edges. The six primary Riko smile followers are 40001–40006.
- Drive `VB Mouth` with separate shape and opening components. Register silence, closed compression for M/B/P, narrow rounded vowels, a broad E and a tall A. Add controlled funnel, lateral motion and lip press. Use phoneme or viseme timing when available. Amplitude alone cannot distinguish an O from an E. Check lip closure against sound at normal speed.
- Apply smile or smirk to the whole mouth group. The After Hours smile uses a 5 × 3 field for mood and asymmetry. Move the corners relative to a normalized span while preserving the interior. Keep mouth foreshortening synced with the nose in turns.
- Pairing Mode uses cached speech features and an acting track. `acting.py` zeros very small opening values, applies line timing and emphasis, and supplies the lip parameters. Hold the original WAV and timestamps fixed while testing purely visual changes. Review an isolated speaker, then check the listener in the same shot.
