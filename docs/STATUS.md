# Núverandi staða — byrja hér

Uppfært: **3. desember 2026**. Þessi skrá er stutt afhending fyrir næsta spjall.

## Virkt verkefni

Staðfesta talblöðrur í frumgerð, sjálfstæðri HTML-skrá og birtum leik. Vista skýra stöðu á GitHub í litlum áföngum.

## Staðfest á GitHub

| Atriði | Staða |
| --- | --- |
| Frumkóði og endurbyggð HTML-skrá | Á `main`, leikjaútgáfa [`9c3a176`](https://github.com/aron5109/adventugardurinn-i-haska/commit/9c3a176f3e8657c04e0ec445e27ff054baa1ef4f). |
| Birtingargrein | `gh-pages` er [`2ab80e9`](https://github.com/aron5109/adventugardurinn-i-haska/commit/2ab80e965b160bda0533b17368d00f28a1be1d47). |
| HTML-skrá á báðum greinum | Sama Git-blob: `708fd036e95a8f5a1ea71b08434db9a94efbff44`. |
| GitHub Pages-vinnsla | [Heppnaðist](https://github.com/aron5109/adventugardurinn-i-haska/actions/runs/47124141956). Vefslóðin svarar HTTP 200 og þjónar nákvæmlega sömu HTML-skrá. |
| JavaScript og byggð skrá | Staðbundin setningafræðiprófun og `python tools/bundle_walk.py --check` staðfest. [GitHub-prófun](https://github.com/aron5109/adventugardurinn-i-haska/actions/runs/47124106243) heppnaðist líka. |
| Nýjar staðbundnar vafraprófanir | Frumgerð **21/21**, sjálfstæð HTML-skrá **21/21**, Chromium 158. Engar prófvillur. |
| Vafraprófun á sjálfri vefslóðinni | Bíður keyrslu; samræmi HTML-skrár eitt og sér er ekki vafraprófun. |

## Virkni og takmarkanir

- Gully: 12 sjálfvirkar + 8 atvikasetningar = **20**. Raven: 25 + 16 = **41**.
- T prófar alla listana. Fyrsta sjálfvirka setning eftir 3 sekúndur, sýnileg í 3–5 sekúndur; síðan 25–45 sekúndna hlé. Síðustu fimm sjálfvirku setningar eru undanskildar næsta vali.
- Atvikasetningar eru enn aðeins í T-prófun; þær eru ekki tengdar raunverulegum leikjatvikum.
- Raunveruleg iOS-/Android-tæki, Safari og Firefox eru ekki staðfest. Húmor og tónn þurfa ritstjórnarlegt mat.

## Næsta skref

1. Keyra fyrirliggjandi vafrapróf á [birtum leik](https://aron5109.github.io/adventugardurinn-i-haska/). Frumgerð og sjálfstæð skrá eru þegar prófaðar í þessari yfirferð.
2. Skrá nákvæmar niðurstöður hér og í `TALBLODRUR.md`. HTML frá vefslóðinni hefur þegar verið staðfest eins og prófaða skráin (SHA-256 `909ec4ab49a9cf066832be3e0c24d6fea210ce7c5646c6f263ec99b489be0b5e`).
3. Vista staðfestingu á GitHub. Ekki endurbyggja eða endurbirta óbreyttan leik að óþörfu.

## Flýtileiðir

- [Talblöðrur, allar setningar og prófanir](TALBLODRUR.md)
- [Framvinda í litlum áföngum](WORKLOG.md)
- [Keyrsla, prófanir og birting](../CONTRIBUTING.md)
- [Næsta leikjavirkni](../ROADMAP.md)
- [Vinnureglur næsta spjalls](../AGENTS.md)
