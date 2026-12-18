# Avatar Performance Lab

**Make a character that can hold eye contact, turn, speak and carry a tiny wizard frog.**

This is the working method behind Hikari and Riko. The book follows the drawings, Blender shapes, Live2D and Inochi2D rigs, Studio controllers and the five-scene short *Pairing Mode*. You can start with your own VRM, a layered painting or the small robot included here.

![Hikari turns to Bluetooth during the opening exchange](examples/studies/f4.webp)

**[Open the illustrated field guide](skills/inochi-25d-rigging/references/field-guide.html)** after downloading the repository. It is a single offline HTML file. Scrub 68 stills across five studies. In a repository web viewer, read the Markdown chapters below or download the HTML and open it in your browser.

**[Download the latest source and both skills](https://github.com/xsploit/avatar-performance-lab/archive/refs/heads/main.zip)** · [Packaged 2.5D release](https://github.com/xsploit/avatar-performance-lab/releases/latest) · [Offline guide](https://github.com/xsploit/avatar-performance-lab/releases/latest/download/field-guide.html) · [Inochi2D skill](https://github.com/xsploit/avatar-performance-lab/releases/latest/download/inochi-25d-rigging.zip) · [Editable Pip example](https://github.com/xsploit/avatar-performance-lab/releases/latest/download/Pip-editable.zip)

## Start with your character

**[Using Astra or another AI assistant](skills/anime-avatar-transfer/references/working-with-ai.md)** includes a copyable brief, three small experiments and a way to judge the result. You can follow the same steps by hand. No model subscription is needed for the examples.

| What you have | First experiment | What to watch |
| --- | --- | --- |
| One drawing or layered art | [Prepare the plates](skills/inochi-25d-rigging/references/art.md) or [build Pip](skills/inochi-25d-rigging/references/first-rig.md) | Move the fringe and jaw. Is there finished art underneath? |
| A Live2D Cubism or Inochi2D rig | [Check masks and parameter transfer](skills/inochi-25d-rigging/references/bridge.md) | Pause just before a turned blink closes. Does the iris leak through the lash? |
| A VRM or Blender model | [Measure the silhouette](skills/anime-avatar-transfer/references/outline.md) and [compare the same pose](skills/anime-avatar-transfer/references/compare.html) | Keep a front view fixed while checking the far eye and lip at both profiles. |
| A performance that lost its expression | [Follow the recorded movement](skills/anime-avatar-transfer/references/performance.md) | Mute one input and compare the final values, then the rendered pixels. |

Read [the measured outcomes and failed attempts](skills/anime-avatar-transfer/references/cases.md) alongside the [annotated sources](skills/anime-avatar-transfer/references/research.md). The measurements are specific to the tested characters and shots.

## Moving a drawn character into 3D

The companion [Anime Avatar Transfer skill](skills/anime-avatar-transfer/SKILL.md) follows a performance from the original controls to a VRM and its animation. [Build the actor](skills/anime-avatar-transfer/references/actor.md), [probe the motion](skills/anime-avatar-transfer/references/performance.md) or read [the Hikari and Riko experiments](skills/anime-avatar-transfer/references/cases.md). The original rigging skill stays independent.

Open the [research library](skills/anime-avatar-transfer/references/catalog.html) from a local download to search the references and rig records. The [pose comparison](skills/anime-avatar-transfer/references/compare.html) aligns pairs of local stills. Both tools run offline. For a web preview read the [annotated source list](skills/anime-avatar-transfer/references/research.md) and [video notebook](skills/inochi-25d-rigging/references/watch.md).

Copy `skills/anime-avatar-transfer` into your skills directory. To exercise it in this checkout, run `node skills/anime-avatar-transfer/scripts/probe.mjs --demo`. To update the library, add inline HTTPS links to the Markdown source list, run `python tools/build_catalog.py`, then `python tests/check_transfer.py`. Use Python 3.10+, Node 18+ and Pillow for the PNG tests. The historical control records are a static snapshot. Run `python tools/package_transfer.py` to build the installable zip.

## The floating hair problem

Turn a head to the right. If the pupil dives under the fringe while the bow hangs still, the hair and the eye are following different surfaces. In the Neuro study, a turn with no inverted triangles still hid over a quarter of the iris. The revised projection kept about 92% visible in the same tilted pose.

1. [Build the hybrid head](skills/inochi-25d-rigging/references/hybrid.md) from a solid skull and illustrated feature meshes. Includes the two render passes, depth equations and the nose placement we still want to improve.
2. [Trace a performance and check the result](skills/inochi-25d-rigging/references/trace.md). Compare the projection on a frozen pose, measure iris coverage, then replay the spring motion. The **Turn measurements** chapter of the offline book includes an interactive comparison.
3. [Choose a technique](skills/inochi-25d-rigging/references/workshop.md) by its failure mode. See what survived from the early rigs, which tools we tested and which ideas remain open.
4. [Browse the video notebook](skills/inochi-25d-rigging/references/watch.md) for head turns, layer separation, VRM work and performance studies. Each entry includes a specific observation to make.

Run `python skills/inochi-25d-rigging/scripts/turn_lab.py` for the original measurements and a projection exercise. The script uses the standard library. The public example contains measurements and methods. The private character art, recordings and production player stay with the project.

## Choose an art workflow

Start with [GPT Image, Nano Banana, or your own layered artwork](skills/inochi-25d-rigging/references/generation.md). Each route leads to the same alignment and rigging checks. The local demo and diagnostic tools run without an image API key.

## Rebuild the 2.5D turn

1. [Map the Live2D Cubism parameters to Inochi2D](skills/inochi-25d-rigging/references/bridge.md). Check which mouth and gaze controls actually have targets. See why a single closed-eye frame can hide a missing eyelash.
2. [Measure the face in motion](skills/inochi-25d-rigging/references/depth.md). Reproduce the seven horizontal samples across the nose, both eye whites, face, mouth, fringe and back hair for Hikari and Riko.
3. [Trace the controller through a vertex](skills/inochi-25d-rigging/references/motion.md). Combine tracked motion with idle, manual expression and spring output without applying a turn twice.
4. [Run the checks](skills/inochi-25d-rigging/references/verification.md) on the mesh, alpha, masks and final performance. Test both directions with the head tilted.

The [control atlas](skills/inochi-25d-rigging/references/control-atlas.json) contains the 101 Cubism display IDs, input and output routes for 20 Cubism physics settings, and every control, physical knot, target binding, mask reference and physics driver in the three measured INP builds. It includes measured local head travel. It is a reference dataset for porting a rig. Bring your own mesh and art.

## Make your first take

Use Python 3.10 or later in a virtual environment. For the MP4, install FFmpeg with libx264 and AAC and check `ffmpeg -version`. No account, paid requests or private project files are needed. Run from the repository root in a terminal with the environment active.

```sh
python -m pip install -r requirements.txt
python skills/inochi-25d-rigging/scripts/pip_rig.py out/pip
python skills/inochi-25d-rigging/scripts/rig_probe.py out/pip/Pip.inp
python skills/inochi-25d-rigging/scripts/pip_movie.py out/pip
```

Look inside `out/pip` for the 11 editable PNGs, plate manifest, working INP, 300-frame performance, synthesized sound and five-second movie. Pip looks both ways, mouths the notes and winks. Change a plate, then use `pip_rig.py out/pip --rebuild` and run the movie command again. The [starter exercise](skills/inochi-25d-rigging/references/first-rig.md) explains how to edit the star or direct a second take.

![Pip at rest, turning, blinking and winking](examples/pip.jpg)

## Pick your destination

| I want to… | Read in order |
| --- | --- |
| Make a companion that talks in a 3D viewer | [VRM shapes, springs and app test](skills/inochi-25d-rigging/references/vrm.md) → [Eyes and speech](skills/inochi-25d-rigging/references/face.md) |
| Draw a character and get clean layers | [GPT Image and Nano Banana passes](skills/inochi-25d-rigging/references/generation.md) → [Occlusion and alpha](skills/inochi-25d-rigging/references/art.md) |
| Build or transfer a layered puppet | [PSD, Cubism and conversion](skills/inochi-25d-rigging/references/bridge.md) → [Head depth and retargeting](skills/inochi-25d-rigging/references/depth.md) → [Live blends and physics](skills/inochi-25d-rigging/references/motion.md) |
| Make a believable wave and outfit switch | [Shoulders, wrists and wardrobe](skills/inochi-25d-rigging/references/body.md) → [Props and attachments](skills/inochi-25d-rigging/references/props.md) |
| Direct a scene | [Dialogue, camera, mix and subtitles](skills/inochi-25d-rigging/references/film.md) → [Verification](skills/inochi-25d-rigging/references/verification.md) |
| Understand how the original characters evolved | [Source history and what survived](skills/inochi-25d-rigging/references/sources.md) |

### A useful first experiment

Watch Riko's outer eyelash as the eye approaches closure. Both pictures below use an opening of 0.105. The old iris is visible as the ink fades. In the revised rig the open and closed drawings meet on the same curve. Scrub the surrounding keys in the viewer to see why a still at zero missed the bug.

| Earlier | Revised |
| --- | --- |
| ![Earlier Riko blink](examples/studies/a8.webp) | ![Revised Riko blink](examples/studies/b8.webp) |

## Use the skill or the tools separately

Copy the complete [inochi-25d-rigging](skills/inochi-25d-rigging/SKILL.md) folder into your Codex skills directory and invoke `$inochi-25d-rigging`. Preserve your existing copy if you modified it. You can also read all chapters without Codex.

- `rig_probe.py` uses only the standard library. Point it at your own INP or GLB-backed VRM. Add `--detail --json` for machine-readable control and mesh inventories.
- `vrm_parity.py` audits VRM 0.x and 1.0 files for standalone viewer parity: unit normals, Face vs Body MToon `_ShadeShift` / `_IndirectLightIntensity` balance, unbaked `studioFaceFit` shape keys and iris self-emission.
- `fields.py` contains the working coordinate transfer, extrapolation, anchor and triangle-area examples. `sweep.py` checks selected local linear deformers through combinations of real keys.
- `pip_rig.py` builds an original exercise rig. `pip_movie.py` renders only that exercise's flat affine parts. Use a full runtime for general puppets.
- `python tools/guide.py` rebuilds the offline book from the chapters, template and demonstration stills. `python tests/check.py` exercises the sample rig, channel effects, geometry, file checks and book. Checks run offline after installing the dependencies.

## What travels with the repo

The original studio filenames in the case studies tell you where measurements came from. The executable examples are self-contained. The full private production trees, characters, VRMs, working PSDs, voice references, keys, editors and SDKs stay outside the repo. The example stills illustrate Hikari and Riko, Just Rayen's character. Use artwork and performances cleared for your own project. Character and third-party tool rights remain with their respective owners.

The book labels historical settings, recommended exercises and incomplete records separately. We could trace Hikari's Blender refinements and Riko's finished VRM. The original Riko character-editor session and a standalone builder for one intermediate Hikari head substitution were unavailable.
