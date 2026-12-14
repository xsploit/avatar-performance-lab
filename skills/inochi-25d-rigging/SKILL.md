---
name: inochi-25d-rigging
description: Build and troubleshoot VTuber performances from VRM or layered art, including the Hikari, Riko and Neuro studies. Use for hybrid 3D heads, sliding bangs, eye coverage, motion tracing, VRM blend shapes, GPT Image and Nano Banana character plates, Cubism to Inochi2D transfer, 2.5D transforms, blinks, live motion, wardrobe, props, lip sync and rendered shorts. Includes a runnable sample puppet, movie maker and mesh diagnostics.
---

# Avatar Performance Lab

Identify the intended output before touching files. A VRM companion, editable Cubism project, Inochi2D puppet, player with an embedded copy and encoded movie each load different data. Find the active input and preserve the accepted version. Work on a separate candidate. For a repair, capture the failing pose and its two neighbors at fixed camera, defaults and timing.

Open the [offline visual guide](references/field-guide.html) for real head turns, blinks, arm movement, wardrobe and the cut to Bluetooth. All script commands below assume this skill's folder as the working directory. Source paths in the case studies refer to the original project. Never require that project for the starter.

## Choose the shortest route that exercises the actual target

- **A new build or demonstration.** Follow [First working rig](references/first-rig.md). `python scripts/pip_rig.py my-take` creates a sample INP, editable plates and manifest. `python scripts/pip_movie.py my-take` makes a five-second film. Use a fresh folder. This small affine preview is specific to Pip.
- **An existing character.** Check [Build history](references/sources.md) for the active branch and look for a matching source hash. Use `python scripts/rig_probe.py --detail --json avatar.inp` or pass a VRM path. Inspect the actual control grid, mask references and issue list.
- **A VRM for a companion.** Follow [VRM to companion](references/vrm.md) for Blender shape synthesis, expression binding, clothing weights, hair dynamics, standalone VRM parity (pose-space shoulder normal welding, sphericalized face normals, baked rest-pose fits, unified Face/Body MToon ramps) and export. Run `python scripts/vrm_parity.py avatar.vrm` alongside [Verification](references/verification.md). Preserve vertex order and test halfway expressions on a fresh reimport.
- **A layered drawing.** Choose [an art workflow](references/generation.md) that fits the available tools and existing layers. Check alignment, a turned blink and a speaking mouth before expanding the rig. Use [Art and alpha](references/art.md) for occlusion and masks.
- **Cubism or INP.** Read [PSD to Cubism to Inochi2D](references/bridge.md) before conversion. Consult the [control atlas](references/control-atlas.json) for source display IDs, driver routes, mask links, target counts and actual turn samples. Inventory bindings and draw order before and after. Recover missing motion from matching rest meshes. Preserve editable projects.
- **Head turns and facial acting.** Use [Depth](references/depth.md) for landmarks, parent matrices and transfer. Run `python scripts/fields.py` for a numerical exercise. [Eyes and speech](references/face.md) covers the lash handoff and masked mouth. Inspect one eye at a time near contact on a turned face.
- **Actions and costumes.** Follow [Body and wardrobe](references/body.md) for arm pivots, boots, secondary motion and selectors, then [Props](references/props.md) for rigid attachments, glasses, headphones and the shoulder frog.
- **Going live.** [Motion and blends](references/motion.md) walks an input through a real vertex, then covers springs, eye leads, clip arbitration, mapping and the render loop. Assign each channel one final owner.
- **Filming.** [Direct a short](references/film.md) covers written beats, authorized voice takes, cue solving, prop timing, camera, score, mixing, captions and encoding. Save the performance separately from the puppet. Keep the accepted audio and timing for purely visual fixes.

## Diagnose a face that slides inside the hair

Read [Hybrid head](references/hybrid.md) before changing yaw, feature depth or ribbon order. Identify the player and embedded puppet. In a hybrid player, check who owns the angle before editing the INP. Freeze the reported pose and flip only the projection. Compare the sculpt, face without hair, and fully dressed view. Keep the old rig available.

Use [Turn measurements](references/trace.md) and `python scripts/turn_lab.py` for tracking, signed area and iris coverage. Refit anatomy and neutral reference marks for each character. Test the opposite turn with roll and speech, then replay the same input with physics. Record whether the change travels inside the file or needs the player.

For options and their evidence, consult the [workshop](references/workshop.md) and [video notebook](references/watch.md). Distinguish a sampled frame, a description, a local test and a shipped control.

## Deliver evidence

Use [Verification](references/verification.md). Run `scripts/sweep.py` on relevant local meshes to catch foldovers. Compare posed results with physics off, then play the actual sequence with dynamics. Inventory counts cannot establish a natural blink or a clean shoulder.

Report active model and hash, build dependencies, units, checked poses, visible proof, rollback path and remaining gaps. Distinguish a recorded example, local player test and live deployment. Never assume a viewer has reloaded a file replaced on disk.
