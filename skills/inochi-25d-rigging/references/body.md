# Shoulders, boots, clothes and props

## A wave is a new drawing with a moving joint

Hikari's earlier rigid plates were useful for finding pivots. At big rotations they exposed overlapping caps, a hand pasted to the wrist, a pinched elbow and a raised shoulder. The later solution uses one continuous raised-arm mesh per side. The relaxed arm still has its own pose art. Switch the silhouette once, then articulate inside it. A long blend between distant arm positions shows two arms.

1. Inspect the shoulder with long hair hidden. Find the center of the humeral head inside the deltoid. Match the raised drawing to the resting collarbone and reject an upward lump. Keep the inner overlap lineless. Do not hide a gap with the side lock.
2. The Riko master uses shoulder [778,805], elbow [764.9,1176.1] and wrist [609,984] on the viewer's left. The paired socket is [1142,805]. Measure real joints on each arm. Bracelet placement follows the local wrist cross-section.
3. If rebuilding from segmented plates, composite the neutral arm first. The Studio builder's `repair_elbow_seam` repairs the exterior with a cubic Hermite bridge. Match the boundary positions and tangents on either side of the crease. Use extra vertices near the wrist, inside elbow, outside elbow and shoulder transition.
4. Compute elbow and wrist weights as smoothsteps of signed distance along the local bend axes. For each vertex p, rotate by **weight × angle** about the wrist crease C. Rotate the result about elbow E by the elbow's weighted angle. This preserves radii better than blending distant XY endpoints. Store posed minus rest. Keep the fingers nearly rigid except where the artwork has a real finger control.
5. Attenuate deltas near the socket. Riko multiplies `(1 − cap) × (1 − proximal) × (1 − socket_pin)`. The socket pin is a smooth band in local X and Y. Root lift is limited to ±10° on this build. Review the pose under shrug, body twist and raised-arm fit at the same time.
6. The Riko builder tries combinations of Gesture, Elbow, Wrist and Swing at interpolated values and backs off gain when any triangle folds. This rebuild selected 0.21 on each side. Low gain protects the shape but limits the gesture. For greater range, improve the mesh and bend zones before raising the cap.

The main arm meshes are 50031 and 50032. Socket parents are 50006 and 50015. Inspect actual world transforms. A fresh avatar needs its own measurements even when the donor controls have the same names.

### Check whether the hand stretches

A triangle can double in length and halve in width while keeping the same signed area. A mesh sweep will miss that distortion. For a wave with a fixed finger pose, mark the wrist center, middle fingertip, and index and little finger knuckles. Measure wrist to fingertip and knuckle to knuckle in the **raised** rest drawing. Compare both lengths at the extremes, reversal and halfway back, with the camera locked. For a deliberate turn out of the image plane, compare with a reference drawn at that angle.

If the fingers change length, hold the wrist still and sweep the elbow, then reverse the test. On a bent arm, the fingertips can sit alongside the upper arm in canvas space. A vertical gradient can assign them upper-arm weights. In the coat study, we used the original drawing coordinates to separate the two branches of the bend before fitting the shoulder. Give the palm and fingertips the same wrist rotation, taper across the cuff and pin the shoulder. In Cubism, keep the hand together under a wrist rotation deformer while you test the sleeve warp. Test each sleeve with the hair hidden so the shoulder stays visible.

## Legs that keep their boots

Riko's illustration spans thigh, garter, stocking and long boot shaft. Keep these on 1001 and 1002, then split ankles near master Y = 2604. Foot plates 1006 and 1007 begin near 2595 and the leg coverage extends to about 2623. This overlap survives ankle flex. A cut at the shaft top creates a floating boot.

`legs/leg_rig.py → joint_channels` moves the knee parent, counter-rotates the thigh above the blend and lets the shin follow. Front-facing flex shortens the projected shin by up to 22% on this rig. Pass the same shortening to the ankle pivot and the flexible shaft. Ankle rotation reaches ±13° with a weighted cuff. The sole remains rigid. Test one bent knee, both feet splayed, then combined lean and ankle roll. Track a marked point on the seam.

## Boots, ankle creases and relaxed arm sockets

When rebuilding a layered 2.5D character from AI-generated plates (such as Nano Banana 3):

- **Ankle-crease boot splits (`1001/1002` + `1006/1007`).** Never paste a full thigh-high boot shaft as a flat 2D sticker on top of a separate leg layer—any knee bend or perspective lean exposes a rigid edge notch. Instead, keep thigh, stocking, and boot shaft unified in one continuous leg part (`1001`/`1002`) and split only at the ankle crease (`1006`/`1007`), extending leg overlap below the ankle seam (`+20–30 px`) so ankle tilt never opens a gap.
- **Shared relaxed-pose arm sockets.** If raised wave or peace arms are generated from a cropped bust instead of the full relaxed master plate, shoulder pivots drift and arms appear to pop out of the socket during lifts. Anchor every regenerated wave/peace arm variant against the neutral relaxed master canvas and lock the deltoid overlap before fitting `50031`/`50032` deformers.

## Wardrobe changes

A clothing swap needs new art, a compatible silhouette, deformers and mutually exclusive visibility. A color mask alone cannot change the garment cut. Start with a neutral covered base wherever gaps could be exposed.

- **Torso.** Riko samples one motion field built from the old top and lower garment points. Skin 61001, top 1005 and shorts 1004 all follow it. For shoulder-only or chest-only motion, pad lower-body samples with zero instead of moving the waistband. An opaque garment goes over the coverage layer.
- **Shirts.** Hikari V3's `torso_uv` registers each new top by row and blends back into the existing shoulder tabs. Both new tops are sleeveless. A sleeve crossing the deltoid needs a corresponding moving arm plate, shoulder overlap and a wave variant. Duplicating sleeves on the torso and the arm leaves a stationary flap. Straps need complete paths over the shoulder under the hair.
- **Skirts.** A wider hem needs its own geometry. V3 uses a 22 × 17 grid and samples the original skirt field with `skin_mesh`. Place the waistband over the belly with enough overlap to cover a lean. Inspect the skin and garment masks separately if a notch appears.
- **Footwear.** Mirror the drawing where appropriate but maintain each foot's parent, orientation and ankle offset. The V3 variants inherit the foot bindings. Inspect contact with the floor and cuff under knee flex.
- **Selectors.** Set `V3 Top`, `V3 Skirt` and `V3 Shoes` independently to 0 Classic, 1 Pit Lane or 2 Black Cherry. Use integer selections. Interpolating between unrelated silhouette plates can produce translucent doubles. Test all 27 combinations and representative waves.

## Secondary movement

Root motion comes first. Drive the extra response from the root's velocity or acceleration and let it settle. A time-based damped spring can use `a = ω²(target − x) − 2ζωv`. Integrate velocity and then position with fixed substeps. Reset on seeks and warm up before filming. Assign each control a single owner so manual motion, playback and built-in physics do not fight.

- Riko's hip transfer fits a local affine displacement around [35,10] on the donor shorts. Tail 62001 starts behind the garment. Its sway increases with distance from the root, reaching about 16° before secondary dynamics. Ears have separate crown attachment and cartilage motion.
- Hikari's glasses need a stable bridge and temples that disappear properly into the hair. The headphones use a dedicated mesh with yaw-dependent cup width. A prop attached only to the screen drifts when she turns.
- Bluetooth follows a sampled top anchor around [76,−309]. His primary motion inherits body, lean, breath, shrug and arm fit. A separate 7 × 4 `Wizard Hop` field adds spring, landing squash and hat-tip tuck. Check that the resting frog still sits on the shoulder at every tested angle.
