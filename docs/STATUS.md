# Núverandi staða — byrja hér

Uppfært: **3. desember 2026** (`2026-12-03T15:20:53+00:00`).

## Þessum áfanga er lokið — Raven með samræmd myndgæði

**Raven-myndlagfæringin er prófuð, birt á GitHub Pages og staðfest á raunverulegu vefslóðinni.**

**[Opna leikinn](https://aron5109.github.io/adventugardurinn-i-haska/)** — veldu Raven til að prófa göngu eða Gully til að kalla hann að kamrinum, stað 10 á kortinu.

Gully og Raven voru minnkuð úr 256 × 384 í 40 × 60 px með ólíkum aðferðum. Allir 20 göngu-/kyrrstöðurammar Gully samsvöruðu LANCZOS; allir 20 Raven-rammarnir NEAREST. Sama NEAREST-minnkun var í öllum 32 síma-/vinnurömmunum. Fínar línur, hár og skygging Raven urðu því brotakennd.

- **LANCZOS við minnkun** er nú samræmt í göngu-, kyrrstöðu-, síma- og vinnurömmum. Leikurinn stækkar þá áfram með skörpum pixlum.
- Allir 40 Raven-rammarnir sem leikurinn notar hafa fengið þessa lagfæringu: 20 göngu-/kyrrstöðurammar og 20 kerru-/fötu-/fagnaðarrammar. Tólf símarammar Gully eru samræmdir við göngurammana hennar.
- Göngu-/kyrrstöðurammar Gully eru sjónrænt óbreyttir. Allar 17 leikmyndir og allir RGBA-pixlar utan persónureita göngumyndblaðsins eru óbreyttir. Frumteikningar, rammahnit, stærðir, fótfesta og leikjarök eru óbreytt.
- Nýtt `tools/build_walk_art.py` og uppfært `tools/build_incident_art.py` endurgera myndblöðin. GitHub Actions athugar bæði með `--check`.

[**Fyrir og eftir — samanburður úr leiknum**](qa/raven-2026-12-03/comparison.png) · [Nákvæmar mælingar og prófaniðurstöður](qa/2026-12-03-raven.json).

## Staðfest útgáfa og prófanir þessa áfanga

| Atriði | Niðurstaða |
| --- | --- |
| Leikjamyndir og prófuð HTML-skrá | [`fbf6993`](https://github.com/aron5109/adventugardurinn-i-haska/commit/fbf6993618bfb3b3f8362600f051d3f566f58efa). Síðari commit skrá lokaniðurstöður. |
| Birtingargrein | `gh-pages` [`ac9d101`](https://github.com/aron5109/adventugardurinn-i-haska/commit/ac9d1010d201fc88e84b6f932d7be4f003a4432c); `.nojekyll` varðveitt. |
| Atvikastýring og göngufær leið | **8/8** rökpróf. |
| Frumgerð | **16/16** erindispróf. |
| Sjálfstæð HTML-skrá | **16/16** erindispróf. |
| Raunveruleg GitHub Pages-vefslóð | **16/16** erindispróf; HTTP 200 og nákvæmlega sama HTML og prófaða skráin. |
| Myndblaðssamræmi | **40/40** göngu-/kyrrstöðurammar og **32/32** síma-/vinnurammar. Önnur bygging skilaði sömu bætum. |
| Upprunaleg persónumyndblöð | **96/96** rammar standast fyrri samræmisathugun. |
| GitHub-vinnslur | [Bygging og samræmispróf standast](https://github.com/aron5109/adventugardurinn-i-haska/actions/runs/47136297628); [birting tókst](https://github.com/aron5109/adventugardurinn-i-haska/actions/runs/47136702465). |
| Prófunarumhverfi | Chromium 158.0.8127.0; 1280×720, 390×844, 320×568 og 844×390, auk sýndarsnertiskjás. |

**56/56 án bilana: 48 vafrapróf og 8 rökpróf.** Fyrsta ferðin í hverri vafraprófun var gengin með lyklaborði á venjulegum leiktíma. Allir 28 síma-/kerru-/föturammar sáust í Canvas-teikniköllum. Allar fjórar stellingar í hverri Raven-hreyfingu voru einnig skoðaðar í sjónrænum samanburði. Skoðaðar voru skjámyndir úr birtum leik. Myndblaðs- og byggingarathuganir eru skráðar sérstaklega og ekki lagðar ofan á 56 prófin.

HTML: **4.901.542 bæti**. SHA-256: `f771324ffe8f8dfe2b506e50ef6d960212bb74016e7623b492c80758ae7c65a0`. Git-blob á báðum greinum: `af4a47f16971666bc442c0a99a76a934b328d16a`.

Fyrri heildarprófun kamarerindis og talblöðra (**119/119**) er varðveitt í [fyrri niðurstöðum](qa/2026-12-03-toilet.json). Öll talblöðruprófin voru ekki endurkeyrð fyrir þessa myndlagfæringu; JavaScript leiksins breyttist ekki. Vafraprófun vefslóðarinnar notaði netstaðgengil umhverfisins og undanþágu fyrir vottorð hans, án svarskipta eða staðbundinnar staðgengilssíðu.

## Núverandi spilun

Fyrsta erindið við útikamarinn (`rink_toilet`) er spilanlegt með Gully. Hún fær ábendingu frá skautagesti í texta, fer að dyrunum og notar **E / Hringja í Raven**. Símtalið spilar þrjár hreyfingar í 3,6 sekúndur; síðan fær hún aftur göngustjórn. Einn Raven kemur með kerru á um 10,1 sekúndu og vinnur með fötu í 8 sekúndur. Erindisspjaldið staðfestir verklok þótt Gully sé annars staðar. **Endurtaka erindið** byrjar nýja tilraun. Kort, stillingar og falinn vafraflipi stöðva framvindu.

## Það sem er enn óklárað

- Raven sem valin persóna er áfram í gönguprófun; hann hefur ekki eigið erindi enn.
- Skautagesturinn er textaábending. Sérhreyfður gestur og laus kerra/fata á jörðu bíða; munirnir sjást í vinnurömmum Raven.
- Fimm atvikasetningar tengjast kamrinum; hinar 6 Gully-setningarnar og 13 Raven-setningarnar eru enn aðeins prófanlegar með T.
- Hundurinn, önnur atvik, hungur/þorsti, uppgjör og tíu mínútna vakt eru ekki innleidd.
- Raunveruleg iOS-/Android-tæki, Safari og Firefox eru óprófuð. Sýndarskjástærðir eru ekki staðfesting á raunverulegum síma. Húmor og ferðatímar bíða ritstjórnarlegs/spilunarlegs mats.
- Smáletrið á bol Raven verður áfram of smátt til að lesa við þessa leikjastærð; útlit þess er nú samfelldara.

## Næsta afmarkaða skref

Raven-lagfæringunni er lokið. Notandinn getur nú metið útlitið við hlið Gully í birtum leik. Næsta fyrirhugaða leikjatvik er **hundurinn við kakókofann (3)** samkvæmt [verklistanum](../ROADMAP.md); það verk er ekki hafið. Ekki endurtaka staðfestingarvinnuna nema kóði/myndir breytist eða villa komi upp.

Við næsta spjall: lestu þessa skrá og `AGENTS.md`, athugaðu nýjustu `main` og `gh-pages` og taktu eitt afmarkað skref. Vistaðu breytingar og stöðu saman eftir áfangann.

## Flýtileiðir

[Framvinda](WORKLOG.md) · [Keyrsla og birting](../CONTRIBUTING.md) · [Atvik](ATVIK.md) · [Talblöðrur](TALBLODRUR.md) · [Vinnureglur](../AGENTS.md)
