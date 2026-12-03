# Myndagerð pylsubarsins

Dagsetning: 3. desember 2026. Myndir gerðar með innbyggðu imagegen-tólinu; frumskrár varðveittar í `assets/park/shop/source/`. Leikjaskrár eru endurbyggðar með `python tools/build_shop_art.py`.

## Ytra byrði

Viðmið: `assets/park/concepts/16-pulsuvagninn.png` og `assets/park/walk/sprites.webp`.

```text
Use case: stylized-concept
Asset type: production transparent 16-bit pixel-art building sprite for an Icelandic Christmas park game.
Input image 1 is the existing hotdog bar design reference; input image 2 is the live game's art style reference. Redesign the first building to work with the elevated viewpoint of the game, while preserving its recognizable simple pale grey metal building and glass-front entrance enclosure.
Primary request: one complete compact Icelandic hotdog bar, viewed orthographically from roughly 40 degrees above the ground, front and a little left side visible, nearly horizontal front facade, no perspective vanishing point. Show noticeably more of its flat snow-covered roof than the reference. It must look like a hand-painted 16-bit adventure-game sprite matching the warm wooden stalls and snow in the second reference.
A clear OPEN full-height doorway on the front at about 65 percent of total image width. Doorway threshold at about 88 percent of image height. Warm amber interior visible through it, easy for a game character to walk inside. Keep this entrance distinct from the glazed window panels. Wide warm windows to its left, short grey side wall with a simple hotdog graphic, soft yellow ceiling light visible. A small sign above the entrance reading exactly "PYLSUBARINN". No people or player characters outside or inside this exterior sprite.
Light dusting of snow on roof and edges, modest Christmas string lights along the roof, tiny snow apron at base. Proportions: about 1.65 times wider than tall including roof, compact one-room snack bar, doorway height roughly half the building height, door wide enough for one game character.
Style: crisp coherent chunky pixel clusters, restrained outline, shaded grey-blue metal, amber windows, warm orange hotdog emblem, limited 16-bit palette, NOT a smooth 3D render. Transparent background with real alpha, no sky, no ground rectangle, no landscape, no presentation border, no drop-shadow panel. Keep entire building isolated with small transparent margins. No extra buildings, no Coca-Cola advertising and no large wall photograph. Do not include the reference scene or characters.
```

## Innra rými

Viðmið: nýja ytra byrðið (`assets/park/shop/source/exterior.png`).

```text
Use case: stylized-concept.
Asset type: production background for a walkable 16-bit hotdog shop interior in an Icelandic Christmas game.
Input image is the freshly designed exterior for identity/material consistency. Make a warm inviting one-room cutaway INTERIOR of this same simple glass-front Icelandic hotdog bar, roof and front wall removed so a player can move freely on the visible floor. Orthographic elevated view looking down from about 40 degrees above the ground, front-facing back wall almost horizontal. Landscape 4:3 composition (1280x960 preferred). Coherent hand-painted chunky pixel clusters, subtle outlines, warm amber lamps and cream/grey metal, polished reddish-brown timber and muted tiled floor, 16-bit adventure game art, not photoreal and not vector.

EXACT GAMEPLAY LAYOUT as percentages of the full 4:3 canvas:
The back wall occupies the upper 12%-30% of image height; far left/right side walls at x10% and90%.
One continuous wooden service counter extends from x16% to78%, its FRONT bottom edge is at y49% of the image, including its height. Countertop around y39%. A friendly adult employee in red apron and plain cap stands BEHIND counter at x48%, with visible head/shoulders around y31%. Do not put staff on customer floor.
A clearly recognizable stainless hotdog ROLLER GRILL on counter left of clerk (x28%) with 5 brown sausages on parallel rollers, mustard and ketchup bottles beside it. A compact cash register at x62%.
An illustrated menu board on the back wall around x50%, y19%, with two small hotdog drawings and neat horizontal strokes; NO readable text or prices because real interactive text is drawn by the game.
A tall glass-front drinks refrigerator fully at upper right (x80%-89%, y22%-47%) containing colorful bottles and cans, no brand names.
The walkable customer floor is a broad CLEAR rectangular foreground from x12% to88%, y52% to92%, with no tables, stools, people, rugs except the doormat, or obstacles in this region. It should feel like a real roomy customer zone, consistent with the perspective.
The EXIT doorway is at bottom center x50%, threshold y92%, with a modest plain dark doormat just inside it around y88%. Front wall removed; do not paint a barrier across the walkable floor, and do not enclose the exit with glass.
Window/side framing, a small Christmas garland, warm yellow interior lighting; cool faint blue snow visible only through side windows. Floor fills the entire foreground and extends naturally to the bottom threshold. Outside the cutaway room use a quiet solid deep blue-grey background, NOT transparent.
Only one person: the employee. Do NOT draw Gully, Raven, customers, a user interface, speech bubbles, buttons, UI labels, prices, watermark, extra rooms or a ceiling. Clear geometry for precise game collision alignment.
```

## Rúmfræði og notkun

- Ytra byrði: frumskrá 1610 × 977 RGBA, leikjaskrá 320 × 194 WebP með raunverulegu gagnsæi. Inngangur um (0,745; 0,92) á myndinni; staðsetning á kortinu samstillt við þann punkt.
- Innra rými: frumskrá 1448 × 1086, leikjaskrá 800 × 600. Göngusvæði og afgreiðslupunktur eru skilgreind í `prototype/park/hotdog.js`; tákn og texti gagnvirka viðmótsins eru í HTML/Canvas.
- Myndavél garðs: 170° snúningur, 40° halli. Byggingin er teiknuð sem upprétt mynd í þeirri leikmynd; gólfið inni er sérstakt göngusvæði í sama sjónræna stíl.
- Matseðill á bakvegg er myndrænn. Raunveruleg vöruheiti, verð og kauphnappar eru aðgengilegur HTML-texti.
