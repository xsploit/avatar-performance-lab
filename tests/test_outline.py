"""Exercise the user-facing commands from outside the skill folder."""
import json
from pathlib import Path
import subprocess
import sys
from tempfile import TemporaryDirectory
import unittest

from PIL import Image

SCRIPT = Path(__file__).resolve().parents[1] / "skills/anime-avatar-transfer/scripts/outline.py"


class OutlineTest(unittest.TestCase):
    def setUp(self):
        temp = TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.root = Path(temp.name)

    def cli(self, *args, error=None):
        result = subprocess.run([sys.executable, str(SCRIPT), *args], cwd=self.root,
                                text=True, capture_output=True)
        if error:
            self.assertEqual(result.returncode, 2, result.stderr)
            self.assertIn(error, result.stderr)
        else:
            self.assertEqual(result.returncode, 0, result.stderr)
            return json.loads(result.stdout)

    def test_subpixels(self):
        path = self.root / "sample.csv"
        header = "frame,x,reference,baseline,candidate\n"
        # Frame 1 improves and frame 3 worsens. Frame 2 is a tie.
        rows = ["1,-1,2.25,0,2", "1,1,3,0,4", "2,1,2,0,4",
                "2,-1,2,0,4", "3,-1,1,1,1.25", "3,1,2,2,3"]
        path.write_text(header + "\n".join(reversed(rows)), encoding="utf8")
        self.assertEqual(self.cli("--csv", path), {
            "frames": 3, "points": 6, "improved": 1, "worse_frames": [3], "tied_frames": [2],
            "baseline_median_px": 2, "candidate_median_px": 1,
        })
        for bad, error in [([], "No measured"), (rows[:3], "different x"),
                           (rows[:1]*2, "repeats"), (["0,0,1,2,NaN"], "non-finite"),
                           (["0,0,1,2"], "Invalid CSV")]:
            with self.subTest(error=error):
                path.write_text(header + "\n".join(bad), encoding="utf8")
                self.cli("--csv", path, error=error)

    def test_mask_boundaries(self):
        args = ["--masks", "ref.png", "old.png", "new.png", "--center", "80"]
        ref = Image.new("L", (161, 12), 0)
        ref.paste(128, (0, 0, 161, 6))
        ref.paste(127, (0, 6, 161, 7))
        ref.save(self.root / "ref.png")
        old = Image.new("RGBA", ref.size, (255, 255, 255, 0))
        old.paste((0, 0, 0, 128), (0, 0, 161, 8))
        old.save(self.root / "old.png")
        new = ref.copy()
        new.putpixel((80, 11), 255)  # Excluded center
        new.save(self.root / "new.png")
        result = self.cli(*args)
        self.assertEqual((result["points"], result["baseline_median_px"],
                          result["candidate_median_px"]), (82, 2, 0))
        new.putpixel((140, 11), 255)
        new.save(self.root / "new.png")
        self.cli(*args, error="boundary at x=140")
        new.paste(0, (20, 0, 21, 12))
        new.save(self.root / "new.png")
        self.cli(*args, error="boundary at x=20")
        new.crop((0, 0, 160, 12)).save(self.root / "new.png")
        self.cli(*args, error="dimensions")
        self.cli(*args, "--inner", "61", error="inner <= outer")


if __name__ == "__main__":
    unittest.main()
