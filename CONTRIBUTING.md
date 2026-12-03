# Breytingar og viðbætur

## Prófa persónuvalið

Opnaðu `prototype/gardur.html`, ýttu á **Hefja vakt** og veldu Gully. Gakktu frá ljósbogunum og opnaðu **Stillingar → Aftur í persónuval** til að prófa Raven. Bein slóð á `prototype/personuval.html` opnar valskjáinn. Prófaðu líka örvatakka og Enter og athugaðu að báðar fígúrur sjáist frá toppi til táar á mjóum skjá.

## Breyta ramma Gully eða Raven

1. Finndu hreyfinguna í rammaskrá [Gully](docs/GULLY-SPRITES.md) eða [Raven](docs/RAVEN-SPRITES.md). Breyttu samsvarandi PNG-skrá í `frames/` undir nafni persónunnar í `assets/characters/`. Haltu 256 × 384 px myndfleti, gagnsæjum bakgrunni og festipunkti (128, 352).
2. Ef stellingin breytist skaltu uppfæra rammalýsinguna í `animations.json` í möppu sömu persónu. Fyrir nýja fjögurra ramma röð bætirðu við auðkenni, næsta raðnúmeri, skráarslóðum og lýsingum. Skráðu spilaröðina sem 01, 02, 03 og 04.
3. Settu upp Pillow og endurbyggðu atlasinn og Markdown-skrána með skipununum hér að neðan. Dæmið sýnir Raven. Fyrir Gully seturðu `gully` á eftir `--character`.
4. Berðu útlitið saman við persónublaðið og spilaðu hreyfinguna. Ef yfirlitsmyndin eða GIF-sýnishornið sýnir eldri stellingu skaltu uppfæra það með breytingunni.

```sh
python -m pip install -r requirements-dev.txt
python tools/sprites.py --character raven --refresh
python tools/sprites.py
```

Síðasta skipunin les eingöngu skrár. Hún prófar skráarnöfn, fjölda ramma, gagnsæi og stærð. Síðan setur hún rammana saman í minni og ber útkomuna saman við atlasinn, pixil fyrir pixil. Hún ber einnig rammaskrána saman við JSON-lýsingarnar.

Leikurinn notar 40 × 60 px útgáfur af persónurömmunum. Ganga og kyrrstaða eru í `assets/park/walk/sprites.webp`; símahreyfingar Gully og kerru-, fötu- og fagnaðarhreyfingar Raven eru í `assets/park/walk/incident.webp`. Eftir breytingar á viðkomandi frumrömmum skaltu endurbyggja leikjamyndblöðin og HTML-skrána:

```sh
python tools/build_walk_art.py
python tools/build_incident_art.py
python tools/bundle_walk.py
python tools/build_walk_art.py --check
python tools/build_incident_art.py --check
python tools/bundle_walk.py --check
```

Bæði myndblöðin nota **LANCZOS við minnkun** úr 256 × 384 px svo fínar línur og skygging varðveitist. Stækkun í leiknum notar áfram skarpa pixla (`nearest-neighbor`). Göngubyggingin uppfærir aðeins 40 persónureiti í fyrirliggjandi myndblaði og varðveitir leikmyndina og hnitin; `--check` ber sýnilega RGBA-pixla saman og hunsar aðeins RGB undir fullu gagnsæi. Atvikabyggingin endurgerir alla 32 síma-/vinnurammana og `prototype/park/incident-atlas.js`; `--check` ber pixla og hnit saman. Stærðir og fótfestipunktar haldast óbreyttir.

## Bæta við atviki eða persónu

- Lýstu því fyrst hvað spilarinn sér, hvernig Gully bregst við, hvað Raven gerir og hvernig má sjá að atvikinu sé lokið. [Atvikaskráin](docs/ATVIK.md) sýnir dæmi.
- Skráðu nýtt myndefni, eiganda hreyfingarinnar og notkun í [myndaskrána](docs/MYNDEFNI.md). Notaðu stöðug auðkenni á borð við `walk_left` og `phone_draw`.
- Haltu hugmyndum og opnum ákvörðunum á [verklistanum](ROADMAP.md). Þegar viðbót er komin inn skaltu skrá hvað breyttist í [breytingaskrána](CHANGELOG.md).
- GitHub Issue getur haldið utan um eina villu eða viðbót. Í pull request má tengja verkefnið, lýsa því sem hægt er að prófa og sýna mynd eða GIF þegar útlitið breytist.

## Uppfæra gönguprófunina

Opnaðu `prototype/gardur.html` til að prófa breytingar á kortinu, stýringunni eða myndavélinni. Staðir og árekstrasvæði eru í `prototype/park/world.js`. Í `prototype/park/camera.js` eru fastur snúningur og halli kortsins. Vörpun kortsins og göngustýringin eru í `prototype/park/gardur.js`.

Keyrðu `python tools/bundle_walk.py` eftir breytingar og opnaðu svo `demo/gonguprofun.html` í vafra. Sú skrá inniheldur myndir, stíl og kóða og má færa hana eina og sér milli tækja.

Keyrðu `python tools/bundle_walk.py --check` áður en breytingar fara inn. Skipunin breytir engum skrám og skilar villu ef sjálfstæða HTML-skráin vantar eða passar ekki við frumkóðann. GitHub Actions keyrir sömu athugun, samræmispróf beggja leikjamyndblaða, JavaScript-setningafræðiprófun og rökpróf kamarerindisins undir **Staðfesta gönguprófun**. Athugunin birtir ekki leikinn sjálfkrafa.

## Prófa fyrsta erindið

Veldu **Gully**, opnaðu kortið og finndu **kamarinn, stað 10**. Framan við dyrnar opnar **E** eða **Hringja í Raven** símann. Prófaðu fyrst **Hætta við** og hringdu síðan í Raven. Símtalið tekur 3,6 sekúndur; þá fær Gully aftur göngustjórn. Raven kemur með kerru á um 10,1 sekúndu og vinnur með fötu í 8 sekúndur. Gakktu í burtu og athugaðu að verklok birtist samt á erindisspjaldinu.

Prófaðu endurtekna staðfestingu símtals, hlé með kort/stillingar opin, endurræsingu meðan erindið er í gangi og **Endurtaka erindið** eftir verklok. Raven sem valin persóna á áfram að vera í gönguprófun án erindis. Skautagesturinn er textaábending; sérfígúra hans og sjálfstæð kerra/fata á jörðinni bíða.

Staða, tímasetningar og leið Raven eru í `prototype/park/incident.js`; viðmót og teikning í `prototype/park/gardur.js`. Leiktími knýr allt erindið. Það stöðvast þegar gluggi er opinn eða vafraflipi er falinn og notar enga óháða tímakalla.

```sh
node tools/check_incident_logic.cjs
node tools/check_incident.cjs prototype/gardur.html
node tools/check_incident.cjs demo/gonguprofun.html
```

Rökprófið þarf aðeins Node.js og athugar meðal annars leiðina með raunverulegum árekstrakóða. Vafraprófið notar Playwright samkvæmt uppsetningunni hér fyrir neðan. Fyrsta ferðin er gengin með lyklaborði á venjulegum leiktíma; sérpróf fyrir endurræsingu og snertistýringu staðsetja Gully við dyrnar sem prófundirbúning. `INCIDENT_SCREENSHOTS` má vísa á möppu fyrir skjámyndir. Skráðu útgáfu, niðurstöður og takmarkanir í [STATUS.md](docs/STATUS.md); keyrsluskipanir einar eru ekki staðfest prófun.

## Prófa pylsubarinn

Pylsubarinn er staður 16. Gakktu frá ljósbogunum að opnu dyrunum, inn á gólfið og að afgreiðsluborðinu. Prófaðu báðar pylsutegundir, **Hætta við**, fulla orku og tómt veski. Kostnaður er 750 kr., upphafsveski 1.500 kr. og endurheimt allt að 25 orkustig eftir tveggja sekúndna borðunarhreyfingu. Endurtekin kaup á meðan borðað er mega ekki taka meiri pening eða gefa tvöfalda orku.

`prototype/park/hotdog.js` skilgreinir innra göngusvæðið, inngang, leikjaveski og kaup; `gardur.js` tengir það við myndir, viðmót og leiktíma. Hnit persónunnar á aðalkortinu haldast aðskilin frá innri hnitum. Prófaðu kort, stillingar, falinn flipa, útgöngu, endurkomu, endurræsingu og persónuskipti. Raven heldur áfram sínu erindi meðan spilarinn er inni þegar ekki er gert hlé.

```sh
python tools/build_shop_art.py
python tools/bundle_walk.py
python tools/build_shop_art.py --check
python tools/bundle_walk.py --check
node tools/check_hotdog_logic.cjs
node tools/check_hotdog.cjs prototype/gardur.html
node tools/check_hotdog.cjs demo/gonguprofun.html
```

Myndfrumskrár eru í `assets/park/shop/source/`; leikjamyndir í `assets/park/shop/`. [Myndlýsingar og uppruni](docs/PYLSUBAR-MYNDEFNI.md). Vafraprófun notar sömu Playwright-uppsetningu og önnur próf. `HOTDOG_SCREENSHOTS` vistar skjámyndir. Fyrsta ferðin er raunveruleg lyklaborðsganga; sérpróf setja upp afmarkaðar stöður til að prófa mörk kaupanna. Prófaðu líka raunverulegu Pages-slóðina eftir birtingu og skráðu niðurstöður, ekki aðeins skipanir.

## Prófa talblöðrur og setningar

Veldu persónu og ýttu á **T** á leikskjánum. Gully á 20 setningar og Raven 41. T sýnir fyrst almennar athugasemdir og síðan atvikasetningar. Tvær atvikasetningar Gully og þrjár Raven tengjast nú kamrinum; hinar eru enn eingöngu í T-prófun. [Virkni, nákvæmar tengingar og setningalistar](docs/TALBLODRUR.md).

Vafraprófið notar Node.js og Playwright. Settu upp prófunartólin einu sinni úr rót verkefnisins:

```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium
```

Keyrðu síðan frumgerðina og sjálfstæðu útgáfuna:

```sh
node tools/check_speech.cjs prototype/gardur.html
node tools/check_speech.cjs demo/gonguprofun.html
```

Prófið opnar raunverulegan Chromium-vafra án sýnilegs glugga, velur báðar persónur og prófar T-röðina, teiknaðan texta, göngu, aðdrátt, hlé og endurstillingar. Fyrsta sjálfvirka setningin er prófuð í rauntíma; lengri runur af slembnum setningum nota hraðaðan leiktíma. Prófun á fjórum skjástærðum kemur ekki í stað spilaprófunar á eigin síma eða í öðrum vöfrum.

`CHROMIUM_PATH` má vísa á fyrirliggjandi Chromium-forrit. `SPEECH_SCREENSHOTS` má vísa á möppu fyrir skjámyndir. Vafraprófin eru keyrð sérstaklega; sjálfvirka GitHub-prófunin athugar setningafræði, samræmi leikjamyndblaða og byggðu skrárinnar og rök kamarerindisins.

## Birta gönguprófun á GitHub Pages

GitHub Pages birtir rót greinarinnar `gh-pages`. Við nýja útgáfu skaltu endurbyggja og prófa `demo/gonguprofun.html` á `main`, afrita hana sem `index.html` á `gh-pages` og ýta breytingunni á þá grein. Skráin `.nojekyll` fylgir svo GitHub þjóni leiknum sem kyrrstæðri vefsíðu. Framvinda birtist undir **Actions → pages build and deployment**. Uppfærsla á `main` ein og sér uppfærir ekki þessa birtu leikjaútgáfu.

Þegar birting hefur heppnast skaltu prófa sjálfa vefslóðina:

```sh
node tools/check_incident.cjs https://aron5109.github.io/adventugardurinn-i-haska/
node tools/check_speech.cjs https://aron5109.github.io/adventugardurinn-i-haska/
```

Staðfestu líka að birt `index.html` sé sama skrá og prófaða `demo/gonguprofun.html`, til dæmis með SHA-256-gildi. Skráðu dagsetningu, hvaða útgáfur voru prófaðar og raunverulegar niðurstöður í [stöðuskrána](docs/STATUS.md) og tengda niðurstöðuskrá. Fyrri talblöðruprófanir eru varðveittar í [talblöðruskjalinu](docs/TALBLODRUR.md#prófunarlisti).
