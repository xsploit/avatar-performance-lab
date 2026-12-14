# How much of the eye survives the turn?

Freeze the head, expression and gaze. Switch the hair off and on at the same timestamp. If the pupil is already distorted with the hair hidden, fix the eye mount first. If it only disappears when the fringe returns, inspect the hair. The Studio 12 test below uses the eye beside the heart clip. It measures how much of that iris remains visible through the hair.

## A paired test you can reproduce

1. Lock the camera, turn off secondary motion, open both lids and fix the gaze. Preserve each version's own lid masks and face stencil. Record yaw, pitch and roll as **control inputs**. In the [hybrid head](hybrid.md) the solid receives only a fraction of that angle.
2. Replace the color pass with a diagnostic shader. Give each iris its own color channel at unit intensity and every other layer black. Keep normal alpha, occlusion, clipping, draw order and blending. Sum the signal in each channel in the scene framebuffer before tone mapping, bloom or display conversion. Antialiased pixels count fractionally.
3. Render a second time with the occluding hair hidden. Keep the very same pose and all facial masks. Divide the first sum by the second. A closed or invisible reference eye gives an undefined ratio. Skip that pose and report why. Use a fresh denominator for each build, since a change in eye projection changes its area.
4. Save the two masses, their ratio and the dressed image. Check the other eye and compare absolute area with the fit plate. An iris shrunk to a dot could score 100%. Check the visible contour of the upper lash and the direction of gaze separately.

| Input yaw, pitch, roll | Prior | Revised | Change in percentage points |
| --- | ---: | ---: | ---: |
| 0, 0, 0 | 89.91% | 89.91% | 0.00 |
| −26, 0, 0 | 92.51% | 89.82% | −2.69 |
| +26, 0, 0 | 80.48% | 92.77% | +12.29 |
| +26, +10, −14 | 71.82% | 92.43% | +20.61 |
| +26, +12, 0 | 69.79% | 92.37% | +22.57 |

The opposite iris stayed fully visible in these captures. The heart side lost a little coverage looking left. Both losses are in the data. The center stayed fixed. We favored continuity through the troublesome right turn. These are results for one character and twelve frozen poses. The earlier RGB difference test measured changed pixels and used a threshold. Its counts cannot be pooled with these measurements.

From the installed skill directory, run the following with stock Python.

```sh
python scripts/turn_lab.py
python scripts/turn_lab.py --yaw -26 --pitch 10 --stream
python scripts/turn_lab.py --input my-captures.json --json
```

The first table recomputes the captures in `references/turns.json`. The second part rotates illustrative points using the depth equations. At +26 and zero pitch the two nose anchors project to x = 21.97 and 24.44 mm. This small difference is why we inspect the ink separately from the sculpt. Flags change the example projection only. The script does not render a puppet. To supply a new series, repeat the following record for each unique input pose. Both pairs are [visible mass, hair-hidden mass].

```json
{"samples":[{"pose":[26,10,-14],"prior":[2225.6078,3098.8471],"revised":[3109.2235,3363.9961]}]}
```

## Trace timing from footage

Choose footage you can use. Keep the source time base and a mapping from crop to full frame. Camera edits, a scrolling background or an accessory sliding independently of the head can all defeat a tracker. Break the clip at cuts. Use a held-out shot to judge a fit.

Our thirty-second study used a 1,240 × 860 source at 30 Hz. We marked the two irises, bang tip, fringe notch, heart, tuft root, chin and both ribbon ties at seconds 1, 3, 5 through 29. The mark sheet covered 620 × 550 starting at (446, 90). We tracked a padded 820 × 650 crop starting at (346, 40), so each mark entered the tracker at (+100, +50) from its sheet position. Undo the offset on export.

**Confidence pass.** Checking every required feature together left only 176 accepted frames out of 901 decoded, including the loop endpoint. Blinks made the pupils unreliable. Use the strict set to diagnose the offsets. Discarding all the other frames from playback would change the timing.

**Continuous pass.** Place nine points per mark, one at the center and eight neighbors. Run pyramidal Lucas–Kanade in both directions with a 33-pixel window and maximum level 3. Require both status flags, return distance below 2 pixels and tracking error below 28. Use the median accepted displacement, falling back to nearby motion when support drops. Walk from the left key and separately from the right key. Blend the two estimates with t²(3−2t) across the interval. Track outward from the first and last keys to cover the ends. Log the disagreement before blending. The median across the nine marks, summarized over the paired frames, was about 6.09 px at the median and 10.66 px at the 90th percentile. Both tracks can be wrong together.

**Recover performance.** Smooth the tracks with a short Gaussian filter. Center coordinates on the tie midpoint and rotate into the basis of the tie line, with positive y down. The chin helps distinguish a turn from gaze. Use the median of three estimates so a partially hidden ornament has less influence. These constants belong to this crop. Measure neutral offsets and scale again for a new character.

```text
turn = median(chinX - 0.35*tuftX, tipX - 44, 1.9*(heartX - 139))
yaw = clamp(0.455*smooth(turn), -28, 28)
pitch = smooth(clamp(0.40*(180 - tipY), -14, 14))
roll = smooth(degrees(atan2(tieDeltaY, tieDeltaX)))
headRoll = clamp(roll, -21, 21)
bodyYaw = 0.22*yaw
bodyRoll = 0.27*roll
stage = ((midX - 310)/230, (midY - 190)/250)
```

Keep gaze, blink, mouth and springs independently controllable. Blend the last 16 samples toward sample zero and omit the repeated endpoint. This produces 900 samples. Review both directions, particularly around 4.15 and 11.55 seconds and the strongest right turn near 13 seconds. This is an estimate of performance from a drawing. Multiple head rotations can produce the same tracks.

## Keep playback separate from calibration

The longer Studio motion recording contained 10,800 samples at 60 Hz. Smooth its eight tracks forward and backward with an 80 ms time constant and overlap one second at the join, leaving 10,740 samples or 179 seconds. The default motion mix was 76%. Reduce competing movement during speech. Guard against nonfinite imported values and large time jumps. Pause, seek and compare the two projections with the clock and spring state held. Check the return to idle.

Our motion path preserves yaw through 13°. Beyond that, use sign(a) × (13 + 6 tanh((|a|−13)/6)). It approaches 19° smoothly. Keep ±26° accessible for manual checks. Limiting the show range can conceal a bad mount, so always inspect the full manual range too.

For a layered fit we also tried two plates near (+14 yaw, +2 roll) and (−22 yaw, +13 roll). Fourteen corresponding marks per view seeded a thin-plate spline. Bidirectional DIS optical flow measured smaller residuals. Downweight large return errors and fit bounded offsets in head space with a soft-L1 loss, emphasizing nose and mouth. Check signed area on the 20 × 18 lattices. The two calibration views tell you little about an unseen pose. Review diagonals, blink and asymmetric expressions on another clip.

Before introducing the solid head, we distributed the correction over 27 bindings in an 11 × 5 yaw and pitch field. Fade the correction out before ±33.75°. Keep a separate 7 × 5 gaze field for pupil travel and slightly slower glints. Keys at 0.120 and 0.134 on the lid opening helped the lash meet the closed drawing. Refit these contact points when the eye art changes. Our earlier threshold test counted contributions with a maximum RGB difference above 12. Over 42 open-eye observations the mean rose from 90.42% to 93.02%. A smaller iris helped that result. Keep the absolute-area check.

## Drive a rounded mouth through the same turn

Treat Rhubarb cues as targets in a continuous space. Here are the Studio speech targets before blending with the actor. The form axis runs from rounded to wide. Keep the interior and the tooth reveal clipped to the moving lip aperture. This design leaves out a separate tongue drawing.

| Cue | Form | Open | Gather | Teeth | Seal | Bow | Funnel | Slant |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| X rest | .04 | 0 | 0 | 0 | 0 | .12 | 0 | 0 |
| A closed M/B/P | −.16 | 0 | .12 | 0 | 1 | .10 | 0 | 0 |
| B S/Z | .33 | .136 | .07 | .93 | 0 | .43 | 0 | 0 |
| C Eh | .16 | .40 | .13 | .24 | 0 | .16 | 0 | 0 |
| D Ah | −.03 | .83 | .06 | .04 | 0 | .06 | .04 | 0 |
| E Oh | −.49 | .585 | .25 | 0 | 0 | 0 | .28 | 0 |
| F Oo | −.73 | .36 | .58 | 0 | 0 | 0 | .51 | 0 |
| G F/V | .01 | .14 | 0 | .74 | 0 | .08 | .06 | −.15 |
| H L | −.19 | .31 | .14 | .18 | 0 | .20 | 0 | .05 |

At 60 Hz, look ahead 9 ms. For a cue boundary, use the minimum of 56 ms and 48% of each adjacent cue duration as the half-width. Smoothstep the eight channels across that interval. Mix form with the actor's form at 73/27. Combine 61% target opening with 35% performed opening, fading in the latter over the first 0.14 of target opening. Multiply by (1 − 0.8 × seal) and clamp. Blend smile into the bow and left minus right corner into slant.

Smooth the vectors with weights [0.07, 0.23, 0.40, 0.23, 0.07]. Restore zero opening when the center sample has seal above 0.77 or zero opening. Feed 36% of the final opening to jaw drop. Without cues, drive these same controls from level and spectral shape with a silence gate. This fallback cannot identify an exact consonant. Check the filmed lip seal on the audio clock after export.

## Stress the attachments

Capture projected vertices with WebGL2 transform feedback after applying the actual vertex program. For each nondegenerate reference triangle, divide its current signed double area by its neutral signed double area. A negative value shows inversion. A small positive ratio flags local compression. Report degenerate references separately. In the recorded sweep, 27 yaw inputs from −26 through +26 in steps of two crossed five pitches (0, ±6, ±12). Fourteen monitored layers had zero reversals over 135 poses. The minimum ratio on the center bang was 0.680. The smallest white-of-eye ratio was 0.318. Review that region at delivery size.

Run the dressed performance after the sweep. Inspect stops and reversals at single-frame intervals, where a spring may continue through a pupil. Include raised brows, a half blink, a closed lash, a puffed cheek and the widest vowel. Check a dark and a light background for edge breaks. Compare identical timestamps, then watch at speed for a sticking bang or a popping ribbon. The [build history](sources.md) describes the earlier strand tests and the [workshop](workshop.md) covers layering experiments.
