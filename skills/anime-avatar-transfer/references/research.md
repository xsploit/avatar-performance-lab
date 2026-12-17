# Animation and modeling notebook

The [searchable catalog](catalog.html) also includes every linked study from the earlier rigging chapters. The notes below separate observations from creator descriptions, suggestions and leads. Dates, availability and product behavior can change. A link records provenance, not a license to redistribute a model.

## Matched poses and modeling iterations

| Source | Evidence | What to look for |
| --- | --- | --- |
| [4komaAI · versions 1, 3 and 5](https://x.com/4komaAI/status/2133018943942217925) | Sample | 30 s 2160p60 turntable. Compare the three full bodies at 0–12 s, fringe at 14 s, profile at 16 s, rear braid at 20 s and crown at 26 s. The author allowed installed Blender add-ons and speculates about hair. No specific add-on is confirmed. No moving rig test here. |
| [4komaAI · reference sheet](https://pbs.twimg.com/media/HZoA2w9aIAAw0cF.jpg?name=orig) | Sample | Three aligned body views, close face views, expressions, head construction, proportions, swatches and garment breakdown. The polygon numbers are targets on the sheet. |
| [bdsqlsz · reference calibration](https://x.com/bdsqlsz/status/2132888863458869557) | Sample | Inspect all four images. Separate head and body alignment, then compare profile masks and lash boundaries. Triangle and topology claims were not independently tested. |
| [bdsqlsz · stills versus runtime](https://x.com/bdsqlsz/status/2132900303876096224) | Creator | Test broken joins and frozen shading by moving the actor and changing the light. |
| [bdsqlsz · quality checks](https://x.com/bdsqlsz/status/2132901274404458641) | Creator | Set observable acceptance criteria before changing geometry. |
| [bdsqlsz · external validation](https://x.com/bdsqlsz/status/2132901542797922557) | Creator | A second system checks the output. Prefer rerunnable tests with a visible counterexample. |
| [bdsqlsz · stage timing](https://x.com/bdsqlsz/status/2133113633316253780) | Creator | Eight stages of 15–30 minutes are the author's estimate for that example. |
| [bdsqlsz · release status](https://x.com/bdsqlsz/status/2132904447156404580) | Creator | Compatibility testing was ongoing at posting. Check the actual repository and license before use. |
| [bdsqlsz · model choice](https://x.com/bdsqlsz/status/2133149264851390700) | Creator | The author considers the workflow portable. No cross-model comparison was provided here. |
| [bdsqlsz · context](https://x.com/bdsqlsz/status/2133182488088563807) | Creator | Follow-up about the game project. Treat clipping claims as unverified until animated tests are available. |
| [ignattoo · iteration comparison](https://x.com/ignattoo/status/2132624989899698673) | Creator | One image versus five views and several revisions. Separate the value of extra evidence from changing the prompt. |
| [ignattoo · reference instructions](https://x.com/ignattoo/status/2132625027832967526) | Creator | Use a top view for crown depth and three-quarter views for cheek and ear placement. |
| [nagi_aiwatch · Sumire](https://x.com/nagi_aiwatch/status/2132449523977060765) | Creator | Control chin radius numerically. Change one section at a time while protecting the front view. |
| [nagi_aiwatch · curves and materials](https://x.com/nagi_aiwatch/status/2132691787584319614) | Creator | The author describes headless Blender, generated curves and shader nodes. Compare painted detail before substituting a procedural surface. |
| [nagi_aiwatch · process](https://x.com/nagi_aiwatch/status/2132694942803988816) | Creator | Carry forward the working script and iterate from the last accepted render. |
| [nagi_aiwatch · effort](https://x.com/nagi_aiwatch/status/2132700446599102746) | Creator | Twelve exchanges and about three hours reported for this character. No general budget follows. |
| [0xCodder · revised brief](https://x.com/0xCodder/status/2132592070002979173) | Creator | Separate the master reference from the editable candidate. |
| [0xCodder · detailed brief](https://x.com/0xCodder/status/2132592347904880887) | Creator | Record the chosen reference views, materials and acceptance tests. |
| [0xCodder · scope](https://x.com/0xCodder/status/2132621625984266614) | Creator | This example starts with a 3D reference. Single-view reconstruction is a different problem. |
| [hajimetwi3 · four views](https://x.com/hajimetwi3/status/2131734608668700809) | Creator | Make a turnaround and check identity across generated views before modeling. |

## Rigged portraits and Gaussian splatting

| Source | Evidence | What to look for |
| --- | --- | --- |
| [Christof Salis · HumanOrbit Expression Studio](https://x.com/christofsalis/status/2133110248026386445) | Sample | The creator credits Astra with assistance. Watch the squint at 4 s, brow raise at 8 s and gaze control at 24 s. At 39–42 s he toggles between the portrait and the gray GNM v3 rig while holding a puckered mouth. The interface labels the portrait 3DGS. |
| [Salis · second portrait](https://x.com/christofsalis/status/2133134131261259981) | Sample | Watch the brow and cheek change at a three-quarter view around 10–15 s. Follow the smile through the turn back to center. Test the same expression on multiple identities. |
| [Salis · performance transfer and editing](https://x.com/christofsalis/status/2133286476389790157) | Sample | At 5 s check how eyelid closure, cheeks and nose move together. At 15–20 s the source stays on frame 812 while jaw, smile and camera angle change. This demonstrates editable playback. Capture latency and sustained live frame rate remain unmeasured. |
| [Salis · fitting the base head](https://x.com/christofsalis/status/2133285671229911380) | Creator | Salis reports fitting an existing head to a synthetic portrait using his own trained facial landmark predictor. Reproduction would need a similar fitting step. |
| [Salis · starting points](https://x.com/christofsalis/status/2133230402492142065) | Creator | He suggests fitting a parametric head such as GNM or FLAME to landmarks. Check the target eye shape and jaw silhouette before transferring human proportions to a drawing. |
| [Salis · lighting limitation](https://x.com/christofsalis/status/2133203514146898191) | Creator | At the time of the demo the author said the portrait could not be relit. Test lighting separately before using the technique in a moving scene. |
| [Google · GNM v3](https://huggingface.co/google/gnm-v3) | Reference | Public parametric human head model. The model card documents what the weights provide. The creator's portrait fitting and appearance renderer are separate steps. |
| [Qian et al. · GaussianAvatars](https://shenhanqian.github.io/gaussian-avatars) | Reference | Published approach that attaches small colored 3D elements to individual mesh triangles. Use it to study how surface detail follows a moving mesh. Salis has not confirmed an identical implementation. |
| [Bark · paired facial animation](https://x.com/barkmeta/status/2133268645539106935) | Sample | Watch the gaze and blink around 18.5–19.5 s. Paired footage alone leaves the source rig, rendering method and direction of transfer unresolved. |
| [Sean Shadmand · question about motion transfer](https://x.com/sshadmand/status/2133321548467732483) | Lead | Could a rig be driving a photo? Freeze the source, edit the jaw, turn the camera, then toggle mesh and final render at the same pose. This distinguishes editable controls from a synchronized video comparison. |

For an illustrated actor, start with the existing head and a short recorded blink, smile and surprised reaction. Pose the mesh from the original controls. Compare the mesh and the detail layer at the same frame from the front and both three-quarter views. Track lid margins, iris occlusion, cheek lift and hairline slip. Keep the 3D body and evaluate any custom face renderer separately from standard VRM playback.

## Performance and illustration

| Source | Evidence | What to look for |
| --- | --- | --- |
| [Mankyu · 24-second Live2D-style reel](https://x.com/manaimovie/status/2133180966571258316) | Sample | 14–18 s shows the cheek gesture, blink and wink. 20–23 s moves through stylized pupils, laughing lids and a wink. The clip shows timing, not an interactive runtime test. |
| [Mankyu · earlier movement](https://x.com/manaimovie/status/2132469072839500277) | Sample | Compare sleeve, waist and tail phase against a held camera. The shot crops out the face. |
| [Mankyu · painted surface](https://x.com/manaimovie/status/2132477793233731631) | Creator | The author attributes detail partly to the source drawing. Preserve approved line work. |
| [Mankyu · earlier failures](https://x.com/manaimovie/status/2132681027105808676) | Creator | Supply the character sheets and a short list of failures to resolve. |
| [Mankyu · separate 3D actor](https://x.com/manaimovie/status/2132462354898239747) | Creator | This is the 3D example paired with the four-minute walkthrough. |
| [Mankyu · tool reply](https://x.com/manaimovie/status/2132487103795831195) | Creator | Early comment about Blender. The subsequent breakdown is more specific about the stages. |
| [Mankyu · tool clarification](https://x.com/manaimovie/status/2132626296689811740) | Creator | The creator says Tripo was not used in that version. |
| [Mankyu · iteration history](https://x.com/manaimovie/status/2132679811130909145) | Creator | Keep earlier attempts and explain the remaining visible defect. |
| [Mankyu · four-minute 3D breakdown](https://x.com/manaimovie/status/2132791365281120381) | Sample | 0:05 six views, 0:25 turn samples, 0:45–1:05 section depths, 1:25 iris color, 1:45 profile mouth, 2:05 hair cross-sections, 2:45 highlights, 3:05 hair bones, 3:25 expressions, 3:53 timing. Distinct from the 2D-style clip. |
| [Dstudio · mouth repair](https://x.com/Dstudio_ai/status/2132516993626743005) | Creator | Check the closed silhouette and half-open mouth after auto-rigging. |
| [Dstudio · Tripo dance](https://x.com/Dstudio_ai/status/2132741370423243087) | Creator | Stage, effects and camera can mask facial errors. Also inspect an uncut unlit pose. |
| [Misakago · small angle](https://x.com/misakagogogo/status/2131961229275197692) | Creator | A 15-degree turn can reveal drift early. Check the far eye, fringe and lip center. |
| [makeryinc · layered loop](https://x.com/makeryinc/status/2131618364045074517) | Creator | Parts, PSD, mesh deformation and physics. Compare position and velocity where the 12-second loop joins. |
| [onofumi · Tripo and Charakuru](https://x.com/onofumi_AI/status/2132425995718434940) | Creator | Check eye bones in the destination, then verify gaze and blink together. |
| [shmopixbzn · browser presentation](https://x.com/shmopixbzn/status/2132580779712557136) | Creator | Keep model, lighting and framing fixed before making a renderer comparison. |
| [shmopixbzn · pipeline](https://x.com/shmopixbzn/status/2132583075552878937) | Creator | Identify the generation, conversion and display stages separately. |
| [shmopixbzn · surface detail](https://x.com/shmopixbzn/status/2132583234688909417) | Creator | Baked fur illustrates why a texture cannot prove strand dynamics. |

## Production tools and case studies

| Source | Evidence | What to look for |
| --- | --- | --- |
| [Hikari Studio](https://github.com/xsploit/hikari-studio) | Project | Trace a named controller through the runtime, including effects and speech. |
| [Avatar Performance Lab](https://github.com/xsploit/avatar-performance-lab) | Project | Earlier field guide, Pip exercise, control atlas and deformation chapters. |
| [LangCore preview](https://langcore-live2d-studio.togetherconsider.workers.dev) | Lead | Check that the deployed preview corresponds to the source revision studied. |
| [LangCore · splitting](https://github.com/Misakago/langcore-live2d-studio/blob/main/.agents/skills/nb3-live2d-studio/references/nb3-part-decomposition.md) | Guide | Build parts with underpaint for motion. |
| [LangCore · turning](https://github.com/Misakago/langcore-live2d-studio/blob/main/docs/FACE_TURN.md) | Guide | Compare signed turns and partial occlusions. |
| [Charakuru](https://github.com/nanocle/Charakuru) | Lead | Check export formats and eye movement in the target viewer. |
| [live2d-from-image](https://github.com/shino369/live2d-from-image) | Lead | Check whether output is editable and test closure and hair masks. |
| [live2d-from-image demo](https://shino369.github.io/live2d-from-image/) | Lead | Compare the sample and a fresh input using the same head turn. |
| [mvrks · image-to-live2d](https://github.com/mvrks-inc/image-to-live2d) | Lead | Trace the art, rig and runtime boundaries. |
| [Tripo · game character workflow](https://www.tripo3d.ai/tutorials/mesh-game-character-p-2) | Guide | Compare topology, materials and editable export separately. Record actual settings and credits. |
| [Sorceress · studio entry](https://sorceress.games/3d-studio) | Lead | Compare joint editing, rest pose and twist behavior. |
| [Sorceress · historical client 1](https://sorceress.games/_next/static/chunks/2hm5m3a12axrq.js) | Lead | Versioned browser reference. Bundles can expire. See the studio entry for current behavior. |
| [Sorceress · historical client 2](https://sorceress.games/_next/static/chunks/2kt8oewf37bme.js) | Lead | Historical joint editing reference only. No third-party code is bundled. |
| [Live2D Euclid demonstration](https://www.dcexpo.jp/archives/2015/en/10253.html) | History | Historical hybrid character research. |
| [Live2D Euclid suspension notice](https://www.live2d.jp/news/euclid_suspension/) | History | Check tool availability before designing a production pipeline around an old demo. |
| [3D model creators · overview](https://www.youtube.com/watch?v=5HivjKiUmVs) | Guide | Inspect graphic facial features during off-axis movement. |
| [3D model creators · 2:31](https://www.youtube.com/watch?v=5HivjKiUmVs&t=151s) | Guide | Freeze the transition into profile and inspect silhouette and readability. |
| [Image Blaster](https://github.com/neilsonnn/image-blaster) | Lead | Explore multi-angle backgrounds independently from a deformable actor. |
| [Image Blaster · WorldViewer](https://github.com/neilsonnn/image-blaster/blob/main/app/src/components/WorldViewer.tsx) | Lead | Review camera conventions before compositing an actor into a world. |
| [Hikari channel](https://www.youtube.com/@hikarichan4u) | Project | Compare short-form framing to episode composition. |
| [Earlier Hikari Short](https://www.youtube.com/shorts/D9R6GCygj7I) | Lead | Archived link. Unavailable in this check. No visual conclusion. |
| [Hikari · Shadow Demon](https://www.youtube.com/shorts/WEl9IGASagQ) | Output | Check face readability at phone size with gameplay below. |
| [Neuro and Evil · upgrades](https://www.youtube.com/watch?v=muCljGPwlYo) | Performance | Separate game event timing, agent choices and visible reactions. |
| [Neuro SDK](https://github.com/VedalAI/neuro-sdk) | Guide | Read public game integrations as examples of cue sources. |
| [Neuro SDK · actions](https://github.com/VedalAI/neuro-sdk/blob/main/API/SPECIFICATION.md) | Guide | Separate requests from validated events before triggering a gesture. |
| [Neuro SDK · event selection](https://github.com/VedalAI/neuro-sdk/blob/main/API/BEST_PRACTICES.md) | Guide | Keep routine events silent and design a few visible reactions. |
| [Neuro SDK · voice](https://github.com/VedalAI/neuro-sdk/blob/main/API/VOICE_CHAT.md) | Guide | Check overlaps and interruptions against the audio clock. |
| [ffplayout](https://github.com/ffplayout/ffplayout) | Lead | For a continuous show, test transitions between recorded pieces and live windows. |
| [Continuum](https://github.com/calderbuild/continuum) | Lead | Investigate playout separately from rigging and rendering. |

## Rigging and format references from production notes

| Source | Evidence | What to look for |
| --- | --- | --- |
| [Tripo multiview reconstruction](https://www.tripo3d.ai/product-doc/studio/model-generation/multi-view-to-3d) | Reference | Keep the side and rear consistent with the front. Compare the raw silhouette before accepting topology, rig or textures. |
| [GDC talk on directing an anime look in 3D](https://www.gdcvault.com/play/1022031) | Reference | Review the art direction of a 3D anime render. Test a head turn with lighting fixed and inspect the line weight. |
| [MeshTalk and separating speech movement from upper-face performance](https://arxiv.org/abs/2104.08223) | Reference | When studying speech, compare lower-face articulation and independent upper-face motion during the same phonemes. |
| [Joint audio and text cues](https://arxiv.org/abs/2112.02214) | Reference | Contrast the same audio with and without semantic cues. Mark gestures that are tied to meaning rather than loudness. |
| [VRM Animation overview and portable motion](https://vrm.dev/en/vrma/) | Reference | Keep the avatar, performance and player-specific effects as separate deliverables. |
| [VRMC_vrm_animation 1.0 extension specification](https://github.com/vrm-c/vrm-specification/tree/master/specification/VRMC_vrm_animation-1.0) | Reference | Follow humanoid, expression and gaze assignments to their target nodes before assuming a track is missing. |
| [Tripo humanoid rigging and animation](https://www.tripo3d.ai/product-doc/studio/module-post-processing/rigging-animation) | Reference | Try an alternate body on a copy and verify elbow bends, bind pose and preserved face targets after export. |
| [Tripo Studio MCP guide](https://www.tripo3d.ai/product-doc/studio/mcp/mcp-guide) | Reference | Check the specific operation, account and cost before using a generation service. Keep the accepted mesh intact. |
| [Sorceress 3D Studio joint placement and twist controls](https://sorceress.games/pages/3d-studio) | Reference | Check joint placement and twist helpers at half reach, then inspect the actual skinned outline in profile. |
| [Bunraku learned mesh deformation research](https://bunraku-live2d.github.io/) | Reference | Compare a deformation learned from examples with a held-out yaw and blink. |
| [Bunraku project repository](https://github.com/SparcAI-Inc/Bunraku) | Reference | Record the revision and input license before attempting a learned deformation experiment. |
| [Inkinesis part ownership and reported limitations](https://codewayco.github.io/inkinesis-webpage/#limitations) | Reference | Inspect limitations on part ownership when several pieces share one drawing. |
| [Cubism semi-automatic facial motion](https://docs.live2d.com/en/cubism-editor-manual/face-auto-edit/) | Reference | Check the lash curve at full contact and the quarter-closed lid after automating facial keys. |
| [Cubism 3D rotation expressions](https://docs.live2d.com/en/cubism-editor-manual/apply-3d-rotation-expression/) | Reference | Compare the far eye contour and brow placement on both diagonal head turns. |
| [CLI-Anything Live2D authoring skill](https://github.com/HKUDS/CLI-Anything/blob/main/live2d/agent-harness/cli_anything/live2d/skills/SKILL.md) | Reference | Trace what the command-line tool can author versus what requires the editor or runtime. |
| [Inkinesis downloadable avatar examples](https://github.com/codewayco/Inkinesis/releases/tag/avatars-v2) | Reference | Use a supplied example to distinguish a broken runtime from a problem in a custom puppet. |
| [Live2D Agent Kit authoring skill](https://github.com/Ariakage/live2d-agent-kit/blob/main/SKILL.md) | Reference | Historical authoring workflow. Original URL did not resolve in the current check. |
| [Pink Sakura gesture verification examples](https://github.com/Ariakage/live2d-agent-kit/blob/main/examples/pink-sakura/verification/gestures-20261022/README.md) | Reference | Historical gesture reference. Inspect the midpoint of an elbow raise and the settle. Link unresolved. |
| [Cubism PSD preparation tutorial](https://docs.live2d.com/en/cubism-editor-tutorials/psd/) | Reference | Lock the original canvas registration before exporting painted parts. |
| [Cubism artwork separation](https://docs.live2d.com/en/cubism-editor-manual/divide-the-material/) | Reference | Leave real underpaint beneath brows, fringe, sleeves and the moving jaw. |
| [Cubism draw order and occlusion](https://docs.live2d.com/en/cubism-editor-manual/draworder/) | Reference | Review how iris, lashes and hair change visibility across a turn. |
| [VTube Studio lip sync](https://github.com/DenchiSoft/VTubeStudio/wiki/Lipsync) | Reference | Compare phoneme timing with onset, seal, rounding and cheek recovery on the same voice line. |
| [Live2D official sample models](https://www.live2d.com/en/learn/sample/) | Reference | Check sample terms and use the model to isolate physics and export problems. |
| [Cubism PSD import](https://docs.live2d.com/en/cubism-editor-manual/psd-import/) | Reference | Reimport a single corrected plate and verify its pivot, masks and dimensions. |
| [Potrace](https://potrace.sourceforge.net/) | Reference | Trace a silhouette mask and simplify only after checking the smallest visible gaps. |
| [MINT · historical address](https://github.com/Inochi2D/mint) | Reference | Unresolved historical converter address. See the separate MINT project below. |

## Additional format checks

| Source | Evidence | What to look for |
| --- | --- | --- |
| [VRM 1.0](https://github.com/vrm-c/vrm-specification/tree/master/specification/VRMC_vrm-1.0) | Reference | Humanoid node assignments, presets, custom expressions and overrides. |
| [MToon 1.0](https://github.com/vrm-c/vrm-specification/tree/master/specification/VRMC_materials_mtoon-1.0) | Reference | Compare the renderer with authored shade, rim and outline behavior. |
| [Spring bones](https://github.com/vrm-c/vrm-specification/tree/master/specification/VRMC_springBone-1.0) | Reference | Check secondary joints, gravity, colliders and solver ownership. |
| [MINT · InsanityLabs](https://github.com/InsanityLabs/MINT_Moc3_INochi_Translator) | Reference | Alternative converter reference for permitted source rigs. Verify deformation and masks on the resulting model. |
| [VRMA 1.0 · expression and gaze mapping](https://github.com/vrm-c/vrm-specification/blob/master/specification/VRMC_vrm_animation-1.0/README.md) | Reference | Inspect the translation X component for expression weights and the local rotation of the lookAt node for eye direction. |
