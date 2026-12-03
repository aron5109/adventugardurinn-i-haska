# Núverandi staða — byrja hér

Uppfært: **3. desember 2026** (`2026-12-03T16:02:23+00:00`).

## Pylsubarinn er prófaður — birting bíður

**Gagnvirki pylsubarinn er tilbúinn og staðbundin próf standast. Ný Pages-birting og prófun á raunverulegu vefslóðinni bíða enn í þessari vistun.**

Frumkóði og prófuð HTML-skrá: [`4e2f8ea`](https://github.com/aron5109/adventugardurinn-i-haska/commit/4e2f8ea1b5d7e5862aeae20d362788dd6244d82c). GitHub Pages er enn á Raven-útgáfunni [`ac9d101`](https://github.com/aron5109/adventugardurinn-i-haska/commit/ac9d1010d201fc88e84b6f932d7be4f003a4432c).

## Núverandi virkni

- **Pylsubarinn, staður 16**, hefur nýtt ytra byrði með opnum inngangi fyrir 170° snúning og 40° halla garðsins.
- Gully og Raven geta gengið inn og út. Sérstakt innra göngusvæði sýnir afgreiðsluborð, starfsmann, pylsuvél, matseðil og drykkjaskáp.
- Við borðið opnar **E / Kaupa pylsu** matseðil og starfsmaðurinn spyr **„Má bjóða þér pylsu?“**. Pylsa með öllu og pylsa með tómatsósu kosta báðar **750 kr.**
- Upphafsveski er **1.500 kr.** Persónan borðar sýnilega í **tvær sekúndur** og fær **allt að 25 orkustig**, aldrei yfir hámark. Hætta við er gjaldfrjálst; full orka, of lítið fé og tvöföld staðfesting geta ekki valdið aukakaupum.
- Kortið heldur stöðu við barinn. Kamarerindi Raven heldur áfram meðan Gully er inni. Opnir gluggar og falinn vafraflipi gera hlé. Endurræsing og persónuval hreinsa kaup og veski.

[Leikhegðun og stillanleg gildi](PYLSUBARINN.md) · [Frummyndir og myndlýsingar](PYLSUBAR-MYNDEFNI.md).

## Staðfest prófun fyrir birtingu

| Prófun | Niðurstaða |
| --- | --- |
| Pylsubarsrök: inngangur, gólf, kaup, borðun, útganga og endurræsing | **11/11** |
| Fyrri atvikarök og gönguleið Raven | **8/8** |
| Pylsubarinn í frumgerð | **21/21** |
| Pylsubarinn í sjálfstæðri HTML-skrá | **21/21** |
| Fyrra kamarerindi í frumgerð | **16/16** |
| Fyrra kamarerindi í sjálfstæðri HTML-skrá | **16/16** |
| Talblöðrur í sjálfstæðri HTML-skrá | **21/21** |
| Birting á GitHub Pages og próf raunverulegrar slóðar | **Bíður** |

**114/114 án bilana: 95 vafrapróf og 19 rökpróf.** Fyrsta ferð í hverju pylsubarprófi er gengin með lyklaborði frá ljósbogunum á venjulegum leiktíma, án tilfærslu persónunnar. Síðari afmörkuð jaðartilvik stilla hnit/orku í prófunaruppsetningu. Engar ómeðhöndlaðar vafravillur.

Chromium **158.0.8127.0**; **1280×720, 390×844, 320×568 og 844×390**, auk sýndarsnertiskjás. Stuttur láréttur skjár notar venjulegt lóðrétt skrun í matseðlinum. Viðbótarpróf á frumgerð og HTML-skrá staðfesti að báðir hnappar kæmu á skjá eftir skrun, Hætta við kostaði ekkert og Kaupa pylsu ræsti borðun. Þessar afmörkuðu viðbótarathuganir eru ekki lagðar ofan á 114 prófin. Próf falins vafraflipa hermir eftir `document.hidden`; raunveruleg stýrikerfisfærsla apps í bakgrunn var ekki prófuð.

Frumgerðarpróf kamarerindis var keyrt á fyrsta áfanga; eina síðari leikjabreytingin var afmörkuð CSS-lagfæring á pylsubarspjaldinu. Erindiskóði og stílar þess breyttust ekki. Bæði seinni HTML-prófin voru keyrð á lokaútgáfu.

[**Nákvæmar prófaniðurstöður og fyrri bilanir**](qa/2026-12-03-hotdog.json). Fyrstu próf skiluðu 18/21 í hvorri útgáfu: ein lítil skörun spjalda á láréttum skjá og tvær villur í prófunarharness voru leiðréttar. Persónustærð innandyra, endurinnkoma og íslensk þúsundaskil voru einnig yfirfarin og löguð. Fyrri misheppnaðar keyrslur og stöðvuð hlutakeyrsla eru ekki taldar í lokafjöldanum.

Myndsmiður, JavaScript, HTML-samræmi og rökpróf standast í [GitHub Actions](https://github.com/aron5109/adventugardurinn-i-haska/actions/runs/47145142456). HTML: **5.772.646 bæti**. SHA-256: `ddeff382ec0ba80ef37946f5b23767b16d8694365915bb21d38cc65d7deb807b`. Git-blob: `f509160d40fa71b44297b186c4b6fba52855819e`.

## Næsta skref til að ljúka

1. Birta sama prófaða HTML-blob sem `gh-pages/index.html`; varðveita `.nojekyll` og vænt fyrra commit.
2. Staðfesta Pages-vinnslu, HTTP 200 og nákvæmlega sama HTML á raunverulegri vefslóð.
3. Keyra pylsubarpróf á vefslóðinni, skoða birtar skjámyndir og skrá lokaniðurstöður hér og í QA/WORKLOG.

## Þekkt mörk

- Leikjaveski er fyrir þessa prófun og endurstillist; engin raunveruleg greiðsla eða vistað peningakerfi.
- Pylsan endurheimtir orku. Hungur, þorsti, hundurinn, önnur atvik, uppgjör og heil tíu mínútna vakt bíða.
- Raven hefur ekki eigið erindi enn. Skautagesturinn við kamarinn er textaábending.
- Raunveruleg iOS-/Android-tæki, Safari og Firefox eru óprófuð. Sýndarskjástærðir eru ekki prófun á raunverulegum síma.

## Flýtileiðir

[Framvinda](WORKLOG.md) · [Pylsubarinn](PYLSUBARINN.md) · [Keyrsla og birting](../CONTRIBUTING.md) · [Atvik](ATVIK.md) · [Talblöðrur](TALBLODRUR.md) · [Vinnureglur](../AGENTS.md)
