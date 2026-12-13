# From a PSD to Cubism and Inochi2D

A PSD records which paint belongs to which part. A rig records where each mesh moves, what hides it and which controls can combine. An animation records control values over time. Keep those three deliverables separate. A renderer that can play the compiled model may have no way to recover the original editable project.

This chapter reconstructs the actual conversion route and gives a smaller exercise you can perform with your own editor. Start from your own art or a model you are permitted to convert. The native editors, converter and SDKs are separate tools. Anyone working only in Inochi2D can build directly there and use the same pose tests, avoiding conversion entirely.

## Prepare a clean PSD

1. Establish a full-resolution front composite. Export every visible layer at the same origin or store its exact crop rectangle. For each record keep the ID, displayed name, parent, draw order, rest visibility, box, mask sources and intended pivot. Use a stable tag for body side. The neutral proof and all-alternates working import serve different purposes.
2. Keep supporting art under each moving seam. In `v11/build_hikari_art.py` the two side locks split from the fringe below the temples. Four extra opaque pixels of coverage at each cut let the edges slide under the fringe. Multiplying this overlap onto the antialiased outside contour would darken it. Only extend fully opaque interior paint. Keep a continuous fringe when a cut is visible at rest.
3. The 1280-square source split paired ears, arms, legs and shoes at X = 640. A hand crossing the center breaks that rule. Use a hand-painted selection or component ownership there. Insert the eye and mouth alternates from their own face manifest in draw order, ahead of the front hair in the layer-building pass. For each trimmed plate require width = right − left and height = bottom − top.
4. Recompose the resting PSD exactly as it should appear. For Hikari the assembly check compared RGBA over pixels where either alpha exceeded 20/255 and rejected an average absolute difference above 0.8/255. For a new design, also inspect the maximum error around each lid and finger. A tiny hole can disappear into a full-body mean.

The early `Hikari.rig.log.json` contains 24 mesh summary entries. Its first parallax prototype used a 6 × 6 warp, a cylindrical depth estimate and protected feature regions. It measured a face box from (559, 100) to (724, 276) and placed the pivot at (641.5, 293.6), ten percent of the face height below the chin. Mark that point on your model. If the neck slides sideways under roll, bring the pivot back to where the head actually seats on the neck. This prototype used a ±15° horizontal and ±8° vertical parallax limit. Those values describe the early auto-rig.

## Author a small Cubism exercise

Make a new model with a head warp above a face warp. Put the cheeks and face silhouette in that group. Give each eye its own parent with a white, iris clipped to the white, upper lash, lower accent and closed line. Add a separate nose and a mouth with a sealed line and clipped interior. Keep the fringe above the forehead and the rear hair behind the neck. Put any front strands that cross the chest in their own draw-order group.

1. Make one angle control with keys at −15, 0 and +15. At +15, move the eye centers along the face, move the nose farther, compress the far eye gently, turn the chin a little and let the rear hair lag. Keep both pupils readable. Draw the reverse by matching landmarks. Inspect the interpolated ±7.5 positions.
2. Give each eye its own opening parameter. Pose the corners, then move the lash onto a shared contact curve. Keep the white, contact ink and masked iris registered at every yaw. Where yaw and blink share a mesh, key the combinations or use a shared parent for the turn and a child for the blink. Test a wink on both sides while turned.
3. Give the mouth opening and form axes. Check the Cartesian product of closed, middle and open against narrow, neutral and wide. Teeth and tongue should be visible only through the cavity. Make a silent smile before attempting any dialogue.
4. Add one spring-driven hair tip. Fix the root to the crown and ramp the tip displacement with strand length. Save the key poses before allowing physics to drive the parameter.

Hikari's `v11/runtime/author_rig.py` used PSD2Live 3.8.4 through its local editor interface. It inspected object and keyform data, matched exactly one target per named mesh, wrote keyforms, saved the editable project and exported editable CMO3 and runtime MOC3 outputs. Its coordinate check fitted a two-dimensional affine mapping between paired canvas and editor rest vertices and required maximum local residual below .003. A singular fit indicates collinear or duplicate landmarks. Bad vertex order also breaks it.

A subtle exception was the editor's compiled position delta. In that build the child rest coordinates were normalized, yet offsets were interpreted in canvas pixels through the parent. It submitted `local_rest + posed_canvas − rest_canvas`. Calibrate any other exporter with a controlled five-pixel move. Measure the compiled displacement at the exact key and halfway before authoring hundreds of forms.

### Why a profile test looked wrong for conversation

The wider `v14/build_turn.py` study used powers .12, .50 and 1 at 22.5°, 33.75° and 45°. It scaled the far-eye width by `1 − .88 × power` and its opacity to 1, .94 and 0. At the outer key the eye vanished deliberately. For a conversational turn, keep the far eye on screen. Use a shallower range with the nose, cheek and near/far widths carrying the depth. A wide profile should be a separate art and occlusion problem.

## Pack a runtime or cross to Inochi2D

For a Cubism target, keep the editable project. Export the compiled MOC3, texture folders, model index, display metadata, expressions, physics and referenced motions together. Test the assembled folder in its intended player. In the early native preview the framework's blink controller ran on render after a frozen pose was set. For deterministic capture the verifier bypassed the automatic update for that frame and updated the core model directly.

For the historical V23 transfer, `restore_arm.py` returned the continuous resting arm before conversion. In an isolated folder `convert_inochi.py` read the actual MOC name from `FileReferences.Moc`. The V23 index pointed to `Hikari-v12.moc3`. It copied the complete model tree and gave the copied index the same stem as the MOC. Only the scratch copy was renamed.

```sh
mint-cli export scratch/Avatar.moc3 scratch/transfer --inp
python scripts/rig_probe.py --detail --json scratch/transfer.inp
```

This is the historical MINT 1.2.2 command pattern with example names. The inspector command assumes the skill folder as working directory. Keep the untouched export. Compare the node inventory, coordinates, masks, neutral colors, draw order, parameter ranges, defaults and actual targets. Open the resulting INP in the intended viewer. Changing the extension alone performs no conversion.

## Restore motion that went missing

**Speech.** V23 kept nine drawn shapes. The builder removed old mouth opacity bindings, kept their head-turn deformations, and added one control with physical range 0 through 8. At integer key i, bind opacity to 1 for shape i and 0 for all others. The sequence was X rest, A lip seal, B narrow, C EH, D AH, E OH, F OO, G F/V, H L. A continuous sweep across this integer index will flash unrelated mouths. Snap to cues or crossfade only the two intended shapes. The later V27 route built a continuously deforming six-part mouth.

**Hair and skirt.** A named parameter can survive conversion with an empty binding list. `v24-inochi/restore_physics.py` restored 17 hair and three skirt controls from saved Cubism mesh samples. To collect equivalent samples yourself, disable automatic blinking and physics, return all inputs to their defaults, update the source, then record each affected mesh at minimum, default and maximum for one control at a time. Use the same vertex order, coordinate system and units as the destination. Subtract rest only once.

```text
normalized knots = [0, (default - minimum)/(maximum - minimum), 1]
offset[key,vertex] = posed_xy[key,vertex] - rest_xy[vertex]
binding.values[key,0] = offset[key]
binding.values[key,1] = offset[key]
```

The duplicated column belongs to this project's scalar storage convention. Preserve independent columns for a real two-axis parameter. The restore script refused existing bindings, mismatched ranges, missing samples, a changed vertex count or a rest mismatch over .1 units. For different topology use the motion-transfer chapter. This step restores shapes. A driver still has to move them in time.

## Follow a parameter across the three builds

Use `references/control-atlas.json` beside this chapter in the skill folder. The atlas records all 101 display IDs in V23, the 20 Cubism physics settings' input and output routes, then the controls in three INPs in their original evaluation order. A Cubism display ID identifies a channel. An INP target is a triple of node ID, property and interpolation. One control can drive both shape and opacity on the same part. Treat the counts here as a debugging baseline for these files.

| Puppet | Parameters | With zero direct bindings | Binding records | Physics nodes | Masked nodes |
| --- | ---: | ---: | ---: | ---: | ---: |
| Hikari V24 | 81 | 37 | 535 | 29 | 13 |
| Hikari V3 | 132 | 12 | 1342 | 33 | 22 |
| Riko After Hours | 126 | 14 | 1241 | 34 | 22 |

The V23 model index points to the V12-named compiled file and its display and physics sidecars. Its MOC export report recorded 12 approximated parameter grids and 91 structural changes. Those included shortened IDs and 19 hidden drawables omitted at export. The tongue and upper teeth each exceeded three axes. Several lashes, whites and brows also needed grid approximation. Preserve the actual exported ID mapping. Test a talking smile while turning and a wink during eyebrow motion before trying to correct the artwork. A missing alternate may have vanished during export.

| Original Cubism inputs | Inochi2D destination in this family | Check in a neutral capture |
| --- | --- | --- |
| `ParamAngleX`, `ParamAngleY` | `Angle` X and Y | Preserve units and nonuniform knots. Test pitch while yaw is nonzero. |
| `ParamAngleZ` | `Angle Z` | Roll around the neck pivot without sliding the jaw. |
| `ParamEyeLOpen`, `ParamEyeROpen` | `Left Eye Open`, `Right Eye Open` | Each rests at 1, closes at 0 and supports over-opening to 2. |
| `ParamEyeBallX`, `ParamEyeBallY` | `EyeBall` X and Y | The two irises travel behind the whites. The four named single-eye gaze tracks have no direct bindings here. |
| `ParamEyeLSmile`, `ParamEyeRSmile` | `Eye L Smile`, `Eye R Smile` | Try the smile while the corresponding eye is closed. |
| `ParamMouthForm`, `ParamMouthOpenY` | Legacy `Mouth` XY, with `VB Mouth` XY added in the later rigs | The performance sends form on X and open on Y to `VB Mouth`. Check the actual cavity target before enabling another controller. |
| `ParamA`, `ParamI`, `ParamU`, `ParamE`, `ParamO` | Named vowel inputs persisted without direct bindings | Drive V24's shape selector or generate the later continuous mouth track from timed cues. |
| `ParamMouthFunnel`, `ParamMouthX` | `Mouth Funnel`, `Mouth X` | Both gained direct targets after V24. Inspect rounding and lateral travel in isolation. |
| `ParamBodyAngleX`, `ParamBodyAngleY`, `ParamBodyAngleZ`, `ParamBodyLean` | Body Angle X, Y, Z and Body Lean | Inspect the head and waist as the shoulders move. |
| `ParamBustX`, `ParamBustY` | `Chest X`, `Chest Y` | Check if the physics engine owns each channel before sending values manually. |

A parameter without direct targets can still be read by a controller. Inspect the application mapping too. For example `Arm R Fit` has ten direct targets on Hikari V3 and zero on Riko After Hours. Copying Hikari's fit slider to Riko cannot produce the same shoulder change by itself. Test the separate wave geometry.

Run this from the skill directory. Replace the two names with any controls you want to compare. In the output, node 1023 is the right iris and node 1014 supplies its mask. Confirm both the eye opening and its stencil source before editing the iris artwork.

```python
from pathlib import Path
import json

atlas = json.loads(Path("references/control-atlas.json").read_text(encoding="utf8"))
for label in ["Hikari V24", "Hikari V3", "Riko After Hours"]:
    rig = atlas[label]
    for key in ["Right Eye Open", "Arm R Fit"]:
        control = rig["controls"].get(key)
        if control is None:
            print(label, key, "absent")
            continue
        print(label, key, "keys", control["x"], "bindings", len(control["targets"]))
    print(label, "iris mask", rig["masks"].get("1023"))
```

The atlas stores physical key values rounded to six decimals and selected diagnostics. It omits original mesh vertices, texture payloads, voice references and full keyform arrays. Use the inspector on your own rig to collect new values.

## Catch a lost axis even when the names match

In a later transfer, both characters had a bound `Leg R Knee`. The first transfer could bend the leg but lost independent lift. The donor had seven bend keys and five lift keys. The first copy had three bend keys and a placeholder Y grid. Both versions looked correct at rest.

1. In Cubism, identify the two input IDs and the particular art or deformer each should move. In INP, check the parameter's `is_vec2` flag and the target bindings. A scalar can still store two Y samples. The grid lengths in the inspector alone cannot establish a second control.
2. Lock bend at neutral. Step lift from minimum to middle to maximum. The ankle should rise with the boot while the hip stays attached. Now hold lift halfway and sweep bend. Record the ankle and hip positions at each stop.
3. Repeat in the exported player. If the editor works and playback fails, inspect the mapping from the two input values to the runtime parameter. If neither works, check for repeated keyforms or a binding on the wrong part.

For a face, repeat the same test with mouth form and opening. Hold the mouth half open while changing the smile, then round the lips and vary the opening. Compare the lip corners and visible cavity separately.

## Verify the bridge

Record neutral, left wink at +15°, right wink at −15°, wide vowel, rounded vowel, hair tip maximum and one head reversal. Compare render pairs at identical framing with drivers disabled first. If the neutral matches and the end pose fails, check physical versus normalized keys. If all isolated poses match and the sequence fails, inspect automatic blink, spring ownership, parameter order and frame timing. Keep both editable projects together with the pose vectors that reproduced the check.
