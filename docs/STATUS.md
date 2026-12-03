# Núverandi staða — byrja hér

Uppfært: **3. desember 2026** (`2026-12-03T14:53:13+00:00`).

## Fyrsta erindið er prófað — birting er næst

**`rink_toilet` er spilanlegt með Gully í frumgerð og sjálfstæðri HTML-skrá.** Lokaprófanir staðfestar; nýja útgáfan hefur ekki enn verið staðfest á GitHub Pages.

Gully fær textaábendingu um kamarinn (10), gengur að dyrunum og hringir með **E** eða **Hringja í Raven**. Símtalið spilar þrjár hreyfingar í 3,6 sekúndur. Hún getur svo gengið áfram meðan einn Raven kemur með kerru á um 10,1 sekúndu og vinnur með fötu í 8 sekúndur. Verklok sjást líka úr fjarlægð; **Endurtaka erindið** byrjar nýja tilraun.

## Staðfest í þessum áfanga

| Prófun | Niðurstaða |
| --- | --- |
| Atvikastýring, göngufær leið, tvöföld símtöl og endurstillingar | **8/8** |
| Frumgerð: heil erindisleið og talblöðrur | **16/16 + 21/21** |
| Sjálfstæð HTML-skrá: heil erindisleið og talblöðrur | **16/16 + 21/21** |
| Myndrammar og byggingarsamræmi | 32 rammar passa við frumrit; HTML passar við frumkóða. |
| Vafri og skjástærðir | Chromium 158.0.8127.0; 1280×720, 390×844, 320×568 og 844×390. |

**82/82 próf án bilana.** Fyrsta ferðin að kamrinum var gengin með lyklaborði á venjulegum leiktíma. 28 síma-/kerru-/föturammar sáust í raunverulegum Canvas-teikniköllum. Prófað að ganga frá, hlé með korti/stillingum, afbóka símtal, endurtaka, endurræsa, skipta um persónu og nota sýndarsnertiskjá. Skjámyndir skoðaðar; staðarheiti og aðgerðarpunktar leiðréttir. [Sundurliðaðar niðurstöður og nákvæm skráarauðkenni](qa/2026-12-03-toilet.json).

HTML SHA-256: `394d98d7c8dfbcfc12917c263da327e82cbe354bfd6e8ed384f937915c109a80`. Git-blob: `135208b156a85d1442ba890a4d551a9f4f53eaef`.

## Kóði og birting eru aðskilin

- [Fyrsti kóðaáfangi vistaður á main](https://github.com/aron5109/adventugardurinn-i-haska/commit/f26a57f26529c432dcb4f2b3476d1def29077821) áður en prófunum lauk. Þessi uppfærsla vistar lokafínstillingar, leiðbeiningar og niðurstöður fyrir birtingu.
- [GitHub Pages](https://aron5109.github.io/adventugardurinn-i-haska/) er enn á fyrri talblöðruútgáfu, `gh-pages` [`2ab80e9`](https://github.com/aron5109/adventugardurinn-i-haska/commit/2ab80e965b160bda0533b17368d00f28a1be1d47).
- Næst: afrita prófaða HTML-skrá á `gh-pages/index.html`, varðveita `.nojekyll`, staðfesta Actions, raunverulega vefslóð og nákvæmt HTML-samræmi. Skrá niðurstöður áður en áfanginn telst birtur.

## Takmarkanir og næsta þróun

Raven sem valin persóna er enn gönguprófun. Skautagesturinn er textaábending; sérhreyfður gestur og laus kerra/fata á jörðu bíða. Kerran og fatan sjást í vinnurömmum Raven. Hungur/þorsti, hundurinn, önnur atvik, uppgjör og tíu mínútna vakt eru ekki innleidd. Raunveruleg iOS-/Android-tæki, Safari og Firefox eru óprófuð.

Ljúka birtingarstaðfestingu þessa erindis áður en næsta skref er tekið. Síðan er næsta fyrirhugaða atvik **hundurinn við kakókofann**, samkvæmt [verklistanum](../ROADMAP.md).

## Flýtileiðir

[Framvinda](WORKLOG.md) · [Keyrsla og birting](../CONTRIBUTING.md) · [Atvik](ATVIK.md) · [Talblöðrur](TALBLODRUR.md) · [Vinnureglur](../AGENTS.md)
