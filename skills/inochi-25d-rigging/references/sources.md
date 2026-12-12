# Where the motion came from

## How to read this history

The owners describe a first Codex build through V24 and a Gemini Neon period of Studio work around V25–V30. The surviving builders, rig arrays and tests establish which techniques are present. They do not identify the author of every edit. The labels Midori and Kuroama refer to implementation passes in this project. Use the measured fields in the live motion chapter to reproduce the result. The separate Riko head experiment later gave way to a full-body rebuild.

There are three different version sequences. A version of the drawing, a version of the Studio runtime and a named performance can all share one rig. Check the loader and actual parameter table before transferring a correction. Source filenames here trace the original workshop. The public-facing teaching materials include the new Pip scripts, three inspection and transfer tools, illustrated examples and procedures. Original private builders are identified so an owner can audit a recipe.

## Which file is actually playing?

On the original workstation the project root is `Documents/Codex/2026-11-21/hikari-2-5d` under the user profile. All paths below are relative to that root unless a different project is named. These are concrete source locations, so search for the filename if the project has moved.

| Surface | Input | What changes when you replace it |
| --- | --- | --- |
| Studio library | `hikari-studio/models/library/Riko-NB3-Full.inp` | The next load of the 122-control Riko rig |
| After Hours | `riko-rig/after-hours/Riko-After-Hours.inp` | Performance puppet with 126 controls |
| Offline Riko stage | `riko-rig/after-hours/Riko-After-Hours.html` | Repack after changing either the puppet or stage code |
| Star Select | `hikari-v3/Hikari-V3.inp` and `Hikari-V3.html` | 132 controls including independent wardrobe selectors |
| Pairing Mode | `hikari-v3/pairing-mode/direct.py` reads Hikari V3 and Riko After Hours | `acting.py` drives the characters. The existing film must be rendered again to show changes |

The older `riko-rig/v31-riko/Riko-V31-HeadStudy.inp` was an incomplete experiment. The full body and wave came from `v31-full`. Hikari V3 is the name of the Star Select performance build. V31 is the earlier body and rig lineage.

## The original 3D avatars

Hikari started from `Downloads/cool_HIKKY.vrm`. In the September project `Documents/Codex/2026-09-06/i-tried-creating-a-3d-model/work`, follow `inspect_blender.py` into `original.blend`. The prepared Blender work in `build_upgrade.py` adds facial shapes, expression groups and MToon material settings. `facial_refinement.py` adds another six shapes. `finalize_moto.py` adjusts the hair springs and re-exports from a prepared scene. Preserve the finished `Cool_HIKKY_Refined.vrm`. Replaying the first script by itself misses later scene state.

The largest mesh in the refined export has 81 morph targets. The original has 57. The refined file has 41 VRM expression groups. Those are separate counts because a single expression can drive multiple shapes. Riko's `riko-final-fixed-v2.vrm` has 57 targets on its largest mesh and 14 groups. The project has the finished Riko VRM and its reference renderer. Its original VRoid authoring steps are unverified.

| Reference | SHA-256 |
| --- | --- |
| Hikari refined VRM | `a4f45d37bdbb1615dc610d518fb8cf35cac4d277780af595d97ccf48551b9cec` |
| Riko final fixed v2 VRM | `36def4e3592a11462796d0d11b0f6ef76f4bd91863fbbe5a0754fd17f4041666` |
| Hikari Soft Shoulders donor | `6194cfd76e10210c8b0653c56704cd69dc28f2559e49848cab92f254ad22c45a` |

For a fresh 3D edit, preserve the basis mesh, skeleton, expression bindings and original. Test the edited shapes at 0, 0.5 and 1 with left and right blink isolated. Reimport the exported file in a fresh scene and check material alpha, spring roots and combined expressions. The 2D stage plays a different asset. Editing a VRM alone does not update a baked INP.

## Hikari's family tree

- `v23/convert_inochi.py` took restored Cubism artwork through MINT and rebound visemes. `v24-inochi/restore_physics.py` recovered 17 hair and three skirt controls from sampled meshes. Earlier Toonify and Cubism tests are useful history.
- `v25-inochi/build_v25.py` addressed mouths, dynamics and closed eyes. V26 and V27 branch from V25. `v28-inochi/build_v28.py` takes the V27 mouth and uses articulated wave arms. Studio subsequently added its customizer and transforms. The separate V29 NB3 build is a different branch.
- `v30-nb3-rebuild/build_workshop.py` uses Studio's V28 Custom plus a new wave plate. `v31-nb3-full/build_full.py` registers full-body art, splits the torso and adds leg controls. The optional `depth/apply.py` is a one-time refinement on that route.
- The approved donor is `v31-nb3-full/Hikari-NB3-V28-Head-SoftShoulders.inp`. The intermediate V28-Head build restores the V28 Custom Angle data and changes the nose and iris slots 12, 23 and 24 relative to V31 Full. Preserve that intermediate. A standalone recipe to recreate this exact substitution was not located. `soften_shoulders.py` adjusts the arm cap. Applying another yaw correction on top can double the motion.
- `build_wardrobe_base.py` and `build_glasses.py` lead to `Hikari-NB3-Glasses.inp`. `hikari-v3/source.py` reads that exact input. `build.py` builds Star Select, `show.py` prepares poses, `bundle.py` builds the stage, and `record.py` renders. Retain approved audio and pose tracks when the task is visual.

## Riko's rebuild path

Use a working copy with the same sibling layout. These builders write fixed filenames. For an existing registered character, begin at the earliest changed input. Keep the resolved donor hash and original layers. New image generation is a distinct operation with provider cost and character drift.

1. `riko-rig/render_reference.py` creates reference views. `v31-full/prepare_master.py` sets the relaxed master. `generate_layers.py` and `align_layers.py` produce art and registered layers. For a rig-only rebuild use the already approved `layers/manifest.json` and plates.
2. Run `python riko-rig/v31-full/build_riko_v31.py`. Its final pass applies `riko_lids.py` to the registered mesh. Verify the 122 controls and shoulder and foot probes before copying a new build to a library.
3. Run `python riko-rig/after-hours/puppet.py`. It adds two ear controls, Riko Smile and Long Hair Follow, adjusts iris fit and gaze, and removes stray donor emissions. The guarded eye pass skips already processed geometry. Run `python riko-rig/after-hours/package_stage.py` to embed the corrected puppet in the offline stage. `render.py` produces a separate movie from the saved take.
4. For the local episode fix, `riko-rig/blink-lab` holds frozen originals, staged recipes, pose reports and `remaster.py`. Its output lives in `episode-v2`. The script is a replay of this particular edit. For future source work use the actual builders. The five scenes run in order with the 180-frame opening sting after the first scene.
5. Use `hikari-studio/skills/inochi2d-puppet-builder/SKILL.md` for the previous Studio implementation notes. Inspect the actual binding arrays when versions disagree.

The portable skill includes documentation, examples and inspection code. Character models, licensed art, voice data, provider keys, the Studio binary and the original project are separate dependencies.
