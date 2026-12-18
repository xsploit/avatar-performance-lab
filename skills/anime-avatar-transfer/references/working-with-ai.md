# Building a character with Astra or another AI assistant

Pick a moment your audience should believe. For a host, try listening to a guest, glancing sideways and smiling before speaking. A centered beauty render can hide the exact problems that break that moment.

This is a brief for a human and an assistant to work from together. Astra is one option. The tools in this folder run locally without an AI account. An assistant that can only read text can plan the comparison and interpret your measurements. Give it the renders if you want a visual judgment. A modeling assistant also needs access to your editor or an export it can work on.

## Try it with no character files

From the **anime-avatar-transfer** folder, run either demo.

```sh
node scripts/probe.mjs --demo
python scripts/outline.py --demo
```

The Node demo has a moving gaze, a moving cheek input with no output and a brow that never moves. Ask the assistant which is broken. A useful answer distinguishes an ignored input from a control the take never exercises. The Python demo improves two frames and harms one. A report that says only “the median improved” misses frame 3.

For a complete editable 2D example, the companion **inochi-25d-rigging** skill includes Pip. Follow its `references/first-rig.md` to make the plates, Inochi2D file and short film. You can run either skill independently.

## Give the assistant one shot to solve

Copy the brief below. Replace the bracketed text. Include the source *and* the failing result when possible.

```text
My output is [editable Cubism / Inochi2D / Blender / VRM 1.0 / rendered shot].
It runs in [actual player and version] at [frame rate and intended views].
The approved reference is [file or screenshot]. Preserve [specific details].
At [time or frame] I expect [action]. Instead I see [visible failure].
Here are the previous, middle and following frames and a known good pose.

Identify the file and controller the player actually loads. Mark unknowns.
Explain one likely cause and a quick test that would disprove it.
Keep the approved original intact. Work on a copy. Change one cause.
Use the same camera, light, take, audio and timing for both renders.
Show the difficult frame, both neighbors, a protected pose and a view
you did not tune against. Check the export in the destination player.
Report the first divergence, the new result, any regression and the
exact steps to repeat it. State which checks you could not run.
```

If a model can run Blender, ask it for a repeatable script and the resulting editable file. If generation requires credits, choose the reference views and agree on the cost before submitting a batch. Store the model version, settings and references with the candidate.

## 1. Starting from a drawing

**Experiment.** Turn the character slightly, close one eye and open the mouth. Limit the first pass to the head and the top of the shoulders.

- Put all parts on one canvas. Preserve the original origin, scale and left/right asymmetry. Draw skin behind the fringe, an uninterrupted cheek behind the side lock, neck behind the jaw and shoulder behind the sleeve.
- Ask for a flat composite first. Toggle each exported plate over the original. A misplaced ear here will stay misplaced through the rig.
- In Cubism or Inochi2D, inspect the lid, lash, white, iris and brow as separate parts. At full closure the lid and lash must meet. At partial closure the white and iris must remain inside the opening. Test a wink on each side, then repeat at both yaw extremes.
- Scrub the same keys over dark and light backgrounds. Rectangular bites suggest a mask, plate boundary or missing underpaint. Disable one mask on the working copy to distinguish them before smoothing the shoulder.

**Try this prompt**

> “Show me the underpaint exposed by the turn. Which edge belongs to the mask and which belongs to the drawing?” Read [Layered artwork and native rigs](actor.md).

## 2. Starting from a moving puppet

**Experiment.** Take one line with a pause. Compare the actual performance with the transferred performance at the same timestamps.

1. Identify the source format. Cubism parameters, Inochi2D inputs and a web controller can all contribute motion in different ways. Record the final evaluated pose as well as the inputs when possible.
2. Track one change from speech to face. For a surprise, check when gaze shifts, lids lift, brows rise, cheeks move and the head settles. Measure neutral separately. On Hikari, fitting a transient as the default made her look permanently surprised.
3. Freeze one input at a time. If an input changes but the mapper output stays constant, inspect the mapping. If the output changes and the surface stays fixed, inspect the binding, final driver and visible mesh. If both move, compare timing and scale.
4. Replay with secondary motion disabled, then enabled once. Look for doubled automatic blinks or springs applied to motion already baked into the take. Keep the listener moving during pauses.

**Try this prompt**

> “Which control has a changing input, a changing output and a visible effect? Show evidence at each stage.” Use [the motion probe and VRM binding checker](performance.md).

## 3. Starting from a 3D head or a generated mesh

**Experiment.** Separate shape, appearance and acting. Freeze the expression, remove the hair temporarily and compare the clay head with the painted version.

| What breaks | Smallest useful check | What to change first |
| --- | --- | --- |
| Pointed jaw | Register using stable skull marks. Compare paired lower contours, then inspect horizontal sections. | Adjust the affected band on a duplicate. Preserve vertex order and test smiling and talking shapes. |
| Flat nose or disappearing mouth | Hold a vowel at front, three-quarter and both profiles. Check depth without projected color. | Restore actual lip and nose volume. Retest the same pose with shading on. |
| Far eye pinches | Measure camera angle relative to the posed head. Hide the bangs and scrub through the turn. | Inspect lid depth, lash curvature and iris occlusion before adding a view-dependent correction. |
| Hair reads as a wig | Lock the skull and disable hair dynamics. Repeat against a bright background. | Check roots, temple coverage and painted shadows. Use weights and colliders for motion failures. |
| Stiff shoulders in a chair | Hold the pelvis on the seat and mark the elbow and wrist targets. Lift one arm, then turn the torso. | Inspect clavicle rotation and upper-arm weights. Check the forearm and hand targets again after the torso moves. |
| Face washes out in another viewer | Put both characters under one light, then disable the custom grade. | Compare face and body normals, shade ramps, eye emission and outline width after reimport. |

For image-to-3D work, keep the front, side and back views in the same pose and scale. Reserve a three-quarter view for evaluation. Reject contradictory parting, accessories or proportions before generating geometry. Start with a single rigid prop if your pipeline is new. A nice prop does not test skinning or facial expressions.

**Try this prompt**

> “Which changes survive a plain VRM export, and which require our player?” Use [the silhouette exercise](outline.md) and [the actor guide](actor.md).

## Save a result someone else can use

Record the input revision, player, units, camera relative to the head, frame IDs, one protected pose, the intervention and the worst remaining shot. Keep a matched before/after pair and a short continuous take. If the shot improved while another angle broke, publish both findings. Distinguish a creator’s demo, a local reproduction, an observation and a proposed next test.

See [measured cases](cases.md), [source notes](research.md) and the [searchable library](catalog.html). When sharing publicly, use your own examples or cleared measurements and leave private references, recordings and credentials out of the package.
