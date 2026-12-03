"""Check Gully's frame files, atlas and Markdown catalogue. Use --refresh after edits."""
import argparse
import json
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
ART = ROOT / "assets/characters/gully"
DOC = ROOT / "docs/GULLY-SPRITES.md"


def catalogue(manifest):
    width = manifest["frameSize"]["width"]
    height = manifest["frameSize"]["height"]
    pivot = manifest["pivot"]
    count = sum(len(action["frames"]) for action in manifest["animations"])
    lines = [
        "# Gully · skrá yfir alla hreyfiramma",
        "",
        f"{count} gagnsæir PNG-rammar í {len(manifest['animations'])} röðum. Hver rammi er {width} × {height} px. "
        f"Festipunkturinn ({pivot['x']}, {pivot['y']}) er mældur frá efra vinstra horni.",
        "Vinstri og hægri í myndlýsingum miðast við skjáinn.",
        "",
        "![Gully í öllum stellingum](../assets/characters/gully/overview.png)",
        "",
        "Í [atlasnum](../assets/characters/gully/sheet.png) liggja rammarnir frá vinstri til hægri. "
        "Raðir og dálkar í [hreyfiskránni](../assets/characters/gully/animations.json) byrja á núlli. "
        "Skrárnar enda á 01–04 í spilunarröð.",
        "",
        "Spilunarmátinn er tillaga fyrir leikinn. Hraði hreyfinganna verður stilltur í spilaprófun.",
    ]
    playback = {"loop": "Endurtaka röðina.", "once": "Spila einu sinni.",
                "idle": "Dvelja í kyrrstöðu milli blikka.", "hold": "Halda síðasta rammanum eftir þörfum."}
    for action in manifest["animations"]:
        lines.extend(["", f"## {action['title']} · `{action['id']}`", "",
                      f"{action['use']} {playback[action['suggestedPlayback']]}",
                      "", "| PNG-skrá | Stelling eða breyting í þessum ramma |", "| --- | --- |"])
        for frame in action["frames"]:
            file = frame["file"]
            lines.append(f"| [{Path(file).name}](../assets/characters/gully/{file}) | {frame['description']} |")
    return "\n".join(lines) + "\n"


def check(refresh):
    data = json.loads((ART / "animations.json").read_text(encoding="utf-8"))
    width, height = data["frameSize"]["width"], data["frameSize"]["height"]
    pivot = data["pivot"]
    if pivot["origin"] != "top-left" or not (0 <= pivot["x"] <= width and 0 <= pivot["y"] <= height):
        raise ValueError("Invalid frame pivot")
    actions = data["animations"]
    cols = data["columns"]
    atlas = Image.new("RGBA", (width * cols, height * len(actions)))
    files = set()
    ids = set()
    for row, action in enumerate(actions):
        key = action["id"]
        if key in ids or action["row"] != row or len(action["frames"]) != cols:
            raise ValueError(f"Invalid atlas row for {key}")
        ids.add(key)
        for col, frame in enumerate(action["frames"]):
            name = f"frames/{key}/gully_{key}_{col + 1:02d}.png"
            if frame["file"] != name or not frame["description"].strip():
                raise ValueError(f"Invalid frame entry for {name}")
            files.add(name)
            with Image.open(ART / name) as image:
                if image.mode != "RGBA" or image.size != (width, height):
                    raise ValueError(f"Wrong mode or size: {name}")
                alpha = image.getchannel("A")
                if alpha.getextrema() != (0, 255):
                    raise ValueError(f"Invalid transparency: {name}")
                atlas.paste(image, (col * width, row * height))
    actual = {path.relative_to(ART).as_posix() for path in (ART / "frames").rglob("*.png")}
    if actual != files:
        raise ValueError(f"Frame inventory mismatch: {actual ^ files}")
    sheet = ART / data["sheet"]
    markdown = catalogue(data)
    if refresh:
        atlas.save(sheet, optimize=True)
        DOC.write_text(markdown, encoding="utf-8")
    with Image.open(sheet) as saved:
        if saved.size != atlas.size or saved.mode != atlas.mode or saved.tobytes() != atlas.tobytes():
            raise ValueError("Atlas differs from the individual frames. Run with --refresh.")
    if DOC.read_text(encoding="utf-8") != markdown:
        raise ValueError("Catalogue differs from animations.json. Run with --refresh.")
    print(f"{len(files)} frames, {len(actions)} animation rows, atlas and catalogue verified.")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--refresh", action="store_true", help="Rebuild the atlas and catalogue")
    check(parser.parse_args().refresh)
