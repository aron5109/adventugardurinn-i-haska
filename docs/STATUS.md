# Núverandi staða — byrja hér

Uppfært: **3. desember 2026** (`2026-12-03T14:44:10+00:00`).

## Núverandi áfangi: fyrsta erindið með Gully

**Kóði fyrir `rink_toilet` er kominn á `main`; ítarleg vafraprófun og birting bíða staðfestingar.** Ekki lýsa nýja atvikinu sem staðfestu á GitHub Pages fyrr en þessum kafla hefur verið uppfært.

- Gully fær textaábendingu frá skautagesti um kamarinn, stað 10. Kortið merkir áfangastaðinn.
- Við dyrnar opnar **E** eða **Hringja í Raven** síma með einum tengilið. Hætta við sendir engan af stað.
- Símtal spilar `phone_draw`, `phone_talk` og `phone_pocket` í 3,6 sekúndur. Síðan má ganga áfram.
- Einn Raven kemur með kerru eftir fyrirfram ákveðinni, göngufærri leið og vinnur með fötu í 8 sekúndur. Staða og verklok sjást líka þegar Gully gengur frá.
- **Endurtaka erindið** byrjar nýja tilraun. Endurræsing og persónuskipti hreinsa stöðu. Raven sem valin persóna er áfram gönguprófun.
- Skautagesturinn birtist sem textaábending; sérhreyfð gestapersóna og laus kerra/fata á jörðu eru ekki innleidd. Kerran og fatan eru í fyrirliggjandi vinnurömmum Raven.

## Staðfest núna

- `node --check` fyrir breyttan leikjakóða: staðist.
- `python tools/build_incident_art.py --check`: 32 síma- og vinnurammar passa við upprunalegar myndir.
- `python tools/bundle_walk.py --check`: sjálfstæða HTML-skráin samsvarar frumkóða.
- Stutt Chromium-keyrsla: Gully byrjar, nýjar myndir hlaðast og erindisspjaldið birtist; engin ómeðhöndluð vafravilla í þeirri keyrslu.
- Full spilaleið, endurtekningar, hlé og skjástærðir eru **í prófun**, ekki enn merkt staðfest.

## Birt útgáfa

[GitHub Pages](https://aron5109.github.io/adventugardurinn-i-haska/) birtir enn fyrri talblöðruútgáfu, `gh-pages` [`2ab80e9`](https://github.com/aron5109/adventugardurinn-i-haska/commit/2ab80e965b160bda0533b17368d00f28a1be1d47). HTML SHA-256: `909ec4ab49a9cf066832be3e0c24d6fea210ce7c5646c6f263ec99b489be0b5e`.

Sú útgáfa stóðst 63/63 vafrapróf í fyrri áfanga. [Þær niðurstöður](qa/2026-12-03-speech.json) eru söguleg gögn og **staðfesta ekki nýja atvikakóðann**.

## Næsta afmarkaða skref innan áfangans

1. Ljúka nýju erindisprófi á frumgerð og sjálfstæðri HTML-skrá, ásamt talblöðruprófi vegna samþættingarinnar. Skoða skjámyndir.
2. Vista niðurstöður og samræma leiðbeiningar við raunverulega virkni.
3. Birta prófaða HTML-skrá sem `gh-pages/index.html`, varðveita `.nojekyll`, staðfesta Actions, raunverulega vefslóð og HTML-samræmi.
4. Ljúka þessum áfanga áður en næsta atvik er tekið fyrir.

## Enn utan þessa áfanga

Hundurinn, erindi þegar Raven er valinn, tíu mínútna vakt, uppgjör, hungur/þorsti og önnur atvik. Raunveruleg iOS-/Android-tæki, Safari og Firefox eru enn óprófuð. Prófanir á sýndarskjástærðum koma ekki í stað þeirra.

## Flýtileiðir

[Framvinda](WORKLOG.md) · [Keyrsla og birting](../CONTRIBUTING.md) · [Verklisti](../ROADMAP.md) · [Atvik](ATVIK.md) · [Talblöðrur](TALBLODRUR.md) · [Vinnureglur](../AGENTS.md)
