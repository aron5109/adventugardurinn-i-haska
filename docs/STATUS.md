# Núverandi staða — byrja hér

Uppfært: **3. desember 2026** (`2026-12-03T15:58:41+00:00`).

## Núverandi áfangi — gagnvirkur pylsubar, tilbúinn í heildarprófun

**Kóði, myndir og sjálfstæð HTML-skrá eru vistuð; fyrsta heildarprófun fann lagfæringar sem eru nú tilbúnar í endurprófun. Nýi pylsubarinn er ekki enn birtur á GitHub Pages í þessari stöðuvistun.**

Nýjasta staða við upphaf verks: `main` á `c26aad7704b7fa38dd53e9d706e61f9aa515809d`, `gh-pages` á `ac9d1010d201fc88e84b6f932d7be4f003a4432c`. Birt útgáfa hefur enn Raven-myndlagfæringuna. [Opna leikinn](https://aron5109.github.io/adventugardurinn-i-haska/).

## Það sem er innleitt í þessum áfanga

- **Pylsubarinn, staður 16**, hefur nýja 16-bita leikmynd með sýnilegu þaki og opnum inngangi fyrir 170° snúning og 40° halla garðsins.
- Gully og Raven geta gengið inn um dyrnar, gengið á gólfinu innandyra og út aftur. E og aðgerðarhnappur bjóða einnig inn-/útgöngu nálægt dyrum.
- Innandyra sjást afgreiðsluborð, starfsmaður, pylsuvél, matseðill og drykkjaskápur. Afgreiðslan er virk við borðið með **E / Kaupa pylsu** og spyr **„Má bjóða þér pylsu?“**
- **Pylsa með öllu** og **Pylsa með tómatsósu** kosta báðar **750 kr.** Kaupa pylsu / Hætta við; ekkert tekið fyrir að hætta við.
- Upphafsveski er **1.500 kr.** Persónan borðar í **tvær sekúndur** og endurheimtir **allt að 25 orkustig**, aldrei umfram hámark. Kaup eru varin gegn endurtekningu, fullri orku og ónógu fé.
- Innandyra er sérstök göngustaða. Kortið heldur staðsetningu við barinn og kamarerindi Raven heldur áfram úti. Opnir gluggar og falinn vafraflipi gera hlé. Endurræsing og nýtt persónuval hreinsa kaup og veski.
- Frummyndir, myndlýsingar, myndsmiður og próf eru varðveitt. [Leikhegðun og stillanleg gildi](PYLSUBARINN.md) · [Myndefni og uppruni](PYLSUBAR-MYNDEFNI.md).

## Fyrsta heildarprófun og lagfæringar

Fyrsta útgáfa var [vistuð á main](https://github.com/aron5109/adventugardurinn-i-haska/commit/d4c3583b5418649d827e48ddedf69297d98b7ec0) áður en heildarprófin hófust. [GitHub-bygging og rökpróf](https://github.com/aron5109/adventugardurinn-i-haska/actions/runs/47144428576) stóðust.

- Fyrstu vafrapróf pylsubars: **18/21** bæði í frumgerð og sjálfstæðri HTML-skrá. Ekki merkt sem lokastaðfesting.
- Ein viðmótsvilla: spjald pylsubars skaraðist við persónuspjald um 2,34 px við 844×390. Uppsetning þess á lágum láréttum skjá var lagfærð; heildarendurpróf bíður í þessari vistun.
- Tvær bilanir voru í prófunarharness: áætluð leið lá of þétt við skilti og varaprófun byrjaði með 20 orku þótt hámarksprófið gerði ráð fyrir meiri orku. Leiðarval hefur nú 6 eininga svigrúm og varastaðan er 55. Árekstrakorti leiksins var ekki breytt.
- Afmörkuð endurprófun gekk frá ljósbogunum í gegnum dyrnar á venjulegum leiktíma: **108 sýni af lyklaborðsgöngu, 547,1 kortaeiningar**, engin tilfærsla persónu í ferðinni.
- Fyrra kamarerindið stóðst **16/16** vafrapróf frumgerðar. Bundluð erindis-/talblöðrupróf bíða uppfærðrar HTML-skrár; stöðvuð hlutakeyrsla telst ekki lokið próf.

## Hvað er staðfest við þessa vistun?

- **11/11 rökpróf pylsubars** og **8/8 fyrri rökpróf kamarerindis** standast.
- JavaScript-setningafræði, myndsmiður og byggingarsamræmi hafa verið athuguð.
- Stutt upphafsprófun í Chromium opnaði byggingu, innra rými og matseðil án ómeðhöndlaðrar vafravillu. Skjámyndir voru skoðaðar á 1280×720 og 390×844. Sjónræn yfirferð leiddi til stærri persónu innandyra svo hún passi við borð og starfsmann.
- Óháð kóðayfirferð fór yfir afgreiðsluvörn, hlé, endurræsingu, kortastöðu og áframhald kamarerindis. Endurinnkoma var löguð svo hægt sé að snúa við strax eftir útgöngu án þess að ganga lengra frá dyrunum.

**Enn óstaðfest í þessari færslu:** heildarvafrapróf frumgerðar og sjálfstæðu HTML-skrárinnar, endurpróf kamarerindis í HTML-skrá og talblöðru, CI þessarar lagfæringar, ný Pages-birting og prófun raunverulegrar vefslóðar. Ekki telja fyrri Raven-/kamarpróf sem ný próf þessa áfanga.

## Næstu skref til að ljúka þessum áfanga

1. Keyra heildarpróf pylsubars á frumgerð og sjálfstæðri HTML-skrá. Prófa lyklaborðsgöngu, kaup/hætta við, orku/veski, hlé, útgöngu, endurinnkomu, persónuskipti, símanotkun og fjórar skjástærðir.
2. Endurprófa fyrra kamarerindi og talblöðrur þar sem leikjakóði hefur breyst. Skoða skjámyndir og laga staðfest vandamál.
3. Vista prófaða útgáfu og stöðu á `main`; birta nákvæmlega sama HTML-blob sem `gh-pages/index.html` með `.nojekyll` varðveittri.
4. Staðfesta vinnslur, raunverulega vefslóð, skráarsamræmi og vafraprófun. Skrá lokaniðurstöður í `docs/qa/2026-12-03-hotdog.json` og uppfæra þessa stöðu.

## Þekkt mörk

- Leikjaveski er fyrir þessa prófun og endurstillist; engin raunveruleg greiðsla eða vistað peningakerfi.
- Pylsan endurheimtir orku. Hungur, þorsti, hundurinn, önnur atvik, uppgjör og heil tíu mínútna vakt bíða.
- Raven hefur ekki eigið erindi enn. Skautagesturinn við kamarinn er textaábending.
- Raunveruleg iOS-/Android-tæki, Safari og Firefox eru óprófuð. Sýndarskjástærðir eru ekki prófun á raunverulegum síma.
- Fyrri [Raven-niðurstöður](qa/2026-12-03-raven.json) og [kamarprófanir](qa/2026-12-03-toilet.json) eru varðveittar.

## Flýtileiðir

[Framvinda](WORKLOG.md) · [Pylsubarinn](PYLSUBARINN.md) · [Keyrsla og birting](../CONTRIBUTING.md) · [Atvik](ATVIK.md) · [Talblöðrur](TALBLODRUR.md) · [Vinnureglur](../AGENTS.md)
