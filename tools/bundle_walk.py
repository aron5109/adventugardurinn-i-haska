"""Build demo/gonguprofun.html from the park prototype for offline play."""

import base64
import mimetypes
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SOURCE = ROOT / "prototype"


def source_text(match):
    path = SOURCE / match[1]
    tag = "style" if path.suffix == ".css" else "script"
    return f"<{tag}>\n{path.read_text(encoding='utf-8')}\n</{tag}>"


def embedded_asset(match):
    path = SOURCE / match[0]
    data = base64.b64encode(path.read_bytes()).decode("ascii")
    mime = mimetypes.guess_type(path.name)[0]
    return f"data:{mime};base64,{data}"


def main():
    html = (SOURCE / "gardur.html").read_text(encoding="utf-8")
    html = re.sub(r'<link rel="stylesheet" href="([^"]+)">', source_text, html)
    html = re.sub(r'<script src="([^"]+)"></script>', source_text, html)
    html = re.sub(r"\.\./assets/[\w/-]+\.(?:webp|mp3)", embedded_asset, html)
    output = ROOT / "demo" / "gonguprofun.html"
    output.parent.mkdir(exist_ok=True)
    output.write_text(html, encoding="utf-8")


if __name__ == "__main__":
    main()
