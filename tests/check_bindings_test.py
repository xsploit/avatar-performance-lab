"""End-to-end checks on tiny generated GLBs, with no avatar assets required."""

import json
import struct
import subprocess
import sys
import tempfile
import unittest
from pathlib import Path

SCRIPT = Path(__file__).resolve().parents[1] / "skills/anime-avatar-transfer/scripts/check_bindings.py"


def glb(extension, data, implicit=False, **fields):
    """One base vertex and morph, or a time, translation and rotation key."""
    raw = struct.pack("<11f", 0, 0, 0, 0, 0.1, 0, 0, 0, 0, 0, 1)
    doc = dict(
        asset={"version": "2.0"}, extensions={extension: data}, extensionsUsed=[extension],
        buffers=[dict(byteLength=len(raw))], bufferViews=[dict(buffer=0, byteLength=len(raw))],
        accessors=[dict(type=shape, byteOffset=offset, componentType=5126, count=1, bufferView=0)
                   for shape, offset in (("VEC3", 0), ("VEC3", 12), ("SCALAR", 24), ("VEC4", 28))],
        **fields,
    )
    if implicit:
        del doc["accessors"][1]["bufferView"]
    payload = json.dumps(doc).encode()
    payload += b" " * (-len(payload) % 4)
    header = struct.pack("<4sIII4s", b"glTF", 2, 28 + len(payload) + len(raw), len(payload), b"JSON")
    return header + payload + struct.pack("<I4s", len(raw), b"BIN\0") + raw


def channel(node, path="translation", sampler=0):
    return dict(sampler=sampler, target=dict(node=node, path=path))


class CheckBindings(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.model = Path(tmp.name) / "avatar.vrm"
        self.clip = Path(tmp.name) / "clip.vrma"
        self.morph = dict(node=1, weight=1, index=0)
        self.color = dict(material=0, type="color", targetValue=[1, 0, 0, 1])
        self.uv = dict(material=0, offset=[0.2, 0])
        self.expr = dict(preset={"blink": dict(morphTargetBinds=[self.morph])},
                         custom={"Blush": dict(materialColorBinds=[self.color]),
                                 "Slide": dict(textureTransformBinds=[self.uv])})
        self.prim = dict(material=0, attributes={"POSITION": 0}, targets=[{"POSITION": 1}])
        self.channels = [channel(0, "rotation", 1), channel(0), channel(1)]
        self.tracks = dict(preset={"blink": dict(node=1)}, custom={"Blush": dict(node=2)})
        self.bones = dict(hips=dict(node=0))
        self.samplers = [dict(input=2, output=1), dict(input=2, output=3)]

    def files(self, version="1.0"):
        avatar = dict(specVersion=version, humanoid=dict(humanBones={"hips": dict(node=0)}),
                      expressions=self.expr)
        clip = dict(specVersion="1.0", humanoid=dict(humanBones=self.bones), expressions=self.tracks)
        self.model.write_bytes(glb("VRMC_vrm", avatar, nodes=[{}, dict(mesh=0)], materials=[{}],
                                   meshes=[dict(primitives=[self.prim])]))
        self.clip.write_bytes(glb("VRMC_vrm_animation", clip, nodes=[{}, {}, {}, {}],
                                  animations=[dict(channels=self.channels, samplers=self.samplers)]))

    def run_cli(self, status, *required, paired=True, prepare=True):
        if prepare:
            self.files()
        args = [sys.executable, SCRIPT, self.model, "--json"]
        if paired:
            args.insert(3, self.clip)
        for name in required:
            args.extend(["--require", name])
        result = subprocess.run(args, capture_output=True, text=True)
        self.assertEqual(result.returncode, status, result.stdout + result.stderr)
        data = json.loads(result.stdout)
        self.assertEqual(data["ok"], status == 0)
        self.assertEqual(bool(data["issues"]), status != 0)
        return data

    def test_material_and_morph_bindings_without_clip(self):
        report = self.run_cli(0, "Blush", "Slide", "blink", paired=False)
        self.assertEqual(report["avatar"]["bindings"], 3)
        self.assertNotIn("clip", report)

    def test_registration_is_separate_from_tracks(self):
        clip = self.run_cli(0, "blink")["clip"]
        self.assertEqual(clip["registered"], ["Blush", "blink"])
        self.assertEqual(clip["animated"], ["blink"])
        self.assertEqual(clip["rotations"], ["hips"])
        self.assertEqual(clip["translations"], ["hips"])
        errors = self.run_cli(1, "blink", "Blush", "BLINK")["issues"]
        self.assertTrue(any("Blush has no valid clip track" in msg for msg in errors))
        self.assertTrue(any("BLINK missing" in msg for msg in errors))

    def test_empty_binds_and_broken_materials(self):
        self.expr["preset"]["blink"] = {}
        self.color["material"] = -1
        self.uv["offset"] = [0]
        report = self.run_cli(1, paired=False)
        self.assertEqual(report["avatar"]["bound"], [])
        self.assertEqual(len(report["issues"]), 3)

    def test_broken_morph_references(self):
        for field, bad in (("node", -1), ("index", True), ("index", 1), ("weight", 0)):
            with self.subTest(field=field, bad=bad):
                old = self.morph[field]
                self.morph[field] = bad
                self.assertNotIn("blink", self.run_cli(1)["avatar"]["bound"])
                self.morph[field] = old
        self.prim["targets"][0]["POSITION"] = 99
        self.assertIn("accessor", self.run_cli(1)["issues"][0])

    def test_missing_avatar_destinations(self):
        self.bones["head"] = dict(node=3)
        self.tracks["custom"]["Frown"] = self.tracks["custom"].pop("Blush")
        self.channels += [channel(3, "rotation", 1), channel(2)]
        issues = self.run_cli(1)["issues"]
        self.assertIn("head", issues[0])
        self.assertIn("Frown", issues[1])

    def test_bad_track_paths_and_samplers(self):
        for bad in (channel(3), channel(1, "rotation", 1), channel(1, sampler=-1),
                    channel(1, sampler=1), channel(1, "scale")):
            with self.subTest(bad=bad):
                self.channels[2] = bad
                self.assertEqual(self.run_cli(1)["clip"]["animated"], [])
        self.channels[2] = channel(1)
        self.samplers[0]["interpolation"] = "CUBICSPLINE"
        self.assertIn("key count mismatch", self.run_cli(1)["issues"][0])

    def test_unsupported_and_malformed_input(self):
        self.files(version="0.0")
        self.assertIn("VRMC_vrm 1.0", self.run_cli(2, prepare=False)["issues"][0])
        self.files()
        self.clip.write_bytes(self.clip.read_bytes()[:-1])
        self.assertIn("GLB", self.run_cli(2, prepare=False)["issues"][0])

    def test_ambiguous_node_mapping(self):
        self.tracks["custom"]["Blush"]["node"] = 1
        self.assertIn("duplicate node", self.run_cli(2)["issues"][0])

    def test_stored_keys_and_tangents(self):
        self.files()
        def run():
            result = subprocess.run([sys.executable, SCRIPT, self.model, self.clip, "--ranges", "--json"],
                                    capture_output=True, text=True)
            return json.loads(result.stdout)
        raw = bytearray(self.clip.read_bytes())
        struct.pack_into("<f", raw, len(raw) - 44 + 12, 0.625)
        struct.pack_into("<f", raw, len(raw) - 44 + 24, 0.75)
        self.clip.write_bytes(raw)
        self.assertEqual(run()["clip"]["ranges"]["blink"],
                         dict(min=0.625, max=0.625, firstMaxSeconds=0.75, keys=1))
        struct.pack_into("<f", raw, len(raw) - 44 + 12, float("nan"))
        self.clip.write_bytes(raw)
        self.assertIn("non-finite", run()["issues"][0])

    def test_cubic_expression_range_excludes_tangents(self):
        import importlib.util
        spec = importlib.util.spec_from_file_location("checker", SCRIPT)
        checker = importlib.util.module_from_spec(spec)
        spec.loader.exec_module(checker)
        doc = dict(accessors=[dict(bufferView=0), dict(bufferView=1)],
                   bufferViews=[{}, dict(byteOffset=8, byteStride=16)])
        data = struct.pack("<2f", 0, 2) + b"".join(
            struct.pack("<4f", x, 0, 0, 0) for x in (3, .25, 5, 8, .75, -4))
        r = checker.expression_range(doc, data, dict(input=0, output=1), 2, "CUBICSPLINE")
        self.assertEqual(r, dict(min=.25, max=.75, firstMaxSeconds=2, keys=2))

    def test_gaze_only(self):
        self.files()
        vrma = dict(specVersion="1.0", lookAt={"node": 0})
        self.clip.write_bytes(glb("VRMC_vrm_animation", vrma, nodes=[{}],
                                  animations=[dict(channels=[channel(0, "rotation", 1)], samplers=self.samplers)]))
        self.assertTrue(self.run_cli(0, prepare=False)["clip"]["lookAt"])

    def test_implicit_zero_is_unsupported(self):
        vrm = dict(specVersion="1.0", humanoid=dict(humanBones=self.bones), expressions=self.expr)
        self.model.write_bytes(glb("VRMC_vrm", vrm, implicit=True, nodes=[{}, dict(mesh=0)],
                                   materials=[{}], meshes=[dict(primitives=[self.prim])]))
        self.assertIn("implicit zero", self.run_cli(2, paired=False, prepare=False)["issues"][0])

    def test_duplicate_channels(self):
        self.channels.append(channel(1))
        self.assertIn("duplicate translation", self.run_cli(1)["issues"][0])


if __name__ == "__main__":
    unittest.main()
