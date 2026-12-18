"""Create a reproducible installable skill zip from an explicit public file list."""
from pathlib import Path
from zipfile import ZipFile, ZipInfo, ZIP_DEFLATED

ROOT = Path(__file__).resolve().parents[1]
NAME = "anime-avatar-transfer"
BASE = ROOT / "skills" / NAME
FILES = (
    "SKILL.md", "agents/openai.yaml",
    "scripts/check_bindings.py", "scripts/probe.mjs", "scripts/outline.py",
    "references/working-with-ai.md", "references/outline.md",
    "references/actor.md", "references/performance.md", "references/cases.md",
    "references/research.md", "references/catalog.html", "references/compare.html",
    "references/controls.js", "references/catalog-data.js",
)


def package(target):
    target.parent.mkdir(parents=True, exist_ok=True)
    with ZipFile(target, "w") as archive:
        for rel in FILES:
            path = BASE / rel
            if path.resolve() != BASE.resolve() / rel:
                raise ValueError(f"Unexpected link: {rel}")
            entry = ZipInfo(f"{NAME}/{rel}")
            entry.external_attr = 0o100644 << 16
            archive.writestr(entry, path.read_bytes().replace(b"\r\n", b"\n"), ZIP_DEFLATED)


if __name__ == "__main__":
    out = ROOT / "dist" / (NAME + ".zip")
    package(out)
    print(out)
