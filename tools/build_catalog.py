"""Rebuild the offline source index from the two skills, without fetching URLs."""
import json
import re
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parents[1]
OLD = ROOT / "skills/inochi-25d-rigging/references"
NEW = ROOT / "skills/anime-avatar-transfer/references"
LINK = re.compile(r"\[([^\]]+)\]\((https://[^)]+)\)")
SPECIAL = {
    "first": ("Just Rayen · clip 1", "Performance", "Mark the first visible reaction before the guest finishes."),
    "second": ("Just Rayen · clip 2", "Performance", "Watch the eye line when two speakers overlap."),
    "earlier 3D discussion link": ("Earlier 3D discussion", "Lead", "Retained for provenance. Recheck the original media before drawing conclusions."),
    "Nemu Studio post": ("Nemu Studio", "Lead", "Trace which parts are drawn by the player and which are in the rig."),
    "ChatGPT Images": ("ChatGPT Images", "Reference", "Check current editing support before planning separate plates."),
}


def parse(path):
    chapter = path.stem
    for i, line in enumerate(path.read_text(encoding="utf-8").splitlines(), 1):
        if re.search(r"https?://", LINK.sub("", line)):
            raise ValueError(f"{path}:{i}: use an inline HTTPS link and percent-encode nested parentheses")
        if line.startswith("## "):
            chapter = line[3:].strip()
        for title, url in LINK.findall(line):
            title = title.strip()
            if title in SPECIAL:
                title, evidence, note = SPECIAL[title]
            elif line.startswith("|"):
                cells = [cell.strip() for cell in line.strip("|").split("|")]
                if path.stem in ("watch", "research"):
                    evidence, note = cells[1], cells[2]
                    if title in ("correction", "eyes", "mouth"):
                        title = "PiPu · " + title
                else:
                    evidence, note = "Reference", " · ".join(cells[1:])
            else:
                evidence = "Field note" if path.stem != "sources" else "Performance"
                note = line.lstrip("- ")
                if path.stem == "sources":
                    title = "Neuro · " + title
                    note = "Study the timing at this cut and map it to visible changes in gaze and posture."
            note = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", note)
            note = note.replace("**", "").replace(chr(96), "")
            if "(" in url or not urlsplit(url).hostname:
                raise ValueError(url)
            yield dict(url=url, title=title, evidence=evidence, topic=chapter, note=note, source=path.name)


def build():
    rows = {}
    files = [NEW / "research.md", OLD / "watch.md", *sorted(OLD.glob("*.md"))]
    for path in dict.fromkeys(files):
        for row in parse(path):
            rows.setdefault(row["url"], row)
    return "const sources = " + json.dumps(list(rows.values()), ensure_ascii=False, indent=2) + ";\n"


if __name__ == "__main__":
    (NEW / "catalog-data.js").write_text(build(), encoding="utf-8", newline="\n")
