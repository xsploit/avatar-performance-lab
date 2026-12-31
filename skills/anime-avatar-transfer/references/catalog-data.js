const sources = [
  {
    "url": "https://x.com/slot_asuna_ai/status/2133557607961133330",
    "title": "Asuna · contour extraction",
    "evidence": "Sample",
    "topic": "Face shape through a turn",
    "note": "In the eight-second turn, compare the source, the 50% foreground contour and the 8-bit mask. The prompt proposes fitting the existing mesh and downweighting inconsistent views. The clip demonstrates extraction. Final mesh accuracy remains open.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/ai_hakase_/status/2134032272886006251",
    "title": "Ai-Hakase · head fitting overview",
    "evidence": "Commentary",
    "topic": "Face shape through a turn",
    "note": "This post embeds Asuna’s turn above. Count it as one demonstration. Look at the face in the middle panel and then cover the source image. Which features can you still locate from the red outline alone?",
    "source": "research.md"
  },
  {
    "url": "https://x.com/ai_hakase_/status/2134032274005864448",
    "title": "Ai-Hakase · prompt breakdown",
    "evidence": "Commentary",
    "topic": "Face shape through a turn",
    "note": "The proposed fit combines per-frame camera estimates, silhouettes, facial landmarks and head sections. Keep the artist’s topology and weight uncertain views less. The thread reports no measured improvement on unseen angles.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/slot_asuna_ai/status/2133552122608427289",
    "title": "Asuna · first silhouette check",
    "evidence": "Sample",
    "topic": "Face shape through a turn",
    "note": "Compare the bare head in matching before and after masks at fixed angles. Mark the pinched outline in a still, then replay the turn to catch a pop.",
    "source": "research.md"
  },
  {
    "url": "https://people.inf.ethz.ch/pomarc/pubs/SinhaICCV05.pdf",
    "title": "Silhouette constraints · ICCV 2005",
    "evidence": "Reference",
    "topic": "Face shape through a turn",
    "note": "A silhouette constrains the exterior. Measure internal features such as the eyelid recess or lip seam with separate landmarks and side views.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/LidaMidorin/status/2133550404466020353",
    "title": "Lida · head-relative corrections",
    "evidence": "Sample",
    "topic": "Face shape through a turn",
    "note": "Check both signs at 30°, 45°, 60° and 90°. Inspect lash and lid changes with the hair hidden. The example also adjusts the chin for elevation. Its 1.05 mm offset belongs to that head.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/Lida-V/3DCharaMakeStudio",
    "title": "Lida · Studio",
    "evidence": "Project",
    "topic": "Face shape through a turn",
    "note": "Find the camera and head transforms before reproducing a correction in a new viewer.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/Lida-V/3DCharaMakeSkills-Lida",
    "title": "Lida · workflow collection",
    "evidence": "Guide",
    "topic": "Face shape through a turn",
    "note": "Check the source basis and the exported viewer before porting a driver.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/Lida-V/3DCharaMakeSkills-Lida/blob/main/skills/lida-avatar-workflow/references/en/eye-modeling.md",
    "title": "Lida · eye geometry",
    "evidence": "Guide",
    "topic": "Face shape through a turn",
    "note": "Track the far canthus, lid margin and iris exposure separately through a turn.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/Lida-V/3DCharaMakeSkills-Lida/blob/main/skills/lida-avatar-workflow/references/en/mouth-shapes.md",
    "title": "Lida · mouth shapes",
    "evidence": "Guide",
    "topic": "Face shape through a turn",
    "note": "Keep a profile view beside the front view while changing lip depth.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/Lida-V/3DCharaMakeSkills-Lida/blob/main/skills/lida-avatar-workflow/references/en/expression-adjustment.md",
    "title": "Lida · expression adjustment",
    "evidence": "Guide",
    "topic": "Face shape through a turn",
    "note": "Test a blink while crossing between neighboring correction angles.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/Lida-V/3DCharaMakeSkills-Lida/blob/main/skills/lida-avatar-workflow/references/en/automated-checks.md",
    "title": "Lida · automation",
    "evidence": "Guide",
    "topic": "Face shape through a turn",
    "note": "Save the failure frame and its two neighbors beside the check result.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/ignattoo/status/2133351104792416732",
    "title": "Ignat · shape versus texture",
    "evidence": "Sample",
    "topic": "Face shape through a turn",
    "note": "Freeze a profile before projecting face color. Look for a real nose, lip and chin boundary in the untextured view.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/ignattoo/status/2133351536549843444",
    "title": "Ignat · setup",
    "evidence": "Creator",
    "topic": "Face shape through a turn",
    "note": "Five reference renders, height measurements, landmarks, depth and face projection were reported. Keep one more camera as a blind check.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/ruutaq/status/2133528608690086153",
    "title": "Ruutaq · passes 27 and 97",
    "evidence": "Creator",
    "topic": "Face shape through a turn",
    "note": "Compare the same landmark at the same angle in both passes. The author reports 420 revisions. Save a checkpoint when an observable fault disappears.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/dycwjb5992363/status/2133472721027916073",
    "title": "TY · Blender demonstration",
    "evidence": "Lead",
    "topic": "Face shape through a turn",
    "note": "Check how the far eye and jaw share the contour in a turned pose.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/ycwdjb599-hub/anime-character-studio/blob/main/skills/anime-character-studio/references/quality.md",
    "title": "TY · quality checks",
    "evidence": "Guide",
    "topic": "Face shape through a turn",
    "note": "Write one failing view and one view to protect before editing the mesh.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/ycwdjb599-hub/anime-character-studio",
    "title": "TY · Anime Character Studio",
    "evidence": "Project",
    "topic": "Face shape through a turn",
    "note": "Use the view checklist to audit a new character rather than copying face-specific corrections.",
    "source": "research.md"
  },
  {
    "url": "https://trimesh.org/section.html",
    "title": "Trimesh · plane sections",
    "evidence": "Reference",
    "topic": "Face shape through a turn",
    "note": "Compare both meshes in the same rest coordinates. Preserve gaps where the skin is open. See the 66-section jaw study in the production records.",
    "source": "research.md"
  },
  {
    "url": "https://www.open3d.org/docs/release/tutorial/geometry/distance_queries.html",
    "title": "Open3D · surface distance queries",
    "evidence": "Reference",
    "topic": "Face shape through a turn",
    "note": "With an independent 3D reference, check surface distances after registration. A second render of the same candidate cannot establish ground truth.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/toyxyz3/status/2138197822147297465",
    "title": "toyxyz · modeling notes",
    "evidence": "Creator",
    "topic": "Face Lab from toyxyz and the exported head",
    "note": "Links the Anime Character AI Guide to a character modeling demonstration.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/toyxyz3/status/2137095017416331304",
    "title": "Cube to Card Bunny",
    "evidence": "Sample",
    "topic": "Face Lab from toyxyz and the exported head",
    "note": "The opening starts with a cube. Around five seconds the wireframe shows the loops around the shoulders, torso and upper legs with the arms angled down. Inspect those loops again under load on a real rig.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/toyxyz3/status/2137095019941208493",
    "title": "toyxyz · base body first",
    "evidence": "Creator",
    "topic": "Face Lab from toyxyz and the exported head",
    "note": "The author describes giving the model topology guidance and asking for the underlying body first.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/toyxyz/Anime-Character-AI-Guide",
    "title": "Anime Character AI Guide",
    "evidence": "Project",
    "topic": "Face Lab from toyxyz and the exported head",
    "note": "Fit the face and body, then refine the silhouette before adding clothing and hair. The repository distinguishes its software license from the terms for presets and meshes.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/toyxyz/Anime-Character-AI-Guide/blob/22ed72c23f65a1c6ffe12110f6e3625a2ecdfd8e/Guide.md",
    "title": "Forearm and hand construction",
    "evidence": "Guide",
    "topic": "Face Lab from toyxyz and the exported head",
    "note": "When lowering an arm, distribute twist along the forearm. Check that the wrist transition preserves the spacing between fingers, with the glove hidden.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/toyxyz/Anime-Character-AI-Guide/blob/22ed72c23f65a1c6ffe12110f6e3625a2ecdfd8e/Face_Lab/Wrap/README.md",
    "title": "Joining the head and body",
    "evidence": "Guide",
    "topic": "Face Lab from toyxyz and the exported head",
    "note": "Follow the shared neck ring from 12 to 24 edges after subdivision. Check the jaw and nape from both sides. Remeasure eyelid and mouth contours after smoothing.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/toyxyz/Anime-Character-AI-Guide/blob/22ed72c23f65a1c6ffe12110f6e3625a2ecdfd8e/Face_Lab/Model/Face_Sliders.glb",
    "title": "Face controls",
    "evidence": "Measured",
    "topic": "Face Lab from toyxyz and the exported head",
    "note": "Ten morph targets have nonzero position offsets. Only one is named Blink. Check independent left and right control before planning a wink.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/toyxyz/Anime-Character-AI-Guide/blob/22ed72c23f65a1c6ffe12110f6e3625a2ecdfd8e/Face_Lab/Wrap/Body_Fitted.glb",
    "title": "Fitted body",
    "evidence": "Measured",
    "topic": "Face Lab from toyxyz and the exported head",
    "note": "The 13 meshes include separate left and right eye whites, irises, pupils, highlights, lashes and brows. This example has zero skins, animation clips or morph targets.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/toyxyz/Anime-Character-AI-Guide/blob/22ed72c23f65a1c6ffe12110f6e3625a2ecdfd8e/Face_Lab/Engine/export.js",
    "title": "Blink and mouth export",
    "evidence": "Code",
    "topic": "Face Lab from toyxyz and the exported head",
    "note": "Inspect how the exporter adjusts the depth of overlapping strokes during a blink when other shapes are active. Test blink with the cheek raised as well as in neutral.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/toyxyz/Anime-Character-AI-Guide/blob/22ed72c23f65a1c6ffe12110f6e3625a2ecdfd8e/Face_Lab/Engine/check_morph.cjs",
    "title": "Mouth fold test",
    "evidence": "Code",
    "topic": "Face Lab from toyxyz and the exported head",
    "note": "For a linear mouth morph, the signed area of a projected triangle varies quadratically. Check the endpoints and any interior minimum for a fold. Check depth separately in profile.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/toyxyz/Anime-Character-AI-Guide/blob/22ed72c23f65a1c6ffe12110f6e3625a2ecdfd8e/Face_Lab/Model/Face.glb",
    "title": "Face.glb",
    "evidence": "Field note",
    "topic": "Face Lab from toyxyz and the exported head",
    "note": "File check at 22ed72c. We compared local POSITION arrays in primitive order. All 19,266 position entries in the slider file at neutral matched Face.glb exactly. Counting offsets longer than 0.000001 model units, Blink moved 4,622 entries across skin, eye whites and liner. The iris, pupil and highlight entries stayed still. Mouth_Open moved 5,265 entries. These counts describe stored offsets. Test lid closure and tooth visibility in the target renderer.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/toyxyz/Anime-Character-AI-Guide/blob/22ed72c23f65a1c6ffe12110f6e3625a2ecdfd8e/Face_Lab/Model/Mouth_Open.json",
    "title": "open-mouth example",
    "evidence": "Field note",
    "topic": "Face Lab from toyxyz and the exported head",
    "note": "Keep the same face for a mouth comparison. The open-mouth example changes the jaw, eye spacing and mouth width relative to the neutral settings. To isolate motion, vary only Mouth_Open on the slider file. Recheck the same control on the joined character after export.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/toyxyz/Anime-Character-AI-Guide/blob/22ed72c23f65a1c6ffe12110f6e3625a2ecdfd8e/Face_Lab/Model/Face.json",
    "title": "neutral settings",
    "evidence": "Field note",
    "topic": "Face Lab from toyxyz and the exported head",
    "note": "Keep the same face for a mouth comparison. The open-mouth example changes the jaw, eye spacing and mouth width relative to the neutral settings. To isolate motion, vary only Mouth_Open on the slider file. Recheck the same control on the joined character after export.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/toyxyz/Anime-Character-AI-Guide/blob/22ed72c23f65a1c6ffe12110f6e3625a2ecdfd8e/Face_Lab/Wrap/fit.cjs",
    "title": "Face Lab · joined export",
    "evidence": "Tested",
    "topic": "Can a Face Lab blink transfer to a joined body?",
    "note": "At revision 22ed72c, call fit(input, 'final'), then glb(connect(result)). Read the GLB back. Each call produced one static fit.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/toyxyz/Anime-Character-AI-Guide/blob/22ed72c23f65a1c6ffe12110f6e3625a2ecdfd8e/Face_Lab/Wrap/wrap.js#L403-L415",
    "title": "Temple loop selection",
    "evidence": "Tested",
    "topic": "Can a Face Lab blink transfer to a joined body?",
    "note": "The fitter uses space around the eye to decide whether to remove a pair of rows. For expression work, make that decision once on the neutral head.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/toyxyz/Anime-Character-AI-Guide/blob/22ed72c23f65a1c6ffe12110f6e3625a2ecdfd8e/Face_Lab/Wrap/wrap.js#L1572-L1621",
    "title": "Eye white triangulation",
    "evidence": "Tested",
    "topic": "Can a Face Lab blink transfer to a joined body?",
    "note": "The stitching between the eye opening and the inner surface depends on distances along the rim. Keep the neutral connections while moving the points.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/toyxyz/Anime-Character-AI-Guide/blob/22ed72c23f65a1c6ffe12110f6e3625a2ecdfd8e/Face_Lab/Wrap/wrap.js#L1673-L1699",
    "title": "Oral parts and eye layers",
    "evidence": "Tested",
    "topic": "Can a Face Lab blink transfer to a joined body?",
    "note": "Opening the mouth adds upper teeth, lower teeth and tongue meshes. Keep them in the neutral asset if they need to animate.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/gamemangaanime/status/2135703201211146331",
    "title": "Gamemangaanime · cel-shaded character",
    "evidence": "Sample",
    "topic": "Building an anime face from drawings and surface normals",
    "note": "At 0:05–0:14 the creator shows separate drawings and code tables for widths and depths at successive heights. At 0:17–0:23 a face normal map leads into a rotating head. The two-tone shading, outlines and hair highlights come later at 0:26–0:29. At 0:32–0:35 watch the separate hair and costume bones and expression controls.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/gamemangaanime/status/2135770280677331203",
    "title": "Creator’s reply on working with an assistant",
    "evidence": "Creator",
    "topic": "Building an anime face from drawings and surface normals",
    "note": "The author emphasizes explicit math and mentions prior work in the repository. The reported 45 minutes describes one attempt. The exact reconstruction code and a controlled model comparison remain unverified.",
    "source": "research.md"
  },
  {
    "url": "https://arxiv.org/abs/1709.05940",
    "title": "Quéau and colleagues · normal integration",
    "evidence": "Survey",
    "topic": "Building an anime face from drawings and surface normals",
    "note": "Check how the assumed projection changes the relationship between normals and depth. A front view leaves the far side of the head unknown.",
    "source": "research.md"
  },
  {
    "url": "https://arxiv.org/abs/1709.05965",
    "title": "Quéau, Durou and Aujol · depth discontinuities",
    "evidence": "Paper",
    "topic": "Building an anime face from drawings and surface normals",
    "note": "Treat abrupt changes in depth separately. An eyelash, a fringe and the skin behind them can touch in the image while sitting at different depths.",
    "source": "research.md"
  },
  {
    "url": "https://registry.khronos.org/glTF/specs/2.0/glTF-2.0.html",
    "title": "Khronos · glTF 2.0 normal textures",
    "evidence": "Specification",
    "topic": "Building an anime face from drawings and surface normals",
    "note": "The material expects linear RGB normals in tangent space, relative to the mesh surface. Establish the generated map’s axes and coordinate space before using it. A camera-space estimate cannot go directly into this slot.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/IHayato/status/2135910145607737441",
    "title": "IHayato · Sakuya comparison",
    "evidence": "Sample",
    "topic": "Sakuya from reference turn to exported dance",
    "note": "At 0:15 the reference views are labeled 20°, 36°, 52°, 60° and 84°. At 0:17–0:25 watch the red differences around the fringe, cheek and nape. At 0:30–0:32 compare the smile and pout. At 0:35–0:40 the joint overlay shows a separate motion comparison. The clip leaves the fitting algorithm open.",
    "source": "research.md"
  },
  {
    "url": "https://vibe.co.jp/luna-occulta/fanworks/models",
    "title": "Luna Occulta · character library",
    "evidence": "Reference",
    "topic": "Sakuya from reference turn to exported dance",
    "note": "Select 咲耶 and expand the specifications. The publisher distinguishes motion stored in Flow_ clips from extra actions and costume adjustments supplied by the viewer.",
    "source": "research.md"
  },
  {
    "url": "https://vibe.co.jp/luna-occulta/media/models/sakuya-20261218/?quality=low",
    "title": "Sakuya · lightweight viewer",
    "evidence": "Reference",
    "topic": "Sakuya from reference turn to exported dance",
    "note": "The controls offer fixed views and separate framing for the face, collar and shoulders. Use the same framing for each revision.",
    "source": "research.md"
  },
  {
    "url": "https://kura.vibe.co.jp/model3d/sakuya_20261218_low_f9fe282c.glb",
    "title": "Sakuya · lightweight GLB, 20261218",
    "evidence": "Measured",
    "topic": "Sakuya from reference turn to exported dance",
    "note": "The file has 92 skin joints and 20 clips. In Flow_Dance the ponytail, side locks, ribbons and hem have their own rotation tracks. See the measurement below.",
    "source": "research.md"
  },
  {
    "url": "https://vibe.co.jp/luna-occulta/fanworks/mcp",
    "title": "Luna Occulta · MCP guide",
    "evidence": "Guide",
    "topic": "Sakuya from reference turn to exported dance",
    "note": "The documented list_assets and get_asset tools retrieve existing assets in several resolutions. The guide does not document a tool that fits your drawing to a mesh.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/TornHamstrings/status/2135020082426490919",
    "title": "TornHamstring · Lilac Bob",
    "evidence": "Sample",
    "topic": "A VRoid turntable and a facial performance",
    "note": "The 16-second turntable pairs a head close-up with a full-body view. Compare the two profiles around 4.7 and 10 seconds, then check the back of the bob and the bag strap around 7.3 seconds against the design sheet. The arms barely move, so shoulder deformation remains untested.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/studio_yebisu/status/2135221481101807632",
    "title": "Studio Yebisu · head turn and blink",
    "evidence": "Sample",
    "topic": "A VRoid turntable and a facial performance",
    "note": "Watch the far eye narrow as the face turns and the pale lock crosses the cheek. Around 4.4 seconds the eyes close as the chin dips. Step through the reopening to check the lash line against the lids. The clip stops short of a full profile.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/hos_giken/status/2134619838614003944",
    "title": "HOS Giken · FacialForge demo",
    "evidence": "Sample",
    "topic": "Testing a facial control on an existing VRM",
    "note": "At 0:44–0:50 compare the Blender preview with the five reference views. Check whether the mouth corners hold their shape as the head turns.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/hossan-tk9004/FacialForge",
    "title": "FacialForge · Blender and Codex",
    "evidence": "Project",
    "topic": "Testing a facial control on an existing VRM",
    "note": "The v0.36.0 beta uses MetaHuman expressions and neutral views of the target character to prepare reference images. Review them before sculpting individual shape keys.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/hossan-tk9004/FacialForge/blob/40f8a97a4dcffc382dc39b9c3b153385aed8de54/ue_capture.py",
    "title": "FacialForge · pose definitions",
    "evidence": "Source code",
    "topic": "Testing a facial control on an existing VRM",
    "note": "The 52 channel names, neutral pose and combined jaw and lip pose are separate. Check the names against the exported player.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/hossan-tk9004/FacialForge/blob/40f8a97a4dcffc382dc39b9c3b153385aed8de54/shape_revisions.py#L235-L270",
    "title": "FacialForge · lip closure calculation",
    "evidence": "Source code",
    "topic": "Testing a facial control on an existing VRM",
    "note": "Check which objects receive the closure shape. The calculation uses the basis plus the combined pose minus the open jaw.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/hossan-tk9004/FacialForge/blob/40f8a97a4dcffc382dc39b9c3b153385aed8de54/README/UserGuide.md",
    "title": "FacialForge · sculpt and review",
    "evidence": "Project documentation",
    "topic": "Testing a facial control on an existing VRM",
    "note": "Inspect the front, both 45° views and both profiles. The tool derives mouthClose from jawOpen and a pose with the jaw lowered and lips together.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/aigamedev916/status/2134577699754737746",
    "title": "pillo916 · expression and hair studies",
    "evidence": "Sample",
    "topic": "Testing a facial control on an existing VRM",
    "note": "Image 2 separates lids, brows and combined poses. Image 3 compares the front with two 42° views. The author proposes shaping the front hair first on the next attempt. Save both side views to catch regressions.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/opg_092/status/2134199579554017649",
    "title": "폼폼 · six-layer Blender eye",
    "evidence": "Sample",
    "topic": "Eye layers and gaze during a head turn",
    "note": "Pause at 0:11 for the exploded mesh. The white, iris with pupil, lid shadow, highlights, lashes and eyelid crease are separate. The diagram assigns 1,408 of 2,564 triangles to the lashes. At 0:32 compare the highlight depth with the iris. Check the assembled face at 0:42. Test eye bones and lookLeft separately when adapting this design.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/ibushi_maru/status/2134140573712003493",
    "title": "Ibushi Maru · one illustration in parts",
    "evidence": "Creator",
    "topic": "Eye layers and gaze during a head turn",
    "note": "The author describes using Astra to animate separated artwork with code. Compare the two eyes as the face turns, especially where the far lashes meet the outline.",
    "source": "research.md"
  },
  {
    "url": "https://face-gaze.ibushimaru.chatgpt.site/",
    "title": "Face Gaze · interactive view",
    "evidence": "Sample",
    "topic": "Eye layers and gaze during a head turn",
    "note": "In version 1.1, dragging up and right changed the cheek outline, exposed one ear and narrowed the far eye. Reset, then try moving the gaze separately. This illustrates the projection a viewer sees. It does not establish how the back of a head is built.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/sayaka_aiart/status/2134176030479012276",
    "title": "Sayaka · StandRig update",
    "evidence": "Creator",
    "topic": "Eye layers and gaze during a head turn",
    "note": "The author identifies the second clip with the wide turn as Live2D. Use the first clip for the StandRig comparison. The reported Rust speedup needs a matched workload before it can inform a performance budget.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/sayaka-aiart/StandRig/blob/159639bb3e1584e3bcf1d26c1c9792ee52514d46/README.en.md",
    "title": "StandRig · layered artwork and pose grid",
    "evidence": "Project",
    "topic": "Eye layers and gaze during a head turn",
    "note": "A generic 3D head guides 25 editable 2D poses over ±40° yaw and ±30° pitch. Start with separated PSD layers. Check the projected head beside the resulting art meshes at the same angle.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/sayaka-aiart/StandRig/blob/159639bb3e1584e3bcf1d26c1c9792ee52514d46/docs/HEAD-XY.md#L54-L58",
    "title": "StandRig · side hair and missing artwork",
    "evidence": "Guide",
    "topic": "Eye layers and gaze during a head turn",
    "note": "Preserve the near lock’s width over the ear. Adjust the far lock toward the cheek below eye level. Watch for a dent at the temple or a tip crossing the mouth. The guide warns at line 103 that a turn can expose missing paint.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/sayaka-aiart/StandRig/blob/159639bb3e1584e3bcf1d26c1c9792ee52514d46/docs/GEOMETRY.md#L195",
    "title": "StandRig · what survives the IK step",
    "evidence": "Guide",
    "topic": "Eye layers and gaze during a head turn",
    "note": "In this projection workflow the skeleton and IK generate candidate keys. Playback uses the saved mesh keys and optional draw order and color keys. Keep the authoring request if the pose will need solving again. A low average projection error can still hide one wrong eyelid.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/LxGtUGtlRSh8yXW/status/2134108119794143248",
    "title": "Daichi · four panels comparing VRM eye workflows",
    "evidence": "Lead",
    "topic": "Eye layers and gaze during a head turn",
    "note": "Panel two contrasts a fitted deformation mask with separate eye structures. The post labels the illustrations as AI-generated. Treat the proposed speed and quality rankings as hypotheses until both methods have been tested on the same head.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/nanocle/Charakuru/blob/v2.0.0/docs/expression-authoring.ja.md",
    "title": "Charakuru 2.0 · eyelid transfer",
    "evidence": "Guide",
    "topic": "Eye layers and gaze during a head turn",
    "note": "Fit eight points at the corners and along both lids to a skin mask. Specify which pieces follow the transfer. Check standard and smiling closures separately, including winks.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/Lida-V/3DCharaMakeSkills-Lida/blob/main/skills/lida-avatar-workflow/references/en/eye-modeling.md#check-eyelid-contact-and-rendering",
    "title": "Lida · eyelid contact and rendering",
    "evidence": "Guide",
    "topic": "Eye layers and gaze during a head turn",
    "note": "Compare matching frames with and without lash geometry. Identify the lids, socket wall, iris and white separately. Look for penetration as well as gaps at intermediate closure.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/vrm-c/vrm-specification/blob/master/specification/VRMC_vrm-1.0/expressions.md",
    "title": "VRM 1.0 · expression bindings",
    "evidence": "Reference",
    "topic": "Eye layers and gaze during a head turn",
    "note": "Check which targets the player drives and how the blink override interacts with emotions. A working expression name alone tells you little about surface contact.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/LidaMidorin/status/2134117632957919259",
    "title": "Lida · Studio follow-up",
    "evidence": "Creator",
    "topic": "Eye layers and gaze during a head turn",
    "note": "Lida points to the separate Studio application in a reply. Distinguish that software from the workflow documentation when comparing tools.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/Vtuber7144/status/2137321491888996686",
    "title": "Zannenin · finished head and expressions",
    "evidence": "Sample",
    "topic": "When a smile already moves the eyelids",
    "note": "At 3.85 s one lid closes while the other eye and the smile stay open. At 8.75 s the open mouth breaks the profile outline and a tooth stays visible. At 8.90 s the near lid closes during the turn.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/Vtuber7144/status/2137183061737664582",
    "title": "Zannenin · earlier comparison without hair",
    "evidence": "Sample",
    "topic": "When a smile already moves the eyelids",
    "note": "The left panel is labeled as a supplied video and the right as the current 3D model. Pause near 2 and 6 s to compare the eye, nose tip, lip and chin from opposite sides. The panels alone cannot isolate a shader change from a mesh change.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/zanneninsan/CharactorCameoPJ/blob/2c76387351205c4f4e7101f7f8d03f5cf2afa10e/apps/zannenin-stream-world/README.md#L104-L113",
    "title": "Stream World · local and public versions",
    "evidence": "Project documentation",
    "topic": "When a smile already moves the eyelids",
    "note": "This separate project has a downloadable codebase. The public demo loops a script with a reduced VRM. Its local controls include tracking. We could not establish that this player drove the new clip.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/zanneninsan/CharactorCameoPJ/blob/2c76387351205c4f4e7101f7f8d03f5cf2afa10e/apps/zannenin-stream-world/public/js/facetrack.js#L94-L128",
    "title": "Stream World · webcam mapping",
    "evidence": "Source inspection",
    "topic": "When a smile already moves the eyelids",
    "note": "The input stage smooths head angles and passes independent blink values, a smile and five vowel weights onward. Check the later player stage before attributing lag to the tracker.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/zanneninsan/CharactorCameoPJ/blob/2c76387351205c4f4e7101f7f8d03f5cf2afa10e/apps/zannenin-stream-world/public/js/avatar.js#L222-L312",
    "title": "Stream World · expression mixer",
    "evidence": "Source inspection",
    "topic": "When a smile already moves the eyelids",
    "note": "The player smooths emotion and vowel weights separately. It scales each blink by 1 − 0.7 × happy because the smile already narrows the eyes. Test this assumption on the receiving face.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/dextune/status/2133426968519475562",
    "title": "Dextune · split a drawing",
    "evidence": "Creator",
    "topic": "Painted parts, hair and movement",
    "note": "The linked tool describes 38 RGBA parts. Inspect underpaint at cheek, neck and shoulder seams. Check mask order again after import.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/Return7-T/nano-live2d-studio/blob/main/README.en.md",
    "title": "NanoLive2D Studio · guide",
    "evidence": "Guide",
    "topic": "Painted parts, hair and movement",
    "note": "Check the deliverable type and editable layers before planning a route from the PSD or runtime ZIP into your rig.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/eta1ia/status/2133532131313995939",
    "title": "Eta1ia · HairDeck example",
    "evidence": "Lead",
    "topic": "Painted parts, hair and movement",
    "note": "Try the side locks on a duplicate head. Preserve the painted fringe while testing clearance at temple, crown and collar.",
    "source": "research.md"
  },
  {
    "url": "https://huggingface.co/hyz317/HairDeck",
    "title": "HairDeck · model card",
    "evidence": "Reference",
    "topic": "Painted parts, hair and movement",
    "note": "Inspect hair strips, colors and spring chains as separate outputs. Compare both sides of an asymmetric part.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/hyz317/HairDeck",
    "title": "HairDeck · code",
    "evidence": "Project",
    "topic": "Painted parts, hair and movement",
    "note": "The documented avatar route uses a supplied body and VRM 0.x. For a VRM 1.0 actor, verify the hair weights and secondary motion after transfer.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/SU_adnyer/status/2133872402484597062",
    "title": "Adnyer · Tripo hair, tip 17",
    "evidence": "Creator",
    "topic": "Painted parts, hair and movement",
    "note": "The artist describes rebuilding a bob from flat hair strips in Blender. The editor uses a lock ID stored on the vertices to pick a lock, recolor it and fade the color toward the roots.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/SU_adnyer/status/2133872402484597062/photo/1",
    "title": "Original bob · front and turn",
    "evidence": "Sample",
    "topic": "Painted parts, hair and movement",
    "note": "The artist reports five connected regions on this particular Tripo output, one front, three side and one back. Count connected regions before assuming a painted line marks a selectable strand.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/SU_adnyer/status/2133872402484597062/photo/2",
    "title": "Color ID pass · front and back",
    "evidence": "Sample",
    "topic": "Painted parts, hair and movement",
    "note": "The artist labels 110 rebuilt locks. The flat colors reveal overlaps and show where neighboring locks end. Use a temporary ID palette to check selection from the side and behind.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/SU_adnyer/status/2133872402484597062/photo/3",
    "title": "Three picks and a group · root fade",
    "evidence": "Sample",
    "topic": "Painted parts, hair and movement",
    "note": "The stills compare three selected locks with a group near the ears. The creator reports that colors survive VRM export. Reopen the file in a second viewer to verify color, then check editable IDs and spring weights separately.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/slot_asuna_ai/status/2133865060334543240",
    "title": "Asuna · wig patterns and Bézier locks",
    "evidence": "Creator",
    "topic": "Painted parts, hair and movement",
    "note": "The author reports that the Astra 6.3 build failed. Use the illustrated patterns to mark roots, tips and cross sections. Check the silhouette of one fitted lock from three angles before repeating the design.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/dextune/status/2133827102910845292",
    "title": "DEXTUNE · HairFlow-NPR",
    "evidence": "Creator",
    "topic": "Painted parts, hair and movement",
    "note": "The example targets solid hair meshes, including Tripo output. Look for strand direction across the existing shape. Check temple gaps separately in silhouette.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/silkkk0812-ops/HairFlow-NPR",
    "title": "HairFlow-NPR · Blender 5.1 overview",
    "evidence": "Project",
    "topic": "Painted parts, hair and movement",
    "note": "The project lists 20 presets and local reference color matching. Keep lighting and pose fixed when comparing either with the original paint.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/silkkk0812-ops/HairFlow-NPR/blob/365510dfb5c8fa775dac1b220bcb4fc6fa623983/hairflow_npr/engine.py#L116-L259",
    "title": "HairFlow-NPR · UV and material assignment",
    "evidence": "Code",
    "topic": "Painted parts, hair and movement",
    "note": "Use a single-user copy and a fresh UV name. Auto mode can reuse an existing UV layer. The material pass records the previous face material and smoothing before assigning its own.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/silkkk0812-ops/HairFlow-NPR/blob/365510dfb5c8fa775dac1b220bcb4fc6fa623983/hairflow_npr/engine.py#L327-L333",
    "title": "HairFlow-NPR · shared crown",
    "evidence": "Code",
    "topic": "Painted parts, hair and movement",
    "note": "The first material pass estimates the crown from the combined selection. Include the fringe, bob and side locks together. Check whether the highlight lines up across their seams.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/silkkk0812-ops/HairFlow-NPR/blob/365510dfb5c8fa775dac1b220bcb4fc6fa623983/hairflow_npr/shader.py#L334-L363",
    "title": "HairFlow-NPR · viewing angle",
    "evidence": "Code",
    "topic": "Painted parts, hair and movement",
    "note": "The rim changes with the viewing direction. For a VRM experiment, bake only fixed strand color into a copy of the original atlas. Recreate the rim in MToon and check it again as the camera moves.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/Lida-V/3DCharaMakeSkills-Lida/blob/main/skills/lida-avatar-workflow/references/en/secondary-motion.md",
    "title": "Lida · secondary motion",
    "evidence": "Guide",
    "topic": "Painted parts, hair and movement",
    "note": "Hold the skull still and test the fringe. Repeat after enabling the destination spring solver.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/ai_shacho_ceo/status/2133597146318565659",
    "title": "Nagi · separate head and body sheets",
    "evidence": "Creator",
    "topic": "Painted parts, hair and movement",
    "note": "Four views of the haired head and four of the outfit expose details hidden under the hair. Match the neck landmarks and scale when joining them in Blender.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/ai_shacho_ceo/status/2133543658523935063",
    "title": "Nagi · dance timing",
    "evidence": "Sample",
    "topic": "Painted parts, hair and movement",
    "note": "Watch the mouth corner during the wink. Replay the phrase with a still camera to distinguish character motion from framing.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/Stefan_3D_AI/status/2132073866931712415",
    "title": "Stefan · game and art tool directory",
    "evidence": "Lead",
    "topic": "Tool-assisted production",
    "note": "Start with one modeling or inspection task. The list mixes editors, integrations and collections with different dependencies.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/theo/status/2132728018254930356",
    "title": "Theo · earlier discussion",
    "evidence": "Lead",
    "topic": "Tool-assisted production",
    "note": "Archived link from the research discussion. No modeling claim here depends on its content.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/ziwenxu_/status/2133468243016749331",
    "title": "Ziwen Xu · modeling workflow",
    "evidence": "Lead",
    "topic": "Tool-assisted production",
    "note": "Try the workflow on a rigid prop with known dimensions before adapting it to a moving character.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/duolahypercho/z-stack/blob/main/plugins/z-stack/skills/car/SKILL.md",
    "title": "Z-stack · vehicle skill",
    "evidence": "Guide",
    "topic": "Tool-assisted production",
    "note": "Plan aligned front, back and side views. Keep a three-quarter view for validation.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/duolahypercho/z-stack/blob/main/plugins/z-stack/skills/car/references/game-workshop.md",
    "title": "Z-stack · game workshop",
    "evidence": "Guide",
    "topic": "Tool-assisted production",
    "note": "Inspect inner surfaces and pivots separately. Freeze UVs before baking from the high detail master.",
    "source": "research.md"
  },
  {
    "url": "https://developers.tripo3d.ai/en/docs/h35-model",
    "title": "Tripo · H3.5",
    "evidence": "Reference",
    "topic": "Tool-assisted production",
    "note": "The project prepared a multiview dry run. No output quality claim follows from a request template.",
    "source": "research.md"
  },
  {
    "url": "https://developers.tripo3d.ai/en/pricing",
    "title": "Tripo · API pricing",
    "evidence": "Reference",
    "topic": "Tool-assisted production",
    "note": "Confirm the relevant account, current quote and number of variants before running a paid batch.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/EL4CTEO/blender-skills/tree/164b01d081a3a45920402b527c0dddb4b02a3b14",
    "title": "Blender Skills · tested revision",
    "evidence": "Field note",
    "topic": "Tool-assisted production",
    "note": "Camera framing was exercised on the actor. Clothing, hair and shader exercises used separate sample meshes.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/saturday06/VRM-Addon-for-Blender/releases/tag/v4.10.5",
    "title": "VRM Add-on for Blender · 4.10.5",
    "evidence": "Field note",
    "topic": "Tool-assisted production",
    "note": "The camera study used Blender 5.2. Compare the actual evaluated shape keys against weighted expression bindings.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/CoplayDev/unity-mcp/releases/tag/v10.3.0",
    "title": "Unity MCP · 10.3.0",
    "evidence": "Field note",
    "topic": "Tool-assisted production",
    "note": "The bridge was exercised in an isolated Unity 6000.2.6f2 project. Recheck the rig in the actual target project.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/m4lkxx/status/2133447448286613669",
    "title": "m4lka · 20 repositories",
    "evidence": "Sample",
    "topic": "Tools from the two 3D roundups",
    "note": "The links resolved at review. The montage gives no accuracy benchmark. Trimesh was used for jaw sections.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/Y0urDumble/status/2133611052323541323",
    "title": "Dumble · 17 repositories",
    "evidence": "Sample",
    "topic": "Tools from the two 3D roundups",
    "note": "The links resolved at review. The footage alone does not identify the tool used for each shot.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/ahujasid/mcp-for-blender",
    "title": "mcp-for-blender · m4lka and Dumble",
    "evidence": "Field note",
    "topic": "Tools from the two 3D roundups",
    "note": "The MCP for Blender 2.6.7 bridge was used for scene inspection. Keep a script that can repeat the check offline.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/FreeCAD/FreeCAD",
    "title": "FreeCAD · m4lka",
    "evidence": "Lead",
    "topic": "Tools from the two 3D roundups",
    "note": "Mechanical drawings for set pieces.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/openscad/openscad",
    "title": "openscad · m4lka",
    "evidence": "Lead",
    "topic": "Tools from the two 3D roundups",
    "note": "Parametric solids.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/CadQuery/cadquery",
    "title": "cadquery · m4lka",
    "evidence": "Lead",
    "topic": "Tools from the two 3D roundups",
    "note": "Model a mic mount in Python.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/elalish/manifold",
    "title": "manifold · m4lka",
    "evidence": "Lead",
    "topic": "Tools from the two 3D roundups",
    "note": "Boolean operations on solids.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/graphdeco-inria/gaussian-splatting",
    "title": "gaussian-splatting · m4lka",
    "evidence": "Lead",
    "topic": "Tools from the two 3D roundups",
    "note": "Capture a real location.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/Tencent-Hunyuan/Hunyuan3D-2",
    "title": "Hunyuan3D-2 · m4lka",
    "evidence": "Lead",
    "topic": "Tools from the two 3D roundups",
    "note": "Textured prop generation.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/microsoft/TRELLIS",
    "title": "TRELLIS · m4lka",
    "evidence": "Lead",
    "topic": "Tools from the two 3D roundups",
    "note": "Image-based 3D drafts.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/nerfstudio-project/nerfstudio",
    "title": "nerfstudio · m4lka",
    "evidence": "Lead",
    "topic": "Tools from the two 3D roundups",
    "note": "Reconstruct scenes from photographs.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/VAST-AI-Research/TripoSR",
    "title": "TripoSR · m4lka",
    "evidence": "Lead",
    "topic": "Tools from the two 3D roundups",
    "note": "Rough prop from a photo.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/mrdoob/three.js",
    "title": "three.js · m4lka",
    "evidence": "Lead",
    "topic": "Tools from the two 3D roundups",
    "note": "Custom browser stage.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/playcanvas/supersplat",
    "title": "supersplat · m4lka",
    "evidence": "Lead",
    "topic": "Tools from the two 3D roundups",
    "note": "Inspect a reconstructed set.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/google/model-viewer",
    "title": "model-viewer · m4lka",
    "evidence": "Lead",
    "topic": "Tools from the two 3D roundups",
    "note": "Quick GLB previews.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/nerfstudio-project/gsplat",
    "title": "gsplat · m4lka",
    "evidence": "Lead",
    "topic": "Tools from the two 3D roundups",
    "note": "GPU splat rendering.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/patriciogonzalezvivo/lygia",
    "title": "lygia · m4lka",
    "evidence": "Lead",
    "topic": "Tools from the two 3D roundups",
    "note": "WGSL material experiments.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/KlingAIResearch/LivePortrait",
    "title": "LivePortrait · m4lka",
    "evidence": "Lead",
    "topic": "Tools from the two 3D roundups",
    "note": "Portrait animation reference.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/isl-org/Open3D",
    "title": "Open3D · m4lka",
    "evidence": "Lead",
    "topic": "Tools from the two 3D roundups",
    "note": "Surface distances after alignment.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/cnr-isti-vclab/meshlab",
    "title": "meshlab · m4lka",
    "evidence": "Lead",
    "topic": "Tools from the two 3D roundups",
    "note": "Inspect and clean meshes.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/TencentARC/InstantMesh",
    "title": "InstantMesh · m4lka",
    "evidence": "Lead",
    "topic": "Tools from the two 3D roundups",
    "note": "Alternate views for prop drafts.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/mikedh/trimesh",
    "title": "trimesh · m4lka",
    "evidence": "Field note",
    "topic": "Tools from the two 3D roundups",
    "note": "Cut matched horizontal sections of two unposed heads with the same world transform.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/chongdashu/unreal-mcp",
    "title": "unreal-mcp · Dumble",
    "evidence": "Lead",
    "topic": "Tools from the two 3D roundups",
    "note": "Unreal scene controls.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/heygen-com/hyperframes",
    "title": "hyperframes · Dumble",
    "evidence": "Lead",
    "topic": "Tools from the two 3D roundups",
    "note": "HTML video graphics.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/remotion-dev/remotion",
    "title": "remotion · Dumble",
    "evidence": "Lead",
    "topic": "Tools from the two 3D roundups",
    "note": "React video graphics.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/FFmpeg/FFmpeg",
    "title": "FFmpeg · Dumble",
    "evidence": "Lead",
    "topic": "Tools from the two 3D roundups",
    "note": "Encode and inspect takes.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/Doubiiu/ToonCrafter",
    "title": "ToonCrafter · Dumble",
    "evidence": "Lead",
    "topic": "Tools from the two 3D roundups",
    "note": "Illustrated in-betweens.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/opentoonz/opentoonz",
    "title": "opentoonz · Dumble",
    "evidence": "Lead",
    "topic": "Tools from the two 3D roundups",
    "note": "Draw and time 2D shots.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/dimforge/rapier",
    "title": "rapier · Dumble",
    "evidence": "Lead",
    "topic": "Tools from the two 3D roundups",
    "note": "Rigid-body prop tests.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/BabylonJS/Babylon.js",
    "title": "Babylon.js · Dumble",
    "evidence": "Lead",
    "topic": "Tools from the two 3D roundups",
    "note": "Browser 3D scenes.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/DepthAnything/Depth-Anything-V2",
    "title": "Depth-Anything-V2 · Dumble",
    "evidence": "Lead",
    "topic": "Tools from the two 3D roundups",
    "note": "Estimate depth from a still.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/sparkjsdev/spark",
    "title": "spark · Dumble",
    "evidence": "Lead",
    "topic": "Tools from the two 3D roundups",
    "note": "Display Gaussian splats.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/roboflow/supervision",
    "title": "supervision · Dumble",
    "evidence": "Lead",
    "topic": "Tools from the two 3D roundups",
    "note": "Track detections in video.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/google-ai-edge/mediapipe",
    "title": "mediapipe · Dumble",
    "evidence": "Lead",
    "topic": "Tools from the two 3D roundups",
    "note": "Face, hand and pose landmarks.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/Coding-Solo/godot-mcp",
    "title": "godot-mcp · Dumble",
    "evidence": "Lead",
    "topic": "Tools from the two 3D roundups",
    "note": "Godot editor controls.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/RodZill4/material-maker",
    "title": "material-maker · Dumble",
    "evidence": "Lead",
    "topic": "Tools from the two 3D roundups",
    "note": "Surface materials for sets.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/hkchengrex/MMAudio",
    "title": "MMAudio · Dumble",
    "evidence": "Lead",
    "topic": "Tools from the two 3D roundups",
    "note": "Generate sound against a shot.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/ACE-Music/ACE-Step",
    "title": "ACE-Step · Dumble",
    "evidence": "Lead",
    "topic": "Tools from the two 3D roundups",
    "note": "Music experiments.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/Donchitos/Claude-Code-Game-Studios",
    "title": "Claude-Code-Game-Studios",
    "evidence": "Lead",
    "topic": "Editors and production tools from Stefan’s list",
    "note": "Separate the art brief, rig change and review. Give reviewers the protected pose.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/gamedev-skills/awesome-gamedev-agent-skills",
    "title": "awesome-gamedev-agent-skills",
    "evidence": "Lead",
    "topic": "Editors and production tools from Stefan’s list",
    "note": "Pick the skill for the actual editor. Start from a copy of the project.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/majidmanzarpour/threejs-game-skills",
    "title": "threejs-game-skills",
    "evidence": "Lead",
    "topic": "Editors and production tools from Stefan’s list",
    "note": "Try a small browser scene for testing camera direction and timing.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/EL4CTEO/blender-skills",
    "title": "blender-skills",
    "evidence": "Lead",
    "topic": "Editors and production tools from Stefan’s list",
    "note": "Inspect the camera and freeze a pose before changing the sculpt. See the pinned revision for the tested scripts.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/CoplayDev/unity-mcp",
    "title": "unity-mcp",
    "evidence": "Lead",
    "topic": "Editors and production tools from Stefan’s list",
    "note": "Use an isolated project to inspect imported materials and animations.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/godotengine/godot",
    "title": "godot",
    "evidence": "Lead",
    "topic": "Editors and production tools from Stefan’s list",
    "note": "Build a simple scene with one light and a known camera.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/phaserjs/phaser",
    "title": "phaser",
    "evidence": "Lead",
    "topic": "Editors and production tools from Stefan’s list",
    "note": "Test timing for a sprite-based dialogue scene.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/bevyengine/bevy",
    "title": "bevy",
    "evidence": "Lead",
    "topic": "Editors and production tools from Stefan’s list",
    "note": "Compare a custom shader against a fixed unlit reference in Rust.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/Comfy-Org/ComfyUI",
    "title": "ComfyUI",
    "evidence": "Lead",
    "topic": "Editors and production tools from Stefan’s list",
    "note": "Keep the generation graph and inputs with a new set of painted plates.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/microsoft/TRELLIS.2",
    "title": "TRELLIS.2",
    "evidence": "Lead",
    "topic": "Editors and production tools from Stefan’s list",
    "note": "Compare a rigid prop draft with a held-out view. Check the renderer and model terms separately.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/chr15m/jsfxr",
    "title": "jsfxr",
    "evidence": "Lead",
    "topic": "Editors and production tools from Stefan’s list",
    "note": "Generate a temporary cue to test visual timing.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/mapeditor/tiled",
    "title": "tiled",
    "evidence": "Lead",
    "topic": "Editors and production tools from Stefan’s list",
    "note": "Plan 2D blocking around chairs and props.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/deepnight/ldtk",
    "title": "ldtk",
    "evidence": "Lead",
    "topic": "Editors and production tools from Stefan’s list",
    "note": "Block scene entrances and character positions.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/Yuan-ManX/ai-game-devtools",
    "title": "ai-game-devtools",
    "evidence": "Lead",
    "topic": "Editors and production tools from Stefan’s list",
    "note": "Look for a specific missing operation before adding another tool.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/ellisonleao/magictools",
    "title": "magictools",
    "evidence": "Lead",
    "topic": "Editors and production tools from Stefan’s list",
    "note": "Find alternate exporters and verify their current support.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/devanshutak25/3d-resources",
    "title": "3d-resources",
    "evidence": "Lead",
    "topic": "Editors and production tools from Stefan’s list",
    "note": "Check each asset’s source and usage terms before including a prop.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/Calinou/awesome-gamedev",
    "title": "awesome-gamedev",
    "evidence": "Lead",
    "topic": "Editors and production tools from Stefan’s list",
    "note": "Cross-check software options for a portable sample scene.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/offsyntax/status/2134386081701228681",
    "title": "offsyntax · game development resources",
    "evidence": "Directory",
    "topic": "Finding tools by task",
    "note": "Look up the task first, then read a few relevant originals before picking a tool.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/azakhary/humanoit",
    "title": "Humanoit",
    "evidence": "Project",
    "topic": "Finding tools by task",
    "note": "Compare eye motion in the editor and a GLB export. Check the exported hierarchy before assuming VRM compatibility.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/VAST-AI-Research/SkinTokens",
    "title": "SkinTokens and TokenRig",
    "evidence": "Project",
    "topic": "Finding tools by task",
    "note": "Try skeleton and weight prediction on a new mesh. Compare its elbow bend with the hand-weighted version.",
    "source": "research.md"
  },
  {
    "url": "https://mesh2motion.org",
    "title": "Mesh2Motion",
    "evidence": "Lead",
    "topic": "Finding tools by task",
    "note": "Test one reach on two body shapes and measure wrist drift.",
    "source": "research.md"
  },
  {
    "url": "https://actorcore.reallusion.com/auto-rig",
    "title": "AccuRIG",
    "evidence": "Lead",
    "topic": "Finding tools by task",
    "note": "Inspect thumb placement before accepting a generated hand skeleton.",
    "source": "research.md"
  },
  {
    "url": "https://www.mixamo.com",
    "title": "Mixamo",
    "evidence": "Lead",
    "topic": "Finding tools by task",
    "note": "Track planted feet through a turn after retargeting.",
    "source": "research.md"
  },
  {
    "url": "https://polyhaven.com",
    "title": "Poly Haven",
    "evidence": "Lead",
    "topic": "Finding tools by task",
    "note": "Reuse a single lighting environment for material comparisons.",
    "source": "research.md"
  },
  {
    "url": "https://ambientcg.com",
    "title": "ambientCG",
    "evidence": "Lead",
    "topic": "Finding tools by task",
    "note": "Match texel scale on a table and a small prop in the same close-up.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/ToxSam/open-source-3D-assets",
    "title": "ToxSam · 3D asset registry",
    "evidence": "Directory",
    "topic": "Finding tools by task",
    "note": "Check the scale, origin and handle diameter of a candidate prop.",
    "source": "research.md"
  },
  {
    "url": "https://kenney.nl/assets",
    "title": "Kenney",
    "evidence": "Lead",
    "topic": "Finding tools by task",
    "note": "Block out a room to check camera and actor clearance.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/dgreenheck/tidewater",
    "title": "Tidewater",
    "evidence": "Lead",
    "topic": "Finding tools by task",
    "note": "Study how overlapping rooftops separate the foreground and skyline.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/Aureliengmz/clearwater",
    "title": "Clearwater",
    "evidence": "Lead",
    "topic": "Finding tools by task",
    "note": "Inspect how shallow water reads near a character’s feet.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/norio/speedball-gi",
    "title": "Speedball GI",
    "evidence": "Lead",
    "topic": "Finding tools by task",
    "note": "Compare indirect light on the face with the same exposure and camera.",
    "source": "research.md"
  },
  {
    "url": "https://www.shadertoy.com",
    "title": "Shadertoy",
    "evidence": "Lead",
    "topic": "Finding tools by task",
    "note": "The site presented a browser challenge during this review. Verify a specific shader before relying on it.",
    "source": "research.md"
  },
  {
    "url": "https://godotshaders.com",
    "title": "Godot Shaders",
    "evidence": "Directory",
    "topic": "Finding tools by task",
    "note": "Check outlines on the far eyelash as the head turns.",
    "source": "research.md"
  },
  {
    "url": "https://jangafx.com/software/embergen/download/free-vdb-animations",
    "title": "EmberGen · VDB examples",
    "evidence": "Lead",
    "topic": "Finding tools by task",
    "note": "Time smoke against the shot and check that it leaves the eyes readable.",
    "source": "research.md"
  },
  {
    "url": "https://effekseer.github.io/en/",
    "title": "Effekseer",
    "evidence": "Lead",
    "topic": "Finding tools by task",
    "note": "Time a particle reaction to the frame of impact.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/keijiro",
    "title": "Keijiro Takahashi",
    "evidence": "Directory",
    "topic": "Finding tools by task",
    "note": "Check each graphics experiment’s render pipeline and Unity version.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/ryanfitzpatrickio/threejs-playground",
    "title": "Three.js Playground",
    "evidence": "Lead",
    "topic": "Finding tools by task",
    "note": "Isolate one rendering effect before adding the actor.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/norio/tokyo-platform",
    "title": "Tokyo Platform",
    "evidence": "Lead",
    "topic": "Finding tools by task",
    "note": "Study human scale and sightlines in a station environment.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/brunosimon/folio-2025",
    "title": "Bruno Simon · Folio 2025",
    "evidence": "Lead",
    "topic": "Finding tools by task",
    "note": "Trace camera follow behavior around obstacles.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/godotengine/godot-demo-projects",
    "title": "Godot demo projects",
    "evidence": "Directory",
    "topic": "Finding tools by task",
    "note": "Reproduce an import issue in a minimal scene.",
    "source": "research.md"
  },
  {
    "url": "https://www.gameuidatabase.com",
    "title": "Game UI Database",
    "evidence": "Directory",
    "topic": "Finding tools by task",
    "note": "Compare subtitle placement in dialogue and wide shots.",
    "source": "research.md"
  },
  {
    "url": "https://interfaceingame.com",
    "title": "Interface In Game",
    "evidence": "Directory",
    "topic": "Finding tools by task",
    "note": "Inspect the transition into and out of dialogue.",
    "source": "research.md"
  },
  {
    "url": "https://gameaccessibilityguidelines.com",
    "title": "Game Accessibility Guidelines",
    "evidence": "Reference",
    "topic": "Finding tools by task",
    "note": "Check speaker identification with sound muted.",
    "source": "research.md"
  },
  {
    "url": "https://game-icons.net",
    "title": "Game-icons.net",
    "evidence": "Lead",
    "topic": "Finding tools by task",
    "note": "Test whether control icons read at phone size.",
    "source": "research.md"
  },
  {
    "url": "https://lospec.com",
    "title": "Lospec",
    "evidence": "Lead",
    "topic": "Finding tools by task",
    "note": "Reduce a scene to a few colors and check silhouette contrast.",
    "source": "research.md"
  },
  {
    "url": "https://gameprogrammingpatterns.com",
    "title": "Game Programming Patterns",
    "evidence": "Reference",
    "topic": "Finding tools by task",
    "note": "Trace which system owns an interaction when a gesture is interrupted.",
    "source": "research.md"
  },
  {
    "url": "https://book.leveldesignbook.com",
    "title": "The Level Design Book",
    "evidence": "Reference",
    "topic": "Finding tools by task",
    "note": "Check how blocking guides the eye to a speaker.",
    "source": "research.md"
  },
  {
    "url": "https://www.redblobgames.com",
    "title": "Red Blob Games",
    "evidence": "Reference",
    "topic": "Finding tools by task",
    "note": "Compare routes around chairs before solving the final seated pose.",
    "source": "research.md"
  },
  {
    "url": "https://thebookofshaders.com",
    "title": "The Book of Shaders",
    "evidence": "Reference",
    "topic": "Finding tools by task",
    "note": "Experiment with the transition width of a cel shadow.",
    "source": "research.md"
  },
  {
    "url": "https://iquilezles.org",
    "title": "Inigo Quilez",
    "evidence": "Reference",
    "topic": "Finding tools by task",
    "note": "Compare distance functions for simple prop shapes.",
    "source": "research.md"
  },
  {
    "url": "https://sonniss.com/gameaudiogdc/",
    "title": "Sonniss · GameAudioGDC",
    "evidence": "Directory",
    "topic": "Finding tools by task",
    "note": "Audition short chair and fabric sounds against dialogue.",
    "source": "research.md"
  },
  {
    "url": "https://freesound.org",
    "title": "Freesound",
    "evidence": "Directory",
    "topic": "Finding tools by task",
    "note": "Keep the creator, recording page and usage terms with each selected take.",
    "source": "research.md"
  },
  {
    "url": "https://opengameart.org",
    "title": "OpenGameArt",
    "evidence": "Directory",
    "topic": "Finding tools by task",
    "note": "Trace individual credits before combining assets.",
    "source": "research.md"
  },
  {
    "url": "https://sfbgames.itch.io/chiptone",
    "title": "ChipTone",
    "evidence": "Lead",
    "topic": "Finding tools by task",
    "note": "Prototype a short interface cue that leaves room for speech.",
    "source": "research.md"
  },
  {
    "url": "https://www.mapeditor.org",
    "title": "Tiled",
    "evidence": "Lead",
    "topic": "Finding tools by task",
    "note": "Sketch a top-down plan for actor positions and camera lanes.",
    "source": "research.md"
  },
  {
    "url": "https://ldtk.io",
    "title": "LDtk",
    "evidence": "Lead",
    "topic": "Finding tools by task",
    "note": "Separate set boundaries from interaction markers.",
    "source": "research.md"
  },
  {
    "url": "https://trenchbroom.github.io",
    "title": "TrenchBroom",
    "evidence": "Lead",
    "topic": "Finding tools by task",
    "note": "Block out a stairwell and check overhead clearance.",
    "source": "research.md"
  },
  {
    "url": "https://blockbench.net",
    "title": "Blockbench",
    "evidence": "Lead",
    "topic": "Finding tools by task",
    "note": "Make a simple stand-in prop with a known grip width.",
    "source": "research.md"
  },
  {
    "url": "https://www.materialmaker.org",
    "title": "Material Maker",
    "evidence": "Lead",
    "topic": "Finding tools by task",
    "note": "Keep UVs fixed while comparing changes in fabric roughness.",
    "source": "research.md"
  },
  {
    "url": "https://gltf-transform.dev",
    "title": "glTF Transform",
    "evidence": "Lead",
    "topic": "Finding tools by task",
    "note": "Compare extensions, morph targets and joint data before and after optimization.",
    "source": "research.md"
  },
  {
    "url": "https://renderdoc.org",
    "title": "RenderDoc",
    "evidence": "Lead",
    "topic": "Finding tools by task",
    "note": "Inspect a draw call when an eyelash vanishes at a particular angle.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/msveshnikov/claude-game-pipeline",
    "title": "Claude Game Pipeline",
    "evidence": "Lead",
    "topic": "Finding tools by task",
    "note": "Check which generated artifacts are inspected before handoff.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/zhuyansen/awesome-3d-skills",
    "title": "Awesome 3D Skills",
    "evidence": "Directory",
    "topic": "Finding tools by task",
    "note": "Follow the original project link and verify its supported host versions.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/elessarxi/status/2133847046826168372",
    "title": "Elessar · 20 animation tools",
    "evidence": "Creator",
    "topic": "Animation tools by task",
    "note": "The author recommends starting with ToonCrafter, Anime.js and Real-ESRGAN. These cover drawn in-betweens, timing and restoration. The list supplies no controlled comparison of avatar performance.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/KDE/krita",
    "title": "Krita",
    "evidence": "Project",
    "topic": "Animation tools by task",
    "note": "Paint the intended mouth corners over a problematic still for comparison with the rig.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/pencil2d/pencil",
    "title": "Pencil2D",
    "evidence": "Project",
    "topic": "Animation tools by task",
    "note": "Sketch a silent reaction in a few poses before committing to keyframes.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/synfig/synfig",
    "title": "Synfig",
    "evidence": "Project",
    "topic": "Animation tools by task",
    "note": "Try a vector brow arc with independently controlled endpoints.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/LibreSprite/LibreSprite",
    "title": "LibreSprite",
    "evidence": "Project",
    "topic": "Animation tools by task",
    "note": "Use for deliberate pixel-art expressions or sprite references.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/guoyww/AnimateDiff",
    "title": "AnimateDiff",
    "evidence": "Project",
    "topic": "Animation tools by task",
    "note": "Explore a motion idea in generated footage before authoring repeatable curves.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/facebookresearch/AnimatedDrawings",
    "title": "Animated Drawings",
    "evidence": "Project",
    "topic": "Animation tools by task",
    "note": "Archived by its owner. Study how a segmented drawing follows a skeleton.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/magic-research/magic-animate",
    "title": "MagicAnimate",
    "evidence": "Project",
    "topic": "Animation tools by task",
    "note": "Compare pose-driven footage with the subject image during head turns.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/Kosinkadink/ComfyUI-AnimateDiff-Evolved",
    "title": "AnimateDiff-Evolved",
    "evidence": "Project",
    "topic": "Animation tools by task",
    "note": "Inspect motion settings in a ComfyUI experiment and log the model versions.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/juliangarnier/anime",
    "title": "Anime.js",
    "evidence": "Project",
    "topic": "Animation tools by task",
    "note": "Prototype a timed cue editor. An application still needs to map each value to the actor.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/pixijs/pixijs",
    "title": "PixiJS",
    "evidence": "Project",
    "topic": "Animation tools by task",
    "note": "Overlay 2D landmarks on a rendered take to compare eye lines.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/greensock/GSAP",
    "title": "GSAP",
    "evidence": "Project",
    "topic": "Animation tools by task",
    "note": "Scrub a repeatable sequence of expression weights in a browser test.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/motiondivision/motion",
    "title": "Motion",
    "evidence": "Project",
    "topic": "Animation tools by task",
    "note": "Prototype the timing of an interactive expression inspector.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/airbnb/lottie-web",
    "title": "Lottie Web",
    "evidence": "Project",
    "topic": "Animation tools by task",
    "note": "Test a small vector expression overlay outside the 3D model.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/xinntao/Real-ESRGAN",
    "title": "Real-ESRGAN",
    "evidence": "Project",
    "topic": "Animation tools by task",
    "note": "The project lists realesr-animevideov3 for animation. Compare iris highlights and line thickness frame by frame after restoration.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/nagadomi/waifu2x",
    "title": "waifu2x",
    "evidence": "Project",
    "topic": "Animation tools by task",
    "note": "Compare line work before and after image enlargement. Keep the source for comparison.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/hzwer/ECCV2022-RIFE",
    "title": "RIFE",
    "evidence": "Project",
    "topic": "Animation tools by task",
    "note": "Check interpolated frames around rapid eyelid closure for ghost lashes. Retain native frame timing when testing a rig.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/DanielSWolf/rhubarb-lip-sync",
    "title": "Rhubarb Lip Sync",
    "evidence": "Project",
    "topic": "Animation tools by task",
    "note": "Export timed mouthCues in JSON for a prerecorded line. Inspect the closed-mouth cue on P, B and M. Map the six basic and three optional shapes to the character before comparing with existing lip sync.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/TachibanaYoshino/AnimeGANv2",
    "title": "AnimeGANv2",
    "evidence": "Project",
    "topic": "Animation tools by task",
    "note": "Use a stylization test to check palette and line drift across adjacent frames.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/juminoz/status/2135004079701275063",
    "title": "Jack Vinijtrongjit · Angelo 3.2",
    "evidence": "Creator",
    "topic": "Angelo 3.2 and existing VRM actors",
    "note": "The launch post groups facial capture, spring preview and speed claims together. Ask which device supplies each channel and which hardware ran the benchmark.",
    "source": "research.md"
  },
  {
    "url": "https://angelo.studio/whats-new",
    "title": "Angelo · release overview",
    "evidence": "Reference",
    "topic": "Angelo 3.2 and existing VRM actors",
    "note": "The reported size and graphics comparisons accompany M5 Max and Metal measurements. Benchmark the same file and settings on the intended Windows machine before budgeting frame time.",
    "source": "research.md"
  },
  {
    "url": "https://angelo.studio/docs/facial-capture-vrm",
    "title": "Angelo · facial capture and VRM",
    "evidence": "Guide",
    "topic": "Angelo 3.2 and existing VRM actors",
    "note": "The Windows webcam path uses OpenCV and MediaPipe. It provides 16 facial values and three head angles. The guide describes separate inputs for full ARKit capture. Audio drives 18 speech shapes.",
    "source": "research.md"
  },
  {
    "url": "https://angelo.studio/source",
    "title": "Angelo · versioned sources",
    "evidence": "Reference",
    "topic": "Angelo 3.2 and existing VRM actors",
    "note": "Select Angelo-3.2.0-source.tar.xz. The SHA-256 of the reviewed archive starts with eac7e306250a5ff8. Compare the full digest with the publisher’s listing.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/call-me-sensei-app/angelo",
    "title": "Angelo · repository",
    "evidence": "Project",
    "topic": "Angelo 3.2 and existing VRM actors",
    "note": "At inspection on 21 December the main branch still matched v3.0.0. We used the publisher’s 3.2.0 source archive for this review.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/slot_asuna_ai/status/2134941478279692309",
    "title": "Asuna · hair bundles pulled apart",
    "evidence": "Sample",
    "topic": "Review the parts hidden by the finished silhouette",
    "note": "The second image spreads the locks away from the head. The author identified a common origin at the crown. Mark intended roots on the scalp, isolate each clump, then reassemble and check for gaps over the temples.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/slot_asuna_ai/status/2134936189060743545",
    "title": "Asuna · line drawings from several views",
    "evidence": "Sample",
    "topic": "Review the parts hidden by the finished silhouette",
    "note": "Follow a single lock through the front, side and back drawings. Compare its root, bend and tip before adjusting the entire hairstyle. Reserve one oblique view for review.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/towa_aidev/status/2135034043423191429",
    "title": "Towa · eye breakdown",
    "evidence": "Sample",
    "topic": "Review the parts hidden by the finished silhouette",
    "note": "The second plate separates the white, iris, pupil, glint, upper and lower lashes and brow. Move the iris alone, then hold a smile through a turn. Inspect the far eye for a floating lash or a moving white.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/opg_092/status/2134952460208963936",
    "title": "폼폼 · torso retopology",
    "evidence": "Creator",
    "topic": "Review the parts hidden by the finished silhouette",
    "note": "The comparison shows a denser torso and the author reports cleaner shading. Test identical shoulder rotations in wireframe and flat light. Check the armpit crease with the arm down as well as raised.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/LidaMidorin/status/2134985228372586672",
    "title": "Lida · first four character steps",
    "evidence": "Creator",
    "topic": "Review the parts hidden by the finished silhouette",
    "note": "The author groups setup and processing by step. Keep an intermediate render for each so the first change to the jaw, shoulders or eyelids is easy to locate.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/dextune/status/2134876526445273154",
    "title": "Dextune · Live2D Forge",
    "evidence": "Creator",
    "topic": "Review the parts hidden by the finished silhouette",
    "note": "Follow the project link to check which player reads the result.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/pengx17/live2d-forge/blob/main/SKILL.md",
    "title": "Live2D Forge · authoring guide",
    "evidence": "Project",
    "topic": "Review the parts hidden by the finished silhouette",
    "note": "The documented output is a K2D2 avatar for a WebGPU viewer. Borrow its isolated mask repairs and blind review. Give the reviewer a clean render without the previous verdict. Test any required exchange format separately.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/N01ennn/status/2135010302752162148",
    "title": "N01ennn · 15 animation projects",
    "evidence": "Creator",
    "topic": "Timing, backgrounds and finishing an anime shot",
    "note": "Treat this as a reading list. The dashboard clip does not establish an end-to-end render, GPU cost or license for a production.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/lllyasviel/FramePack",
    "title": "FramePack",
    "evidence": "Project",
    "topic": "Timing, backgrounds and finishing an anime shot",
    "note": "For generated video, compare the same eye and hair detail at the start and end. The project’s 1,800-frame example assumes 30 fps.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/bloc97/Anime4K",
    "title": "Anime4K",
    "evidence": "Project",
    "topic": "Timing, backgrounds and finishing an anime shot",
    "note": "Check fine lashes, highlight edges and line width on the same animation with playback upscaling enabled and disabled.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/lllyasviel/style2paints",
    "title": "Style2Paints",
    "evidence": "Project",
    "topic": "Timing, backgrounds and finishing an anime shot",
    "note": "Try line-art colorization on two expressions with one palette. Check whether the iris and hair shadows retain their colors.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/lllyasviel/IC-Light",
    "title": "IC-Light",
    "evidence": "Project",
    "topic": "Timing, backgrounds and finishing an anime shot",
    "note": "Use a relit still as a lighting reference. Recreate the rim light in the renderer and test how it moves around the nose and fringe.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/k4yt3x/video2x",
    "title": "Video2X",
    "evidence": "Project",
    "topic": "Timing, backgrounds and finishing an anime shot",
    "note": "Test enlargement and temporal interpolation separately. Inspect the original frame before and after a blink.",
    "source": "research.md"
  },
  {
    "url": "https://www.remotion.dev/docs/use-current-frame",
    "title": "Remotion · current frame",
    "evidence": "Guide",
    "topic": "Timing, backgrounds and finishing an anime shot",
    "note": "A sequence can report frame zero after the episode has started. Keep an absolute actor clock when changing shots.",
    "source": "research.md"
  },
  {
    "url": "https://www.remotion.dev/pricing",
    "title": "Remotion · pricing",
    "evidence": "Reference",
    "topic": "Timing, backgrounds and finishing an anime shot",
    "note": "Check the current terms for your team and use before estimating production costs.",
    "source": "research.md"
  },
  {
    "url": "https://gsap.com/docs/v3/GSAP/Timeline/",
    "title": "GSAP · Timeline",
    "evidence": "Guide",
    "topic": "Timing, backgrounds and finishing an anime shot",
    "note": "Seek the camera track to a cut and compare it with playback from the beginning. Check the actor independently.",
    "source": "research.md"
  },
  {
    "url": "https://threejs.org/docs/pages/AnimationMixer.html",
    "title": "Three.js · AnimationMixer",
    "evidence": "Guide",
    "topic": "Timing, backgrounds and finishing an anime shot",
    "note": "Use setTime for the clip. Advance the spring simulation separately and compare the first frame with continuous playback.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/Maxdkhye/status/2134886120349684142",
    "title": "Maxdkhye · procedural shaders",
    "evidence": "Creator",
    "topic": "Timing, backgrounds and finishing an anime shot",
    "note": "Pick a background effect and hold the face still. Watch the hair outline and pupils for changes when the background moves.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/gokayfem/shader-skills",
    "title": "Shader Skills",
    "evidence": "Project",
    "topic": "Timing, backgrounds and finishing an anime shot",
    "note": "The full repository documents 275 GLSL function names in 25 modules, 43 studies and two WebGPU worlds. Start with one WebGL2 study. Bundle its dependencies and check it before integrating it into a scene.",
    "source": "research.md"
  },
  {
    "url": "https://cgworld.jp/article/202304-triguns1.html",
    "title": "Orange · Camera-O-Matic development",
    "evidence": "Interview",
    "topic": "Keeping an anime face readable in profile",
    "note": "The team prepared about 50 angle-dependent variations. Large hair changes drew attention during quiet dialogue, so they kept those changes small.",
    "source": "research.md"
  },
  {
    "url": "https://cgworld.jp/article/202304-triguns2.html",
    "title": "Orange · lip sync and capture",
    "evidence": "Interview",
    "topic": "Keeping an anime face readable in profile",
    "note": "Compare the three views of the same open mouth. The near and far corners move differently. The team edited seven mouth shapes on a five-row, nine-column grid of views.",
    "source": "research.md"
  },
  {
    "url": "https://cgworld.jp/article/202304-triguns3.html",
    "title": "Orange · shot review",
    "evidence": "Interview",
    "topic": "Keeping an anime face readable in profile",
    "note": "Inspect the thickness of the far lip at a three-quarter angle. Animators still adjusted individual shots after the automatic pass.",
    "source": "research.md"
  },
  {
    "url": "https://cgworld.jp/feature/201812-animecg-book-2.html",
    "title": "High Score Girl · face placement",
    "evidence": "Case study",
    "topic": "Keeping an anime face readable in profile",
    "note": "The paired renders show a different solution. Artists repositioned drawn features, switched to a profile texture and adjusted the contour with morphs. Check the result from the shot camera and the front.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/m4lkxx/status/2134911788139384975",
    "title": "m4lka roundup",
    "evidence": "Field note",
    "topic": "Choosing tools for an anime shot",
    "note": "The m4lka roundup lists 20 projects. Fourteen already appear elsewhere in this notebook. These six fill different roles. The comparisons are proposed tests, and the hardware figures below come from the projects.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/tahoma2d/tahoma2d",
    "title": "Tahoma2D",
    "evidence": "Project",
    "topic": "Choosing tools for an anime shot",
    "note": "Draw a profile mouth over three frames. Compare a held drawing with a new drawing on every frame.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/lllyasviel/ControlNet",
    "title": "ControlNet",
    "evidence": "Project",
    "topic": "Choosing tools for an anime shot",
    "note": "Guide one drawing with a pose pass and another with depth. Measure how much the jaw and eye positions vary across seeds.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/HVision-NKU/StoryDiffusion",
    "title": "StoryDiffusion",
    "evidence": "Project",
    "topic": "Choosing tools for an anime shot",
    "note": "Try three storyboard panels. Check the hair part, eyeline and outfit at the reverse angle.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/bytedance/LatentSync",
    "title": "LatentSync",
    "evidence": "Project",
    "topic": "Choosing tools for an anime shot",
    "note": "Compare video lip sync against the original rig's mouth line on a rapid turn. Inspect closed consonants at full resolution.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/pkhungurn/talking-head-anime-3-demo",
    "title": "Talking Head Anime 3",
    "evidence": "Project",
    "topic": "Choosing tools for an anime shot",
    "note": "Use the manual poser to explore expression and head rotation from one drawing. Check how far the visible ear and far eye stay coherent.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/litagin02/Style-Bert-VITS2",
    "title": "Style-Bert-VITS2",
    "evidence": "Project",
    "topic": "Choosing tools for an anime shot",
    "note": "Change the speaking style for one line and realign the mouth cues to the new recording. Check where the stressed syllable lands.",
    "source": "research.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=IGPo2I5GBTQ",
    "title": "McK · Jigglemaker setup",
    "evidence": "Sample",
    "topic": "Secondary motion after a footfall",
    "note": "Vesper Hemlock starts with a Tripo model and a Puppet Studio walk. This short introduces the Blender panel. The longer lesson below shows the simulation.",
    "source": "research.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=b9Henf7b4K8",
    "title": "McK · Jigglemaker walkthrough",
    "evidence": "Sample",
    "topic": "Secondary motion after a footfall",
    "note": "At 2:16 check the fit from the front and side in the rest pose. At 3:24 compare damping with stiffness. At 5:39 inspect the custom proxy and its Pin group. At 8:57 compare the same walk immediately after foot contact.",
    "source": "research.md"
  },
  {
    "url": "https://superhivemarket.com/products/jigglemaker",
    "title": "JiggleMaker · modes and demo",
    "evidence": "Reference",
    "topic": "Secondary motion after a footfall",
    "note": "The demo offers preset meshes. The full edition also builds a proxy from a vertex group or accepts a custom mesh. A preset still needs fitting to the actor.",
    "source": "research.md"
  },
  {
    "url": "https://docs.blender.org/manual/en/latest/modeling/modifiers/deform/surface_deform.html",
    "title": "Blender · Surface Deform",
    "evidence": "Reference",
    "topic": "Secondary motion after a footfall",
    "note": "The detailed mesh follows a simpler target. If binding fails, inspect the target for concave faces, overlapping vertices and edges shared by more than two faces.",
    "source": "research.md"
  },
  {
    "url": "https://docs.blender.org/manual/en/latest/physics/cloth/settings/shape.html",
    "title": "Blender · cloth pinning",
    "evidence": "Reference",
    "topic": "Secondary motion after a footfall",
    "note": "Pin weights control how closely the simulated vertices follow their attachments. The influence group on the visible mesh controls where that movement appears.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/vrm-c/vrm-specification/blob/master/specification/VRMC_springBone-1.0/README.md",
    "title": "VRM 1.0 · spring joints and collider groups",
    "evidence": "Reference",
    "topic": "Secondary motion after a footfall",
    "note": "The runtime evaluates joint chains and their assigned collider groups. A Blender cloth cache and Surface Deform binding do not travel in this extension.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/Stefan_3D_AI/status/2134698401338098055",
    "title": "Stefan · lighter Kimodo setup",
    "evidence": "Lead",
    "topic": "Kimodo motion on a VRM skeleton",
    "note": "The memory claim covers the encoder and motion model. Measure peak usage with the actual scene loaded.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/ubaada/kimodo-qwen-adapter/tree/9d78389a1478e1e622adf80adf9448e449cb5973",
    "title": "Qwen adapter and GLB tools",
    "evidence": "Project",
    "topic": "Kimodo motion on a VRM skeleton",
    "note": "Generate a master motion once, then bake it onto each skeleton. The master stores rotations and root motion at 30 fps.",
    "source": "research.md"
  },
  {
    "url": "https://huggingface.co/ubaada/kimodo-qwen3-0.6b-adapter",
    "title": "Model card and weights",
    "evidence": "Author benchmark",
    "topic": "Kimodo motion on a VRM skeleton",
    "note": "The 64-prompt retrieval test compares the default settings with the Llama baseline. It does not score feet or hand contact.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/ubaada/kimodo-qwen-adapter/blob/9d78389a1478e1e622adf80adf9448e449cb5973/assets/quant_grid.svg",
    "title": "Precision grid",
    "evidence": "Author benchmark",
    "topic": "Kimodo motion on a VRM skeleton",
    "note": "The 32-prompt sweep reports 0.85 GB with both components at four bits. The script loads the motion model before converting it. Allow for a higher startup peak.",
    "source": "research.md"
  },
  {
    "url": "https://huggingface.co/spaces/ubaada/kimodo-qwen-demo",
    "title": "Interactive precision comparison",
    "evidence": "Demo",
    "topic": "Kimodo motion on a VRM skeleton",
    "note": "Compare the same action across settings. Look for changes in direction, hand position and planted feet.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/ubaada/kimodo-qwen-adapter/blob/9d78389a1478e1e622adf80adf9448e449cb5973/kimodo_glb.py#L415-L485",
    "title": "Joint matching and animation baking",
    "evidence": "Source code",
    "topic": "Kimodo motion on a VRM skeleton",
    "note": "Numeric keys in --bone-map index the first skin’s joint list. A scene node number can refer to a different joint.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/directed-games/charbaby",
    "title": "Charbaby",
    "evidence": "Field note",
    "topic": "Charbaby for a rigged rider",
    "note": "Charbaby builds realistic characters locally from reference views. Its documented delivery formats are GLB, FBX and USD. The project roadmap distinguishes engineering checks from visual review.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/directed-games/charbaby/blob/cc93f6225e5e929a9e40f76e92c49c9fb28e04a9/docs/ROADMAP.md",
    "title": "project roadmap",
    "evidence": "Field note",
    "topic": "Charbaby for a rigged rider",
    "note": "Charbaby builds realistic characters locally from reference views. Its documented delivery formats are GLB, FBX and USD. The project roadmap distinguishes engineering checks from visual review.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/directed-games/charbaby/blob/cc93f6225e5e929a9e40f76e92c49c9fb28e04a9/src/charbaby/anim/retarget.py",
    "title": "BVH retargeter",
    "evidence": "Source code",
    "topic": "Charbaby for a rigged rider",
    "note": "Reports mapped and unmapped joints. The default translation scale is 0.01 for centimetres. A metre-based recording needs a different scale.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/directed-games/charbaby/blob/cc93f6225e5e929a9e40f76e92c49c9fb28e04a9/blender/build_vitruvian_cc0.py",
    "title": "Vitruvian skeleton",
    "evidence": "Source code",
    "topic": "Charbaby for a rigged rider",
    "note": "The left and right index chains have separate proximal, middle and distal segments. The mapping cannot establish whether the visible glove follows them.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/directed-games/charbaby/blob/cc93f6225e5e929a9e40f76e92c49c9fb28e04a9/src/charbaby/rig/collision_shapes.py",
    "title": "Body collision and hand presets",
    "evidence": "Source code",
    "topic": "Charbaby for a rigged rider",
    "note": "The fitter for 22 body capsules estimates missing endpoints from body bounds and uses Z for height. A complete list can conceal an unmapped joint or a Y-up input. Preset finger curl and thumb opposition describe hand shapes. A moving brake lever also needs a contact target.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/directed-games/charbaby/blob/cc93f6225e5e929a9e40f76e92c49c9fb28e04a9/src/charbaby/wardrobe/transfer_weights.py",
    "title": "Garment weights",
    "evidence": "Source code",
    "topic": "Charbaby for a rigged rider",
    "note": "Transfers four influences per garment vertex and smooths adjacent weights. An index curl with the middle finger held still can reveal glove weight spill.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/directed-games/charbaby/blob/cc93f6225e5e929a9e40f76e92c49c9fb28e04a9/blender/rom_pose_eval.py",
    "title": "Blender pose evaluation",
    "evidence": "Source code",
    "topic": "Charbaby for a rigged rider",
    "note": "Exports the evaluated vertices for each pose. A wrist target can be correct while a fingertip or cuff intersects a prop.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/mromidev/opus-5.6-workflow",
    "title": "Opus 5.6 film and driving workflow",
    "evidence": "Author breakdown",
    "topic": "Charbaby for a rigged rider",
    "note": "The author used MetaHuman for the film hands and game driver, and lists Kimodo for body motion. The characters are omitted. For a rider, review the grip in a close camera and the body in a chase camera. The tool list gives no evidence of moving brake contact.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/seeconvm/status/2136205325078290732",
    "title": "Seeco · Anime Studio reel",
    "evidence": "Sampled video",
    "topic": "Keeping the same instrument across a cut",
    "note": "The reel pairs the bicycle sequence with a storyboard tool and the rooftop sequence with ComfyUI. Treat these as suggestions for achieving a look.",
    "source": "research.md"
  },
  {
    "url": "https://www.senyo-labs.xyz/anime-studio",
    "title": "Anime Studio · clip credits",
    "evidence": "Publisher disclosure",
    "topic": "Keeping the same instrument across a cut",
    "note": "The gallery credits the original creators separately. Its editors chose the tool pairings and made their own demonstrations from finished footage. A pairing cannot establish how the original shot was made.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/seeconever/anime-studio/blob/5e97faa1dc9b174b859abc9b3598cc43304578ea/skills/anime-studio/SKILL.md",
    "title": "Anime Studio · shot planning and model sheets",
    "evidence": "Skill text",
    "topic": "Keeping the same instrument across a cut",
    "note": "The guide groups 18 tools by task. It recommends returning to one character sheet for new views and writing down what the viewer learns from each shot. For a performance, decide what the close camera reveals that the wide shot missed.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/wuwangzhang1216/DirectorSKILL/blob/dbe209a94fb1858ce496dd1a2c65778c99d7d614/references/continuity-bible.md",
    "title": "DirectorSKILL · continuity bible",
    "evidence": "Planning templates",
    "topic": "Keeping the same instrument across a cut",
    "note": "The prop record includes identity, scale, holder, hand, orientation and changes of state. The shot record tracks screen direction, gaze, camera height and lighting. These are fields for review. The templates do not inspect a 3D scene.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/TeaAndCakeGames/status/2136273569214513469",
    "title": "Tea & Cake Games · anime head turn",
    "evidence": "Sampled video and creator notes",
    "topic": "Reading the hair and jaw during a head turn",
    "note": "Around 3 seconds the far eye narrows. Near 5 seconds the nose defines the profile and a lock of hair overlaps the jaw. Around 8 seconds the bob breaks into uneven tips at the nape. The opposite ear appears near 10 seconds. The author describes blocking proportions, simplifying facial planes, grouping hair and detailing clothing in stages. The clip shows the head. It does not establish edge flow, clothing fit, skin weights or live hair dynamics.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/studio_yebisu/status/2136767093563634000",
    "title": "StudioYebisu · using OpenCV during model review",
    "evidence": "Creator commentary",
    "topic": "What a side silhouette can miss",
    "note": "StudioYebisu describes giving an agent depth information during revisions. The post leaves the depth source unspecified.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/gznnk_/status/2136648780338618635/photo/1",
    "title": "凡ジニア · diagnostic sheet",
    "evidence": "Original image and creator report",
    "topic": "What a side silhouette can miss",
    "note": "The creator reports using OpenCV with Opus. The sheet compares jaw contours across angles, isolates hair, eyes and face, and circles a dent on shaded and plain surfaces. The false-color panels have no distance scale.",
    "source": "research.md"
  },
  {
    "url": "https://docs.blender.org/manual/en/4.5/render/layers/passes.html",
    "title": "Blender · render passes",
    "evidence": "Renderer manual",
    "topic": "What a side silhouette can miss",
    "note": "Render Z for the distance to the visible surface and Normal for surface orientation. A hair strand in front of a cheek can occupy that pixel in the depth pass. Repeat with the hair hidden to inspect the skin.",
    "source": "research.md"
  },
  {
    "url": "https://docs.opencv.org/4.x/d2/de8/group__core__array.html",
    "title": "OpenCV · absolute difference",
    "evidence": "API reference",
    "topic": "What a side silhouette can miss",
    "note": "Compare aligned arrays with absdiff. A difference between binary masks counts changes in coverage. To measure depth, supply actual depth values in a shared coordinate system and exclude pixels where either surface is absent.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/ryantsai_16/status/2136430443474129117",
    "title": "Ryan Tsai · building Redline from a drawing",
    "evidence": "Creator notes and sampled video",
    "topic": "Checking a drawn face in profile",
    "note": "Tsai recommends marking the exact defect on a render and checking larger shape problems before fine details. In the sampled pose, one gloved hand rests on the hip while the other turns palm up. This shows the design in a pose. The shot alone cannot establish whether the face holds up through speech and head turns.",
    "source": "research.md"
  },
  {
    "url": "https://ryantsai.gumroad.com/l/anime-character-to-3d",
    "title": "Turn an anime character into 3D",
    "evidence": "Creator’s public listing",
    "topic": "Checking a drawn face in profile",
    "note": "The free guide lists ten prompts for references including untextured heads, hair and expressions, two ComfyUI workflows for rotating the head and body, and fifteen checks. Tsai describes using image models, Python and Blender. He excludes his own scripts. We did not inspect the download or run the workflows.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/DanielZambrini/status/2135352552531108343",
    "title": "Daniel Zambrini · original forest shot",
    "evidence": "Author breakdown",
    "topic": "Comparing a rendered shot with a playable camera",
    "note": "The creator describes Python scripts, a procedural forest, articulated paws and offline lighting in Blender Cycles. Watch the paws at the transition from the hollow to the mossy branch.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/DanielZambrini/status/2135886080750637205",
    "title": "Daniel Zambrini · playable forest",
    "evidence": "Gameplay recording",
    "topic": "Comparing a rendered shot with a playable camera",
    "note": "The creator describes a JavaScript game after iterating on the render. Compare the bark, foreground motion and visibility of the paws through a climb. The post leaves open which assets or scripts carried over.",
    "source": "research.md"
  },
  {
    "url": "https://claude.ai/artifact/F2Au7njwoLB661AeyX8pJ6",
    "title": "Squirrel View",
    "evidence": "Demo menu",
    "topic": "Comparing a rendered shot with a playable camera",
    "note": "The public menu estimated a 450 MB load and specified a mouse and keyboard. We checked the menu only. The recorded climb gives no frame-time measurement.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/alexfredo87/status/2135927136422953289",
    "title": "Alex · abandoned nightclub",
    "evidence": "Walkthrough",
    "topic": "Comparing a rendered shot with a playable camera",
    "note": "Follow the floor highlights as the camera approaches the stairs. The lit patch on the dance floor gives a fixed landmark for comparing angles.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/alexfredo87/status/2135983428591812779",
    "title": "Alex · mirror and facial animation",
    "evidence": "Author demo",
    "topic": "Comparing a rendered shot with a playable camera",
    "note": "Alex credits a custom Three.js facial system. At 0:07–0:10, watch the character lift sunglasses from the sink. Compare the near hands with the reflection as the glasses leave the camera view and settle on her face. The clip does not identify the rig or solver.",
    "source": "research.md"
  },
  {
    "url": "https://eclipse.al3d.chatgpt.site/",
    "title": "Éclipse",
    "evidence": "Demo controls",
    "topic": "Comparing a rendered shot with a playable camera",
    "note": "The browser demo offers a replayable mirror intro, a 36-second guided tour and free exploration. Its controls separate camera motion, bloom and film grain. The intro paused in our background tab, so the observations above come from the recordings.",
    "source": "research.md"
  },
  {
    "url": "https://eclipse.al3d.chatgpt.site/prologue.js?v=38a5adf71807",
    "title": "Éclipse · moving the glasses",
    "evidence": "Source code",
    "topic": "How Éclipse handles the mirror shot",
    "note": "Lines 107–180 move one frame toward its seated position on the head. Each hand gets a hinge location in that frame. The wrist target accounts for the offset between the palm and the pinch. Captured elbow directions guide how the arms bend.",
    "source": "research.md"
  },
  {
    "url": "https://eclipse.al3d.chatgpt.site/motion.js?v=282e8f08dec0",
    "title": "Éclipse · preserving a grip",
    "evidence": "Source code",
    "topic": "How Éclipse handles the mirror shot",
    "note": "Lines 92–121 hold a chosen contact point steady while adjusting wrist orientation and solving the elbow. The loop allows up to seven passes. Finger curling is a separate step. On a bike, give the index pad its own moving lever target while the palm stays on the bar.",
    "source": "research.md"
  },
  {
    "url": "https://eclipse.al3d.chatgpt.site/body.js?v=2a120ae7eb31",
    "title": "Éclipse · feet and stairs",
    "evidence": "Source code",
    "topic": "How Éclipse handles the mirror shot",
    "note": "The walking controller adapts ankle trajectories to limb reach before a two-segment leg solve. It compensates at the neck when the player looks down. Check both soles through an elevation change before judging head motion.",
    "source": "research.md"
  },
  {
    "url": "https://eclipse.al3d.chatgpt.site/cast.js?v=c4d1f6b364cd",
    "title": "Éclipse · face playback",
    "evidence": "Source code",
    "topic": "How Éclipse handles the mirror shot",
    "note": "The opening samples a recorded take at 30 Hz for 330 ticks. The default material mode enables projection when the camera data exists. This is an 11-second performance. The sample rate alone says nothing about display frame rate.",
    "source": "research.md"
  },
  {
    "url": "https://eclipse.al3d.chatgpt.site/skin.js?v=b21355f1a2d3",
    "title": "Éclipse · facial detail across views",
    "evidence": "Shader source",
    "topic": "How Éclipse handles the mirror shot",
    "note": "Lines 104–122 interpolate matching vertices. Lines 169–270 use the recorded head-relative camera to project portrait detail. The eye region transitions back to independent materials under dark lenses. Check an uncovered blink and a profile turn before trusting this treatment for a live actor.",
    "source": "research.md"
  },
  {
    "url": "https://eclipse.al3d.chatgpt.site/renderer.js?v=1a283709f2a1",
    "title": "Éclipse · rendering passes",
    "evidence": "Source code",
    "topic": "How Éclipse handles the mirror shot",
    "note": "The author credits Cycles for static lighting. The browser draws reflected views and fog at separate resolutions. On High, the mirror uses the base width and height, the floor uses 61% of each and fog uses 50%. Those ratios describe render targets, not measured speedups.",
    "source": "research.md"
  },
  {
    "url": "https://eclipse.al3d.chatgpt.site/surfaces.js?v=7bdb9305316c",
    "title": "Éclipse · floor reflections",
    "evidence": "Shader source",
    "topic": "How Éclipse handles the mirror shot",
    "note": "Compare the sharp reflection where a partition touches the tiles with the softer reflection farther away. The shader uses reflected depth and roughness to vary blur, and checks what the room actually exposes to daylight.",
    "source": "research.md"
  },
  {
    "url": "https://eclipse.al3d.chatgpt.site/atmosphere.js?v=b2e507df7e6a",
    "title": "Éclipse · light and camera",
    "evidence": "Shader source",
    "topic": "How Éclipse handles the mirror shot",
    "note": "Trace depth-limited fog, bloom, the AgX color lookup and grain separately. Compare the same view with bloom and grain disabled to judge how much detail is already present in the geometry and lighting.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/YanKMW/status/2135654098024505558",
    "title": "Yan-K · Avatar Toolbox 2.0 demo",
    "evidence": "Sample",
    "topic": "Posing two actors and moving neighboring strands in Unity",
    "note": "Compare the hair handles at 0:23 with the skirt chains at 0:28. Around 0:38 the two characters have separate arm controls at their joined hands. The shader comparison at 0:48 is a different tool.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/YanKMW/status/2135667619114123366",
    "title": "Yan-K · clarification on posing",
    "evidence": "Creator",
    "topic": "Posing two actors and moving neighboring strands in Unity",
    "note": "The author described the demonstrated release as a still-pose editor. Check the installed version before relying on clip editing.",
    "source": "research.md"
  },
  {
    "url": "https://yan-k.booth.pm/items/8191277",
    "title": "Avatar Toolbox · BOOTH listing",
    "evidence": "Product listing",
    "topic": "Posing two actors and moving neighboring strands in Unity",
    "note": "The Unity editor package includes separate tools for posing, materials and physics conversion. Check its version against the release below.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/Yan-K/AvatarToolbox/releases/tag/2.1.0",
    "title": "Avatar Toolbox · 2.1.0 release",
    "evidence": "Release",
    "topic": "Posing two actors and moving neighboring strands in Unity",
    "note": "The code references below use this release, revision 807db94.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/Yan-K/AvatarToolbox/blob/807db943906b01c2030744f07aab8fe82f17c67d/Packages/com.yank.avatartoolbox/Editor/PoseEditor/PoseStage.Keys.cs#L213-L240",
    "title": "Pose Editor · clip keys",
    "evidence": "Source code",
    "topic": "Posing two actors and moving neighboring strands in Unity",
    "note": "In 2.1.0 Auto Key gathers changed actors that have a writable pose clip. Check the active clip in Unity’s Animation window or Timeline for each character.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/Yan-K/AvatarToolbox/blob/807db943906b01c2030744f07aab8fe82f17c67d/Packages/com.yank.avatartoolbox/Editor/PoseEditor/PoseActor.Neighbours.cs#L209-L223",
    "title": "Pose Editor · strand placement",
    "evidence": "Source code",
    "topic": "Posing two actors and moving neighboring strands in Unity",
    "note": "Many hair bones share a root. The editor samples one fifth of the way down each resting strand to tell them apart.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/Yan-K/AvatarToolbox/blob/807db943906b01c2030744f07aab8fe82f17c67d/Packages/com.yank.avatartoolbox/Editor/PoseEditor/StrandRow.cs#L36-L54",
    "title": "Pose Editor · neighbor influence",
    "evidence": "Source code",
    "topic": "Posing two actors and moving neighboring strands in Unity",
    "note": "Influence falls off along connected strands with a cosine curve. The reach control changes how far a pull spreads. This is an editing operation. It does not establish collision clearance during playback.",
    "source": "research.md"
  },
  {
    "url": "https://kevintngo.github.io/handcraft/",
    "title": "Handcraft · interactive library",
    "evidence": "Demo",
    "topic": "Finger animation and prop contact",
    "note": "Compare the finger layer with the full interaction. The latter includes the reference performance with wrist and prop motion.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/kevintngo/handcraft/tree/af2c578e6489afe88bf5dcc092a5da5cac11be68",
    "title": "Handcraft · tested revision",
    "evidence": "Project",
    "topic": "Finger animation and prop contact",
    "note": "Each of 64 actions has a left and right version at 60 fps. The GLB stores the wrist channels separately.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/kevintngo/handcraft/blob/af2c578e6489afe88bf5dcc092a5da5cac11be68/retarget/adapter.js",
    "title": "Handcraft · joint mapping",
    "evidence": "Source code",
    "topic": "Finger animation and prop contact",
    "note": "Compare the resolved joints with VRM humanoid roles. For the VRM 1 thumb, use metacarpal, proximal and distal in that order.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/kevintngo/handcraft/blob/af2c578e6489afe88bf5dcc092a5da5cac11be68/retarget/fit.js",
    "title": "Handcraft · finger fitting",
    "evidence": "Source code",
    "topic": "Finger animation and prop contact",
    "note": "The fitter estimates finger dimensions from weighted vertices and reduces interference between fingers. It receives no target prop geometry.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/kevintngo/handcraft/blob/af2c578e6489afe88bf5dcc092a5da5cac11be68/library/catalog.json",
    "title": "Handcraft · action timings",
    "evidence": "Data",
    "topic": "Finger animation and prop contact",
    "note": "Look up the action’s contact frames and participating fingers before measuring the grip. Frame numbers start at zero.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/alucardiox/status/2138309945195970583",
    "title": "alucardio · Lyra and twelve animation resources",
    "evidence": "Creator",
    "topic": "Checking grip rotation and collisions between frames",
    "note": "The opening shows a running pose. The author lists animation and review projects. We could not verify which tools produced each shot.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/remi-kailli/blender-procedural-animation-skill",
    "title": "Blender Procedural Animation",
    "evidence": "Project",
    "topic": "Checking grip rotation and collisions between frames",
    "note": "Review consecutive frames around weight transfer. A contact sheet sampled several frames apart can hide a bad transition.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/remi-kailli/blender-procedural-animation-skill/blob/66dc2e977c1fe51909d8094ee3bf30cf3f02d93e/skills/three-d-hands-contacts/SKILL.md",
    "title": "Hands and grips",
    "evidence": "Guide",
    "topic": "Checking grip rotation and collisions between frames",
    "note": "Check which way the palm and thumb face in the rest pose. Mark approach, hold and release separately.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/remi-kailli/blender-procedural-animation-skill/blob/66dc2e977c1fe51909d8094ee3bf30cf3f02d93e/skills/three-d-hands-contacts/scripts/audit_contacts.py",
    "title": "Contact audit",
    "evidence": "Tested",
    "topic": "Checking grip rotation and collisions between frames",
    "note": "Checks a supplied point, expected anchor and directions on one track. Supply a second track for the thumb side. The caller provides any surface clearance data.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/remi-kailli/blender-procedural-animation-skill/blob/66dc2e977c1fe51909d8094ee3bf30cf3f02d93e/skills/three-d-hands-contacts/scripts/clearance_check.py",
    "title": "Mesh clearance",
    "evidence": "Tested",
    "topic": "Checking grip rotation and collisions between frames",
    "note": "Compares evaluated objects across groups. The command line advances in whole frames. Call the check on explicitly evaluated subframes for fast motion.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/Arminando/GameRig",
    "title": "GameRig",
    "evidence": "Project",
    "topic": "Checking grip rotation and collisions between frames",
    "note": "Rigify feature set for a single deformation hierarchy. Check the imported arm against the Blender pose around a bent elbow and a rotated forearm.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/nv-tlabs/kimodo",
    "title": "NVIDIA Kimodo",
    "evidence": "Project",
    "topic": "Checking grip rotation and collisions between frames",
    "note": "Can constrain hand and foot positions and rotations. Test actual glove contact again on the target skeleton. See the Kimodo and Handcraft studies above for retargeting.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/LidaMidorin/status/2138314486478217644",
    "title": "Lida Midorin · HaloEngine demo",
    "evidence": "Creator",
    "topic": "Checking jersey stretch and sleeve contact",
    "note": "The author describes a custom engine and mentions finite elements. The clip shows a moving character in false colour. The meaning of those colours and the solver responsible for that shot remain unverified.",
    "source": "research.md"
  },
  {
    "url": "https://rapier.rs/docs/user_guides/javascript/rigid_body_ccd/",
    "title": "Rapier · continuous collision detection",
    "evidence": "Guide",
    "topic": "Checking jersey stretch and sleeve contact",
    "note": "A swept rigid collider can catch a fast puck passing a post between time steps. Check deformed clothing independently.",
    "source": "research.md"
  },
  {
    "url": "https://docs.nvidia.com/physicsnemo/latest/overview.html",
    "title": "NVIDIA · PhysicsNeMo",
    "evidence": "Guide",
    "topic": "Checking jersey stretch and sleeve contact",
    "note": "A framework for training and running physics models. Before adding a learned correction, specify its inputs, training examples and a held-out motion.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/HuNorris15105/status/2138240457335304628",
    "title": "Norris Hu · joint collapse during rigging",
    "evidence": "Creator",
    "topic": "Does the joint keep its shape after contact correction?",
    "note": "The author attributes sunken joints to a mix of automatic intersection fixes and skin weights. Compare the same bend with each correction enabled separately. Inspect smaller joints too.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/JagTheHero/status/2138344651262423078",
    "title": "Jag the Hero · simulated Cubism editor",
    "evidence": "Creator",
    "topic": "What a rigging clip can establish",
    "note": "The title bar explicitly identifies a scripted simulation. An editor recording alone cannot establish authorship. For functional review, agree on a few poses and replay them in the delivered runtime.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/Haoming9527/realistic",
    "title": "Realistic",
    "evidence": "Guide",
    "topic": "What a rigging clip can establish",
    "note": "Show a reviewer matching angles without version labels. Ask which hand seems to slip and at what moment. Recheck the repaired view and one previously good view.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/DmitriyGolub/threejs-devtools-mcp",
    "title": "Three.js DevTools MCP",
    "evidence": "Project",
    "topic": "What a rigging clip can establish",
    "note": "Inspect the scene tree and materials in the running viewer. Record which asset and animation are loaded before comparing screenshots.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/img2threejs/img2threejs",
    "title": "img2threejs",
    "evidence": "Project",
    "topic": "What a rigging clip can establish",
    "note": "A reference for building editable props from a photo. Measure the grip cross-section separately before using a prop as a contact target.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/scottstts/Threejs-Awesome-Graphics-Agent-Skills",
    "title": "Three.js graphics skills",
    "evidence": "Guide",
    "topic": "What a rigging clip can establish",
    "note": "Use the lighting checks when a contact looks different across cameras. Keep the pose and prop fixed for the comparison.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/cbevss/claude-photorealistic-materials",
    "title": "Photorealistic Materials",
    "evidence": "Guide",
    "topic": "What a rigging clip can establish",
    "note": "Check roughness and other material inputs when highlights make a glove look detached. Check for a gap in an unlit or wireframe view.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/JunjunAi123/status/2133132524519920074",
    "title": "AIGC左君 · mannequin reference",
    "evidence": "Sample",
    "topic": "Checking motion against video from multiple angles",
    "note": "Around 0:02 the dancer balances on one foot with the other heel tucked back. Check which foot supports the weight before comparing arm poses.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/ryanflorence/status/2133958599965909104",
    "title": "Florence · solo playback",
    "evidence": "Sample",
    "topic": "Checking motion against video from multiple angles",
    "note": "At frame 60 (1.00 s) compare the pointing hand above the open palm. At frame 806 (13.43 s) the character faces away from the viewer while the reference stays frontal. The 60 fps timeline distinguishes Animator and Agent keys.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/ryanflorence/status/2133961430710022475",
    "title": "Questions behind the experiment",
    "evidence": "Creator",
    "topic": "Checking motion against video from multiple angles",
    "note": "Florence explored inverse kinematics, skin weights, baking and video motion capture. Mentioning a tool in a question leaves its actual use unconfirmed.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/ryanflorence/status/2134131509430989170",
    "title": "Editor design and feedback",
    "evidence": "Creator",
    "topic": "Checking motion against video from multiple angles",
    "note": "Florence designed the studio and asked the agent to add ways to operate the editor, inspect its own results and bring in motion capture. The reply leaves the pose estimation method unspecified.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/ryanflorence/status/2134111438037999898",
    "title": "Rendering technology",
    "evidence": "Creator",
    "topic": "Checking motion against video from multiple angles",
    "note": "Florence identifies WebGPU and custom tooling. The renderer choice alone tells us little about how he solved joint rotations.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/ryanflorence/status/2133983090502676830",
    "title": "Release plans",
    "evidence": "Creator",
    "topic": "Checking motion against video from multiple angles",
    "note": "Asked about open sourcing the editor, Florence declined and described using it mostly through prompts. Treat the demo as a design reference.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/ryanflorence/status/2133961726618141071/photo/1",
    "title": "Trio · reference frames",
    "evidence": "Sample",
    "topic": "Checking motion against video from multiple angles",
    "note": "The sheet samples three dancers every 20 frames through frame 380. Mark changes in formation and supporting leg for each dancer separately.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/ryanflorence/status/2133969638476464631/photo/1",
    "title": "Trio · pose checks",
    "evidence": "Sample",
    "topic": "Checking motion against video from multiple angles",
    "note": "Each row pairs the source with front and rear three-quarter renders. Compare the outside dancers’ bent knees and extended legs at F505, then check their feet as they rise at F555 and F568.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/ryanflorence/status/2133978313853161939",
    "title": "Trio · playback",
    "evidence": "Sample",
    "topic": "Checking motion against video from multiple angles",
    "note": "At 7.07 s the oblique view separates the dancers in depth. The timeline shows three tracks. Review spacing in motion between the sampled poses.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/ryanflorence/status/2134002245465460829",
    "title": "Florence’s source credit",
    "evidence": "Creator",
    "topic": "Checking motion against video from multiple angles",
    "note": "Florence credits the Golden choreography video for the trio. The solo mannequin belongs to a separate experiment.",
    "source": "research.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=QtCbNDLeQGo&t=61s",
    "title": "Golden · official choreography",
    "evidence": "Lead",
    "topic": "Checking motion against video from multiple angles",
    "note": "Florence’s link starts at 1:01. Align the first shared pose before comparing frame numbers across the reference and the editor.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/menrva33/status/2137319759200895113",
    "title": "Marco · multi-sport anatomy demo",
    "evidence": "Sample",
    "topic": "Checking joint motion and skin deformation separately",
    "note": "Pause around 0:10 for the labeled muscle regions, 0:29 for the skateboard stance and 0:39 for runners side by side. Track the planted foot, line of the shoulders and direction of the forearm separately.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/menrva33/status/2137139331361816813",
    "title": "Marco · release and validation status",
    "evidence": "Creator",
    "topic": "Checking joint motion and skin deformation separately",
    "note": "The author describes verification in progress. Treat the anatomy overlay as a visualization. The posts alone cannot establish capture accuracy or the availability of a working package.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/syanal364639/status/2137134773365784882",
    "title": "Concert performance and two matching turntables",
    "evidence": "Sample",
    "topic": "Checking joint motion and skin deformation separately",
    "note": "Compare the overhead reaches at 0:11 and 0:19 with the arm extended at 0:26. In the companion turntables, pause near 1.5 s for the profile and 3 s for the back. Compare the same contour in color and in the normal view.",
    "source": "research.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=UYVDOcW9WvE",
    "title": "RoboNuggets · Astra and C++ walkthrough",
    "evidence": "Creator",
    "topic": "Using a rough 3D shot to guide video generation",
    "note": "At 4:17 Jay explains his choice of C++ for drafting shots. At 5:28 he explains how he connects Astra to a video generator. The talk gives no matched speed comparison with Blender or Three.js.",
    "source": "research.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=UYVDOcW9WvE&t=421s",
    "title": "Preparing the reference still · 7:01",
    "evidence": "Creator",
    "topic": "Using a rough 3D shot to guide video generation",
    "note": "He takes a frame from the draft, develops it into a film still and supplies both the still and the moving draft as references. Taking the still from the shot gives both inputs the same starting composition.",
    "source": "research.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=UYVDOcW9WvE&t=446s",
    "title": "Robot comparison · 7:26",
    "evidence": "Sample",
    "topic": "Using a rough 3D shot to guide video generation",
    "note": "Watch the diagonal wipe around 7:29. The angular surfaces on the left become weathered orange metal on the right. Follow the edges of the robot across the wipe. This example leaves facial acting, finger contact and consistency across cuts untested.",
    "source": "research.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=UYVDOcW9WvE&t=738s",
    "title": "Checking the color correction · 12:18",
    "evidence": "Creator",
    "topic": "Using a rough 3D shot to guide video generation",
    "note": "Recoloring the walkers’ lights also changed warm light in the windows. Jay describes catching that spill and revising the edit. At 13:00 he recommends returning to the draft when the motion itself is wrong.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/0xCodez/astra-3d-studio",
    "title": "Astra 3D Studio",
    "evidence": "Source review",
    "topic": "Matched render passes for avatar inspection",
    "note": "The project demonstrates scene studies across Three.js, Blender and Unreal. For a character review, borrow the matched final, clay and wireframe views. Character weights, blink timing and expression coverage still need separate tests.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/0xCodez/astra-3d-studio/blob/5bcce5b57e8434bf8b8678474783c2036f58b2b3/tools/capture.mjs",
    "title": "Capture runner",
    "evidence": "Source review",
    "topic": "Matched render passes for avatar inspection",
    "note": "The renderer waits for the page to signal readiness and records an image digest for each pass. For a spring-driven face, settle the simulation once and hold that state through all three draws. Repeating a timestamp alone can leave hair in different positions.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/0xCodez/astra-3d-studio/blob/5bcce5b57e8434bf8b8678474783c2036f58b2b3/tools/capture-verify.mjs",
    "title": "Capture checks",
    "evidence": "Source review",
    "topic": "Matched render passes for avatar inspection",
    "note": "The validator rejects duplicate images and checks that camera, scene checks, physics and backend agree. Its camera test expects perspective. For orthographic portraits compare projection and camera matrices directly, then check bone transforms and morph weights.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/0xCodez/astra-3d-studio/blob/5bcce5b57e8434bf8b8678474783c2036f58b2b3/examples/flags/silk.js",
    "title": "Silk deformation shader",
    "evidence": "Experiment idea",
    "topic": "Matched render passes for avatar inspection",
    "note": "The hanging panel varies motion with distance below its anchors. Try a similar falloff on a ribbon or a lock of hair. Test the root against the scalp during a head turn, and measure the tip after the head stops. The cloth example alone gives no evidence of hair collision handling.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/4komaAI/status/2133018943942217925",
    "title": "4komaAI · versions 1, 3 and 5",
    "evidence": "Sample",
    "topic": "Matched poses and modeling iterations",
    "note": "30 s 2160p60 turntable. Compare the three full bodies at 0–12 s, fringe at 14 s, profile at 16 s, rear braid at 20 s and crown at 26 s. The author allowed installed Blender add-ons and speculates about hair. No specific add-on is confirmed. No moving rig test here.",
    "source": "research.md"
  },
  {
    "url": "https://pbs.twimg.com/media/HZoA2w9aIAAw0cF.jpg?name=orig",
    "title": "4komaAI · reference sheet",
    "evidence": "Sample",
    "topic": "Matched poses and modeling iterations",
    "note": "Three aligned body views, close face views, expressions, head construction, proportions, swatches and garment breakdown. The polygon numbers are targets on the sheet.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/bdsqlsz/status/2132888863458869557",
    "title": "bdsqlsz · reference calibration",
    "evidence": "Sample",
    "topic": "Matched poses and modeling iterations",
    "note": "Inspect all four images. Separate head and body alignment, then compare profile masks and lash boundaries. Triangle and topology claims were not independently tested.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/bdsqlsz/status/2132900303876096224",
    "title": "bdsqlsz · stills versus runtime",
    "evidence": "Creator",
    "topic": "Matched poses and modeling iterations",
    "note": "Test broken joins and frozen shading by moving the actor and changing the light.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/bdsqlsz/status/2132901274404458641",
    "title": "bdsqlsz · quality checks",
    "evidence": "Creator",
    "topic": "Matched poses and modeling iterations",
    "note": "Set observable acceptance criteria before changing geometry.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/bdsqlsz/status/2132901542797922557",
    "title": "bdsqlsz · external validation",
    "evidence": "Creator",
    "topic": "Matched poses and modeling iterations",
    "note": "A second system checks the output. Prefer rerunnable tests with a visible counterexample.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/bdsqlsz/status/2133113633316253780",
    "title": "bdsqlsz · stage timing",
    "evidence": "Creator",
    "topic": "Matched poses and modeling iterations",
    "note": "Eight stages of 15–30 minutes are the author's estimate for that example.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/bdsqlsz/status/2132904447156404580",
    "title": "bdsqlsz · release status",
    "evidence": "Creator",
    "topic": "Matched poses and modeling iterations",
    "note": "Compatibility testing was ongoing at posting. Check the actual repository and license before use.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/bdsqlsz/status/2133149264851390700",
    "title": "bdsqlsz · model choice",
    "evidence": "Creator",
    "topic": "Matched poses and modeling iterations",
    "note": "The author considers the workflow portable. No cross-model comparison was provided here.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/bdsqlsz/status/2133182488088563807",
    "title": "bdsqlsz · context",
    "evidence": "Creator",
    "topic": "Matched poses and modeling iterations",
    "note": "Follow-up about the game project. Treat clipping claims as unverified until animated tests are available.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/ignattoo/status/2132624989899698673",
    "title": "ignattoo · iteration comparison",
    "evidence": "Creator",
    "topic": "Matched poses and modeling iterations",
    "note": "One image versus five views and several revisions. Separate the value of extra evidence from changing the prompt.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/ignattoo/status/2132625027832967526",
    "title": "ignattoo · reference instructions",
    "evidence": "Creator",
    "topic": "Matched poses and modeling iterations",
    "note": "Use a top view for crown depth and three-quarter views for cheek and ear placement.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/nagi_aiwatch/status/2132449523977060765",
    "title": "nagi_aiwatch · Sumire",
    "evidence": "Creator",
    "topic": "Matched poses and modeling iterations",
    "note": "Control chin radius numerically. Change one section at a time while protecting the front view.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/nagi_aiwatch/status/2132691787584319614",
    "title": "nagi_aiwatch · curves and materials",
    "evidence": "Creator",
    "topic": "Matched poses and modeling iterations",
    "note": "The author describes headless Blender, generated curves and shader nodes. Compare painted detail before substituting a procedural surface.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/nagi_aiwatch/status/2132694942803988816",
    "title": "nagi_aiwatch · process",
    "evidence": "Creator",
    "topic": "Matched poses and modeling iterations",
    "note": "Carry forward the working script and iterate from the last accepted render.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/nagi_aiwatch/status/2132700446599102746",
    "title": "nagi_aiwatch · effort",
    "evidence": "Creator",
    "topic": "Matched poses and modeling iterations",
    "note": "Twelve exchanges and about three hours reported for this character. No general budget follows.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/0xCodder/status/2132592070002979173",
    "title": "0xCodder · revised brief",
    "evidence": "Creator",
    "topic": "Matched poses and modeling iterations",
    "note": "Separate the master reference from the editable candidate.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/0xCodder/status/2132592347904880887",
    "title": "0xCodder · detailed brief",
    "evidence": "Creator",
    "topic": "Matched poses and modeling iterations",
    "note": "Record the chosen reference views, materials and acceptance tests.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/0xCodder/status/2132621625984266614",
    "title": "0xCodder · scope",
    "evidence": "Creator",
    "topic": "Matched poses and modeling iterations",
    "note": "This example starts with a 3D reference. Single-view reconstruction is a different problem.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/hajimetwi3/status/2131734608668700809",
    "title": "hajimetwi3 · four views",
    "evidence": "Creator",
    "topic": "Matched poses and modeling iterations",
    "note": "Make a turnaround and check identity across generated views before modeling.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/christofsalis/status/2133110248026386445",
    "title": "Christof Salis · HumanOrbit Expression Studio",
    "evidence": "Sample",
    "topic": "Rigged portraits and Gaussian splatting",
    "note": "The creator credits Astra with assistance. Watch the squint at 4 s, brow raise at 8 s and gaze control at 24 s. At 39–42 s he toggles between the portrait and the gray GNM v3 rig while holding a puckered mouth. The interface labels the portrait 3DGS.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/christofsalis/status/2133134131261259981",
    "title": "Salis · second portrait",
    "evidence": "Sample",
    "topic": "Rigged portraits and Gaussian splatting",
    "note": "Watch the brow and cheek change at a three-quarter view around 10–15 s. Follow the smile through the turn back to center. Test the same expression on multiple identities.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/christofsalis/status/2133286476389790157",
    "title": "Salis · performance transfer and editing",
    "evidence": "Sample",
    "topic": "Rigged portraits and Gaussian splatting",
    "note": "At 5 s check how eyelid closure, cheeks and nose move together. At 15–20 s the source stays on frame 812 while jaw, smile and camera angle change. This demonstrates editable playback. Capture latency and sustained live frame rate remain unmeasured.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/christofsalis/status/2133285671229911380",
    "title": "Salis · fitting the base head",
    "evidence": "Creator",
    "topic": "Rigged portraits and Gaussian splatting",
    "note": "Salis reports fitting an existing head to a synthetic portrait using his own trained facial landmark predictor. Reproduction would need a similar fitting step.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/christofsalis/status/2133230402492142065",
    "title": "Salis · starting points",
    "evidence": "Creator",
    "topic": "Rigged portraits and Gaussian splatting",
    "note": "He suggests fitting a parametric head such as GNM or FLAME to landmarks. Check the target eye shape and jaw silhouette before transferring human proportions to a drawing.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/christofsalis/status/2133203514146898191",
    "title": "Salis · lighting limitation",
    "evidence": "Creator",
    "topic": "Rigged portraits and Gaussian splatting",
    "note": "At the time of the demo the author said the portrait could not be relit. Test lighting separately before using the technique in a moving scene.",
    "source": "research.md"
  },
  {
    "url": "https://huggingface.co/google/gnm-v3",
    "title": "Google · GNM v3",
    "evidence": "Reference",
    "topic": "Rigged portraits and Gaussian splatting",
    "note": "Public parametric human head model. The model card documents what the weights provide. The creator's portrait fitting and appearance renderer are separate steps.",
    "source": "research.md"
  },
  {
    "url": "https://shenhanqian.github.io/gaussian-avatars",
    "title": "Qian et al. · GaussianAvatars",
    "evidence": "Reference",
    "topic": "Rigged portraits and Gaussian splatting",
    "note": "Published approach that attaches small colored 3D elements to individual mesh triangles. Use it to study how surface detail follows a moving mesh. Salis has not confirmed an identical implementation.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/barkmeta/status/2133268645539106935",
    "title": "Bark · paired facial animation",
    "evidence": "Sample",
    "topic": "Rigged portraits and Gaussian splatting",
    "note": "Watch the gaze and blink around 18.5–19.5 s. Paired footage alone leaves the source rig, rendering method and direction of transfer unresolved.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/sshadmand/status/2133321548467732483",
    "title": "Sean Shadmand · question about motion transfer",
    "evidence": "Lead",
    "topic": "Rigged portraits and Gaussian splatting",
    "note": "Could a rig be driving a photo? Freeze the source, edit the jaw, turn the camera, then toggle mesh and final render at the same pose. This distinguishes editable controls from a synchronized video comparison.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/manaimovie/status/2133180966571258316",
    "title": "Mankyu · 24-second Live2D-style reel",
    "evidence": "Sample",
    "topic": "Performance and illustration",
    "note": "14–18 s shows the cheek gesture, blink and wink. 20–23 s moves through stylized pupils, laughing lids and a wink. The clip shows timing, not an interactive runtime test.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/manaimovie/status/2132469072839500277",
    "title": "Mankyu · earlier movement",
    "evidence": "Sample",
    "topic": "Performance and illustration",
    "note": "Compare sleeve, waist and tail phase against a held camera. The shot crops out the face.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/manaimovie/status/2132477793233731631",
    "title": "Mankyu · painted surface",
    "evidence": "Creator",
    "topic": "Performance and illustration",
    "note": "The author attributes detail partly to the source drawing. Preserve approved line work.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/manaimovie/status/2132681027105808676",
    "title": "Mankyu · earlier failures",
    "evidence": "Creator",
    "topic": "Performance and illustration",
    "note": "Supply the character sheets and a short list of failures to resolve.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/manaimovie/status/2132462354898239747",
    "title": "Mankyu · separate 3D actor",
    "evidence": "Creator",
    "topic": "Performance and illustration",
    "note": "This is the 3D example paired with the four-minute walkthrough.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/manaimovie/status/2132487103795831195",
    "title": "Mankyu · tool reply",
    "evidence": "Creator",
    "topic": "Performance and illustration",
    "note": "Early comment about Blender. The subsequent breakdown is more specific about the stages.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/manaimovie/status/2132626296689811740",
    "title": "Mankyu · tool clarification",
    "evidence": "Creator",
    "topic": "Performance and illustration",
    "note": "The creator says Tripo was not used in that version.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/manaimovie/status/2132679811130909145",
    "title": "Mankyu · iteration history",
    "evidence": "Creator",
    "topic": "Performance and illustration",
    "note": "Keep earlier attempts and explain the remaining visible defect.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/manaimovie/status/2132791365281120381",
    "title": "Mankyu · four-minute 3D breakdown",
    "evidence": "Sample",
    "topic": "Performance and illustration",
    "note": "0:05 six views, 0:25 turn samples, 0:45–1:05 section depths, 1:25 iris color, 1:45 profile mouth, 2:05 hair cross-sections, 2:45 highlights, 3:05 hair bones, 3:25 expressions, 3:53 timing. Distinct from the 2D-style clip.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/Dstudio_ai/status/2132516993626743005",
    "title": "Dstudio · mouth repair",
    "evidence": "Creator",
    "topic": "Performance and illustration",
    "note": "Check the closed silhouette and half-open mouth after auto-rigging.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/Dstudio_ai/status/2132741370423243087",
    "title": "Dstudio · Tripo dance",
    "evidence": "Creator",
    "topic": "Performance and illustration",
    "note": "Stage, effects and camera can mask facial errors. Also inspect an uncut unlit pose.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/misakagogogo/status/2131961229275197692",
    "title": "Misakago · small angle",
    "evidence": "Creator",
    "topic": "Performance and illustration",
    "note": "A 15-degree turn can reveal drift early. Check the far eye, fringe and lip center.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/makeryinc/status/2131618364045074517",
    "title": "makeryinc · layered loop",
    "evidence": "Creator",
    "topic": "Performance and illustration",
    "note": "Parts, PSD, mesh deformation and physics. Compare position and velocity where the 12-second loop joins.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/onofumi_AI/status/2132425995718434940",
    "title": "onofumi · Tripo and Charakuru",
    "evidence": "Creator",
    "topic": "Performance and illustration",
    "note": "Check eye bones in the destination, then verify gaze and blink together.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/shmopixbzn/status/2132580779712557136",
    "title": "shmopixbzn · browser presentation",
    "evidence": "Creator",
    "topic": "Performance and illustration",
    "note": "Keep model, lighting and framing fixed before making a renderer comparison.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/shmopixbzn/status/2132583075552878937",
    "title": "shmopixbzn · pipeline",
    "evidence": "Creator",
    "topic": "Performance and illustration",
    "note": "Identify the generation, conversion and display stages separately.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/shmopixbzn/status/2132583234688909417",
    "title": "shmopixbzn · surface detail",
    "evidence": "Creator",
    "topic": "Performance and illustration",
    "note": "Baked fur illustrates why a texture cannot prove strand dynamics.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/SurcenVtuber/status/2133906376254734718",
    "title": "Surcen · VRoid and Blender roundup",
    "evidence": "Creator description",
    "topic": "Surcen’s VRoid and Blender tools",
    "note": "The author groups ten tools that run outside Blender and five Blender add-ons. Check each tool’s supported file format and editor version.",
    "source": "research.md"
  },
  {
    "url": "https://surcen.booth.pm/items/8893102",
    "title": "Surcen · Image to VRMA",
    "evidence": "Product listing",
    "topic": "Surcen’s VRoid and Blender tools",
    "note": "Use a still for a pose study. Check the unseen elbow and wrist in profile before using the pose as a reference.",
    "source": "research.md"
  },
  {
    "url": "https://surcen.booth.pm/items/8806604",
    "title": "Surcen · Chest Fit",
    "evidence": "Product listing",
    "topic": "Surcen’s VRoid and Blender tools",
    "note": "Place a grid on the garment to make texture stretch visible. Compare the resting pose with a reach.",
    "source": "research.md"
  },
  {
    "url": "https://surcen.booth.pm/items/7763258",
    "title": "Surcen · Reference Overlay",
    "evidence": "Product listing",
    "topic": "Surcen’s VRoid and Blender tools",
    "note": "Lock the reference to the skull and nose bridge. Leave the pupils out of the alignment so the overlay can reveal gaze drift.",
    "source": "research.md"
  },
  {
    "url": "https://surcen.booth.pm/items/8800249",
    "title": "Surcen · VRoid Thumbnails",
    "evidence": "Product listing",
    "topic": "Surcen’s VRoid and Blender tools",
    "note": "Find the intended source project by its preview, then check its version before exporting.",
    "source": "research.md"
  },
  {
    "url": "https://surcen.booth.pm/items/8706892",
    "title": "Surcen · VRM Material Effects Editor",
    "evidence": "Product listing",
    "topic": "Surcen’s VRoid and Blender tools",
    "note": "Check a translucent accessory against the iris, fringe and lashes. Turn the head to expose sorting errors.",
    "source": "research.md"
  },
  {
    "url": "https://surcen.booth.pm/items/8698281",
    "title": "Surcen · Custom Item Slot Changer",
    "evidence": "Product listing",
    "topic": "Surcen’s VRoid and Blender tools",
    "note": "After moving an item, check the editing panel, visibility, physics and export. The author warns that switching slots can affect editability.",
    "source": "research.md"
  },
  {
    "url": "https://surcen.booth.pm/items/8697578",
    "title": "Surcen · Parameter Clipboard",
    "evidence": "Product listing",
    "topic": "Surcen’s VRoid and Blender tools",
    "note": "Compare transferred face and body settings on a copy of the VRoid project. Measure eye spacing again after the transfer.",
    "source": "research.md"
  },
  {
    "url": "https://surcen.booth.pm/items/8704307",
    "title": "Surcen · Custom Item Thumbnail Labeler",
    "evidence": "Product listing",
    "topic": "Surcen’s VRoid and Blender tools",
    "note": "Label similar clothing variants so the tested garment can be identified in a larger library.",
    "source": "research.md"
  },
  {
    "url": "https://surcen.booth.pm/items/9220426",
    "title": "Surcen · Custom Item Base Template Remover",
    "evidence": "Product listing",
    "topic": "Surcen’s VRoid and Blender tools",
    "note": "Test the cleaned item on a duplicate project. Check the silhouette and material list after reopening.",
    "source": "research.md"
  },
  {
    "url": "https://surcen.booth.pm/items/8578917",
    "title": "Surcen · Real-time Multi-Angle Preview",
    "evidence": "Product listing",
    "topic": "Surcen’s VRoid and Blender tools",
    "note": "The listing limits this plug-in to VRoid Studio 1.26.0 on Windows. For other versions, capture matched views in the destination renderer.",
    "source": "research.md"
  },
  {
    "url": "https://surcen.booth.pm/items/9396821",
    "title": "Surcen · VRM Edge Trim",
    "evidence": "Product listing",
    "topic": "Surcen’s VRoid and Blender tools",
    "note": "Check generated ruffles at the seam, under a raised arm and through a seated pose. Inspect the extra geometry after export.",
    "source": "research.md"
  },
  {
    "url": "https://surcen.booth.pm/items/8575815",
    "title": "Surcen · Spring Bone Preview",
    "evidence": "Product listing",
    "topic": "Surcen’s VRoid and Blender tools",
    "note": "Compare a fast turn and stop in Blender and in the player. Measure the tip relative to the head to isolate spring motion.",
    "source": "research.md"
  },
  {
    "url": "https://surcen.booth.pm/items/8651657",
    "title": "Surcen · VRM Toggle Helper",
    "evidence": "Product listing",
    "topic": "Surcen’s VRoid and Blender tools",
    "note": "The listing specifies VRM 0.x and MToon. Check the model version before planning accessory toggles.",
    "source": "research.md"
  },
  {
    "url": "https://surcen.booth.pm/items/8656776",
    "title": "Surcen · VRM Collider UX",
    "evidence": "Product listing",
    "topic": "Surcen’s VRoid and Blender tools",
    "note": "Inspect the referenced bone, group, offset and exported radius. Check a side lock against the cheek and shoulder at maximum turn.",
    "source": "research.md"
  },
  {
    "url": "https://surcen.booth.pm/items/8690977",
    "title": "Surcen · Multi Angle Photoshoot",
    "evidence": "Product listing",
    "topic": "Surcen’s VRoid and Blender tools",
    "note": "Render front, three-quarter and profile views of the same gaze. Keep the expression, light and simulation state fixed between cameras.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/PaulyEulerA/status/2133976256299573458",
    "title": "Pauly · Mazat announcement",
    "evidence": "Creator description",
    "topic": "Mazat and imported VRM characters",
    "note": "The demo introduces an editor for rigged anime, chibi and PS2-style game characters. Check whether a feature shown on a template also works on an imported rig.",
    "source": "research.md"
  },
  {
    "url": "https://mazat.maravilla.fun/studio/",
    "title": "Mazat Studio",
    "evidence": "Editor",
    "topic": "Mazat and imported VRM characters",
    "note": "Try a built-in character, then open a copy of a self-contained VRM and compare the available categories.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/maravillalabs/mazat/blob/235ef9f24057759fb42347df7ea4d60bb1aef7cd/tools/mcp.js#L173-L222",
    "title": "Mazat · MCP tools",
    "evidence": "Local test",
    "topic": "Mazat and imported VRM characters",
    "note": "The server listed eight tools. We called inspect_avatar and matched all 18 material names in the input. The listing identifies which meshes use a material. A shared material can affect more pieces than its name suggests.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/maravillalabs/mazat/blob/235ef9f24057759fb42347df7ea4d60bb1aef7cd/src/compose.js#L357-L386",
    "title": "Imported part detection",
    "evidence": "Local test",
    "topic": "Mazat and imported VRM characters",
    "note": "editableParts found nine used materials with base textures. Our character lacked the expected Face node and iris naming pattern. A working eye rig can still fail the editor’s face check.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/maravillalabs/mazat/blob/235ef9f24057759fb42347df7ea4d60bb1aef7cd/src/editor.js#L400-L415",
    "title": "Editor category rules",
    "evidence": "Source review",
    "topic": "Mazat and imported VRM characters",
    "note": "Face detection also gates Hair and Body on imports. The test character qualified for Clothes, Shading and Motion. Check these conditions before spending time renaming materials or rebuilding a rig.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/maravillalabs/mazat/blob/235ef9f24057759fb42347df7ea4d60bb1aef7cd/src/avatar.js#L81-L164",
    "title": "VRM packing and project source",
    "evidence": "Local test",
    "topic": "Mazat and imported VRM characters",
    "note": "Both projectSource and the export path wrote a blank author entry and omitted version, avatarPermission, commercialUsage, allowRedistribution and modification on the test file. Check credit and permissions against the source before sharing an export.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/nanoskript/vrm-rigify",
    "title": "nanoskript · vrm-rigify",
    "evidence": "Project",
    "topic": "Rigify controls for a VRM actor",
    "note": "Generate a control armature from an imported VRM. Rebind a copy of the meshes and check modifier order. The author flags naming conflicts with Rigify controls.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/nanoskript/vrm-rigify/blob/8a9b6042befb800ef61386b2a828e23d520fce95/vrm_rigify/__init__.py#L468-L499",
    "title": "Stable 0.4.0 · rig generation",
    "evidence": "Code",
    "topic": "Rigify controls for a VRM actor",
    "note": "Trace the metarig mapping, deform-bone renames and expression copy. A control with the right name can still have deformation disabled.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/nanoskript/vrm-rigify/blob/c872fe0daab1b6d6b96f7e884362016c4d2afbfc/vrm_rigify/__init__.py",
    "title": "0.4.1-rc.1 · finger and secondary bone changes",
    "evidence": "Preview code",
    "topic": "Rigify controls for a VRM actor",
    "note": "Compare rest axes before reusing finger curves. The preview fits the bend axis from the palm and transfers bone roll on selected chains.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/nanoskript/vrm-rigify/blob/c872fe0daab1b6d6b96f7e884362016c4d2afbfc/tests/test_harness.py",
    "title": "Preview test harness",
    "evidence": "Tests",
    "topic": "Rigify controls for a VRM actor",
    "note": "Check weighted groups, control dimensions, eye rest angles, bone roll and curl direction. Count how many fingers were actually exercised.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/aigamedev916/anime-body/releases/tag/v0.1.0",
    "title": "anime-body v0.1.0 release",
    "evidence": "Local test",
    "topic": "Arm twist and clearance in anime-body",
    "note": "We checked the data file and WebAssembly module against the release checksums. Use the matching web code and keep the body parameters fixed. The generator supplies a base body without hair or clothing.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/aigamedev916/anime-body/blob/v0.1.0/body_gen/README.md",
    "title": "Arm helper bones and weights",
    "evidence": "Implementation notes",
    "topic": "Arm twist and clearance in anime-body",
    "note": "Some bones undo part of the upper arm or forearm roll. Others copy a fraction of hand roll. Follow the skin weights to see which vertices respond.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/aigamedev916/anime-body/blob/v0.1.0/web/pose.js",
    "title": "Preview pose and clearance code",
    "evidence": "Source and local test",
    "topic": "Arm twist and clearance in anime-body",
    "note": "Compare moves with the same pose and different twist shares. Test room separately. It estimates clearance from limb slices and selected body points, skips the arms-up pose and has no garment or prop input.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/aigamedev916/anime-body/blob/v0.1.0/body_convert/README.md",
    "title": "GLB and VRM conversion",
    "evidence": "Export inspection",
    "topic": "Arm twist and clearance in anime-body",
    "note": "The VRM uses aim and roll constraints. A GLB player needs to interpret the extra twist data. Check the posed mesh in the intended player after import.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/aigamedev916/anime-body/blob/v0.1.0/LICENSE-MODEL.md",
    "title": "Model Data Terms 1.0",
    "evidence": "Author terms",
    "topic": "Arm twist and clearance in anime-body",
    "note": "The code has an Apache 2.0 license. The generator data and resulting models have separate terms. Credit published works and keep standalone model files out of public downloads, including modified or dressed versions. The Japanese text governs.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/mcjo79/vroid-mcp",
    "title": "VRoid Studio MCP bridge",
    "evidence": "Project documentation",
    "topic": "VRoid arm shapes on an existing VRM",
    "note": "This community bridge uses a BepInEx plugin in Studio. Check the tested editor version and try a duplicate project before batching edits. We did not run the plugin.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/mcjo79/vroid-mcp/blob/main/docs/REFERENCE.md",
    "title": "Bridge tool reference",
    "evidence": "Reference",
    "topic": "VRoid arm shapes on an existing VRM",
    "note": "Inspect the available controls on the open character. Export a neutral body and a single changed slider with identical mesh reduction and visibility settings. Compare the actual vertices and saved dimensions.",
    "source": "research.md"
  },
  {
    "url": "https://vroid.pixiv.help/hc/en-us/articles/15760756822297-I-want-to-learn-more-about-the-VRM-export-feature",
    "title": "Pixiv · VRM export and editable projects",
    "evidence": "Reference",
    "topic": "VRoid arm shapes on an existing VRM",
    "note": "Retain the editable .vroid project when exporting. An exported VRM does not reopen as a native Studio character with its original authoring controls.",
    "source": "research.md"
  },
  {
    "url": "https://vroid.pixiv.help/hc/en-us/articles/39513464329881-What-is-VRM",
    "title": "Pixiv · Using a VRM in Dress-up",
    "evidence": "Reference",
    "topic": "VRoid arm shapes on an existing VRM",
    "note": "Dress-up can take a VRM as an avatar for fitting outfits. Keep that operation separate from sculpting the underlying body.",
    "source": "research.md"
  },
  {
    "url": "https://developer.vroid.com/en/api/",
    "title": "VRoid Hub API and SDK",
    "evidence": "Reference",
    "topic": "VRoid arm shapes on an existing VRM",
    "note": "The documented Hub interface covers avatar access. For local body modeling, check the editor or work from an export.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/zone__online/status/2134679154184634503",
    "title": "SleepyZone · Character Studio announcement",
    "evidence": "Creator",
    "topic": "Keeping a character consistent across reference images",
    "note": "The author describes using the same local library from an agent and the DeepSeek Harness plugin.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/sleepy-zone/sleepy-character-lab/tree/a97e6b0953599c8e01885fda8bbd40e379964e83/skills/sleepy-character-studio",
    "title": "Character Studio · method",
    "evidence": "Documentation",
    "topic": "Keeping a character consistent across reference images",
    "note": "Decide whether the deliverable is a character reference, a reusable styling asset or a scene render.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/sleepy-zone/sleepy-character-lab/blob/a97e6b0953599c8e01885fda8bbd40e379964e83/skills/sleepy-character-studio/references/data-model.md",
    "title": "Character Studio · library records",
    "evidence": "Schema",
    "topic": "Keeping a character consistent across reference images",
    "note": "The first of up to six reference IDs is primary. Keep its source image when changing a character card.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/sleepy-zone/sleepy-character-lab/blob/a97e6b0953599c8e01885fda8bbd40e379964e83/skills/sleepy-character-studio/references/validation.md",
    "title": "Character Studio · validation",
    "evidence": "Documentation",
    "topic": "Keeping a character consistent across reference images",
    "note": "Place identity before selected assets and choose at most one item per asset type.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/land0jp/status/2134271231612649817",
    "title": "LANDO · six views and a turnaround",
    "evidence": "Creator",
    "topic": "Building a character from multiple views",
    "note": "This Blender experiment bypasses Tripo. Four T-pose views plus a top and bottom view supply palm and sole references. The artist adds a generated turn, splits hair into fringe, left, right and back, then adjusts the part at the crown. At 0:07 compare the two raised hands in the reference and the result. The author leaves out the measurement procedure.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/land0jp/status/2134271619019452537",
    "title": "LANDO · credits for the eyes and hair",
    "evidence": "Reference",
    "topic": "Building a character from multiple views",
    "note": "This reply points to the six-layer eye and Miura’s reference sheets. It connects the examples without independently verifying the resulting topology.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/YouMiurakKRF/status/2132633238791458907",
    "title": "Miura · reference angles",
    "evidence": "Creator",
    "topic": "Building a character from multiple views",
    "note": "The artist describes using PixAI concept art, many angles and strongly shaded clay renders. Compare the root of a lock against a fixed skull landmark before trusting a shaded groove as a part boundary.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/hashtag/Tripo?src=hashtag_click",
    "title": "Tripo hashtag",
    "evidence": "Lead",
    "topic": "Building a character from multiple views",
    "note": "Search results change. The two posts below identify the specific workflows found here.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/sayaka_aiart/status/2103669362196619546",
    "title": "Sayaka · Smart Mesh P2.0 production sequence",
    "evidence": "Creator",
    "topic": "Building a character from multiple views",
    "note": "Paid partnership. The creator downloads the generated mesh, cleans up parts and topology, then reimports it for Smart UV and texturing. Head and body assembly, rigging, expressions and secondary motion still follow. Compare the untextured neck boundaries before committing to UVs.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/SU_adnyer/status/2128436588367532347",
    "title": "Adnyer · Tripo hair, tip 02",
    "evidence": "Creator",
    "topic": "Building a character from multiple views",
    "note": "An independently generated fringe can carry a second scalp shell. Hide the main skull and inspect the underside of the bangs. Mark the unwanted shell separately from the root overlap needed to cover the part.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/guruten2012/status/2134186754072777170",
    "title": "Guruten · character assembly",
    "evidence": "Sample",
    "topic": "Building a character from multiple views",
    "note": "The standing viewer shows a clothed model with a height scale. The creator describes bones as the next step. A neutral pose leaves elbow weighting and sleeve clearance untested.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/guruten2012/status/2134181605367505173",
    "title": "Guruten · earlier desktop comparison",
    "evidence": "Creator",
    "topic": "Building a character from multiple views",
    "note": "The quoted post describes bringing the character and reference cards together on desktop after running into manual adjustment limits in Muse. Keep the card and the mesh available for separate inspection.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/haku_Degozaimas/status/2134193564238368963",
    "title": "Hakura · outfit sheets 02–16",
    "evidence": "Sample",
    "topic": "Building a character from multiple views",
    "note": "The first sheet separates a sports outfit into a main silhouette, individual garments, accessories and detail views. Use the fifteen-image collection for design reference. A garment sheet leaves the back surfaces, seams and deformation weights to the modeler.",
    "source": "research.md"
  },
  {
    "url": "https://www.tripo3d.ai/product-doc/studio/ai-3d-models/h-series-hd-model",
    "title": "Tripo · H Series",
    "evidence": "Reference",
    "topic": "Choosing a Tripo experiment",
    "note": "H3.5 creates triangles. A dense sculpt can serve as the visual reference for a lighter deforming mesh.",
    "source": "research.md"
  },
  {
    "url": "https://www.tripo3d.ai/product-doc/studio/ai-3d-models/p-series-smart-mesh",
    "title": "Tripo · P Series",
    "evidence": "Reference",
    "topic": "Choosing a Tripo experiment",
    "note": "Compare quad flow near eyelids, mouth corners and shoulders at the same pose. Count the faces on the result.",
    "source": "research.md"
  },
  {
    "url": "https://www.tripo3d.ai/product-doc/studio/module-post-processing/segmentation",
    "title": "Tripo · segmentation",
    "evidence": "Reference",
    "topic": "Choosing a Tripo experiment",
    "note": "Compare generating parts up front with segmenting a finished model. Inspect the surface underneath each removable piece.",
    "source": "research.md"
  },
  {
    "url": "https://www.tripo3d.ai/product-doc/studio/getting-started/pricing-credits",
    "title": "Tripo · Studio credits",
    "evidence": "Reference",
    "topic": "Choosing a Tripo experiment",
    "note": "Price one mesh separately from the complete avatar. Review the cost of each follow-up job.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/mdj128/facial-animation",
    "title": "Facial Animation · Blender and Unity",
    "evidence": "Project",
    "topic": "Choosing a Tripo experiment",
    "note": "An alternative for testing a prepared speaking head before manually attaching it to a rigged body. Inspect mouth depth and dental placement before judging lip sync.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/karasukami_ai/status/2134606778491130059",
    "title": "Karasukami · modular character summary",
    "evidence": "Commentary",
    "topic": "Fitting a new outfit to an existing actor",
    "note": "This points to Siro’s example below. Count them as one project.",
    "source": "research.md"
  },
  {
    "url": "https://karasukami.com/en/news/siro3dcg-tripo-agentic-canvas-blender-dressup-3d-character/",
    "title": "Karasukami · article and tutorial index",
    "evidence": "Secondary source",
    "topic": "Fitting a new outfit to an existing actor",
    "note": "Follow the original tutorial to see which parts still needed hand fitting.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/siro3dcg/status/2134225900963242106",
    "title": "Siro 3D CG · outfit example",
    "evidence": "Creator",
    "topic": "Fitting a new outfit to an existing actor",
    "note": "The creator generated parts separately in Tripo Agentic Canvas and assembled them in Blender.",
    "source": "research.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=rRUCTnlhrQY",
    "title": "Siro 3D CG · dressing an AI character",
    "evidence": "Tutorial transcript",
    "topic": "Fitting a new outfit to an existing actor",
    "note": "At 4:25 the head, body, clothes and shoes enter assembly. At 4:39–4:56 the proportions fail. At 5:19–5:42 Blender proportional editing and Connected Only help isolate nearby strands. At 6:24–6:36 the walk exposes arm intrusion. At 7:16 the creator reuses the head and body for a second outfit.",
    "source": "research.md"
  },
  {
    "url": "https://siro-azarasi.booth.pm/items/9312668",
    "title": "Siro 3D CG · example files",
    "evidence": "Listing",
    "topic": "Fitting a new outfit to an existing actor",
    "note": "The listing offers uniform and casual versions in VRM and Blender formats. Files and skin weights were not inspected.",
    "source": "research.md"
  },
  {
    "url": "https://www.tripo3d.ai/product-doc/studio/agentic-canvas/agentic-canvas-guide",
    "title": "Tripo · Agentic Canvas guide",
    "evidence": "Documentation",
    "topic": "Fitting a new outfit to an existing actor",
    "note": "Use Control mode to inspect each part before spending credits on downstream steps.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/_nbtr/status/2134324903654703173",
    "title": "Nabetaro · first refinement",
    "evidence": "Creator",
    "topic": "Fitting a new outfit to an existing actor",
    "note": "The initial post describes refining a Tripo and Charakuru avatar in Blender with Astra.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/_nbtr/status/2134631088895279392",
    "title": "Nabetaro · three stages of refinement",
    "evidence": "Creator",
    "topic": "Fitting a new outfit to an existing actor",
    "note": "The creator reports another half day of adjustment while retaining existing bones. The raised-arm comparison is useful for the sleeve opening and shoulder contour. Bone retention alone says little about weight quality.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/ArachniJinVT/status/2134712179211567530",
    "title": "ArachniJinVT · Gen3DtoVRM 2.02",
    "evidence": "Creator",
    "topic": "Gen3DtoVRM wardrobe switching",
    "note": "The announcement introduces wardrobe changes, expression adjustments, SpringBone setup and browser previews. Verify the delivered VRM in the intended player.",
    "source": "research.md"
  },
  {
    "url": "https://booth.pm/ja/items/8892966",
    "title": "Gen3DtoVRM · BOOTH listing",
    "evidence": "Product documentation",
    "topic": "Gen3DtoVRM wardrobe switching",
    "note": "The author describes a T-pose humanoid mesh and a permitted VRM 1.0 reference. Image-to-mesh generation happens externally. Wardrobe can export per combination or use binary custom expressions and material changes in one file.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/iskunzhenbai/status/2133450247531794681",
    "title": "Isk真白 · Charakuru overview",
    "evidence": "Lead",
    "topic": "Charakuru 2.0 and camera gaze",
    "note": "The translated post describes a 90-minute build and camera gaze. Trace the timing to the release notes and the gaze behavior to the viewer.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/nanocle/Charakuru",
    "title": "Charakuru · project",
    "evidence": "Project",
    "topic": "Charakuru 2.0 and camera gaze",
    "note": "Claude Code or Codex follows the authoring procedures. The user reviews intermediate results. Tripo Studio spends credits to generate the meshes.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/nanocle/Charakuru/releases/tag/v2.0.0",
    "title": "Nano · v2.0.0 release and download",
    "evidence": "Creator",
    "topic": "Charakuru 2.0 and camera gaze",
    "note": "The author timed one full run at 1.5 hours. The earlier five-hour figure was an estimate. The notes give no comparative token counts.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/nanocle/Charakuru/blob/v2.0.0/docs/tutorial.md",
    "title": "Charakuru · illustrated tutorial",
    "evidence": "Guide",
    "topic": "Charakuru 2.0 and camera gaze",
    "note": "The agent prepares four views each of the head with hair and the T-posed body. Inspect both meshes separately, then check scale, shoulder motion, expressions and a recorded clip.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/nanocle/Charakuru/blob/v2.0.0/docs/vrm-expression-integration.md",
    "title": "Charakuru · VRM expression mapping",
    "evidence": "Reference",
    "topic": "Charakuru 2.0 and camera gaze",
    "note": "The guide maps 26 authored keys to 13 preset and 18 custom expressions. A compound emotion can reuse the same shapes as its components. Inspect overrides when blink, gaze or speech disappears.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/nanocle/Charakuru/blob/v2.0.0/LICENSE",
    "title": "Charakuru · license for v2.0.0",
    "evidence": "Reference",
    "topic": "Charakuru 2.0 and camera gaze",
    "note": "Nano describes the kit as source-available. Sections 2–4 cover usage and redistribution. Section 6 addresses outputs separately. Use the upstream download for the kit.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/CheshireMew/character-3d",
    "title": "CheshireMew · character-3d",
    "evidence": "Project",
    "topic": "Checking a generated character in Blender",
    "note": "Blender tools and instructions for an assistant working from art or an existing model. Start with an approved version and keep the original available for comparison.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/CheshireMew/character-3d/blob/5b5115cb8fca28b7c9dc37fa9e4d878d5b449695/references/generated-models.md",
    "title": "Repairing generated meshes",
    "evidence": "Guide",
    "topic": "Checking a generated character in Blender",
    "note": "For a Tripo import, separate errors in the silhouette from painted artifacts before choosing what to edit.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/CheshireMew/character-3d/blob/5b5115cb8fca28b7c9dc37fa9e4d878d5b449695/scripts/reference_overlay.py",
    "title": "Reference overlay",
    "evidence": "Code",
    "topic": "Checking a generated character in Blender",
    "note": "Align a render using stable points outside the feature under test. Aligning on the jaw can conceal the jaw error you want to measure.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/CheshireMew/character-3d/blob/5b5115cb8fca28b7c9dc37fa9e4d878d5b449695/scripts/hairlab/solver.py",
    "title": "HairLab constraints",
    "evidence": "Code",
    "topic": "Checking a generated character in Blender",
    "note": "The solver checks sampled locks against the head, neighboring locks and an eye ellipse. Try one fringe in front and profile views before rebuilding a hairstyle.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/CheshireMew/character-3d/blob/5b5115cb8fca28b7c9dc37fa9e4d878d5b449695/scripts/skin_tools.py",
    "title": "Fitting skin weights",
    "evidence": "Tested",
    "topic": "Checking a generated character in Blender",
    "note": "Supply target vertex positions and the predictions of candidate bones across poses. Reserve other poses for validation.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/CheshireMew/character-3d/blob/5b5115cb8fca28b7c9dc37fa9e4d878d5b449695/scripts/production_audit.py",
    "title": "Motion checks",
    "evidence": "Tested",
    "topic": "Checking a generated character in Blender",
    "note": "The motion report samples whole frames, measures world-space drift of a bone head and checks specified pairs of distinct mesh objects.",
    "source": "research.md"
  },
  {
    "url": "https://www.youtube.com/@mck3D/videos",
    "title": "McK’s channel",
    "evidence": "Field note",
    "topic": "Three Tripo workflows for a character",
    "note": "Choose by what you want to keep. For one replacement part on an approved rig, try Agentic Canvas in Control mode. For a new avatar with a VRM export, use Charakuru. For repeated mesh tests with the same four views, save a ComfyUI graph. These are separate workflows from McK’s channel. The videos show specific runs. The checks below are suggested acceptance tests.",
    "source": "research.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=1salcINZ4B8&t=234s",
    "title": "McK · Agentic Canvas",
    "evidence": "Guide",
    "topic": "Three Tripo workflows for a character",
    "note": "Sponsored. At 3:54 he repairs individual pieces. At 5:25 he supplies a full character as a fit reference. The automatic assembly still needs manual scaling and alignment in Blender at 5:51. His simpler mesh needed less cleanup.",
    "source": "research.md"
  },
  {
    "url": "https://www.tripo3d.ai/tutorials/agentic-canvas-game-character",
    "title": "Tripo · game character walkthrough",
    "evidence": "Documentation",
    "topic": "Three Tripo workflows for a character",
    "note": "Phase D shows how to swap just the head. Keep the complete character available to check the scale of each part.",
    "source": "research.md"
  },
  {
    "url": "https://www.tripo3d.ai/blog/gpt-6-astra-3d-character-workflow",
    "title": "Tripo · Astra character workflow",
    "evidence": "Guide",
    "topic": "Three Tripo workflows for a character",
    "note": "A separate example fits head and hair to a fixed clothed body in Blender before rigging. Test a wave before committing to longer motion.",
    "source": "research.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=o9ESyinhV1w&t=240s",
    "title": "McK · Charakuru and P2",
    "evidence": "Guide",
    "topic": "Three Tripo workflows for a character",
    "note": "Sponsored. Four views of the head with hair and four of the body with clothes form two independent sets. At 5:01 he compares several candidates per part. At 8:55 he reports neck separation and weight issues. See the Charakuru 2.0 section above for default candidate counts.",
    "source": "research.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=zYqVG1xoe_c&t=285s",
    "title": "McK · ComfyUI",
    "evidence": "Guide",
    "topic": "Three Tripo workflows for a character",
    "note": "Multiview at 4:45 and task IDs at 9:05. The extension has since retired Refine and Stylize.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/Tripo-Developer/ComfyUI-Tripo/tree/6097ab207f9ae38d6457b3f28a7d4069dfe92d3b/workflows",
    "title": "Tripo · embedded example graphs",
    "evidence": "Project",
    "topic": "Three Tripo workflows for a character",
    "note": "In this revision, the graph in multiview_to_model.png leaves image_right empty. Add a fourth loader for the opposite profile. The graph in retarget.png contains rig and conversion nodes but lacks a retarget node. Check node types before running.",
    "source": "research.md"
  },
  {
    "url": "https://docs.comfy.org/tutorials/partner-nodes/overview",
    "title": "Comfy · Partner Nodes",
    "evidence": "Documentation",
    "topic": "Three Tripo workflows for a character",
    "note": "Built-in partner nodes spend Comfy credits. The separate Tripo extension uses a Tripo API key. Confirm which node you loaded before queuing.",
    "source": "research.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=V9iRr6Sf3kk&t=149s",
    "title": "McK · retopology",
    "evidence": "Guide",
    "topic": "Three Tripo workflows for a character",
    "note": "Eye and mouth loops at 2:29, then shoulders, elbows and wrists at 3:33.",
    "source": "research.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=hdlwLMUWuPk&t=220s",
    "title": "McK · texture transfer",
    "evidence": "Guide",
    "topic": "Three Tripo workflows for a character",
    "note": "Keep vertex order on the duplicate bake cage. Bake diffuse color without direct or indirect lighting. Inspect fingers and clothing seams at 7:52.",
    "source": "research.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=bGeShIGoaQo&t=131s",
    "title": "McK · Puppet Studio",
    "evidence": "Guide",
    "topic": "Three Tripo workflows for a character",
    "note": "Check wrist depth in profile, then compare a bend with the weight map.",
    "source": "research.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=ycsUyabsaWk&t=176s",
    "title": "McK · rigging add-ons",
    "evidence": "Guide",
    "topic": "Three Tripo workflows for a character",
    "note": "Separate a misplaced finger joint from a binding error. Inspect hand weights after attachment transfer.",
    "source": "research.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=rQqTLJGctVs&t=76s",
    "title": "McK · Auto-Rig Pro",
    "evidence": "Guide",
    "topic": "Three Tripo workflows for a character",
    "note": "Locate the shoulder inside the clothing silhouette and orbit to verify finger depth.",
    "source": "research.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=FSCjDZKQiY8&t=77s",
    "title": "McK · Faceit",
    "evidence": "Guide",
    "topic": "Three Tripo workflows for a character",
    "note": "Check face topology and separate eye geometry before setting landmarks.",
    "source": "research.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=mY5Qrpcrf18&t=223s",
    "title": "McK · facial shapes",
    "evidence": "Guide",
    "topic": "Three Tripo workflows for a character",
    "note": "Test a single blink, mirror it and check gaze separately at 5:16.",
    "source": "research.md"
  },
  {
    "url": "https://x.com/flxrnc/status/2135027601240478079",
    "title": "Florence · twelve Tripo tools",
    "evidence": "Lead",
    "topic": "Tripo tools for character generation and motion repair",
    "note": "Paid partnership. The video introduces Charakuru and AI Character Pipeline around 16–21 seconds. The samples show different characters. There is no matched pose or weight comparison.",
    "source": "research.md"
  },
  {
    "url": "https://developers.tripo3d.ai/en/docs/codex-plugin",
    "title": "Tripo for Codex",
    "evidence": "Guide",
    "topic": "Tripo tools for character generation and motion repair",
    "note": "Follow the request from Codex to the Tripo generation task and the downloaded model. Record the service and settings that actually made the mesh.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/Tripo-Developer/tripo-3d-for-blender",
    "title": "Tripo for Blender",
    "evidence": "Project",
    "topic": "Tripo tools for character generation and motion repair",
    "note": "Generate from text or an image through the Tripo API in Blender. Use the bridge below to transfer an existing asset.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/Tripo-Developer/ComfyUI-Tripo",
    "title": "ComfyUI-Tripo",
    "evidence": "Project",
    "topic": "Tripo tools for character generation and motion repair",
    "note": "Save separate outputs around segmentation, mesh completion, retopology and UV generation. Find the first stage that changes the silhouette or splits a seam.",
    "source": "research.md"
  },
  {
    "url": "https://www.tripo3d.ai/blog/tripo-dcc-bridge-for-unity",
    "title": "Tripo bridge for Unity",
    "evidence": "Guide",
    "topic": "Tripo tools for character generation and motion repair",
    "note": "Check the material in the target render pipeline and verify that the selected animations arrived.",
    "source": "research.md"
  },
  {
    "url": "https://www.tripo3d.ai/blog/tripo-dcc-bridge-for-ue",
    "title": "Tripo bridge for Unreal",
    "evidence": "Guide",
    "topic": "Tripo tools for character generation and motion repair",
    "note": "Match the plug-in to the editor version. Inspect the model and imported animation assets separately.",
    "source": "research.md"
  },
  {
    "url": "https://www.tripo3d.ai/help/features/how-to-export-and-import-to-dcc-tools",
    "title": "Tripo export guide",
    "evidence": "Guide",
    "topic": "Tripo tools for character generation and motion repair",
    "note": "The roundup’s Roblox link goes to a general export page. Check the destination and file format before transfer.",
    "source": "research.md"
  },
  {
    "url": "https://www.tripo3d.ai/blog/how-to-make-roblox-ugc",
    "title": "Roblox Studio transfer instructions",
    "evidence": "Guide",
    "topic": "Tripo tools for character generation and motion repair",
    "note": "Check the connection in Tripo Studio, the desktop bridge and the Roblox Studio plug-in. Marketplace validation is a separate step.",
    "source": "research.md"
  },
  {
    "url": "https://developers.tripo3d.ai/en/docs/cli",
    "title": "Tripo CLI",
    "evidence": "Guide",
    "topic": "Tripo tools for character generation and motion repair",
    "note": "Check the environment and credit balance with the diagnostic command before submitting a generation.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/bakboem/ai-3d-character-pipeline",
    "title": "Bakboem · AI Character Pipeline",
    "evidence": "Project",
    "topic": "Tripo tools for character generation and motion repair",
    "note": "One clothed mesh goes through Tripo rigging, Blender cleanup, Mixamo baking and GLB motion repair. Check VRM expressions and springs independently if adapting those steps.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/Tripo-Developer/Tripo-Studio-MCP",
    "title": "Tripo Studio MCP",
    "evidence": "Project",
    "topic": "Tripo tools for character generation and motion repair",
    "note": "This integration signs in to a personal Studio account through OAuth. Check which account owns the generation before comparing costs.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/bakboem/ai-3d-character-pipeline/blob/db5cb0411cfb82bd47880fe29d4b5c11997ab2e4/stage3-refine/blender/torso_weights.py",
    "title": "Chest and neck weights",
    "evidence": "Reference",
    "topic": "Tripo tools for character generation and motion repair",
    "note": "Lift one arm and watch the center of the chest and the neck. Measure how far clavicle and upper-arm influence extends toward the spine before choosing a falloff for this body.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/bakboem/ai-3d-character-pipeline/blob/db5cb0411cfb82bd47880fe29d4b5c11997ab2e4/stage3-refine/blender/arm_weights.py",
    "title": "Arm weights and UV seams",
    "evidence": "Reference",
    "topic": "Tripo tools for character generation and motion repair",
    "note": "The experimental script groups parts by UV island and checks nearby vertices within 0.00001 model units. Its rigid shoulder rule is for armor. Keep flexible skin and sleeves separate.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/bakboem/ai-3d-character-pipeline/blob/db5cb0411cfb82bd47880fe29d4b5c11997ab2e4/stage3-refine/glb/align_feet.ts",
    "title": "Foot rest axes",
    "evidence": "Reference",
    "topic": "Tripo tools for character generation and motion repair",
    "note": "When a shared clip tilts both boots, inspect foot and toe axes. Compare rest vertices before and after compensating the inverse bind matrices.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/bakboem/ai-3d-character-pipeline/blob/db5cb0411cfb82bd47880fe29d4b5c11997ab2e4/stage3-refine/glb/set_hand_sockets.ts",
    "title": "Hand sockets",
    "evidence": "Reference",
    "topic": "Tripo tools for character generation and motion repair",
    "note": "Align hand bones before transferring prop anchors between outfits. Inspect fingertip contact with the prop in profile.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/bakboem/ai-3d-character-pipeline/blob/db5cb0411cfb82bd47880fe29d4b5c11997ab2e4/stage4-mixamo/mixamo_char_bake.py",
    "title": "Mixamo animation bake",
    "evidence": "Reference",
    "topic": "Tripo tools for character generation and motion repair",
    "note": "Compare world-space motion on matching bones when transferring a T-pose clip to an A-pose rig. The script sets the scene to 30 fps. Verify sample times before evaluating a 60 fps render.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/bakboem/ai-3d-character-pipeline/blob/db5cb0411cfb82bd47880fe29d4b5c11997ab2e4/stage5-motion-repair/foot_ground.py",
    "title": "Foot grounding",
    "evidence": "Reference",
    "topic": "Tripo tools for character generation and motion repair",
    "note": "Measure low points on the deformed foot and toe surfaces. The two-bone leg solve preserves the knee plane and foot orientation. Check horizontal foot drift separately.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/bakboem/ai-3d-character-pipeline/blob/db5cb0411cfb82bd47880fe29d4b5c11997ab2e4/stage5-motion-repair/twist_clamp.mjs",
    "title": "Wrist twist",
    "evidence": "Reference",
    "topic": "Tripo tools for character generation and motion repair",
    "note": "The script isolates twist around local +Y and overwrites the clip file. Confirm the bone axis and test a copy. Compare forearm volume and palm direction through a full turn.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/xsploit/hikari-studio",
    "title": "Hikari Studio",
    "evidence": "Project",
    "topic": "Production tools and case studies",
    "note": "Trace a named controller through the runtime, including effects and speech.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/xsploit/avatar-performance-lab",
    "title": "Avatar Performance Lab",
    "evidence": "Project",
    "topic": "Production tools and case studies",
    "note": "Earlier field guide, Pip exercise, control atlas and deformation chapters.",
    "source": "research.md"
  },
  {
    "url": "https://langcore-live2d-studio.togetherconsider.workers.dev",
    "title": "LangCore preview",
    "evidence": "Lead",
    "topic": "Production tools and case studies",
    "note": "Check that the deployed preview corresponds to the source revision studied.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/Misakago/langcore-live2d-studio/blob/main/.agents/skills/nb3-live2d-studio/references/nb3-part-decomposition.md",
    "title": "LangCore · splitting",
    "evidence": "Guide",
    "topic": "Production tools and case studies",
    "note": "Build parts with underpaint for motion.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/Misakago/langcore-live2d-studio/blob/main/docs/FACE_TURN.md",
    "title": "LangCore · turning",
    "evidence": "Guide",
    "topic": "Production tools and case studies",
    "note": "Compare signed turns and partial occlusions.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/shino369/live2d-from-image",
    "title": "live2d-from-image",
    "evidence": "Lead",
    "topic": "Production tools and case studies",
    "note": "Check whether output is editable and test closure and hair masks.",
    "source": "research.md"
  },
  {
    "url": "https://shino369.github.io/live2d-from-image/",
    "title": "live2d-from-image demo",
    "evidence": "Lead",
    "topic": "Production tools and case studies",
    "note": "Compare the sample and a fresh input using the same head turn.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/mvrks-inc/image-to-live2d",
    "title": "mvrks · image-to-live2d",
    "evidence": "Lead",
    "topic": "Production tools and case studies",
    "note": "Trace the art, rig and runtime boundaries.",
    "source": "research.md"
  },
  {
    "url": "https://www.tripo3d.ai/tutorials/mesh-game-character-p-2",
    "title": "Tripo · game character workflow",
    "evidence": "Guide",
    "topic": "Production tools and case studies",
    "note": "Steps 3–5 compare head meshes and repair a bow locally. Steps 6–10 cover UVs, materials, automatic rigging and motion tests. Check whether another view reveals a defect after a texture repair.",
    "source": "research.md"
  },
  {
    "url": "https://sorceress.games/3d-studio",
    "title": "Sorceress · studio entry",
    "evidence": "Lead",
    "topic": "Production tools and case studies",
    "note": "Compare joint editing, rest pose and twist behavior.",
    "source": "research.md"
  },
  {
    "url": "https://sorceress.games/_next/static/chunks/2hm5m3a12axrq.js",
    "title": "Sorceress · historical client 1",
    "evidence": "Lead",
    "topic": "Production tools and case studies",
    "note": "Versioned browser reference. Bundles can expire. See the studio entry for current behavior.",
    "source": "research.md"
  },
  {
    "url": "https://sorceress.games/_next/static/chunks/2kt8oewf37bme.js",
    "title": "Sorceress · historical client 2",
    "evidence": "Lead",
    "topic": "Production tools and case studies",
    "note": "Historical joint editing reference only. No third-party code is bundled.",
    "source": "research.md"
  },
  {
    "url": "https://www.dcexpo.jp/archives/2015/en/10253.html",
    "title": "Live2D Euclid demonstration",
    "evidence": "History",
    "topic": "Production tools and case studies",
    "note": "Historical hybrid character research.",
    "source": "research.md"
  },
  {
    "url": "https://www.live2d.jp/news/euclid_suspension/",
    "title": "Live2D Euclid suspension notice",
    "evidence": "History",
    "topic": "Production tools and case studies",
    "note": "Check tool availability before designing a production pipeline around an old demo.",
    "source": "research.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=5HivjKiUmVs",
    "title": "3D model creators · overview",
    "evidence": "Guide",
    "topic": "Production tools and case studies",
    "note": "Inspect graphic facial features during off-axis movement.",
    "source": "research.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=5HivjKiUmVs&t=151s",
    "title": "3D model creators · 2:31",
    "evidence": "Guide",
    "topic": "Production tools and case studies",
    "note": "Freeze the transition into profile and inspect silhouette and readability.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/neilsonnn/image-blaster",
    "title": "Image Blaster",
    "evidence": "Lead",
    "topic": "Production tools and case studies",
    "note": "Explore multi-angle backgrounds independently from a deformable actor.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/neilsonnn/image-blaster/blob/main/app/src/components/WorldViewer.tsx",
    "title": "Image Blaster · WorldViewer",
    "evidence": "Lead",
    "topic": "Production tools and case studies",
    "note": "Review camera conventions before compositing an actor into a world.",
    "source": "research.md"
  },
  {
    "url": "https://www.youtube.com/@hikarichan4u",
    "title": "Hikari channel",
    "evidence": "Project",
    "topic": "Production tools and case studies",
    "note": "Compare short-form framing to episode composition.",
    "source": "research.md"
  },
  {
    "url": "https://www.youtube.com/shorts/D9R6GCygj7I",
    "title": "Earlier Hikari Short",
    "evidence": "Lead",
    "topic": "Production tools and case studies",
    "note": "Archived link. Unavailable in this check. No visual conclusion.",
    "source": "research.md"
  },
  {
    "url": "https://www.youtube.com/shorts/WEl9IGASagQ",
    "title": "Hikari · Shadow Demon",
    "evidence": "Output",
    "topic": "Production tools and case studies",
    "note": "Check face readability at phone size with gameplay below.",
    "source": "research.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=muCljGPwlYo",
    "title": "Neuro and Evil · upgrades",
    "evidence": "Performance",
    "topic": "Production tools and case studies",
    "note": "Separate game event timing, agent choices and visible reactions.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/VedalAI/neuro-sdk",
    "title": "Neuro SDK",
    "evidence": "Guide",
    "topic": "Production tools and case studies",
    "note": "Read public game integrations as examples of cue sources.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/VedalAI/neuro-sdk/blob/main/API/SPECIFICATION.md",
    "title": "Neuro SDK · actions",
    "evidence": "Guide",
    "topic": "Production tools and case studies",
    "note": "Separate requests from validated events before triggering a gesture.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/VedalAI/neuro-sdk/blob/main/API/BEST_PRACTICES.md",
    "title": "Neuro SDK · event selection",
    "evidence": "Guide",
    "topic": "Production tools and case studies",
    "note": "Keep routine events silent and design a few visible reactions.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/VedalAI/neuro-sdk/blob/main/API/VOICE_CHAT.md",
    "title": "Neuro SDK · voice",
    "evidence": "Guide",
    "topic": "Production tools and case studies",
    "note": "Check overlaps and interruptions against the audio clock.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/ffplayout/ffplayout",
    "title": "ffplayout",
    "evidence": "Lead",
    "topic": "Production tools and case studies",
    "note": "For a continuous show, test transitions between recorded pieces and live windows.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/calderbuild/continuum",
    "title": "Continuum",
    "evidence": "Lead",
    "topic": "Production tools and case studies",
    "note": "Investigate playout separately from rigging and rendering.",
    "source": "research.md"
  },
  {
    "url": "https://www.tripo3d.ai/product-doc/studio/model-generation/multi-view-to-3d",
    "title": "Tripo multiview reconstruction",
    "evidence": "Reference",
    "topic": "Rigging and format references from production notes",
    "note": "Keep the side and rear consistent with the front. Compare the raw silhouette before accepting topology, rig or textures.",
    "source": "research.md"
  },
  {
    "url": "https://www.gdcvault.com/play/1022031",
    "title": "GDC talk on directing an anime look in 3D",
    "evidence": "Reference",
    "topic": "Rigging and format references from production notes",
    "note": "Review the art direction of a 3D anime render. Test a head turn with lighting fixed and inspect the line weight.",
    "source": "research.md"
  },
  {
    "url": "https://arxiv.org/abs/2104.08223",
    "title": "MeshTalk and separating speech movement from upper-face performance",
    "evidence": "Reference",
    "topic": "Rigging and format references from production notes",
    "note": "When studying speech, compare lower-face articulation and independent upper-face motion during the same phonemes.",
    "source": "research.md"
  },
  {
    "url": "https://arxiv.org/abs/2112.02214",
    "title": "Joint audio and text cues",
    "evidence": "Reference",
    "topic": "Rigging and format references from production notes",
    "note": "Contrast the same audio with and without semantic cues. Mark gestures that are tied to meaning rather than loudness.",
    "source": "research.md"
  },
  {
    "url": "https://vrm.dev/en/vrma/",
    "title": "VRM Animation overview and portable motion",
    "evidence": "Reference",
    "topic": "Rigging and format references from production notes",
    "note": "Keep the avatar, performance and player-specific effects as separate deliverables.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/vrm-c/vrm-specification/tree/master/specification/VRMC_vrm_animation-1.0",
    "title": "VRMC_vrm_animation 1.0 extension specification",
    "evidence": "Reference",
    "topic": "Rigging and format references from production notes",
    "note": "Follow humanoid, expression and gaze assignments to their target nodes before assuming a track is missing.",
    "source": "research.md"
  },
  {
    "url": "https://www.tripo3d.ai/product-doc/studio/module-post-processing/rigging-animation",
    "title": "Tripo humanoid rigging and animation",
    "evidence": "Reference",
    "topic": "Rigging and format references from production notes",
    "note": "Try an alternate body on a copy and verify elbow bends, bind pose and preserved face targets after export.",
    "source": "research.md"
  },
  {
    "url": "https://www.tripo3d.ai/product-doc/studio/mcp/mcp-guide",
    "title": "Tripo Studio MCP guide",
    "evidence": "Reference",
    "topic": "Rigging and format references from production notes",
    "note": "Check the specific operation, account and cost before using a generation service. Keep the accepted mesh intact.",
    "source": "research.md"
  },
  {
    "url": "https://sorceress.games/pages/3d-studio",
    "title": "Sorceress 3D Studio joint placement and twist controls",
    "evidence": "Reference",
    "topic": "Rigging and format references from production notes",
    "note": "Check joint placement and twist helpers at half reach, then inspect the actual skinned outline in profile.",
    "source": "research.md"
  },
  {
    "url": "https://bunraku-live2d.github.io/",
    "title": "Bunraku learned mesh deformation research",
    "evidence": "Reference",
    "topic": "Rigging and format references from production notes",
    "note": "Compare a deformation learned from examples with a held-out yaw and blink.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/SparcAI-Inc/Bunraku",
    "title": "Bunraku project repository",
    "evidence": "Reference",
    "topic": "Rigging and format references from production notes",
    "note": "Record the revision and input license before attempting a learned deformation experiment.",
    "source": "research.md"
  },
  {
    "url": "https://codewayco.github.io/inkinesis-webpage/#limitations",
    "title": "Inkinesis part ownership and reported limitations",
    "evidence": "Reference",
    "topic": "Rigging and format references from production notes",
    "note": "Inspect limitations on part ownership when several pieces share one drawing.",
    "source": "research.md"
  },
  {
    "url": "https://docs.live2d.com/en/cubism-editor-manual/face-auto-edit/",
    "title": "Cubism semi-automatic facial motion",
    "evidence": "Reference",
    "topic": "Rigging and format references from production notes",
    "note": "Check the lash curve at full contact and the quarter-closed lid after automating facial keys.",
    "source": "research.md"
  },
  {
    "url": "https://docs.live2d.com/en/cubism-editor-manual/apply-3d-rotation-expression/",
    "title": "Cubism 3D rotation expressions",
    "evidence": "Reference",
    "topic": "Rigging and format references from production notes",
    "note": "Compare the far eye contour and brow placement on both diagonal head turns.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/HKUDS/CLI-Anything/blob/main/live2d/agent-harness/cli_anything/live2d/skills/SKILL.md",
    "title": "CLI-Anything Live2D authoring skill",
    "evidence": "Reference",
    "topic": "Rigging and format references from production notes",
    "note": "Trace what the command-line tool can author versus what requires the editor or runtime.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/codewayco/Inkinesis/releases/tag/avatars-v2",
    "title": "Inkinesis downloadable avatar examples",
    "evidence": "Reference",
    "topic": "Rigging and format references from production notes",
    "note": "Use a supplied example to distinguish a broken runtime from a problem in a custom puppet.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/Ariakage/live2d-agent-kit/blob/main/SKILL.md",
    "title": "Live2D Agent Kit authoring skill",
    "evidence": "Reference",
    "topic": "Rigging and format references from production notes",
    "note": "Historical authoring workflow. Original URL did not resolve in the current check.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/Ariakage/live2d-agent-kit/blob/main/examples/pink-sakura/verification/gestures-20261022/README.md",
    "title": "Pink Sakura gesture verification examples",
    "evidence": "Reference",
    "topic": "Rigging and format references from production notes",
    "note": "Historical gesture reference. Inspect the midpoint of an elbow raise and the settle. Link unresolved.",
    "source": "research.md"
  },
  {
    "url": "https://docs.live2d.com/en/cubism-editor-tutorials/psd/",
    "title": "Cubism PSD preparation tutorial",
    "evidence": "Reference",
    "topic": "Rigging and format references from production notes",
    "note": "Lock the original canvas registration before exporting painted parts.",
    "source": "research.md"
  },
  {
    "url": "https://docs.live2d.com/en/cubism-editor-manual/divide-the-material/",
    "title": "Cubism artwork separation",
    "evidence": "Reference",
    "topic": "Rigging and format references from production notes",
    "note": "Leave real underpaint beneath brows, fringe, sleeves and the moving jaw.",
    "source": "research.md"
  },
  {
    "url": "https://docs.live2d.com/en/cubism-editor-manual/draworder/",
    "title": "Cubism draw order and occlusion",
    "evidence": "Reference",
    "topic": "Rigging and format references from production notes",
    "note": "Review how iris, lashes and hair change visibility across a turn.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/DenchiSoft/VTubeStudio/wiki/Lipsync",
    "title": "VTube Studio lip sync",
    "evidence": "Reference",
    "topic": "Rigging and format references from production notes",
    "note": "Compare phoneme timing with onset, seal, rounding and cheek recovery on the same voice line.",
    "source": "research.md"
  },
  {
    "url": "https://www.live2d.com/en/learn/sample/",
    "title": "Live2D official sample models",
    "evidence": "Reference",
    "topic": "Rigging and format references from production notes",
    "note": "Check sample terms and use the model to isolate physics and export problems.",
    "source": "research.md"
  },
  {
    "url": "https://docs.live2d.com/en/cubism-editor-manual/psd-import/",
    "title": "Cubism PSD import",
    "evidence": "Reference",
    "topic": "Rigging and format references from production notes",
    "note": "Reimport a single corrected plate and verify its pivot, masks and dimensions.",
    "source": "research.md"
  },
  {
    "url": "https://potrace.sourceforge.net/",
    "title": "Potrace",
    "evidence": "Reference",
    "topic": "Rigging and format references from production notes",
    "note": "Trace a silhouette mask and simplify only after checking the smallest visible gaps.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/Inochi2D/mint",
    "title": "MINT · historical address",
    "evidence": "Reference",
    "topic": "Rigging and format references from production notes",
    "note": "Unresolved historical converter address. See the separate MINT project below.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/vrm-c/vrm-specification/tree/master/specification/VRMC_vrm-1.0",
    "title": "VRM 1.0",
    "evidence": "Reference",
    "topic": "Additional format checks",
    "note": "Humanoid node assignments, presets, custom expressions and overrides.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/vrm-c/vrm-specification/tree/master/specification/VRMC_materials_mtoon-1.0",
    "title": "MToon 1.0",
    "evidence": "Reference",
    "topic": "Additional format checks",
    "note": "Compare the renderer with authored shade, rim and outline behavior.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/vrm-c/vrm-specification/tree/master/specification/VRMC_springBone-1.0",
    "title": "Spring bones",
    "evidence": "Reference",
    "topic": "Additional format checks",
    "note": "Check secondary joints, gravity, colliders and solver ownership.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/InsanityLabs/MINT_Moc3_INochi_Translator",
    "title": "MINT · InsanityLabs",
    "evidence": "Reference",
    "topic": "Additional format checks",
    "note": "Alternative converter reference for permitted source rigs. Verify deformation and masks on the resulting model.",
    "source": "research.md"
  },
  {
    "url": "https://github.com/vrm-c/vrm-specification/blob/master/specification/VRMC_vrm_animation-1.0/README.md",
    "title": "VRMA 1.0 · expression and gaze mapping",
    "evidence": "Reference",
    "topic": "Additional format checks",
    "note": "Inspect the translation X component for expression weights and the local rotation of the lookAt node for eye direction.",
    "source": "research.md"
  },
  {
    "url": "https://www.youtube.com/shorts/cKTUsR5QINQ",
    "title": "Rize · head angles with blendshapes",
    "evidence": "Guide",
    "topic": "Head turns and attachment points",
    "note": "Hold a turn. Add one expression corrective at a time. Does the cheek or the whole face move?",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=uiC51UM6MWE",
    "title": "0x4682B4 · wide angles and axis changes",
    "evidence": "Guide",
    "topic": "Head turns and attachment points",
    "note": "Pick a seam between angular regions. Inspect both sides and the intermediate silhouette.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=FGzjsct2UPw",
    "title": "Corina VI · Head-Kun, part 3",
    "evidence": "Guide",
    "topic": "Head turns and attachment points",
    "note": "Sketch the centerline, jaw hinge and socket heights before moving any hair.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=hr1x90fV00Y",
    "title": "VTuber Wiki · 3D Expression",
    "evidence": "Guide",
    "topic": "Head turns and attachment points",
    "note": "Isolate one rotation deformer from the drawn correction that follows it.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=QSeWeyoZ6AM",
    "title": "Enma Akatsuki · 3D object",
    "evidence": "Guide",
    "topic": "Head turns and attachment points",
    "note": "Give a collar a back edge and a front edge. Turn its occupant independently.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=ncEF_eSxnH8",
    "title": "lovmura · nose turn",
    "evidence": "Guide",
    "topic": "Head turns and attachment points",
    "note": "Test a changing nose silhouette with a reveal mask. Inspect a half-exposed frame.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=-mLVKeRwuZk",
    "title": "Merely.wufeii · 180° head turn",
    "evidence": "Guide",
    "topic": "Head turns and attachment points",
    "note": "Track when the far eye changes shape, slips behind a mask and disappears.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=86ynW5OZQYc&t=312s",
    "title": "PiPu · pivot",
    "evidence": "Sample",
    "topic": "Head turns and attachment points",
    "note": "Separate the projected turn from feature corrections. Leave expression controls usable at both extremes.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=86ynW5OZQYc&t=1000s",
    "title": "PiPu · correction",
    "evidence": "Sample",
    "topic": "Head turns and attachment points",
    "note": "Separate the projected turn from feature corrections. Leave expression controls usable at both extremes.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=86ynW5OZQYc&t=2083s",
    "title": "PiPu · eyes",
    "evidence": "Sample",
    "topic": "Head turns and attachment points",
    "note": "Separate the projected turn from feature corrections. Leave expression controls usable at both extremes.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=86ynW5OZQYc&t=2963s",
    "title": "PiPu · mouth",
    "evidence": "Sample",
    "topic": "Head turns and attachment points",
    "note": "Separate the projected turn from feature corrections. Leave expression controls usable at both extremes.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=JlhhTFqXtYw",
    "title": "TimeTheTea · 3D guide for head angles",
    "evidence": "Guide",
    "topic": "Head turns and attachment points",
    "note": "Render fixed-camera views, then compare the guide to a drawn jaw and correct differences.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=LtB0ncmw3tc",
    "title": "Live2D · Angle X and Y",
    "evidence": "Guide",
    "topic": "Head turns and attachment points",
    "note": "Compare the four diagonals with their neighboring cardinal views.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=VOa4_Si2Ces",
    "title": "Live2D JUKU · side profile",
    "evidence": "Guide",
    "topic": "Head turns and attachment points",
    "note": "Decide where a separately painted contour deserves its own key.",
    "source": "watch.md"
  },
  {
    "url": "https://juku.live2dcs.jp/course/course-26/",
    "title": "course",
    "evidence": "Guide",
    "topic": "Head turns and attachment points",
    "note": "Decide where a separately painted contour deserves its own key.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/shorts/020nkK22X00",
    "title": "XiaoJing · comparing two rigs",
    "evidence": "Sample",
    "topic": "Head turns and attachment points",
    "note": "Review still, turn, stop and return. Look separately at the skull and the delayed locks. Price is incidental.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/shorts/PH57tIQBVbo",
    "title": "Mops · blendshape study",
    "evidence": "Sample",
    "topic": "Head turns and attachment points",
    "note": "Check if the eyes and bang parting keep comparable spacing through the turn.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/shorts/jRXz1dVzqzk",
    "title": "Yanase Roto · face XYZ",
    "evidence": "Sample",
    "topic": "Head turns and attachment points",
    "note": "Inspect a hair-free head. Distinguish visible rear volume from evidence of how a model was built.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=MSxTaWvwseQ&t=95s",
    "title": "Nonon · curved eye warp",
    "evidence": "Guide",
    "topic": "Head turns and attachment points",
    "note": "Put gaze under the socket transform. Move the pupil into all four corners while the eyelid stays anchored.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=mkMNb9oi2lQ&t=555s",
    "title": "Aludiana · hair physics",
    "evidence": "Sample",
    "topic": "Dynamics",
    "note": "Watch the editor and model together. Assign the first pendulum to the mass and the next to its tip.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=YJah3mPLwHM",
    "title": "Cutie Dragon · one-layer tail",
    "evidence": "Guide",
    "topic": "Dynamics",
    "note": "Compare a continuous length-weighted warp to disconnected segments.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=pWBYPmCg6SM",
    "title": "Himono · angle compensation",
    "evidence": "Guide",
    "topic": "Dynamics",
    "note": "Hold a roll long enough to separate gravity bias from transient inertia.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=3kU8iqMt1KM",
    "title": "Himono · range and hand tracking",
    "evidence": "Guide",
    "topic": "Dynamics",
    "note": "Inspect how the wrist passes through intermediate shapes as the elbow changes side.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=OWJuvQfGsyA",
    "title": "Hakoniwa · Anime2.5DRig",
    "evidence": "Guide",
    "topic": "From one illustration to parts",
    "note": "Compare a browser close-up with an editable puppet. Check which controls you can carry out of the demo.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=NCQkH7jwGlE&t=218s",
    "title": "Zasuko · V2 parts",
    "evidence": "Sample",
    "topic": "From one illustration to parts",
    "note": "Compare the blank face, eye pieces and hair. Return at 8:13 for restyling, 10:54 and 11:57 for environment lighting, 14:01, 15:09 and 15:26 for gesture and mood selection.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=NCQkH7jwGlE&t=338s",
    "title": "hidden art",
    "evidence": "Sample",
    "topic": "From one illustration to parts",
    "note": "Compare the blank face, eye pieces and hair. Return at 8:13 for restyling, 10:54 and 11:57 for environment lighting, 14:01, 15:09 and 15:26 for gesture and mood selection.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=NCQkH7jwGlE&t=396s",
    "title": "alpha",
    "evidence": "Sample",
    "topic": "From one illustration to parts",
    "note": "Compare the blank face, eye pieces and hair. Return at 8:13 for restyling, 10:54 and 11:57 for environment lighting, 14:01, 15:09 and 15:26 for gesture and mood selection.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=NCQkH7jwGlE&t=457s",
    "title": "prop swap",
    "evidence": "Sample",
    "topic": "From one illustration to parts",
    "note": "Compare the blank face, eye pieces and hair. Return at 8:13 for restyling, 10:54 and 11:57 for environment lighting, 14:01, 15:09 and 15:26 for gesture and mood selection.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=NCQkH7jwGlE&t=493s",
    "title": "8:13",
    "evidence": "Sample",
    "topic": "From one illustration to parts",
    "note": "Compare the blank face, eye pieces and hair. Return at 8:13 for restyling, 10:54 and 11:57 for environment lighting, 14:01, 15:09 and 15:26 for gesture and mood selection.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=NCQkH7jwGlE&t=654s",
    "title": "10:54",
    "evidence": "Sample",
    "topic": "From one illustration to parts",
    "note": "Compare the blank face, eye pieces and hair. Return at 8:13 for restyling, 10:54 and 11:57 for environment lighting, 14:01, 15:09 and 15:26 for gesture and mood selection.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=NCQkH7jwGlE&t=717s",
    "title": "11:57",
    "evidence": "Sample",
    "topic": "From one illustration to parts",
    "note": "Compare the blank face, eye pieces and hair. Return at 8:13 for restyling, 10:54 and 11:57 for environment lighting, 14:01, 15:09 and 15:26 for gesture and mood selection.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=NCQkH7jwGlE&t=841s",
    "title": "14:01",
    "evidence": "Sample",
    "topic": "From one illustration to parts",
    "note": "Compare the blank face, eye pieces and hair. Return at 8:13 for restyling, 10:54 and 11:57 for environment lighting, 14:01, 15:09 and 15:26 for gesture and mood selection.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=NCQkH7jwGlE&t=909s",
    "title": "15:09",
    "evidence": "Sample",
    "topic": "From one illustration to parts",
    "note": "Compare the blank face, eye pieces and hair. Return at 8:13 for restyling, 10:54 and 11:57 for environment lighting, 14:01, 15:09 and 15:26 for gesture and mood selection.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=NCQkH7jwGlE&t=926s",
    "title": "15:26",
    "evidence": "Sample",
    "topic": "From one illustration to parts",
    "note": "Compare the blank face, eye pieces and hair. Return at 8:13 for restyling, 10:54 and 11:57 for environment lighting, 14:01, 15:09 and 15:26 for gesture and mood selection.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=QXf5QEGLank",
    "title": "Semi Gadget · Nano Banana and a custom player",
    "evidence": "Guide",
    "topic": "From one illustration to parts",
    "note": "Compare the starting flat head with a corrected turn. Measure movement relative to the body.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=O_VeCvT7vyI&t=205s",
    "title": "Amane Itose · rebuild",
    "evidence": "Guide",
    "topic": "From one illustration to parts",
    "note": "Test a single iris rebound on reopening. Keep the lash on its contact curve.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=O_VeCvT7vyI&t=323s",
    "title": "PiPu · eyes",
    "evidence": "Guide",
    "topic": "From one illustration to parts",
    "note": "Test a single iris rebound on reopening. Keep the lash on its contact curve.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=O_VeCvT7vyI&t=601s",
    "title": "reopen",
    "evidence": "Guide",
    "topic": "From one illustration to parts",
    "note": "Test a single iris rebound on reopening. Keep the lash on its contact curve.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=t1eE6dCualI&t=319s",
    "title": "Zundamon · 14-part experiment",
    "evidence": "Guide",
    "topic": "From one illustration to parts",
    "note": "Reassemble and compare position and scale before meshing the split.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=t1eE6dCualI&t=425s",
    "title": "alignment",
    "evidence": "Guide",
    "topic": "From one illustration to parts",
    "note": "Reassemble and compare position and scale before meshing the split.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=1g9xwnGZ9iE&t=305s",
    "title": "Zundamon · PSD2Live follow-up",
    "evidence": "Guide",
    "topic": "From one illustration to parts",
    "note": "Compare generated closure to a dedicated closed lid. Test both eyes at reduced frame rate.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=1g9xwnGZ9iE&t=444s",
    "title": "driving",
    "evidence": "Guide",
    "topic": "From one illustration to parts",
    "note": "Compare generated closure to a dedicated closed lid. Test both eyes at reduced frame rate.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=Gv81Z1sLQIM",
    "title": "Naoya Shirai · WebGL",
    "evidence": "Guide",
    "topic": "From one illustration to parts",
    "note": "Trace a displaced layer back to its crop and registration transform.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=0F_KqpMkTc8&t=13s",
    "title": "Mara in Time · browser models",
    "evidence": "Guide",
    "topic": "From one illustration to parts",
    "note": "Listen to the vowels and watch whether the jaw changes with them.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=bBBEM_TFpAM&t=220s",
    "title": "One The Lab · Ming and ComfyUI",
    "evidence": "Guide",
    "topic": "From one illustration to parts",
    "note": "Compare the hidden edges of the same shoulder from two splitting methods.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=X5MWnUeMX2A",
    "title": "Codenimation · VRoid to Rigify",
    "evidence": "Guide",
    "topic": "Full 3D and export",
    "note": "Register the posed neck and clavicles in front and side views. Inspect weight transfer.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=8OJ4fAsAS9E&t=42s",
    "title": "Lida · finishing a VRM",
    "evidence": "Guide",
    "topic": "Full 3D and export",
    "note": "Compare texture seams, shadows and expression bindings after export.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=8OJ4fAsAS9E&t=291s",
    "title": "motion test",
    "evidence": "Guide",
    "topic": "Full 3D and export",
    "note": "Compare texture seams, shadows and expression bindings after export.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=MYaCGTRYzbk&t=406s",
    "title": "Artsa · Charakuru",
    "evidence": "Guide",
    "topic": "Full 3D and export",
    "note": "Inspect crown, back, underarms and shoes on an orbit.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=llDkPyFwTiE",
    "title": "Stefan · artwork through Blender to VRChat",
    "evidence": "Guide",
    "topic": "Full 3D and export",
    "note": "Identify the steps specific to the destination application. Repeat the import check in your intended viewer.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=OSDL-AkIRME&t=3s",
    "title": "Neuro · Event of the Century",
    "evidence": "Performance",
    "topic": "Acting, interviews and finished cuts",
    "note": "Pick five neutral holds and measure how much the silhouette moves between words.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=LBEtS-sXqgY",
    "title": "Neuro · 3D debut",
    "evidence": "Performance",
    "topic": "Acting, interviews and finished cuts",
    "note": "Compare whole-body spatial blocking with a desk interview.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=B1g4_w0ytzk",
    "title": "Just Rayen · interview",
    "evidence": "Performance",
    "topic": "Acting, interviews and finished cuts",
    "note": "Mark the delay between a question, a look and a comeback.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=D72tJzO2Ax0",
    "title": "Just Rayen · building a cast",
    "evidence": "Lead",
    "topic": "Acting, interviews and finished cuts",
    "note": "Map who owns each interruption and which character reacts.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=R3lY27n3CWg&t=664s",
    "title": "Just Rayen · donations",
    "evidence": "Performance",
    "topic": "Acting, interviews and finished cuts",
    "note": "Give the listener a small reaction before the counteroffer.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=P_ig2YFwivU",
    "title": "Just Rayen · two AIs",
    "evidence": "Performance",
    "topic": "Acting, interviews and finished cuts",
    "note": "Keep a third participant's eyeline consistent when the other two take over.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=9gv8LBeJtlI",
    "title": "Jarods Journey · Emi integrations",
    "evidence": "Lead",
    "topic": "Acting, interviews and finished cuts",
    "note": "Separate the developer's explanation from the avatar's visible response.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=g5nP81A4M-I",
    "title": "Neuro Archiver · September return",
    "evidence": "Lead",
    "topic": "Acting, interviews and finished cuts",
    "note": "Mark natural breath groups before laying down phrase accents.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=nXCYtVUc1Oc",
    "title": "Neuro · concert conversation",
    "evidence": "Performance",
    "topic": "Acting, interviews and finished cuts",
    "note": "Compare a specific memory with an offhand joke. Adjust tempo between them.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=5vZ7xwdFKYY",
    "title": "Neuro Archiver · Whispers from the Star",
    "evidence": "Lead",
    "topic": "Acting, interviews and finished cuts",
    "note": "Keep game dialogue, avatar replies and the interviewer's retelling separate.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=qSGjTsOYVEE",
    "title": "December group conversation",
    "evidence": "Performance",
    "topic": "Acting, interviews and finished cuts",
    "note": "Map attention across more than two participants.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=pNEK1wtLtoI",
    "title": "December 2025 subathon",
    "evidence": "Performance",
    "topic": "Acting, interviews and finished cuts",
    "note": "Check how long a gaze holds after someone asks for eye contact.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=4tZA3jy-aK8",
    "title": "December 26 archive",
    "evidence": "Performance",
    "topic": "Acting, interviews and finished cuts",
    "note": "Time a quiet stretch before a topic change.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=mKEuvcbL9G8",
    "title": "Hikari and Riko · Bluetooth",
    "evidence": "Output",
    "topic": "Acting, interviews and finished cuts",
    "note": "Follow the frog across cuts and watch who notices the prop first.",
    "source": "watch.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=_FBCKQ4k6qQ",
    "title": "Real Talk · off stream",
    "evidence": "Output",
    "topic": "Acting, interviews and finished cuts",
    "note": "Listen for the change of pace in longer answers. The later hybrid experiment is separate from this release.",
    "source": "watch.md"
  },
  {
    "url": "https://www.twitch.tv/justrayen_ch/clip/VainAltruisticCaribouCoolStoryBro-pMJaoiviF0CT8Or2",
    "title": "Just Rayen · clip 1",
    "evidence": "Performance",
    "topic": "Acting, interviews and finished cuts",
    "note": "Mark the first visible reaction before the guest finishes.",
    "source": "watch.md"
  },
  {
    "url": "https://www.twitch.tv/justrayen_ch/clip/InspiringImpossibleParrotBIRB-TMzyROz85onkgnD3",
    "title": "Just Rayen · clip 2",
    "evidence": "Performance",
    "topic": "Acting, interviews and finished cuts",
    "note": "Watch the eye line when two speakers overlap.",
    "source": "watch.md"
  },
  {
    "url": "https://x.com/sayhi2ai_jp/status/2131667717275193793",
    "title": "Nemu Studio",
    "evidence": "Lead",
    "topic": "Acting, interviews and finished cuts",
    "note": "Trace which parts are drawn by the player and which are in the rig.",
    "source": "watch.md"
  },
  {
    "url": "https://x.com/hajimetwi3/status/2131531270819844483",
    "title": "Earlier 3D discussion",
    "evidence": "Lead",
    "topic": "Acting, interviews and finished cuts",
    "note": "Retained for provenance. Recheck the original media before drawing conclusions.",
    "source": "watch.md"
  },
  {
    "url": "https://help.openai.com/en/articles/11084440-images-in-chatgpt",
    "title": "ChatGPT Images",
    "evidence": "Reference",
    "topic": "Choose one route for the artwork",
    "note": "Check current editing support before planning separate plates.",
    "source": "generation.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=OSDL-AkIRME&t=7s",
    "title": "Neuro · seven seconds",
    "evidence": "Performance",
    "topic": "The Neuro experiments in order",
    "note": "Study the timing at this cut and map it to visible changes in gaze and posture.",
    "source": "sources.md"
  },
  {
    "url": "https://www.youtube.com/watch?v=OSDL-AkIRME&t=112s",
    "title": "Neuro · 112 seconds",
    "evidence": "Performance",
    "topic": "The Neuro experiments in order",
    "note": "Study the timing at this cut and map it to visible changes in gaze and posture.",
    "source": "sources.md"
  },
  {
    "url": "https://github.com/KoljaB/Toonify",
    "title": "Toonify",
    "evidence": "Field note",
    "topic": "Tools we actually exercised",
    "note": "First split and authoring. The Hikari experiments used Toonify and the See-through family, plus PSD2Live authoring and Cubism Core previews. Keep an editable source and a separately verified runtime export. Test the correct file with the bridge checklist. A valid manifest alone cannot drive the character.",
    "source": "workshop.md"
  },
  {
    "url": "https://github.com/shitagaki-lab/see-through",
    "title": "See-through",
    "evidence": "Field note",
    "topic": "Tools we actually exercised",
    "note": "First split and authoring. The Hikari experiments used Toonify and the See-through family, plus PSD2Live authoring and Cubism Core previews. Keep an editable source and a separately verified runtime export. Test the correct file with the bridge checklist. A valid manifest alone cannot drive the character.",
    "source": "workshop.md"
  },
  {
    "url": "https://github.com/tsunehimatoi/psd2live",
    "title": "PSD2Live",
    "evidence": "Field note",
    "topic": "Tools we actually exercised",
    "note": "First split and authoring. The Hikari experiments used Toonify and the See-through family, plus PSD2Live authoring and Cubism Core previews. Keep an editable source and a separately verified runtime export. Test the correct file with the bridge checklist. A valid manifest alone cannot drive the character.",
    "source": "workshop.md"
  },
  {
    "url": "https://github.com/codewayco/Inkinesis",
    "title": "Inkinesis",
    "evidence": "Field note",
    "topic": "Tools we actually exercised",
    "note": "Controlled replays. Inkinesis's Neon Skater example loaded with 30 meshes and accepted ±45 inputs. The visible turn was modest. Pink Sakura had 32 meshes and independent closures. Inspect its painted sleeve and hand alternatives. These were sample playback tests.",
    "source": "workshop.md"
  },
  {
    "url": "https://github.com/Ariakage/live2d-agent-kit",
    "title": "Pink Sakura",
    "evidence": "Field note",
    "topic": "Tools we actually exercised",
    "note": "Controlled replays. Inkinesis's Neon Skater example loaded with 30 meshes and accepted ±45 inputs. The visible turn was modest. Pink Sakura had 32 meshes and independent closures. Inspect its painted sleeve and hand alternatives. These were sample playback tests.",
    "source": "workshop.md"
  },
  {
    "url": "https://github.com/Wzhang3912/image2live2d",
    "title": "image2live2d",
    "evidence": "Field note",
    "topic": "Tools we actually exercised",
    "note": "Same PSD test. image2live2d at revision 714e7cc took the 41-layer Hikari PSD to 48 parts and 35 controls. Its internal sweep passed. The CLI produced INP, an authoring file and a JSON-only runtime bundle. Supplying the native writer separately produced a Core-readable model. We observed doubled open eyelid lines and a mouth open at rest. Stop automatic blinking before testing manual closure. Editor reopening remained unverified.",
    "source": "workshop.md"
  },
  {
    "url": "https://github.com/leozanee/kinetic2d-skill/blob/main/skills/kinetic2d-creator/scripts/build_morph.py",
    "title": "Kinetic2D flow routines",
    "evidence": "Field note",
    "topic": "Tools we actually exercised",
    "note": "Calibration helpers. Studio 09 used locally isolated Kinetic2D flow routines and AutoRig lattice checks. Catchlight's fitting approach informed an independent, bounded SciPy fit. No Catchlight weights or third-party source are included in the release.",
    "source": "workshop.md"
  },
  {
    "url": "https://github.com/InariNGT-Ofiicial/Live2D-AutoRig/blob/main/fit_grid.py",
    "title": "AutoRig lattice checks",
    "evidence": "Field note",
    "topic": "Tools we actually exercised",
    "note": "Calibration helpers. Studio 09 used locally isolated Kinetic2D flow routines and AutoRig lattice checks. Catchlight's fitting approach informed an independent, bounded SciPy fit. No Catchlight weights or third-party source are included in the release.",
    "source": "workshop.md"
  },
  {
    "url": "https://github.com/hyperlogue/catchlight/blob/main/crates/catchlight-auto-rig/src/rig/head_fit.rs",
    "title": "Catchlight's fitting approach",
    "evidence": "Field note",
    "topic": "Tools we actually exercised",
    "note": "Calibration helpers. Studio 09 used locally isolated Kinetic2D flow routines and AutoRig lattice checks. Catchlight's fitting approach informed an independent, bounded SciPy fit. No Catchlight weights or third-party source are included in the release.",
    "source": "workshop.md"
  },
  {
    "url": "https://github.com/haskaomni/koma-rig",
    "title": "koma-rig",
    "evidence": "Reference",
    "topic": "Ten layer-splitting and playback projects",
    "note": "05b0d1e · Save visible anchor handles. Extend neck coverage under the jaw while keeping neck pixels out of the head layer.",
    "source": "workshop.md"
  },
  {
    "url": "https://github.com/Misakago/langcore-live2d-studio",
    "title": "LangCore",
    "evidence": "Reference",
    "topic": "Ten layer-splitting and playback projects",
    "note": "d1c1fd6 · Compare canvas-locked part prompts with hardcoded crop boxes. Test the face input mapping with one eyebrow at a time.",
    "source": "workshop.md"
  },
  {
    "url": "https://github.com/pengx17/live2d-forge",
    "title": "live2d-forge",
    "evidence": "Reference",
    "topic": "Ten layer-splitting and playback projects",
    "note": "382ca09 · Use depth, normals, segmentation and clay views to plan detail crops. Deliberately misalign one wrist to verify the automated check detects it.",
    "source": "workshop.md"
  },
  {
    "url": "https://github.com/Return7-T/nano-live2d-studio",
    "title": "nano-live2d-studio",
    "evidence": "Reference",
    "topic": "Ten layer-splitting and playback projects",
    "note": "f948ae4 · Test stencil containment, rounded O/U targets and one tracked input feeding several viewers.",
    "source": "workshop.md"
  },
  {
    "url": "https://github.com/sayaka-aiart/Live2D-Parts-Splitter",
    "title": "Parts Splitter",
    "evidence": "Reference",
    "topic": "Ten layer-splitting and playback projects",
    "note": "5d08d0f · Plan crops and overlaps before generating. Solve cardinal views first and constrain diagonals with neighbors. Reassemble with caps and cuffs separately hidden.",
    "source": "workshop.md"
  },
  {
    "url": "https://github.com/livliv-dev/player",
    "title": "LivLiv player",
    "evidence": "Reference",
    "topic": "Ten layer-splitting and playback projects",
    "note": "c871d1d · Compare shared weight fields, strand roots, Verlet chains and a short hold between mouth swaps. Keep interchange format separate from authoring.",
    "source": "workshop.md"
  },
  {
    "url": "https://github.com/fanhhh1103/nano-banana-3-live2d-rig",
    "title": "nano-banana-3-live2d-rig",
    "evidence": "Reference",
    "topic": "Ten layer-splitting and playback projects",
    "note": "19dd886 · Difference registered feature art against a blank face. Fit a quadratic lid arch and inspect the color-key edge.",
    "source": "workshop.md"
  },
  {
    "url": "https://github.com/kumi0708/Live2D-like",
    "title": "Live2D-like",
    "evidence": "Reference",
    "topic": "Ten layer-splitting and playback projects",
    "note": "7d49c57 · Search scale, rotation and translation with masked correlation, refine robust error, then fit the face from landmarks. Compare tail motion relative to the root.",
    "source": "workshop.md"
  },
  {
    "url": "https://github.com/lobehub/lobehub-live2d-studio",
    "title": "LobeHub",
    "evidence": "Reference",
    "topic": "Ten layer-splitting and playback projects",
    "note": "2647797 · Return feature close-ups to canvas space, match skin and leave one fully covering surface across seams. Try parent-coupled spring substeps.",
    "source": "workshop.md"
  },
  {
    "url": "https://github.com/VITASID57/nanobanana3-live2d-playground",
    "title": "Playground",
    "evidence": "Reference",
    "topic": "Ten layer-splitting and playback projects",
    "note": "db88bf6 · Try a one-sided braid restraint, a graded neck influence and different travel for the two lips.",
    "source": "workshop.md"
  },
  {
    "url": "https://github.com/QwenLM/Qwen-Image-Layered",
    "title": "Qwen Image Layered",
    "evidence": "Field note",
    "topic": "Other routes and open experiments",
    "note": "Artwork. Compare Qwen Image Layered, Qwen Image Edit, Ming and ComfyUI See-through on the same cropped elbow, closed eye and occluded forehead. Use the generation procedure. Run a small crop before committing a batch locally or in Colab. Preserve input hashes, masks, canvas origin, costs and rejected candidates. SVG or Potrace can help with clean graphic marks and solid masks. Keep soft shaded locks and lace in registered raster layers. Test VRM material edits in UV space on a duplicate.",
    "source": "workshop.md"
  },
  {
    "url": "https://huggingface.co/Qwen/Qwen-Image-Edit-2511",
    "title": "Qwen Image Edit",
    "evidence": "Field note",
    "topic": "Other routes and open experiments",
    "note": "Artwork. Compare Qwen Image Layered, Qwen Image Edit, Ming and ComfyUI See-through on the same cropped elbow, closed eye and occluded forehead. Use the generation procedure. Run a small crop before committing a batch locally or in Colab. Preserve input hashes, masks, canvas origin, costs and rejected candidates. SVG or Potrace can help with clean graphic marks and solid masks. Keep soft shaded locks and lace in registered raster layers. Test VRM material edits in UV space on a duplicate.",
    "source": "workshop.md"
  },
  {
    "url": "https://huggingface.co/inclusionAI/Ming-Image-0.2-Design-Layer",
    "title": "Ming",
    "evidence": "Field note",
    "topic": "Other routes and open experiments",
    "note": "Artwork. Compare Qwen Image Layered, Qwen Image Edit, Ming and ComfyUI See-through on the same cropped elbow, closed eye and occluded forehead. Use the generation procedure. Run a small crop before committing a batch locally or in Colab. Preserve input hashes, masks, canvas origin, costs and rejected candidates. SVG or Potrace can help with clean graphic marks and solid masks. Keep soft shaded locks and lace in registered raster layers. Test VRM material edits in UV space on a duplicate.",
    "source": "workshop.md"
  },
  {
    "url": "https://github.com/jtydhr88/ComfyUI-See-through",
    "title": "ComfyUI See-through",
    "evidence": "Field note",
    "topic": "Other routes and open experiments",
    "note": "Artwork. Compare Qwen Image Layered, Qwen Image Edit, Ming and ComfyUI See-through on the same cropped elbow, closed eye and occluded forehead. Use the generation procedure. Run a small crop before committing a batch locally or in Colab. Preserve input hashes, masks, canvas origin, costs and rejected candidates. SVG or Potrace can help with clean graphic marks and solid masks. Keep soft shaded locks and lace in registered raster layers. Test VRM material edits in UV space on a duplicate.",
    "source": "workshop.md"
  },
  {
    "url": "https://github.com/howlrs/camera-to-vtuber/blob/main/src/avatar/TextureOps.ts",
    "title": "VRM material edits",
    "evidence": "Field note",
    "topic": "Other routes and open experiments",
    "note": "Artwork. Compare Qwen Image Layered, Qwen Image Edit, Ming and ComfyUI See-through on the same cropped elbow, closed eye and occluded forehead. Use the generation procedure. Run a small crop before committing a batch locally or in Colab. Preserve input hashes, masks, canvas origin, costs and rejected candidates. SVG or Potrace can help with clean graphic marks and solid masks. Keep soft shaded locks and lace in registered raster layers. Test VRM material edits in UV space on a duplicate.",
    "source": "workshop.md"
  },
  {
    "url": "https://arxiv.org/html/2607.27348v1",
    "title": "Bunraku",
    "evidence": "Field note",
    "topic": "Other routes and open experiments",
    "note": "Automated rigging. Bunraku is a useful learned-deformation reference. Evaluate predicted keys, missing artwork and player compatibility separately. We could not establish an exact project under the remembered name Still2Rig. The similarly named image-to-live2d, GBSOSS nano-live2d, live2d-from-art and CLI-Anything are separate leads. Verify actual outputs and licenses before adopting a tool.",
    "source": "workshop.md"
  },
  {
    "url": "https://github.com/lvhaojie456/image-to-live2d",
    "title": "image-to-live2d",
    "evidence": "Field note",
    "topic": "Other routes and open experiments",
    "note": "Automated rigging. Bunraku is a useful learned-deformation reference. Evaluate predicted keys, missing artwork and player compatibility separately. We could not establish an exact project under the remembered name Still2Rig. The similarly named image-to-live2d, GBSOSS nano-live2d, live2d-from-art and CLI-Anything are separate leads. Verify actual outputs and licenses before adopting a tool.",
    "source": "workshop.md"
  },
  {
    "url": "https://github.com/GBSOSS/nano-live2d",
    "title": "GBSOSS nano-live2d",
    "evidence": "Field note",
    "topic": "Other routes and open experiments",
    "note": "Automated rigging. Bunraku is a useful learned-deformation reference. Evaluate predicted keys, missing artwork and player compatibility separately. We could not establish an exact project under the remembered name Still2Rig. The similarly named image-to-live2d, GBSOSS nano-live2d, live2d-from-art and CLI-Anything are separate leads. Verify actual outputs and licenses before adopting a tool.",
    "source": "workshop.md"
  },
  {
    "url": "https://github.com/fifteen42/live2d-from-art",
    "title": "live2d-from-art",
    "evidence": "Field note",
    "topic": "Other routes and open experiments",
    "note": "Automated rigging. Bunraku is a useful learned-deformation reference. Evaluate predicted keys, missing artwork and player compatibility separately. We could not establish an exact project under the remembered name Still2Rig. The similarly named image-to-live2d, GBSOSS nano-live2d, live2d-from-art and CLI-Anything are separate leads. Verify actual outputs and licenses before adopting a tool.",
    "source": "workshop.md"
  },
  {
    "url": "https://github.com/HKUDS/CLI-Anything",
    "title": "CLI-Anything",
    "evidence": "Field note",
    "topic": "Other routes and open experiments",
    "note": "Automated rigging. Bunraku is a useful learned-deformation reference. Evaluate predicted keys, missing artwork and player compatibility separately. We could not establish an exact project under the remembered name Still2Rig. The similarly named image-to-live2d, GBSOSS nano-live2d, live2d-from-art and CLI-Anything are separate leads. Verify actual outputs and licenses before adopting a tool.",
    "source": "workshop.md"
  },
  {
    "url": "https://github.com/KurisuMakise004/renderkit",
    "title": "RenderKit",
    "evidence": "Field note",
    "topic": "Other routes and open experiments",
    "note": "Additional geometry checks. Try RenderKit for fixed cameras, Lida's closure study for a common lash curve and motion contact probes at wrists. Try Cubism rotation, Glue and multistage physics on an editable copy. A hidden-side turn needs newly painted coverage, alternate silhouettes and keyed masks. A larger angle limit alone cannot create the missing material.",
    "source": "workshop.md"
  },
  {
    "url": "https://github.com/Lida-V/3DCharaMakeSkills-Lida/blob/main/skills/lida-avatar-workflow/references/en/wink-closure.md",
    "title": "Lida's closure study",
    "evidence": "Field note",
    "topic": "Other routes and open experiments",
    "note": "Additional geometry checks. Try RenderKit for fixed cameras, Lida's closure study for a common lash curve and motion contact probes at wrists. Try Cubism rotation, Glue and multistage physics on an editable copy. A hidden-side turn needs newly painted coverage, alternate silhouettes and keyed masks. A larger angle limit alone cannot create the missing material.",
    "source": "workshop.md"
  },
  {
    "url": "https://github.com/youngstudent2/img2live2d-skill/blob/main/skills/img2live2d/references/14_motion_contacts.md",
    "title": "motion contact probes",
    "evidence": "Field note",
    "topic": "Other routes and open experiments",
    "note": "Additional geometry checks. Try RenderKit for fixed cameras, Lida's closure study for a common lash curve and motion contact probes at wrists. Try Cubism rotation, Glue and multistage physics on an editable copy. A hidden-side turn needs newly painted coverage, alternate silhouettes and keyed masks. A larger angle limit alone cannot create the missing material.",
    "source": "workshop.md"
  },
  {
    "url": "https://docs.live2d.com/en/cubism-editor-manual/apply-3d-rotation-expression-settings/",
    "title": "Cubism rotation",
    "evidence": "Field note",
    "topic": "Other routes and open experiments",
    "note": "Additional geometry checks. Try RenderKit for fixed cameras, Lida's closure study for a common lash curve and motion contact probes at wrists. Try Cubism rotation, Glue and multistage physics on an editable copy. A hidden-side turn needs newly painted coverage, alternate silhouettes and keyed masks. A larger angle limit alone cannot create the missing material.",
    "source": "workshop.md"
  },
  {
    "url": "https://docs.live2d.com/en/cubism-editor-manual/glue/",
    "title": "Glue",
    "evidence": "Field note",
    "topic": "Other routes and open experiments",
    "note": "Additional geometry checks. Try RenderKit for fixed cameras, Lida's closure study for a common lash curve and motion contact probes at wrists. Try Cubism rotation, Glue and multistage physics on an editable copy. A hidden-side turn needs newly painted coverage, alternate silhouettes and keyed masks. A larger angle limit alone cannot create the missing material.",
    "source": "workshop.md"
  },
  {
    "url": "https://docs.live2d.com/en/cubism-editor-manual/physical-operation-setting/",
    "title": "multistage physics",
    "evidence": "Field note",
    "topic": "Other routes and open experiments",
    "note": "Additional geometry checks. Try RenderKit for fixed cameras, Lida's closure study for a common lash curve and motion contact probes at wrists. Try Cubism rotation, Glue and multistage physics on an editable copy. A hidden-side turn needs newly painted coverage, alternate silhouettes and keyed masks. A larger angle limit alone cannot create the missing material.",
    "source": "workshop.md"
  },
  {
    "url": "https://no-lang.com/en/char",
    "title": "NoLang client study",
    "evidence": "Field note",
    "topic": "Other routes and open experiments",
    "note": "Motion selection and direction. Our NoLang client study found a candidate and refinement flow, a compiled layer manifest with baked vertices, UVs, indices and optional strand weights, and an illustrated player combining speech, idle, gaze and overrides. The server's separation prompts and meshing algorithm were outside that evidence. A separate motion resource contained 346 real-avatar cycles at 30 Hz, split into 55 starts, 221 middles, 46 endings and 24 pauses. The illustrated path has its own behavior. We did not distribute those curves.",
    "source": "workshop.md"
  },
  {
    "url": "https://no-lang.com/_next/static/chunks/2b161fvi-4dho.js",
    "title": "separate motion resource",
    "evidence": "Field note",
    "topic": "Other routes and open experiments",
    "note": "Motion selection and direction. Our NoLang client study found a candidate and refinement flow, a compiled layer manifest with baked vertices, UVs, indices and optional strand weights, and an illustrated player combining speech, idle, gaze and overrides. The server's separation prompts and meshing algorithm were outside that evidence. A separate motion resource contained 346 real-avatar cycles at 30 Hz, split into 55 starts, 221 middles, 46 endings and 24 pauses. The illustrated path has its own behavior. We did not distribute those curves.",
    "source": "workshop.md"
  }
];
