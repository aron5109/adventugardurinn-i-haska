# Núverandi staða — byrja hér

Uppfært: **3. desember 2026** (`2026-12-03T14:24:54+00:00`). Þessi skrá er stutt afhending fyrir næsta spjall.

## Þessum áfanga er lokið

**Talblöðrurnar eru virkar og staðfestar í frumgerð, sjálfstæðri HTML-skrá og birtum leik.** Ný yfirferð skilaði 63/63 vafraprófunum án bilana. Engin breyting á leikjakóða eða endurbirting var nauðsynleg: nýjasta leikjaútgáfan hafði þegar verið birt.

**[Opna leikinn](https://aron5109.github.io/adventugardurinn-i-haska/)** — Hefja vakt → velja Gully eða Raven → T til að prófa setningarnar.

## Staðfest útgáfa og prófanir

| Atriði | Staða |
| --- | --- |
| Leikjakóði og HTML sem voru prófuð | [`9c3a176`](https://github.com/aron5109/adventugardurinn-i-haska/commit/9c3a176f3e8657c04e0ec445e27ff054baa1ef4f); seinni commit í þessum áfanga uppfæra skjöl og niðurstöður. |
| Birtingargrein | `gh-pages`: [`2ab80e9`](https://github.com/aron5109/adventugardurinn-i-haska/commit/2ab80e965b160bda0533b17368d00f28a1be1d47). |
| Frumgerð | **21/21** vafrapróf staðfest. |
| Sjálfstæð HTML-skrá | **21/21** vafrapróf staðfest. |
| Raunveruleg GitHub Pages-vefslóð | **21/21** vafrapróf staðfest. HTTP 200; nákvæmlega sama HTML og prófaða skráin. |
| GitHub-vinnslur | [Birting tókst](https://github.com/aron5109/adventugardurinn-i-haska/actions/runs/47124141956); [JavaScript og byggingarsamræmi standast](https://github.com/aron5109/adventugardurinn-i-haska/actions/runs/47124106243). |
| Prófunarumhverfi | Chromium 158.0.8127.0; 1280×720, 390×844, 320×568 og 844×390. |

Allar 61 setningarnar, T-röð og endurtekningar, línuskipting, nafnalitir, ganga, aðdráttur, hlé og endurstillingar stóðust. 200 sjálfvirkar setningar á persónu í hverri útgáfu voru prófaðar með hraðaðri leikklukku. Fyrsta sjálfvirka talblaðran var líka prófuð í rauntíma. [Nákvæmar niðurstöður](qa/2026-12-03-speech.json) · [Prófunarskýring](TALBLODRUR.md#prófunarlisti).

HTML SHA-256: `909ec4ab49a9cf066832be3e0c24d6fea210ce7c5646c6f263ec99b489be0b5e`. Git-blob á báðum greinum: `708fd036e95a8f5a1ea71b08434db9a94efbff44`.

## Það sem er enn óklárað

- Atvikasetningar: Gully á 8 og Raven 16. Þær eru prófanlegar með T en **ekki tengdar raunverulegum atvikum**.
- Sjálfvirka spjallið notar 12 almennar setningar Gully og 25 Raven. Fyrsta setning eftir 3 sekúndur, sýnileg í 3–5 sekúndur, síðan 25–45 sekúndna hlé; síðustu fimm eru útilokaðar við næsta val.
- Raunveruleg iOS-/Android-tæki, Safari og Firefox eru óprófuð. Húmor og tónn bíða ritstjórnarlegs mats.
- Núverandi leikur er gönguprófun. Tíu mínútna vakt og raunveruleg verkefni eru ekki innleidd.

## Næsta afmarkaða skref

Þessum staðfestingaráfanga er lokið; ekki endurtaka hann nema kóðinn breytist eða ný villa komi upp. Fyrsta fyrirhugaða leikjatvikið samkvæmt [verklistanum](../ROADMAP.md) er útikamarinn við svellið, símtal Gully og aðkoma Raven. Vinna að því hefst sem sérstakur áfangi. Tenging viðeigandi atvikasetninga fylgir þeirri innleiðingu.

Við upphaf næsta spjalls: lestu þessa skrá og `AGENTS.md`, athugaðu nýjustu GitHub-greinar og taktu síðan eitt afmarkað verk. Uppfærðu stöðuna og vistaðu á GitHub eftir hvert gagnlegt skref.

## Flýtileiðir

- [Talblöðrur og allar setningar](TALBLODRUR.md)
- [Framvinda í litlum áföngum](WORKLOG.md)
- [Keyrsla, prófanir og birting](../CONTRIBUTING.md)
- [Næsta leikjavirkni](../ROADMAP.md)
- [Vinnureglur næsta spjalls](../AGENTS.md)
