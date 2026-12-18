---
name: anime-avatar-transfer
description: Build or repair anime characters across illustrated turnarounds, Live2D Cubism, Inochi2D, Blender and VRM. Use for matching a 2D character in 3D, comparing poses and silhouettes, transferring an existing performance or diagnosing lost facial acting, rigid hair, shoulder drift and VRMA playback. Includes offline alignment, binding checks and motion probes.
---

# Anime avatar transfer

Preserve the approved drawing, performance and runtime. Establish which one the user wants changed. When they say “the same”, lock the other two. Keep a versioned candidate and an unchanged reference. A strong still can hide a broken blink, and a correct rig can be playing the wrong take.

## Start with the smallest revealing comparison

1. Identify the exact loaded asset, take, rest state, camera, frame rate and renderer. Check embedded viewer copies and custom expression support. Record hashes when comparing builds. Distinguish Cubism, Inochi2D, a custom layered renderer and a true 3D mesh even if the user calls all of them Live2D.
2. Reproduce one failure and its neighboring frames. Compare matching time, framing and white balance. For a new character start with a neutral face, a three-quarter turn and a blink. Before expensive refinement, inspect one representative image in the intended runtime.
3. Isolate the first stage where the two versions disagree. Try the same frozen inputs, then moving inputs, then the final player. Change one cause and repeat. Continue through the requested deliverable.
4. Report what changed, where to see it and what still fails. Distinguish creator claims, measured controls, rendered pixels and live playback. Keep an original working copy when a hybrid effect needs a custom player.

## Choose the relevant route

- **Working with an AI assistant or starting from scratch** — [Astra and AI workflow](references/working-with-ai.md) gives a brief and exercises for a drawing, a puppet and a VRM. Select the smallest test for the requested output.
- **Comparing two revisions to an approved outline** — [Measure a silhouette](references/outline.md) with masked PNGs or a table of sampled edges. Report regressions as well as the overall median.
- **Art, modeling, rig or shading** — [Build the actor](references/actor.md). Includes multi-view authoring, original and generated parts, procedural heads, hybrid surface fitting, eye and mouth construction, hair roots, shoulders, clothes and seated IK. For a pure 2D build use the layered-art section. The optional sibling skill `inochi-25d-rigging` has the full Pip exercise and INP tools.
- **Live controls, speech, expressiveness or stutter** — [Transfer the performance](references/performance.md). Trace the controller, physical response, mapper, animation export and viewer separately. Use the local scripts there only for supported inputs.
- **Face drift or proportions** — open [Pose comparison](references/compare.html) locally. Load matched stills, mark two stable and widely separated anchors in the same order, then mark the features being judged. Check the residuals and the aligned overlay. Inspect depth and unaligned motion separately.
- **Repeated failures or a new character** — [Production records](references/cases.md) contains the Hikari and Riko corrections, failed paths, versions, measurements and their limits. Use the [searchable library](references/catalog.html) or [source notes](references/research.md) for the original links, tools and viewing cues. Keep `catalog-data.js` and `controls.js` beside the HTML. No network is needed to read the notes.
- **Reproducible tests** — from this skill directory run `node scripts/probe.mjs --demo` or `python scripts/check_bindings.py --help`. Neither requires an external service. Use local trusted mapper code only.

## Acceptance

Judge the requested camera envelope. A desk actor needs the seated and speaking angles. A walk-around actor needs both profiles, rear coverage and transitions under motion. Check the source and the exported result in the target viewer before asserting parity. State which views, actions, or custom effects were left untested. Supply matching poses, a short continuous take or measured traces as the task warrants. Keep measurements scoped to the take and framing that produced them.
