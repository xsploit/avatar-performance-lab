"""Bundle the illustrated guide as one local HTML file. No network requests."""

from pathlib import Path
import re, json, base64
import markdown

ROOT = Path(__file__).resolve().parents[1]
REF = ROOT / "skills/inochi-25d-rigging/references"
TITLES = {
    "lab": "Interactive viewer",
    "first-rig": "First working rig",
    "sources": "Build history",
    "vrm": "VRM to companion",
    "generation": "GPT Image and NB3",
    "art": "Layers and alpha",
    "bridge": "Cubism to Inochi2D",
    "depth": "Head transforms",
    "hybrid": "Hybrid head",
    "trace": "Turn measurements",
    "face": "Eyes and speech",
    "body": "Body and clothes",
    "props": "Attaching props",
    "motion": "Live motion",
    "film": "Making a film",
    "verification": "Verification",
    "workshop": "Technique workshop",
    "watch": "Video notebook",
}


def make():
    nav, content = [], []
    for i, (tag, title) in enumerate(TITLES.items()):
        nav.append(f'<a href="#{tag}"><span>{i:02}</span>{title}</a>')
        if i == 0:
            continue
        doc = (REF / (tag + ".md")).read_text(encoding="utf8")
        html = markdown.markdown(
            doc, extensions=["tables", "fenced_code", "sane_lists"]
        )
        html = re.sub(r"<(/?)h([123])>", lambda m: f"<{m[1]}h{int(m[2]) + 1}>", html)
        html = html.replace("<table>", '<div class="table"><table>').replace(
            "</table>", "</table></div>"
        )
        html = re.sub('href="([a-z-]+)[.]md"', r'href="#\1"', html)
        if tag == "trace":
            samples = json.loads((REF / "turns.json").read_text(encoding="utf8"))["samples"]
            panel = (ROOT / "tools/turn-widget.tpl").read_text(encoding="utf8")
            panel = panel.replace("%%MEASUREMENTS%%", json.dumps(samples, allow_nan=False).replace("<", r"\u003c"))
            html = html.replace("</p>", "</p>" + panel, 1)
        content.append(
            f'<section id="{tag}"><div class="eyebrow">{i:02} &nbsp; / &nbsp; {title}</div>{html}</section>'
        )
    data = {
        p.stem: "data:image/webp;base64,"
        + base64.b64encode(p.read_bytes()).decode("ascii")
        for p in sorted((ROOT / "examples/studies").glob("*.webp"))
    }
    if len(data) != 68:
        raise ValueError("Expected 68 stills")
    return (
        (ROOT / "tools/guide.tpl")
        .read_text(encoding="utf8")
        .replace("%%NAV%%", "".join(nav))
        .replace("%%CONTENT%%", "".join(content))
        .replace("%%DATA%%", json.dumps(data))
    )


if __name__ == "__main__":
    result = make()
    (REF / "field-guide.html").write_text(result, encoding="utf8", newline="\n")
    print(len(TITLES) - 1, "chapters,", len(result), "characters")
