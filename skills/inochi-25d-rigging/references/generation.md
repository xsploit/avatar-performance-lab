# Preparing artwork for a layered rig

## Choose one route for the artwork

You can use any of these routes on its own. The rigging steps work without a Nano Banana key.

| Starting point | First pass |
| --- | --- |
| GPT Image | Use [ChatGPT Images](https://help.openai.com/en/articles/11084440-images-in-chatgpt) to create or upload a neutral portrait. Reuse the approved crop for each edit. Request one transparent part at a time and check for drift outside the requested change. |
| Nano Banana | Use the same master for each separation pass. Record crop origins and scale. Check the returned parts against the original before splitting them further. |
| Existing PSD, transparent layers or hand-drawn art | Keep the original canvas and draw order. Hide the fringe, glasses and irises to find missing coverage. Paint the areas a turn or blink will reveal. |

Reassemble the neutral pose over the master. Check pupil centers, lid corners, jaw and mouth at the same scale. Try a shallow turn, a wink and a speaking mouth before expanding to the full body. Continue with [layers and alpha](art.md) and the [Cubism or Inochi2D workflow](bridge.md). The [Pip exercise](first-rig.md) runs locally if you want to test the tools before preparing art.

## What each tool contributed

The project owner identifies GPT Image as the first art tool. The surviving Hikari studies include cel, gouache and polished CG alternatives, jacket and gesture experiments, a high-top T-pose and `hikari-neutral-full-body-v10.png`. The original model revision and a seed for every picture are unknown. The clean HD replacement parts in Studio are useful evidence of how templates were used. Their filenames alone cannot identify the generator.

Three overlapping stages explain why the final result retained the look of the earlier head.

| Stage | Actual input and output | What to keep |
| --- | --- | --- |
| Look development | Face references and 3D views → a chosen neutral full-body painting | Palette, silhouette, eye spacing, lash angle and landmarks |
| First separation | The v10 Toonify run includes SeeThrough output, a 16-entry layer manifest, PSDs and two rest renders. The receipt records Colab L4. | A layered starting point and a flattened comparison |
| Replacement art | Template-based HD parts, a separate V29 sheet experiment, then V30/V31 Nano Banana plates on a proven skeleton | The approved control curves, compatible meshes and new registered art |

The later Riko build used `prepare_master.py` to request a transparent 2:3 master at 4K with a 2K fallback. `generate_layers.py` used the literal model label `gemini-nano-banana-3`, transparent PNG, 2K and high thinking in its historical request. These are recorded settings. Check the model picker and capabilities of your provider before spending anything. The matching exercise works with hand-painted layers too. No generation service or account is connected to this package.

## Run an art test with a fixed camera

Save the original design, color swatches, a reference for the pose and a single approved face. Assign a job to each reference explicitly. The master pass in Riko's builder used the existing character for pose and staging. For layer extraction the first reference instead became a crop of the approved Riko drawing. Numbering inputs and explaining these roles prevents an identity from leaking between characters.

Use these adapted prompts as a starting point. Substitute real features and label each image in the order you attach it.

**Style audition**

> Draw the adult character in reference A from the collarbone up, looking straight at the camera with both eyes visible and a relaxed closed mouth. Preserve the two short tied upper sections above the layered bob, the center fringe break, iris color, brow angle and chin. Keep a fine nose mark that reads when reduced. Use warm tapered ink, one clean shadow step and a narrow reflected light in the tips. Even neutral illumination. No scene, type, effects or rim glow.

Vary only the rendering brief between candidates. Compare at full resolution and at the smallest target portrait size. Reject strands crossing both upper lids or a mouth seal that disappears. Save the chosen crop beside the neutral master. A full T-pose helped identify the clothing and shoes. The final speaking puppet used shoulders at rest and a dedicated wave drawing.

**Locked full body**

> Image 1 determines the camera, joint heights and relaxed pose. Image 2 determines this character's face, build, hair and clothes. Keep her own proportions. Show the whole silhouette, level eyes, both soles and the space between the arms and waist. Give the near-straight elbows a soft bend. Keep the fingers together naturally. Draw both sides of the collar and continue straps over the shoulder. Make the waistband continuous. Return one centered front view with transparent margins.

**One difficult plate**

> From this exact head crop draw just the back hair, from the roots to the lowest ends. Preserve every outer bend. Continue solid locks through the region behind the face and neck. The layer must still cover that area when the jaw moves to either side. Omit the fringe, ears, skin, eyes and shirt. Keep the original light direction and transparent canvas.

**One local repair**

> Keep the master canvas. Repaint only the inside of this upper arm between the deltoid and the elbow. Remove the duplicate torso fold. Keep peach shading across the shoulder socket and reserve the outline for the exposed arm. Preserve the wrist, fingers and forearm silhouette.

Even a narrowly worded request can change unrelated pixels. For a repair, compare the result to the old image outside your selected region. Composite only the approved correction through a mask in the original coordinate system. Keep the original alpha if the silhouette is already right.

## Repaint one legacy template without losing the rig

The earlier Hikari pass used existing Studio texture slots as templates. The source portrait and the export canvas have different coordinate systems. Even the 1024 × 1536 v10 full-body image and the 1280 × 1280 decomposition canvas have different aspect ratios. Never paste one into the other by matching just the height. Preserve the coordinates attached to the asset you are replacing.

| Measured Hikari RGBA texture | Width × height | Detail to protect |
| --- | --- | --- |
| Front hair / rear hair | 1105 × 1424 / 1300 × 1209 | Layered tied sections, fringe taper and transparent gaps |
| Face / neck | 684 × 728 / 240 × 384 | Blank face, contour, jaw shadow and neck extension |
| Top / lower garment | 740 × 1048 / 1260 × 876 | No extra line across the shoulder cap or duplicate sleeve |
| Resting arm / leg | 704 × 1776 / 480 × 2128 | Soft inner socket, continuous stocking and matching hand scale |
| Old wave upper arm / forearm / hand | 1080 × 1428 / 488 × 1384 / 772 × 1104 | Only for the earlier segmented version |

Load the source RGBA and a matching finished texture as separate references. Ask GPT Image or your chosen editor for the material and ink pass on only the source slot. Keep the source shape and the style sample's stroke weight. Ask for any pixels beneath the neighboring part to continue naturally. A blank face must contain no eyes, brows, nose or lips. Those features are controlled independently. Keep hidden shoulder edges lineless, while preserving the warm outer outline that actually meets the background.

To diagnose a fringe, compare the straight PNG on white, charcoal and saturated green. For an old matte and a candidate of equal size, take masks at alpha ≥ 128, then compute the number of intersection pixels divided by the number of union pixels. The old 0.92 overlap target was an initial filter. Also compare bounding boxes, crown, jaw apex, wrist and both contact edges. If the old shape was the defect, measure against the corrected design. Do a separate render over the real arm and torso. The later flowing wave uses one continuous plate, so its test is the visible wrist through an arc.

## Reconstruct the crop plan

Riko's canonical canvas is 1920 × 2880. The builder used the medians of two amber iris regions and the lowest solid foot pixel. For another character, manually mark these landmarks before adapting a color test. Reject shadows, a tail touching the floor, or two supposed pupils from the same eye. Given raw eye midpoint (mx, my) and sole Y, the fitted point is `p_new = p_raw * s + t`.

```text
s = (2752 - 502) / (sole_y - my)
t = (960 - s * mx, 502 - s * my)
```

A raw eye midpoint of (800, 420) and soles at 2295 gives s = 1.2, t = (0, −2). Verify the crown, shoulders, hips and knees after that uniform fit. A mismatch at only one joint calls for local registration. Stretching the whole drawing vertically would also move the chin and eye line.

The table reconstructs all 15 requests in the full Riko pass. Bounds use [left, top, right, bottom), excluding the last two coordinates. The alternate wave uses a second pose reference. The crop for the lower half is the **final** assignment in the script.

| Crop | Bounds | Outputs to request separately |
| --- | --- | --- |
| Head | 480, 20, 1440, 980 | Featureless face with scalp, bangs, ears, open eyes, closed eyes, nose and smile together |
| Upper body | 330, 20, 1590, 1700 | Solid rear hair and the two side locks on one separate plate |
| Torso | 420, 480, 1500, 1920 | Covered skin base, fitted top with emblem reference, tail |
| Lower body | 345, 1180, 1575, 2820 | Shorts and a separate pair of complete legs with boots |
| Arms | 300, 560, 1620, 2320 | Both resting arms, keeping the bracelet side |
| Raised arm | 80, 220, 1160, 1660 | One uninterrupted wave from shoulder through fingertips |

For each request save the input crop, dimensions, master hash, instruction, output and a neutral proof. Cache successful results. Approve one expensive or uncertain correction before batching related ones. Never let a retry silently replace an accepted plate. The local registry records **33 placed parts** after splitting features, sides and boots. A hidden support layer or alternate mouth may introduce several nodes later.

## Correct the registration before moving anything

The manifest recorded the following adjustments in the master coordinate system after crop placement. The final column is the reason to inspect that layer.

| Plate | Scale | dx, dy | Check |
| --- | --- | --- | --- |
| Face | 0.986 | 0, 4 | Chin versus neck and bangs |
| Top | 0.966 | −1, 18 | Unbroken shoulder tabs and waist |
| Tail | 0.996 | 1, 0 | Root under shorts |
| Closed eyes | same as open | same as open | Outer corners as the eyelid switches |

In `align_layers.py` the first pass places each result into its original crop. Scale around the occupied alpha-box midpoint, then translate. For comparable opaque areas the default search uses seven scales from 0.97 to 1.03, translations from −16 through +16 in steps of two, then a finer search. It compares the sum of premultiplied color channels over the candidate core and penalizes coverage outside the master. Hidden underpaint can score badly even when correctly drawn. Inspect the silhouette, stable corners and occlusion separately. A minimum search score alone cannot validate alignment.

Hikari V31 used a second strategy for same-cut replacements. `build_full.py → paint` maps the destination row to the donor row by normalized height. Within that row it computes the fraction between opaque left and right endpoints, then samples the same fraction on the new art. Filter in premultiplied space. Weight the new color by source coverage and the old edge confidence. The old contour still owns its antialiasing. A new flared skirt needs a wider mesh.

For small visible details `MasterProjection` computes DIS optical flow from the old front composite to the new master resized to the same frame. For each texel, invert the part's local-to-UV transform and apply its world transform. In this view, image coordinates are world × 1.05 + (479.5, 715.3). Accept a sample only where the old visible color agrees with the old part, both alphas have support and the proposed material still matches. This prevented a front bang from being transferred onto skin. Optical flow has no evidence for what was behind a cheek. Use the underpaint there.

### Stop before rigging if these fail

Hide the hair, inspect both shoulders, then move the head overlay a few pixels each way. Hide the garment and verify neutral coverage under every strap. Flash between the open and closed eye crops at the same origin. Rotate the entire proposed wave about the shoulder by five degrees. If the source already contains a painted second arm crease, missing wrist, extra fingertip or cut boot, repair that source now. Record the approved rest composite as your first regression image.
