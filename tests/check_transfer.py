"""Run the offline checks with Python 3.10+ and Node 18+."""
import json
import re
import subprocess
import sys
from collections import Counter
from pathlib import Path
from tempfile import TemporaryDirectory
from urllib.parse import urlsplit
from zipfile import ZipFile

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools"))
import build_catalog
from package_transfer import BASE, NAME, FILES, package


def table(name, var):
    return json.loads((BASE / "references" / name).read_text(encoding="utf8").strip()
                      .removeprefix("const " + var + " = ").removesuffix(";"))


def check():
    if not __debug__:
        sys.exit("Run without -O to enable assertions.")
    out = (BASE / "references/catalog-data.js").read_text(encoding="utf8")
    assert out == build_catalog.build(), "Run python tools/build_catalog.py"
    links = table("catalog-data.js", "sources")
    urls = {r["url"] for r in links}
    assert len(links) == len(urls)
    for chapter in [BASE / "references/research.md", *build_catalog.OLD.glob("*.md")]:
        for url in re.findall(r"https://[^\s)>\]]+", chapter.read_text(encoding="utf8")):
            assert url in urls, (chapter, url)
    for url in urls:
        parts = urlsplit(url)
        assert parts.scheme == "https" and parts.hostname and not parts.username
    controls = table("controls.js", "controls")
    assert Counter(c["topic"] for c in controls) == {
        "Source axes": 142, "Physics": 33, "Atelier 05 expressions": 108,
        "Recorded controls": 51, "Rendered poses": 49, "Mood presets": 22,
        "Live emotes": 22, "Speech cues": 9,
    }
    assert all(r[k].strip() for r in controls + links for k in ("topic", "note", "title", "evidence"))
    for rel in FILES:
        path = BASE / rel
        text = path.read_text(encoding="utf-8")
        assert not re.search(r"(?i)[a-z]:[\\/](?:users|documents)[\\/]|file://|\.ts\.net|AIza[\w-]{30}|sk-[\w-]{32}", text), rel
        if rel.endswith(".md"):
            refs = re.findall(r"\]\(([^)]+)\)", text)
        elif rel.endswith(".html"):
            refs = re.findall(r'(?:src|href)="([^"]+)"', text)
        else:
            continue
        for name in refs:
            if not name.startswith("https://"):
                resolved = (path.parent / name).resolve().relative_to(BASE)
                assert resolved.as_posix() in FILES, name
    print(f"{len(urls)} distinct links, {len(controls)} control records. Offline references OK.")
    for cmd in ([sys.executable, "tests/check_bindings_test.py"],
                [sys.executable, "tests/test_outline.py"],
                [sys.executable, "tests/check_compare.py"],
                ["node", "--test", "tests/probe.test.mjs"]):
        subprocess.run(cmd, cwd=ROOT, check=True)
    with TemporaryDirectory() as temp:
        folder = Path(temp)
        zipfile = folder / "skill.zip"
        package(zipfile)
        with ZipFile(zipfile) as a:
            assert a.testzip() is None and set(a.namelist()) == {f"{NAME}/{p}" for p in FILES}
            a.extractall(folder)
        result = subprocess.check_output(["node", "scripts/probe.mjs", "--demo"], cwd=folder / NAME)
        assert [c["affectedFrames"] for c in json.loads(result)["controls"]] == [1, 0, 0]
        report = subprocess.check_output([sys.executable, "scripts/outline.py", "--demo"], cwd=folder / NAME)
        assert json.loads(report)["worse_frames"] == [3]
        print("Fresh package CLI and file list OK.")


if __name__ == "__main__":
    check()
