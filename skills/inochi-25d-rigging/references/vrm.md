# Build a VRM that can smile, speak and pose for a drawing

Give your character one new expression. Make it visible in a companion app, then render a transparent reference with the same face. That small exercise tests the entire path from vertex motion to a named control to a usable drawing guide.

The exercise uses Blender, the VRM Add-on for Blender and an avatar you can edit. Waifu Studio is the companion app example. The Hikari build log records Blender 5.2.0 and the archived add-on manifest lists 4.7.1. The code below targets VRM 0.x. For a VRM 1.0 model, keep its version and use the add-on's VRM 1.0 custom expression controls instead.

## Make your own starting character

This is a suggested starting workflow. Both project examples already had a rigged VRM when the work described here began. Riko's original character editor settings are unknown.

1. In a character editor such as VRoid Studio, start a new character. Pick three features you can recognize at conversation size, such as a blunt fringe, wide outer eye corners and an asymmetric collar. Set the face shape and proportions before fitting hair or clothing. Check the silhouette from the front and side.
2. Give the upper lashes room to close. Preview a blink on each side and the five vowels A, I, U, E and O. Watch the mouth interior from a shallow angle. Fix teeth poking through the lips now. Keep a neutral portrait for comparison.
3. Save the editable project. Fill in author and usage metadata and export a VRM 0.x copy as `avatar-01.vrm` for this exercise. Keep the original expression and bone data. If you already have a suitable VRM, start here.
4. In an empty Blender scene with the add-on enabled, import the VRM through the VRM importer. Save as `avatar-01.blend`, then work in `avatar-02.blend`. Locate the armature and the face mesh. Check the humanoid assignments for head, hips, arms and legs. Rotate one upper arm in Pose Mode, confirm the correct sleeve follows, then clear the pose.

On the face, open Object Data Properties and inspect Shape Keys. The first key, usually Basis, stores the neutral vertex positions. A shape key stores a second position for every vertex. An expression group tells the host which keys to move and by how much. One group can animate a mouth, brow and eyelid together.

## Build a soft smile in Blender

Select the face in Object Mode. Confirm `Fcl_MTH_Fun` lifts the mouth corners and `Fcl_EYE_Joy` tightens the eyes. If your names differ, preview each candidate at full strength, return it to zero and substitute the matching names below. Both shapes must be relative to Basis on this same mesh. Leave topology and vertex order intact.

In Blender's Scripting workspace, create a text block and run this adapted exercise once on your working copy. It creates a shape and a nonbinary group so you can dial in a half smile.

```python
import bpy

face = bpy.context.object
assert face.type == "MESH" and face.mode == "OBJECT"
arm = face.find_armature()
assert arm and arm.data.vrm_addon_extension.is_vrm0()
groups = arm.data.vrm_addon_extension.vrm0.blend_shape_master.blend_shape_groups
keys = face.data.shape_keys.key_blocks
base = keys[0]
mouth = keys["Fcl_MTH_Fun"]
eyes = keys["Fcl_EYE_Joy"]
assert mouth.relative_key == base and eyes.relative_key == base
assert "Lab_SoftSmile" not in keys
assert all(g.name != "LabSmile" for g in groups)

smile = face.shape_key_add(name="Lab_SoftSmile", from_mix=False)
for i, point in enumerate(base.data):
    p = point.co
    dm = mouth.data[i].co - p
    de = eyes.data[i].co - p
    smile.data[i].co = p + 0.50 * dm + 0.10 * de

group = groups.add()
group.name = "LabSmile"
group.preset_name = "unknown"
group.is_binary = False
bind = group.binds.add()
bind.mesh.mesh_object_name = face.name
bind.index = smile.name
bind.weight = 1.0
```

Preview `LabSmile` on the armature's VRM 0.x Blend Shape Proxy at 0, 0.5 and 1. At halfway, the mouth travels a quarter of its original Fun displacement and the eyes travel 5% of Joy. Return the preview to zero. If you can move the mesh key but the group has no effect, rebind it. Select the correct face object and key in the group's bind list and set weight to 1. Delete stale entries for removed keys. Check again after export.

## How Hikari got an asymmetric face

The Hikari project began with `cool_HIKKY.vrm`. The source and `Cool_HIKKY_Refined.vrm` both map 54 humanoid bones. The face grew from 57 to 81 morph targets and the avatar from 14 to 41 groups. The first pass added 18 keys and 19 groups. A later pass added six keys and eight groups.

The exercise uses the actual `HIKKY_SoftSmile` mix. For a one-sided smile the builder faded a source displacement across the midline. Here `x` is the world X coordinate of each neutral vertex in metres, measured from the face center. Hikari's left is positive X. Check yours with a wink.

```text
s = +1 for left, -1 for right
t = clamp((s * x + 0.008) / 0.016, 0, 1)
mask = t * t * (3 - 2 * t)
side = Basis + mask * 0.85 * (Fcl_MTH_Fun - Basis)
```

At the nose center both sides contribute half. Past 8 mm only one side contributes. Scale that transition to your mouth width. Add the two resulting displacements and compare with 85% of Fun. A ridge through the lips suggests a misplaced center or overlapping masks.

The `SmirkLeft` group drives `HIKKY_MouthSmile_L` at 0.85, `HIKKY_BrowRaise_R` at 0.35 and `HIKKY_EyeSquint_L` at 0.30. The two 0.85 factors multiply. The maximum mouth displacement on that side is 72.25% of Fun. The refinement pass added `HIKKY_MouthLeft` and `HIKKY_MouthRight` with up to 4.5 mm of travel including the mouth interior, two skin-only cheek puffs and separate inner and outer brow lifts.

In Refined, SmirkLeft binds to mesh 0 and targets 57, 62 and 65 with serialized weights 85, 35 and 30. Resolve the indices against that mesh's `extras.targetNames` after every rebuild. VRM 0.x uses percentages in the file. The Blender fields above use fractions. VRM 1.0 morph bindings reference a node and use fractions.

## Fit clothing, materials and springs

For a new garment, start with the body in rest pose. Hikari's jacket builder sampled the four nearest skin vertices for each garment vertex, in world space. It multiplied each bone contribution by `1 / max(distance, 0.002)^2`, summed by bone, kept the four strongest and normalized their sum to one. Attach the same armature modifier. Inspect the armpit in a wave. If the sleeve sticks to the ribs, restrict the sample region to the arm and repaint the transition.

Keep the painted textures. In the first MToon pass Hikari used world outline widths of 0.00035 for skin and 0.00065 for cloth in Blender, with eye outlines disabled. Compare the face against pale and dark backgrounds. Check lash transparency, hair edges and the mouth cavity in the destination viewer.

Assign spring roots to moving hair chains. Parent collision spheres to the upper chest and upper arms, then link their collider groups to the hair springs. Hikari's final hair drag was 0.30 and stiffness was `0.60 * max(original stiffness, 0.30)`. Preserve the original value for each chain. Refined contains 22 spring groups and 37 spheres across 16 collider groups. Turn the head, stop, then bow. If hair passes through the shoulder, check sphere placement and group membership before increasing stiffness.

## Export and try a conversation

1. Clear the action, reset bone transforms and zero all previews and shape weights. Select the armature and intended meshes only. Export a new `avatar-02.vrm`. Review exporter warnings. Reimport in a fresh scene and repeat the half smile, independent winks and vowels. Confirm neutral returns cleanly.
2. From the skill directory, compare both files with `python scripts/rig_probe.py --json avatar-01.vrm avatar-02.vrm` using your file locations. Expect one more face target and one more group for this exercise. The inventory cannot prove that the correct vertices move.
3. In Waifu Studio open **Profiles**, then **Add…** and **Import avatar…**. Select the imported profile. Confirm its model loaded, since a failed replacement can leave the previous avatar visible. Set a name and greeting. Use **Save as new** to preserve a separate variant.
4. Under **Face & lip sync**, disable automatic blinking and audio lip sync. Choose `LabSmile` under **Facial expression** and sweep **Expression strength**. Try `blinkLeft` and `blinkRight`. The app maps A, I, U, E and O to `aa`, `ih`, `ou`, `ee` and `oh`.
5. Return to **Neutral / manual** and **Reset manual weights**. Enable **Audio lip sync**, choose **Audio envelope**, set **Mouth expression** to `aa` and raise **Mouth sensitivity** above zero. With a configured voice, play a short spoken reply with pauses. A manually selected vowel can block its audio channel even at zero strength. If the speech meter moves but the lips stay still, inspect the mouth weight and retry `aa` manually. Envelope mode tests opening and closing. Distinct automatic vowels require a compatible calibration. Restore blinking, save the profile and reload it.

## Render a registered reference like Riko's

Riko's `riko-final-fixed-v2.vrm` has 57 face targets and 14 groups. Its reference renderer reads the VRM metadata, imports a temporary GLB copy for geometry and resolves humanoid bones by node name. It lowers the horizontal upper arms about 65 degrees in opposite directions, converting the world rotation axis to each bone's local space.

For your own plates, frame the relaxed pose in an orthographic camera. Riko used scale 1.45, focus at (0, 0, 0.652), a camera offset of (0, 4, 0), and transparent 1600 × 2240 RGBA PNGs. Adjust for your height and facing direction. Lock the front camera. Project each bone head with `world_to_camera_view` and save `(u * width, (1 - v) * height, depth)`. Riko's hips land near pixel (800, 1072). A shallow-angle portrait uses offset (-1.2, 4, 0). Restore the front camera before separating parts.

Isolate face, body, tail and hair by material. Riko used slots 0–7 for the face, 9 for back hair, 11 for the tail and 14–19 for hair strands. Identify your materials by name first. Render each vowel, `Blink_L`, `Blink_R` and `Joy` individually, clearing weights between renders. Use face and body holdouts to cut the occluded portions from the front hair. Overlay the neutral and wink plates at full size. The static features should coincide. These images guide the separate layered drawing and Inochi2D rig.

## Standalone VRM to Live2D parity

A companion app running a custom post shader can mask defects that show immediately in stock VRM viewers (`three-vrm`, VSeeFace, Warudo, VRoid Studio). Inspect and fix these five areas in the exported `.vrm` itself:

1. **Pose-space cross-mesh shoulder normal welding.** When separate `Body_Arm_L/R` cylinder meshes tuck into `Body_Trunk`, their boundary normals often disagree by `~105°`, creating a hard shading ridge across the collarbone under side light. Transform both arm and torso vertices and normals into the rest pose (`xp = M * x`, `np = normalize((M3^-1)^T * n)`). Build **separate front-facing (`nz > 0`) and back-facing (`nz < 0`) torso-only KD-trees** so thin front/back shells never cross-bleed and the tucked inner arm edge does not pollute the outward field. Query a Gaussian spatial kernel (`sigma ≈ 2.2 cm`) for each arm shoulder vertex, blend front/back queries smoothly across `nz`, fade the blend weight down the bicep (`|x| ∈ [0.155, 0.215]`), and transform back to bind space with `n_bind = normalize(M3^T * n_posed)`. In the Hikari Take 17 audit this cut overlap normal discontinuity from `105.09° → 6.58°` (L) and `106.05° → 7.29°` (R).
2. **Clean-skin texture repair next to dark cloth borders.** Never run naive `cv2.inpaint` / Telea directly beside dark collars or straps: dilation pulls charcoal cloth pixels into adjacent skin and leaves a grey halo. Protect dark fabric and its anti-aliased edge (`lum < 0.58`), isolate unblemished skin donor pixels (`lum > 0.65`, `(r - g) < 0.175`), and fill hair-bleed blotches or stray ink scratches via clean-skin-only normalized convolution (`num / den` Gaussian ratio).
3. **Anime sphericalized face normals.** Blend front `Face_00_SKIN` / `HK_FaceSkin` normals toward an anime head ellipsoid centered behind the nose and cheeks (`front_w` up to `0.62–0.68`) so side lighting yields soft cel shading instead of harsh nose-bridge shadows. Account for coordinate convention: **VRM 1.0 faces `+Z`** (`smoothstep(0.015, 0.065, z)`), whereas **VRM 0.x faces `-Z`** (`smoothstep(0.010, 0.055, -z)`). When multiple face primitives (mouth, iris, skin, brow) share one `POSITION`/`NORMAL` accessor, gate the normal update strictly by `np.unique(skin_prim.indices)`.
4. **Baking studio rest-pose shape keys without double-application.** If a studio fit morph target (such as `AH_studioFaceFit`) reshapes the jawline or eyes at load time, standalone viewers start in the wider unfitted base mesh unless that fit is baked in. Apply `pos += dp` and `nrm = normalize(nrm + dn)` **once per unique accessor index** across merged primitives, recompute each `POSITION` accessor's `min`/`max`, and zero the source target deltas so runtimes that still drive `studioFaceFit` do not apply it twice.
5. **Unifying VRM 0.x MToon Face vs Body skin ramps and iris glow.** Check `_ShadeShift`, `_ShadeToony`, and `_IndirectLightIntensity` between `Face_00_SKIN` and `Body_00_SKIN`. Leaving body skin at `_ShadeShift = 0.0` and `_IndirectLightIntensity = 0.1` while face skin sits at `-0.8` drops the neck and shoulders into harsh shadow under side or overhead light. Align them (`_ShadeShift ≈ -0.52` to `-0.62`, `_ShadeToony = 0.85`, `_IndirectLightIntensity = 0.45`) and add subtle self-emission (`_EmissionColor` in VRM 0.x or `emissiveFactor` + `emissiveTexture` in VRM 1.0) on irises and eye highlights so eyes stay luminous without a Studio post pass.

## Trace the project files

These names identify the original source projects. The exercise above stands alone.

- Hikari's `inspect_blender.py` saved `original.blend`. In `build_upgrade.py`, follow `coords()`, `shape()`, `bind()`, `reset()` and `export()`. The builder wrote an early Refined file. The later scene incorporated `facial_refinement.py` and its `add()` helper, `moto_and_collision.py` and `collider_group()`, then lapel adjustments. `finalize_moto.py` expects that prepared scene and exports Refined without the extra jacket.
- The saved `Validation/gltf-validation.json` records zero errors and three warnings for Refined, covering extension naming and generated tangents. Those checks do not establish visual quality.
- In Waifu Studio, follow `gallery()` in `profile_library.rs`, then `canonical_preset()`, `push_expression()`, `expression_weights_with_look()` and `compose()` in `expressions.rs`.
- In `riko-rig/render_reference.py`, follow `glb_description()`, `main()`, `isolate()` and `render()` to the PNGs and `plates/points.json`.
