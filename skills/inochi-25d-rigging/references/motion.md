# From a glance to a moving puppet

The controller chooses how far Hikari turns. The INP stores how the artwork changes at each angle. The renderer combines active controls and solves secondary motion before drawing the frame.

Trace these measurements through Studio’s `core/customizer.py`, `core/vfx_rig.py` and Hikari V28 Custom’s parameter tables. The Gemini Neon handoff alone cannot establish authorship of individual changes. Treat Kuroama and Midori as names used in the builders. The older rigid arms, the optional V31 depth experiment and the later performance tracks have different settings.

## Follow one nose vertex

Suppose the procedural head has reached 11.25° yaw and 0° pitch. A foreground motion sample requests 22.5° and 15° with mix 0.5. In `core/rig_controller.py`, `RigController.step` interpolates each component. With emotes and overrides off, the result is `Angle = (16.875, 7.5)`.

```text
normalized yaw   = (16.875 + 45) / 90 = 0.6875
normalized pitch = (7.5 + 30) / 60    = 0.625
yaw knots        = 0.625, 0.75
pitch knots      = 0.50, 0.75
```

Both coordinates are halfway between their knots. On nose Part 1012 the linear `Angle` binding stores these XY offsets for vertex zero, in model units.

```text
                       yaw 11.25           yaw 22.5
pitch  0             10.1728, -0.0655    19.9238, -0.2247
pitch 15              9.9728, -5.0655    19.7238, -5.0247
average              14.9483, -2.5951
```

Add that average to the vertex at rest. Other active bindings such as roll add their own deltas before the node and camera transforms. This same four-key average appears in Soft Shoulders and Hikari V3. On your rig, mark one vertex, calculate its expected displacement from your own four keys, then inspect it at the halfway pose. A correct center pose can hide transposed axes.

## Give each movement a clock

Start every frame from parameter defaults. Preserve the springs, phase and event timers between frames. Studio’s desktop render worker limits elapsed time to 2–50 ms. Smooth a changing weight with `w += (target − w) × (1 − exp(−dt / τ))`. Use seconds throughout. Mood takes a 2.4 s time constant. Listening, thinking and speaking each use a rate of 2.6 per second, so their influences overlap during transitions.

This example follows `Spring2nd` in `modules/lipsync.py` for finite inputs. Spring settings below pair angular frequency in radians per second with damping ratio. Apply impulses to velocity before stepping.

```python
from math import ceil

def spring(x, v, target, dt, omega, damping):
    dt = max(0.0001, min(0.05, dt))
    n = max(2, ceil(dt * abs(omega) * max(1, damping) / 0.45))
    if n > 64:
        return target, 0.0
    h = dt / n
    for _ in range(n):
        v += h * (omega**2 * (target - x) - 2 * damping * omega * v)
        x += h * v
    return x, v
```

In `_breath_step`, vary a nominal 3.4 s cycle, shorten the inhale to 40% and ease each phase with `S(u) = u²(3 − 2u)` after clamping u to 0–1. Speech reduces depth. `_posture_step` holds a weight shift for roughly 3.5–9 s with smaller drift every 0.9–2.2 s. Often counter-tilt the head. Add a variable 3.9 s rock, delaying waist and head by 0.28 and 0.52 radians from the feet. Dip twice per cycle. Watch the floor for sliding.

## Blend idle and foreground takes differently

`modules/video_retarget.py` estimates pose from a tracked face and optional torso. It centers measurements on the shot median. For example, yaw starts at 95 times the change in facial asymmetry. With torso tracking it mixes 70% of that with 30% of neck X displacement scaled by 90. Body X follows at 35% of yaw. Reject gaze samples at eye openness ≤0.6 and interpolate gaps. The exporter resamples at 60 Hz. Check hand side and face lock before reusing a take.

For idle, `prepare_idle_clip` keeps only head XYZ, body XZ and stage X, Y and zoom. Filter forward and backward with an 80 ms time constant. Crossfade the tail into the head for up to one second or one quarter of the clip, remove the overlapping tail and subtract each track’s mean. Add those offsets to the procedural pose. At full idle weight, apply these offsets.

```text
body X    += 1.85 BodyX + 0.28 AngleX
body Z    += 1.40 BodyZ + 5.5 StageX
body Y    += 0.42 AngleY + 12 StageY
lean      += 16 StageZoom − 0.22 AngleY
stage X   += 0.22 StageX
stage roll += 1.45 StageX + 0.055 BodyZ
```

Stage Y and zoom get 1.45× gain. Fade idle weight toward 0.75 during speech and zero under an emote or foreground take with τ = 0.35 s. With at least four phrases, `MotionGraphWalker` links 3–6 s phrases by pose and velocity, favors suitable energy and penalizes recent choices. Its usual 0.55 s overlap uses `0.5 − 0.5 cos(πu)`. Continue the incoming phrase past the already played overlap.

Foreground playback linearly samples adjacent frames. Blend head XYZ, body XZ, eye opening and optional gaze toward the sample by the chosen mix. Per-eye tracks supersede shared `EyeOpen`. Add brow offsets and send stage and shrug amounts through the effect springs. Mouth tracks are ignored. Bake a clean boundary for a looping foreground take because the idle crossfade belongs to a separate path.

## Let the eyes arrive first

Choose a gaze target in normalized screen space. During conversation, shift focus among the two eyes and nose bridge every 0.35–0.95 s. Pointer movement keeps the target active for 2.2 s with eased entry and release. The eye springs run at (17, 0.90), the head at (5.6, 0.90). Full pointer control slows those to (8.5, 0.98) and (3.8, 0.98). Filter tilt separately at (3.6, 0.96).

```text
EyeBall = (0.88 eyeX, −0.74 eyeY)
yaw    += 15.5 headX
pitch  −= 11.5 headY
roll   += 9.5 tilt + 3.2 headX
body X += 4.8 headX
body Z += 2.8 tilt
```

Before foreground blending, subtract `6.5 × clamp((yaw/30)(pitch/24), −1, 1)` from roll. Spring toward `−0.24 bodyX + 0.14 roll` at (5.4, 0.44), adding up to ±3.5 to body Z and 35% of the spring output to lean, limited to ±1.8. Studio ordinarily caps yaw, pitch and roll at ±30°, ±24° and ±25° respectively, body axes and lean at ±10.

The live turn detector accumulates head travel in 0.35 s windows before clips and emotes. At 12° travel or 65°/s it can blink with an 850 ms cooldown. Normal closure is `sin(πu)^1.6` over 165 ms. Half blinks use half amplitude over 150 ms. Slow blinks close, hold and reopen over 35%, 20% and 45% of 420 ms. Scripted shots can use their own timing.

## Keep speech legible through expressions

`LiveLipSyncEngine.step` shapes viseme targets independently. Code A means M/B/P here. It targets zero opening and −0.85 lip press, while F/V targets −0.45 press. `MouthParamMapper` normalizes, applies a power curve centered for signed controls, remaps and smooths. Write `VB Mouth` as (form, opening). Send opening through its own jaw mapping too. Funnel, lateral shift, shrug, press and tongue remain separate. In pauses, expression supplies form.

Energy above 0.06 or a held viseme counts as speech. Stress onset above 0.35 can kick the nod and chest dip springs, spaced 150–220 ms apart according to speech rate. Rising pitch lifts chin and brows. Sustained emphasis adds lean and zoom. While listening, a detected pause can trigger two nods 340 ms apart and a 1.15 s smile and brow lift. Wait 2.2–4.5 s before another.

Smooth preset plus mood at (11, 0.86). Layer asymmetric brow events, squint, smile, blush and cheek puff. At full effect, `apply_pro_transforms` moves the brow inward by 6–9 units, moves the upper lash and aperture together by 7 down or 3 up, and scales the iris group toward its measured center to 68%. Mouth corners travel 3.2 units vertically at full weight. Reduce corner influence by up to 70% as opening goes from 0.35 to 0.60. Above 0.15, suppress Cat Mouth and hold suppression for 320 ms across syllable gaps.

After applying emotes, drive `Angle X Cheek Squish` with `(|yaw|/30)^1.15 × clamp(0.78 shrug + 0.62 smile + 0.32 jaw, 0, 1)`, using mouth shrug and the pre-emote eye smile. The outer cheek moves up to 3.4 outward and 1.6 upward. Separate left and right cheek springs at (14, 0.36) receive a shared pitch, onset and lip-speed impulse plus opposing yaw impulses. The centerline corrections in `apply_kuroama_v30` are already baked. The optional V31 `apply_depth` adds a separate turn correction capped at 28°. Avoid stacking it on the restored head.

## Raise an arm without losing the shoulder

Manual controls, temporary actions, emotes or a tracked raise choose the silhouette. Speech articulates an already raised arm. If either wrist gesture track exists, both raise tracks use `mix × S((raise − 0.3)/0.3)` as a minimum pose target. Legacy clips only boost gesture on raised arms. Spring pose at (22, 0.92), gesture at (14, 0.85) and lift at (11, 0.88). Add `0.6 × mix × trackedGesture × pose` per tracked wrist before smoothing gesture. Follow gesture at (6, 0.7) and set wrist to `1.1 × (lag − gesture) × pose`, limited to ±0.7.

Hikari crossfades resting arm and shoulder ink into the raised mesh over pose 0.42–0.58. Riko After Hours uses nearest keys around 0.5. Check lift direction too. Right lift at +1 rotates Hikari’s socket +6.5° and Riko’s −10°. Studio’s `apply_midori_arms` replaces the rigid chain with five samples per deformation. Right gesture +1 bends elbow and wrist −20° and −14° before character-specific adjustments. Mirror the left. Drive `Arm R Fit` and its counterpart with `S(pose + 0.35 max(lift, 0))`. Move clothing and socket together up to 2.4 outward and 6.2 up. Add 0.18 times the larger fit to shrug.

For `greet_wave`, take 2.9 s, let u run from zero to one and set `e = S(u/0.16) S((1−u)/0.28)`. Raise right pose to at least e and lift to at least 0.45e. Set gesture to `(0.20 + 0.62 sin(8πu))e` and blend wrist toward `0.65 sin(8πu − 1.1)` by e. This produces four cycles with a delayed hand. For a wink, multiply one eye’s opening by 1−e.

## Move the root and attach effects

`_rig_fx_step` smooths held emotion at (6, 1), adds transient targets, clamps to ±1 and filters at (26, 1). Stage X travels ±80 units. Positive stage Y rises 55 and negative drops 45. Zoom spans 0.92–1.10 with Y compensation `−420(1−scale)`. At roll endpoints ±0.115 radians, add `(590 sin r, 590(1−cos r))` for the ankle pivot. Intermediate translations interpolate. Refit both pivots and check foot drift.

`_vfx_step` takes the stronger automatic or emote level, then applies manual values, keeping the stronger cheek puff. Sparkles twinkle, hearts bob, anger pulses and music notes bounce. `Follower.head_affine` fits glyph motion to face and front hair. `mesh_follow` samples the iris for stars and hearts. Copy blink opacity and mask by the white. Chibi proportion and gloom use separate springs. Emissive glow combines breath, speech energy, eye sparkles and the emote boost.

Author extra channels explicitly. In Hikari V3’s `show.py`, a unit step sets the right knee to (0.19, 0.34) and ankle to 0.29. The hem trails sway by six samples. Bluetooth’s `Wizard Hop` subtracts 0.53 times landing from height and adds 0.56 times landing to squash. After Hours’ `performance.py` staggers ear flicks and spreads long hair with turn speed. These are separate performance tracks.

## Give physics the last word

V28 Custom contains 31 spring pendulums and two ordinary arm pendulums. `_upgrade_spring_physics` sets back hair to 1.95 Hz, front hair 2.10, skirt 2.05 and top fabric 2.15 in this build. Chest anchor 52000 responds to body XYZ, lean and breath. Its two drivers use a length of 26. XY and YX run at 2.35 and 2.45 Hz with output gains of 4.2 and 5.4. At peak weight the Y field drops 10.5 units or lifts 9.5. X sweeps ±8.5. Weight garment motion around UV (0.30, 0.56) and (0.70, 0.56), tapering to zero outside V 0.31–0.79. Mouth anchor 21200 moves 52 units with opening and 24 with jaw.

With native physics off, Studio supplies chest, arm swing and mouth springs. `jiggleScale` scales chest and arm impulses. With it on, use separate `Eye Pulse` for scripted rebound over driven `Eye Jelly`. A frame-to-frame gaze jump above 0.14 or blink release kicks a spring at (18, 0.5). Limit its contribution to ±0.22.

Desktop applies raw overrides, plugin reactions, validation, puppet mapping, discovered abilities and finally inspector overrides. `UniversalParamMapper` can pass matching rigs through or normalize head by 30 and body by 10, scaling each side from the target default. If its spring solver owns secondary channels, disable native drivers. Discovered props blend X toward the target with 200 ms entry and 350 ms exit for a typical toggle. Send XY pairs in puppet order.

In `web/js/inochi_webgl.js`, `Puppet.update` clears offsets, evaluates ordinary bindings, then integrates each pendulum in steps up to 10 ms and forces its output onto the driven parameter. Translations, rotations and deformations add. Scale and opacity multiply. The standalone controller in `web/js/rig_controller.js` omits Motion Lab retargeting, graph playback and ability discovery. To check a port, replay identical parameter pairs with drivers off, then enable them and compare the stop after a sharp reversal. Inspect hair roots, iris masks, shoulder seams and planted feet.
