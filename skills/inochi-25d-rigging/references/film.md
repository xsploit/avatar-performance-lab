# Direct a character short from the first line to the final cut

Start with a question that a prop can answer. Have the speaker look down at a tiny frog, ask for a signal and wait. Cut close enough to see the frog spring up. Keep the speaker's mouth shut through the croak. If a viewer can follow the exchange with the sound muted, the staging works.

This exercise borrows 289 frames of timing from the opening of *Pairing Mode*. Bring your own character rig, a picture of a room, a prop on a transparent layer, an isolated voice take and a short reply sound. You can key the controls in an animation editor or sample them in a renderer. The command examples use Python 3, FFmpeg with libx264, FFprobe and Rhubarb Lip Sync on your path. The production filenames below identify where the original team implemented each step. The studio scripts and performances are separate from this guide.

## Write two tracks of direction

Give each spoken line a stable ID. Save the speaker, exact words, delivery note, listener's reaction and shot size beside it. Give silent actions their own IDs so a sound editor and an animator can refer to the same moment. Try this new script with your own actors.

```text
103     host    [curious] Pip, can you hear me? Give me a little sign.
chirp   effect  [one short croak]
104     guest   [quietly] He heard you.
```

Direct the first take as a private experiment. Then try one where the host is trying to impress the guest. Listen for the tiny pause before the request. Pick the reading that makes the silence after it feel expectant. Frame the guest in an earlier wide shot so a glance toward them means something. For this exercise, stop just before 104.

Keep delivery tags with the script. Hand the performer those notes, or pass supported tags to a voice generator you have permission to use. Record your own performance or get approval for the recording, synthetic voice use and intended distribution. Save a clean take per line. Write just the words actually spoken into UTF-8 `question.txt`. Leave acting notes out of the lip solver and spoken captions. A sound caption such as `[Frog croaks]` belongs on a separate cue.

### How the project recorded the two actors

The production used Fish Audio. Both `voices.py` and `riko_takes.py` requested the historical model label `s3-pro-free`, WAV output, balanced latency and chunks of 200. The label is evidence of the recorded request. Availability, terms and pricing can change. Hikari used a saved voice reference. The Riko pass supplied a reference recording and matching transcript with each request. A successful take does not establish that a persistent voice profile was created.

To reproduce the workflow with an authorized voice, direct one sentence at a time. Save the original tagged direction, plain text and accepted lossless take under the same line ID. Keep a tiny listen log for pacing, end consonants, noise and the opening breath. Cache the accepted line. If you change its audio, invalidate the cleaned stem, word timing, solver output, downstream frame offsets, listener reactions and captions. A visual change such as the repaired blink can reuse all audio. The example below works with a microphone recording. No private reference audio, provider ID or voice enrollment is included.

## Measure the take and build the cut

Use 60 frames per second and 48,000 audio samples per second per channel. Each picture frame accounts for exactly 800 samples. Count from zero. Treat every end frame as exclusive, so the next shot starts on that same number. Convert to seconds only when a tool needs them.

In `hikari-v3/pairing-mode/`, `lines.py` assigns the takes, `dubs.py::solve` measures them and `cut.py::cuts` builds the edit. The opening line gets 17 frames of lead. Subsequent spoken beats get three. The last field in the shot list gives the hold after a spoken take or the entire duration of a silent beat, in seconds.

```text
103    hmed   curious  neutral  .06
chirp  hzoom  awe      neutral  .83
```

The original 103 stem contains 185,600 mono samples, or 232 frames. The preceding cuts end at frame 446. Subtract 446 from each event to isolate the exercise.

```text
Event                         Episode [start, end)   Exercise [start, end)
Host settles into medium shot      [446, 449)             [0, 3)
Voice plays                        [449, 681)             [3, 235)
Wait after the question            [681, 685)           [235, 239)
Close shot of the answer           [685, 735)           [239, 289)
```

The hold is round(0.06 × 60) = 4 frames. The reply occupies round(0.83 × 60) = 50. The result lasts 4.817 seconds and needs 231,200 samples per channel. For a different reading, round the cleaned sample count up to a multiple of 800, then move the reply, sound, captions and end point together. Keep the pause intentional.

## Prepare speech and solve the lips

Trim rumble, preserve the onset of the first consonant and leave a little room after the last one. The production kept about 60 ms before and 100 ms after detected speech where available, used a 77 Hz high-pass filter and faded about 7 ms at both edges. Audition the trim against the original. A quiet intake of breath can be part of the acting.

For a fixed-length rehearsal, choose a clean reading close to 3.87 seconds that fits inside 185,600 samples at 48 kHz. These commands pad a short reading. A longer one stays intact and the check below will catch it.

```sh
ffmpeg -n -i voice.wav -af "aresample=48000,highpass=f=77,apad=whole_len=185600" -ac 1 -ar 48000 -c:a pcm_s16le question.wav
rhubarb -f json -o question.json --dialogFile question.txt question.wav
```

A viseme is a visible speech shape. Map the solver's letters to your rig by posing a closed mouth, a broad vowel and a rounded vowel first. This small Python script writes one control row per frame to `mouth.csv`. Run it beside the two output files. The example uses the production's reference shapes directly. It is a simple starting point for keying or importing curves.

```python
import csv, json, wave
from pathlib import Path

with wave.open("question.wav", "rb") as wav:
    assert (wav.getframerate(), wav.getnchannels(), wav.getnframes()) == (48000, 1, 185600)
cues = json.loads(Path("question.json").read_text(encoding="utf-8"))["mouthCues"]
assert cues
# Each tuple contains opening, horizontal form and lip rounding.
shapes = {
    "X": (0, .08, 0), "A": (0, -.14, 0), "B": (.24, .42, 0),
    "C": (.54, .34, .06), "D": (.92, .14, .14), "E": (.64, -.52, .72),
    "F": (.30, -.86, 1), "G": (.16, .12, .18), "H": (.44, .18, .08)
}
with open("mouth.csv", "w", newline="") as out:
    rows = csv.writer(out)
    rows.writerow(["frame", "cue", "open", "form", "funnel"])
    for i in range(289):
        t = (i - 3) / 60
        cue = next((c["value"] for c in cues if c["start"] <= t < c["end"]), "X")
        if not 3 <= i < 235:
            cue = "X"
        rows.writerow([i, cue, *shapes[cue]])
```

Set `VB Mouth` to (form, open), `Mouth Funnel` to 0.87 × funnel and `Jaw Open` to 0.33 × open for the original controls. Remap the ranges and axis directions for your character. Ease vowel changes over a couple of frames. Preserve the closed A shape on M, B and P. For G, tuck the lower lip against the teeth. Let X rest. Keep the listener's jaw still even while the listener smiles.

The full solver in `hikari-studio/modules/lipsync.py` adds sideways motion, lip shrug, press, energy, stress and pitch to those three channels. Pairing Mode read the isolated voice 44 ms ahead to compensate for smoothing. Start a direct cue track at zero offset. If filmed closures consistently arrive late, advance the mouth one frame at a time and compare several consonants. Recheck after changing the smoothing.

## Act through the pause

In `acting.py::track_motion`, the host turns toward the shoulder during 103 and keeps that target through the reply. Pose the eyes first, the head next and the chest last. Try leading the head with the eyes by five frames and delaying torso yaw by twelve. Raise the brows on the request. Hold the direction of the eyes as the mouth comes to rest. Open the lids slightly on the reply. Check the pupil position against the prop at the final camera angle.

Give a listener an independent track. Let them glance from the host to the shoulder just before the cut. Reserve a deliberate blink or wink for a change of thought. The revised Riko track in `acting.py::space_blinks` keeps incidental blinks at least 1.85 seconds apart and clear of scripted joy closures or winks by 0.78 seconds. Use those numbers as a starting point when two closures read as a flutter.

For a larger gesture, study `riko-rig/after-hours/performance.py::track` and `camera`. The raised arm waves at 1.55 cycles per second. The wrist trails the elbow by about four frames. At 1.595 seconds the camera cuts closer and the arm switches to the resting illustration, both first visible on frame 96. Hide a pose swap on a cut and inspect the shoulder on both sides.

## Give Bluetooth a place to land

Bluetooth is the little wizard frog in the original show. In `hikari-v3/build.py::accessories`, a weighted sample of the shoulder mesh gives every frog vertex the same base displacement for each body pose. Pick a contact point under your prop, sample nearby shoulder movement and apply that translation to the whole prop. Test breathing, leaning and shrugging with the hop disabled. The feet should stay planted.

The `Bluetooth` switch controls visibility. The two axes of `Wizard Hop` drive signed lift and tuck. Pivot near the feet, stretch slightly on ascent, widen and flatten on landing, then bend the hat tip a little later. For the 50-frame reply, use the following curves with time measured from frame 239 in seconds.

```python
from math import exp, sin

def hop(i):
    t = (i - 239) / 60
    peak = .38 * 50 / 60
    lift = exp(-.5 * ((t - peak) / .113) ** 2)
    land = exp(-.5 * ((t - peak - .226) / .063) ** 2)
    return lift - .57 * land, .54 * land + .13 * (1 + sin(5 * i / 60))
```

The lift pulse peaks at frame 258. The landing pulse centers near 272. Check the silhouette there and at 288. The original uses episode time for the small idle oscillation. This excerpt restarts its phase. For a simpler rig, key those three moments by hand.

## Frame and composite the shots

Keep the frog in view during the question. In `direct.py::block`, the medium shot starts at scale 1.53 and pushes in by 0.107 across the beat. The reply jumps to 3.19 and pushes another 0.24. These are model-specific scales. Set your own framing by lining up the shoulder just below the speaker's eyes, then filling the close shot with the frog and enough cheek to establish whose shoulder it is.

Save each performance once so a preview and an export can share it. In *Star Select*, `hikari-v3/song.py::sync` samples speech and `show.py::write` saves `fps`, ordered control names in `keys`, a flat list of x,y pairs per frame in `poses` and one [scale, x, y] row per frame in `camera`. The 54.8-second take has 3,288 rows of 112 values for 56 controls. Require twice as many values as keys in each pose, using zero for a missing second axis. Verify every key exists on the loaded puppet.

For each frame, evaluate the pose at i / 60, step physics by 1 / 60, render the actor over transparency and composite onto a fresh copy of the room. For a cold start, `hikari-v3/record.py::record` runs 36 unrecorded steps at pose zero. Keep those frames out of the edit. Add rain or distant lights behind the actor and glints in front. Soften the room on the close shot.

The renderer used by `direct.py::cover` returns premultiplied RGBA. With alpha in [0, 1], combine colors as `foreground_rgb + background_rgb * (1 - alpha)`. For straight alpha, multiply the foreground color by alpha once first. Check hair edges over black and white. Dark fringes often mean alpha was applied twice. Export 1920 × 1080 RGB frames numbered `frames/000000.png` through `frames/000288.png` into a fresh folder.

## Mix the reply, caption it and encode

Use a short, clean `chirp.wav` under 0.75 seconds. The croak in `mix.py::take` begins 65 ms after the cut, at sample 194,320 in this excerpt. Its second note starts 195 ms later. The question starts at sample 2,400. This rehearsal mix leaves space for the two sounds. In a scored version, lower the music under speech, let it fall farther before the reply and bring it back after the reaction.

```sh
ffmpeg -n -i question.wav -i chirp.wav -filter_complex "[0:a]adelay=2400S:all=1,apad=whole_len=231200[q];[1:a]aresample=48000,aformat=channel_layouts=mono,adelay=194320S:all=1,volume=0.35[c];[q][c]amix=inputs=2:duration=first:normalize=0,volume=0.65[out]" -map "[out]" -ar 48000 -ac 2 -c:a pcm_s24le mix.wav
```

Save the following as UTF-8 `scene.srt`. Match the wording to the recording. For longer lines, break at a breath and time each phrase against the waveform. Convert each absolute frame boundary to milliseconds with round(frame × 1000 / 60).

```text
1
00:00:00,050 --> 00:00:03,917
Pip, can you hear me?
Give me a little sign.

2
00:00:03,983 --> 00:00:04,817
[Frog croaks]
```

Run these commands from the scene folder. Keep the SRT alongside the MP4 for players that need a separate caption file.

```sh
ffmpeg -n -framerate 60 -start_number 0 -i frames/%06d.png -i mix.wav -i scene.srt -map 0:v:0 -map 1:a:0 -map 2:s:0 -c:v libx264 -crf 16 -preset medium -vf "scale=out_color_matrix=bt709,format=yuv420p" -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 224k -c:s mov_text -metadata:s:s:0 language=eng -movflags +faststart scene.mp4
ffprobe -v error -count_frames -show_entries stream=codec_name,width,height,r_frame_rate,nb_read_frames,start_time,duration,sample_rate,channels -of json scene.mp4
ffmpeg -v error -xerror -i scene.mp4 -map 0:v:0 -map 0:a:0 -f null -
```

### Rebuild the musical timing

In `score.py` the five cues start from tempos of 116, 125, 88, 153 and 118 BPM. The quiet intro can have its own clock. To land the reprise, fit an integer number of four-beat bars into the available duration, leaving 1.95 seconds for the end. For B bars and T seconds of playable time, the fitted BPM is `240 × B / T`. Reuse a short pitch motif with different instruments such as plucked tones, vibraphone and a soft felt sound. The project synthesized the drums, seeded their noise, applied a room response, band-limited the result around 32–9900 Hz, normalized toward .036 RMS, then soft-limited it.

The production mixer computes a voice RMS per 800-sample stereo frame. Divide by .05, clamp to [0,1] and smooth with a Gaussian of six frames. Interpolate that envelope to sample time. Multiply the music by `.81 − .34 × envelope` and an editorial cut envelope. That moves music from .81 to .47 gain at strong dialogue. Pan the speakers slightly apart, place the effect on its own track and compare the mix folded down to mono. The project summed the tracks at gain 1.14, used `.93 × tanh(sum / .89)`, faded the last .16 seconds and saved 24-bit PCM before the final encode. Adjust by ear for your recording. Distortion on a loud laugh is a reason to lower the input to that final curve.

## Review the delivered movie

Check for 289 decoded video frames at 60/1, 1920 × 1080, stereo 48 kHz audio, matching picture and audio starts and a mov_text subtitle stream. Investigate a duration mismatch approaching one frame. The decode command should finish without errors. Watch at full speed with captions enabled, then inspect frames 234, 235, 238, 239, 258, 272 and 288. Listen on small speakers. Can you hear the last consonant, locate the reply and see the frog settle?

For a longer cut, follow `episode.py::go`. Sum the scene frame counts, offset captions by that running sum and join the PCM mixes before encoding audio once. The five original scenes plus a 180-frame opener after scene one total 10,115 frames and 8,092,000 samples per channel. For a visual revision, follow `riko-rig/blink-lab/remaster.py`. Render to a separate folder, reuse the approved mixes and compare subtitles byte for byte. A matching timeline still needs a fresh viewing of the changed animation.
