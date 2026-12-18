"""Offline checks. Pass ship for the entire book, lab for the sample puppet."""

from pathlib import Path
from tempfile import TemporaryDirectory
import re, json, sys, subprocess
import numpy as np
from PIL import Image

root = Path(__file__).resolve().parents[1]
skill = root / "skills/inochi-25d-rigging"
refs = skill / "references"
sys.path.insert(0, str(root / "tools"))
sys.path.insert(0, str(skill / "scripts"))
import pip_movie as movie
import pip_rig as rig
from rig_probe import inspect_inp
from fields import example


def check_local_links(file, doc):
    for target in re.findall(r"\]\(([^)]+)\)", doc):
        if target.startswith("https://"):
            continue
        name, _, fragment = target.partition("#")
        dest = file.parent / name if name else file
        assert dest.is_file(), target
        if fragment:
            # The research index links to unique, plain Markdown headings.
            titles = re.findall(r"^#{1,6} +(.+)$", dest.read_text(encoding="utf8"), re.M)
            anchors = {re.sub(r"[^\w -]", "", title.strip().lower()).replace(" ", "-")
                       for title in titles}
            assert fragment in anchors, target


def document(file):
    doc = file.read_text(encoding="utf8")
    assert (
        doc.startswith("# ") and len(doc.split()) >= 300 and doc.count("```") % 2 == 0
    ), file
    assert not re.search(
        r"(?i)[a-z]:[\\/](?:users|documents)[\\/]|file://|AIza[\w-]{30}|sk-[\w-]{30}",
        doc,
    ), file
    check_local_links(file, doc)
    print(file.stem, len(doc.split()), "words")


def lab():
    example()
    with TemporaryDirectory() as temp:
        d = Path(temp) / "Pip lab"
        rig.draw_kit(d)
        packed = rig.build(d)
        f = d / "Pip.inp"
        f.write_bytes(packed)
        assert rig.build(d) == packed
        check = inspect_inp(packed, True)
        assert not check["issues"] and (check["bindings"], check["textures"]) == (
            20,
            11,
        )
        try:
            inspect_inp(packed[:-9], False)
        except ValueError:
            pass
        else:
            raise AssertionError("Missing texture escaped validation")
        model = movie.load(f)
        track, sound = movie.take()
        assert len(track) == 300 and len(sound) == 240000 and 0 < abs(sound).max() < 0.9
        assert (
            min(t["Eye A"] for t in track[210:]) < 0.05
            and min(t["Eye B"] for t in track[210:]) > 0.99
        )
        pose = track[0]

        def frame(**args):
            return movie.render(model, pose | args).astype(int)

        def count(rgb):
            return np.count_nonzero(
                (rgb[:, :, 1] > 205) & (rgb[:, :, 0] < 170) & (rgb[:, :, 2] > 180)
            )

        open_eye = frame()
        shut = frame(**{"Eye A": 0, "Eye B": 0})
        wink = frame(**{"Eye A": 0})
        assert count(shut) < count(wink) < count(open_eye)
        assert np.array_equal(open_eye[:, 256:], wink[:, 256:])
        assert np.abs(frame(Beacon=0) - open_eye)[:145].sum() > 400000
        assert np.abs(frame(Speech=1) - open_eye)[275:310].sum() > 90000
        for t in track:
            a, b = t["Angle"]
            assert -32 <= a <= 32 and -12 <= b <= 12
            assert all(0 <= t[k] <= 1 for k in ["Eye A", "Eye B", "Speech", "Beacon"])
        # Get every member and corner with all six controls active.
        sweep = [
            sys.executable,
            str(skill / "scripts/sweep.py"),
            str(f),
            "--nodes",
            *map(str, range(100, 111)),
        ]
        for arg in (
            "Angle=-32,-15,-9,0,9,15,32/-12,0,12",
            "Eye A=0,.09,.13,.16,.5,1",
            "Eye B=0,.09,.13,.16,.5,1",
            "Speech=0,.45,1",
            "Sway=-1,0,1",
        ):
            sweep += ["--axis", arg]
        output = subprocess.check_output(sweep, text=True)
        assert len(output.strip().splitlines()) == 11
        # Editing the manifest really changes the role of the optional plate.
        spec = json.loads((d / "plates.json").read_text())
        spec[-1]["depth"] = 0
        (d / "plates.json").write_text(json.dumps(spec))
        assert rig.build(d) != packed
        for broken in (None, [{"name": "x"}], [dict(spec[0], depth="4")]):
            (d / "plates.json").write_text(json.dumps(broken))
            try:
                rig.build(d)
            except ValueError:
                pass
            else:
                raise AssertionError("Malformed plate escaped validation")
        (d / "plates.json").write_text(json.dumps(spec))
        Image.new("RGBA", (512, 512)).save(d / "mouth.png")
        try:
            rig.build(d)
        except ValueError as e:
            assert "Empty layer" in str(e)
        else:
            raise AssertionError("Empty plate escaped validation")
    print(
        "Pip passed. Independent blink, optional prop, mouth, audio clock and eleven mesh sweeps."
    )


def turns():
    import turn_lab as lab

    data = json.loads(lab.DATA.read_text(encoding="utf8"))
    rows = {tuple(row["pose"]): row for row in lab.compare(data)}
    assert len(rows) == 12 and rows[(0, 0, 0)]["change_points"] == 0
    assert round(rows[(26, 10, -14)]["change_points"], 2) == 20.61
    assert round(rows[(-26, 0, 0)]["change_points"], 2) == -2.69
    assert data["geometry"]["poses"] == 135 and data["geometry"]["inversions"] == 0
    ratios = data["geometry"]["min_area_ratio"]
    assert len(ratios) == 14 and min(ratios.values()) > 0
    for pair in [(1, 0), (0, 0), (4, 3), (-1, 5), (float("nan"), 3)]:
        try:
            lab.coverage(*pair)
        except ValueError:
            continue
        raise AssertionError("Invalid coverage passed")
    assert lab.stream_angle(-13) == -13 and 13 < lab.stream_angle(26) < 19
    assert lab.stream_angle(-26) == -lab.stream_angle(26)
    point = (0, -36, 75)
    assert lab.project(point, 0, 0) == point
    assert round(lab.project(point, 26, 0)[0], 2) == 21.97
    assert round(lab.project(point, -26, 0)[0], 2) == -21.97
    videos = (refs / "watch.md").read_text(encoding="utf8")
    assert len(set(re.findall(r"(?:watch\?v=|shorts/|youtu\.be/)([\w-]{11})", videos))) >= 47
    print("Turn projections, 12 paired poses, recorded sweep and video notebook passed.")


def ship():
    import guide

    turns()
    for tag in list(guide.TITLES)[1:]:
        document(refs / (tag + ".md"))
    for fn in [root / "README.md", skill / "SKILL.md"]:
        check_local_links(fn, fn.read_text(encoding="utf8"))
    page = guide.make()
    assert (refs / "field-guide.html").read_text(encoding="utf8") == page
    assert page.count("data:image/webp;base64,") == 68 and "%%" not in page
    assert page.count('id="iris-pose"') == 1
    for link in re.findall('href="#([^"]+)"', page):
        assert f'id="{link}"' in page
    for im in (root / "examples/studies").glob("*.webp"):
        with Image.open(im) as x:
            x.verify()
    print("Guide rebuilt cleanly and chapter references resolve.")


if __name__ == "__main__":
    if sys.flags.optimize:
        sys.exit("Run the test suite without optimization")
    name = sys.argv[1] if len(sys.argv) > 1 else "ship"
    if name in ("ship", "lab"):
        lab()
        if name == "ship":
            ship()
    else:
        document(refs / (name + ".md"))
