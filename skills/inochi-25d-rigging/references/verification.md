# Proving a rig works

## First pass from any workstation

Run from the extracted skill directory. The inspector uses the Python standard library. The field sampler and the mesh sweep also use NumPy and SciPy. All three run locally.

```powershell
python scripts/rig_probe.py "path/to/avatar.vrm" "path/to/avatar.inp"
python scripts/rig_probe.py --detail --json "path/to/avatar.inp"
python scripts/fields.py
python scripts/sweep.py "Riko-After-Hours.inp" --nodes 1014 1019 1027 --axis "Angle=-35,-16,0,16,35/-10,0,10" --axis "Right Eye Open=0,.092,.105,.15,.5,1" --axis "Eye R Smile=0,1"
```

Look for incorrect input files before diagnosing the artwork. The report includes hashes and the actual grids. An INP begins with `TRNSRTS` plus a zero byte, a big-endian JSON length, JSON, `TEX_SECT`, then a count and texture records. Each record has a big-endian length, one encoding byte and payload. Preserve the untouched trailing section in a round trip. The inspector checks mesh and binding dimensions, finite values, ID references and texture bounds on this puppet family. It inventories GLB-backed VRMs without validating their full schema. It does not decode the pictures or simulate physics.

## Finding a folded lash

Use the inspector's `--detail --json` report to find your own mesh IDs and parameter names. The example above tests Riko's right eye white, open lash and closed lash. Use the actual control units. The slash separates the horizontal and vertical values of a two-axis control. Each part runs only the combinations that target its mesh.

The sweep prints the smallest signed triangle area ratio it found, the triangle number and the pose. Reproduce that pose in the player. A zero or negative ratio means a triangle collapsed or flipped and returns a failing exit code. This test samples only the requested local additive deformations with fully populated, linear keys. It ignores parent transforms, masks, scalar properties, physics and unlisted channels. A passing sweep still needs a visual check.

## What to render

Lock the camera, shader, model version and frame time. Disable physics for direct comparisons. Supply the same vectors in the same parameter order to both renderers, including explicit defaults between poses. Then run the sequence with dynamics. Static matches alone can miss timing and parent-order problems.

| Pass | Inputs | Reject when |
| --- | --- | --- |
| Character | Front face, full body and neutral with hair hidden | Proportions drift from the target, donor markings leak, socket gaps appear |
| Depth | ±8°, ±16°, ±24°, ±40°, then opposing pitch and roll | Nose trails the eyes, lip corners slide, ear detaches, near eye pinches |
| Blink | 1, .75, .5, .3, .2, .15, .12, .105, .092, .06, .03, 0, then reopen | Missing ink, popping wing, visible iris at contact, floating crease |
| Expressions | Each wink, happy shut, large gaze, sparkles, star and heart with closed lids | The other eye collapses or effects survive closure |
| Mouth | Silent, compressed, A/E/O, smile, smirk and fast syllable pairs | Teeth leak, face patch is visible, final consonant hangs |
| Limbs | Rest, each wave, double wave, shrug, opposing wrist and elbow, twist | Cap rises, elbow inverts, fingers stretch, wrist bracelet floats |
| Lower body | Cuff flex, independent knees, ankle roll, twist plus tail | Sole bends, shaft splits, hip root swims |
| Costume | Every selector combination, then poses at each garment boundary | Stray straps, duplicate sleeves, skin holes or waistband notches |
| Playback | Idle, turn reversal, live wink, then play, pause, seek and resume | Springs jump, gesture remains latched, audio drifts, controls overwrite the take |

Check triangle winding using the signed cross product of two edges. With consistent rest topology, `area(posed) / area(rest)` must remain positive on visible triangles. Inspect tiny positive ratios too. Sample between the authored keys and combine independent additive channels. Zero-area rest art requires its own visibility treatment. Linear interpolation of two good-looking endpoint poses alone is insufficient.

## Multi-light standalone VRM checks

Before declaring a VRM finished, render it in a stock `@pixiv/three-vrm` (`VRMLoaderPlugin`) harness with **zero Studio post shaders** (`THREE.SRGBColorSpace`, `THREE.NoToneMapping`):

1. **Run the parity audit script first:** `python scripts/vrm_parity.py avatar.vrm` verifies bufferView bounds, unit-length normals, bone/expression counts, VRM 0.x Face vs Body MToon `_ShadeShift`/`_IndirectLightIntensity` alignment, unbaked `studioFaceFit` shape keys, and iris emission.
2. **Sweep directional light and camera angles:** Capture Front, Side-Left (`-X`), Side-Right (`+X`), Overhead (`+Y`), Back (`yaw = 180°`), 3/4 Turn, and a full Wave pose. Side lighting immediately exposes un-welded arm-to-torso shoulder seams (`~105°` normal jumps) and dark-neck MToon mismatches (`_ShadeShift = 0.0`).
3. **Avoid two common harness pitfalls:**
   - Wrap `vrm.scene` inside a parent `pivotGroup` before rotating `yaw`, because VRM 0.x requires `VRMUtils.rotateVRM0(vrm)` (`y = π`) on `vrm.scene`—setting `vrm.scene.rotation.y = 0` directly turns the model backwards.
   - Load large `.vrm` files (`50–90 MB`) into headless Chromium via `<input type="file">` (`setInputFiles` + `.arrayBuffer()`) instead of passing `Array.from(buffer)` through Playwright's JSON bridge, which exhausts the Node/V8 heap during multi-model grids or 60 fps video encodes.

## Results for this repair

`riko-rig/blink-lab/audit.py` reads the two preserved original models, verifies the unchanged texture payloads and trailing sections, then renders the candidates through Studio's native engine. The After Hours sweep counted 4,138 amber pixels at 1, 101 at 0.15 and zero at 0.12 and below in its fixed eye crop. The Studio sweep counted 2,014, 27 and zero. The two models use different iris fits. Recalibrate the color test for other characters and verify that a full-open eye passes the positive control.

`geometry.py` checks the eyelid, white and lash meshes over Angle × eye opening × smile, each additional bound key and 768 deterministic mixed poses per tested part. Its smallest sampled ratio was approximately 0.0169. It is a thin, positively oriented closing strip. This is a finite sample.

`web_test.py` compares native and headless Chrome D3D11 at the same 720 × 810 framing. The original Studio harness is `hikari-studio/scratch/webgl_parity/compare_parity.py`. The local test uses a private temporary copy with a matching model. For both Riko versions, eight poses each reported 0.0000% foreground pixels differing by more than eight levels. Tiny pixel differences remain. The Chrome test covers these poses only. Test target hardware separately when deploying to a device.

`proof/audit.json` and `proof/Riko-After-Hours/web.json` hold machine results. `proof/Riko-blinks.mp4` shows the old and new rigs side by side. The local interactive stage exercises the Wink control and audio playback. The remastered episode keeps the original 10,115 frames, 60 fps timebase, chapter metadata and caption text. The stereo mix is byte-identical before encoding. A new local render does not alter a public video.

## Rollback on the original workstation

The original copies for this repair live in `riko-rig/blink-lab/originals`. The Studio library copy and V31 source were byte-identical before installation. From the blink-lab folder, `python install.py --restore` restores the saved versions after checking current file hashes. `python install.py --install` puts this revision back. The script refuses unrelated changes. Check the current project before applying these commands to a later edit. Keep the versioned local movie and any later work separate.
