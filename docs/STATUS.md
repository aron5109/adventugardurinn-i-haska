# Núverandi staða — byrja hér

Uppfært: **3. desember 2026** (`2026-12-03T14:58:53+00:00`).

## Þessum áfanga er lokið

**Fyrsta erindið við útikamarinn (`rink_toilet`) er spilanlegt með Gully og staðfest á GitHub Pages.**

**[Opna leikinn](https://aron5109.github.io/adventugardurinn-i-haska/)** — Hefja vakt → Gully → finna kamarinn, stað 10 á kortinu → **E / Hringja í Raven** við dyrnar → velja Raven.

Gully fær ábendingu frá skautagesti í texta. Símtalið spilar þrjár hreyfingar í 3,6 sekúndur; síðan fær hún aftur göngustjórn. Einn Raven kemur með kerru á um 10,1 sekúndu og vinnur með fötu í 8 sekúndur. Erindisspjaldið staðfestir verklok þótt Gully sé annars staðar. **Endurtaka erindið** byrjar nýja tilraun. Kort, stillingar og falinn vafraflipi stöðva framvindu.

## Staðfest útgáfa og prófanir

| Atriði | Niðurstaða |
| --- | --- |
| Leikjakóði og prófuð HTML-skrá | [`383aa10`](https://github.com/aron5109/adventugardurinn-i-haska/commit/383aa10fdcb3d99cf1df801ea73ac36cf8dd2c11). Síðari commit skrá niðurstöður birtingar. |
| Birtingargrein | `gh-pages` [`454534d`](https://github.com/aron5109/adventugardurinn-i-haska/commit/454534d914c587cadb9d2e5104e477e27d2ed274); `.nojekyll` varðveitt. |
| Atvikastýring, göngufær leið og endurstillingar | **8/8** rökpróf. |
| Frumgerð | **16/16** erindispróf og **21/21** talblöðrupróf. |
| Sjálfstæð HTML-skrá | **16/16** erindispróf og **21/21** talblöðrupróf. |
| Raunveruleg GitHub Pages-vefslóð | **16/16** erindispróf og **21/21** talblöðrupróf; HTTP 200 og nákvæmlega sama HTML og prófaða skráin. |
| GitHub-vinnslur | [JavaScript, bygging og atvikastýring standast](https://github.com/aron5109/adventugardurinn-i-haska/actions/runs/47132157748); [birting tókst](https://github.com/aron5109/adventugardurinn-i-haska/actions/runs/47132265844). |
| Prófunarumhverfi | Chromium 158.0.8127.0; 1280×720, 390×844, 320×568 og 844×390, auk sýndarsnertiskjás. |

**119/119 án bilana: 111 vafrapróf og 8 rökpróf.** Fyrsta ferðin í hverju erindisprófi var gengin með lyklaborði á venjulegum leiktíma, þar á meðal á HTTPS-vefslóðinni. Allir 28 síma-/kerru-/föturammar sáust í Canvas-teikniköllum. Prófað var að ganga frá, hætta við símtal, staðfesta það aftur, gera hlé, endurtaka, endurræsa og skipta um persónu. Skjámyndir skoðaðar; staðarheiti á mjóum skjá og stöður við sýnilegar dyr leiðrétt. [Sundurliðaðar niðurstöður, skráarauðkenni og umhverfistakmarkanir](qa/2026-12-03-toilet.json).

HTML: **4.823.990 bæti**. SHA-256: `394d98d7c8dfbcfc12917c263da327e82cbe354bfd6e8ed384f937915c109a80`. Git-blob á báðum greinum: `135208b156a85d1442ba890a4d551a9f4f53eaef`.

## Það sem er enn óklárað

- Raven sem valin persóna er áfram í gönguprófun; hann hefur ekki eigið erindi enn.
- Skautagesturinn er textaábending. Sérhreyfður gestur og laus kerra/fata á jörðu bíða; munirnir sjást í vinnurömmum Raven.
- Fimm atvikasetningar tengjast þessu erindi; hinar 6 Gully-setningarnar og 13 Raven-setningarnar eru enn aðeins prófanlegar með T.
- Hundurinn, önnur atvik, hungur/þorsti, uppgjör og tíu mínútna vakt eru ekki innleidd.
- Raunveruleg iOS-/Android-tæki, Safari og Firefox eru óprófuð. Sýndarskjástærðir eru ekki staðfesting á raunverulegum síma. Húmor og ferðatímar bíða ritstjórnarlegs/spilunarlegs mats.

## Næsta afmarkaða skref

Ekki endurtaka þennan staðfestingaráfanga nema kóði breytist eða villa komi upp. Næsta fyrirhugaða leikjatvik er **hundurinn við kakókofann (3)**, samkvæmt [verklistanum](../ROADMAP.md): fyrst eitt sjálfstætt atvik, síðan samspil við Raven meðan hann sinnir kamrinum. Það verk er ekki hafið í þessum áfanga.

Við næsta spjall: lestu þessa skrá og `AGENTS.md`, athugaðu nýjustu `main` og `gh-pages` og taktu eitt afmarkað skref. Vistaðu breytingar og stöðu saman eftir áfangann.

## Flýtileiðir

[Framvinda](WORKLOG.md) · [Keyrsla og birting](../CONTRIBUTING.md) · [Atvik](ATVIK.md) · [Talblöðrur](TALBLODRUR.md) · [Vinnureglur](../AGENTS.md)
