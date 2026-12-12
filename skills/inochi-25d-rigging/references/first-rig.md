# Build a talking head in five seconds of screen time

Pip is a tiny headphone-wearing robot with a star on a spring. It exists so you can change one drawing, inspect the actual Inochi2D file, then see and hear the result. You can do this before commissioning character art. The lab creates its own 11 transparent plates and eight musical notes locally. No model, microphone, GPU or generation account is required.

## Start here

All commands in this chapter run from the **skill folder**. In the full repository that is `skills/inochi-25d-rigging`. Use a Python 3.10+ environment with NumPy, SciPy, Pillow and OpenCV. In a full clone, the README covers setup. For a skill-only copy, install these packages in a fresh environment. The movie step additionally uses FFmpeg with libx264 and AAC on PATH.

```sh
python -m pip install "numpy>=1.26,<3" "scipy>=1.11,<2" "Pillow>=10.4,<13" "opencv-python-headless>=4.10,<5"
python scripts/pip_rig.py pip-take-01
python scripts/rig_probe.py pip-take-01/Pip.inp
python scripts/pip_movie.py pip-take-01
```

The new folder contains editable 512 × 512 straight-alpha PNG files, `plates.json`, `Pip.inp`, `take.json`, `notes.wav` and `Pip.mp4`. Expect 12 nodes including Root, 11 meshes, 6 parameters, 20 bindings, 11 textures and zero structural issues. Play the movie. Pip turns both ways, blinks, winks at the end and mouths the notes. The star trails the turn and settles. To start again, choose a fresh directory. The first command that creates art refuses an existing one.

## Trace a control

Read `pip_rig.py` from `draw_kit` to `parameter` and `build`. The order of `plates.json` runs from back to front. Each entry carries a name matching a PNG stem, a depth in canvas units, a role and a side. Here A means screen left and B means screen right. The star is the last part. The cap and pads sit behind the shell.

| Parameter | Keys in control units | What moves |
| --- | --- | --- |
| Angle | Horizontal −32, −15, 0, 15, 32 and vertical −12, 0, 12 | All layers, each according to depth |
| Eye A and Eye B | 0, .09, .16, .5, 1 | One open shape shortens and hands over to one separate closed shape |
| Speech | 0, .45, 1 | The same mouth grows taller and narrows |
| Beacon | 0, 1 | The star's visibility |
| Sway | −1, 0, 1 | Star rotation around the stalk root |

The packer trims transparent margins with a two-pixel guard, remembers the trimmed rectangle in model space and writes two triangles per rectangle. Model origin is the middle of the canvas. Each layer keeps UV coordinates from zero to one. Color travels into the puppet premultiplied exactly once. Each deform value is an offset from the same rest position.

The compact rotation in `yaw_field` treats each plate center as a point in space. At yaw a, `x' = x cos(a) + depth sin(a)`. In the neutral horizontal center the visor at depth 48 travels 12.42 units at the 15° key. The mouth at depth 70 travels 18.12. That 5.70-unit difference makes the mouth appear in front. Pitch uses the rotated depth. Width contracts more on the receding side. The motion between these authored poses comes from the key table. The player has no need to know how we derived those numbers.

Open `pip_movie.py` at `take`. Output frame 60 is at 1.0 second, sample 48,000. Every frame covers 800 mono samples. Each note schedules an envelope on the same clock as the mouth, with a 24 ms visual lead. The eye closes over 75 ms, holds for 37 ms, then reopens over 122 ms. A spring target depends on negative yaw velocity. Three smaller integration steps per frame let the star overshoot without detaching. A continuous performance can use the same clock with speech cues in place of the notes.

## Change one thing

1. Duplicate the completed folder as `pip-take-02`. Keep your first MP4 as a control.
2. Open `beacon.png` on its full transparent canvas. Replace the star with a tiny flower at (343, 78), retaining the stem down to (318, 137). The hinge in centered coordinates is (62, −119). Change that constant in `rotate` if you move the attachment point. Preserve the full canvas.
3. Rebuild and render. Rebuilding replaces the generated INP. Rendering replaces the generated movie and notes and writes a fresh default take unless you supply `--track`.

```sh
python scripts/pip_rig.py pip-take-02 --rebuild
python scripts/pip_movie.py pip-take-02
python scripts/sweep.py pip-take-02/Pip.inp --nodes 105 106 110 --axis "Angle=-32,-15,0,15,32/-12,0,12" --axis "Eye A=0,.09,.13,.16,.5,1" --axis "Sway=-1,0,1"
```

Here 105 is open A, 106 closed A and 110 the star in the stock plate order. The sweep tests geometric winding. Watch the handoff around eye opening .13 because opacity needs a render. To see the difference depth makes, set all `depth` values to zero, rebuild and compare the turn near frame 60.

To hide the star and its stalk for exactly one second, run these commands from the skill folder. They copy all 300 poses, set `Beacon` to zero on frames 0–59 and restore it on frame 60. The override changes visual channels only. Editing `Speech` leaves the original notes fixed.

```sh
python -c "import json,pathlib; d=pathlib.Path('pip-take-02'); a=json.loads((d/'take.json').read_text()); (d/'alternate.json').write_text(json.dumps([dict(p,Beacon=int(i>=60)) for i,p in enumerate(a)]))"
python scripts/pip_movie.py pip-take-02 --track pip-take-02/alternate.json
```

## Move on to a character

Pip's movie code supports the flat, unmasked, affine quads emitted by its own builder. It checks that the fourth corner follows the other three. A bending arm, a clipped iris or an actual puppet hierarchy needs a renderer that understands those features. For an anime head, keep the five transferable ideas from Pip. Give each plate a stable ID, preserve the registration rectangle, key displacements from one rest mesh, distinguish switches from continuous controls, and save performance data separately from the model.
