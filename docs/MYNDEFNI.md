# Myndefni leiksins

## Snjóvaktin

Frumteikningar í [winter-snowball.js](../prototype/park/winter-snowball.js), [winter-roamers.js](../prototype/park/winter-roamers.js) og [winter-trailer.js](../prototype/park/winter-trailer.js) mynda aðskildar persónur, bíl og kerru við spilun. Raven notar áfram upprunalega gönguramma; símtalið endurnýtir mynd hans og fyrirliggjandi hreyfingu Gully. [Sýnishorn af spilun](qa/snjovaktin-2026-12-07/).

## Gully

[Rammasafnið](GULLY-SPRITES.md) sýnir hvernig hver rammi lítur út og hvenær hann nýtist. Gully ber gleraugu, er með stutt brúnt hár og klæðist ólífugrænni úlpu með ljósum loðkraga. Kraginn, hárið og gleraugun þurfa að þekkjast í lítilli leikjafígúru.

| Skrá | Innihald og notkun |
| --- | --- |
| [frames](../assets/characters/gully/frames) | Ein mappa á hreyfingu og fjórar PNG-skrár í hverri. Þessar skrár eru grunnurinn að samsetta myndblaðinu. |
| [sheet.png](../assets/characters/gully/sheet.png) | Gagnsær 1024 × 4608 px atlas. Fjórir dálkar og tólf raðir, án bila. |
| [animations.json](../assets/characters/gully/animations.json) | Raðnúmer, skráarslóð og íslensk lýsing fyrir hvern ramma. Inniheldur einnig stærð, festipunkt og tillögu að spilun. |
| [overview.png](../assets/characters/gully/overview.png) | Merkt persónublað. Dálkahóparnir sýna göngu, bið og símtal, svo viðbrögð. Notað við yfirferð. |
| [preview.gif](../assets/characters/gully/preview.gif) | Sýnishorn af þremur hreyfingum í einu. Röðin í GIF-myndinni er valin fyrir kynningu. |

Uppruni hvers ramma í atlasnum er `x = dálkur × 256`, `y = röð × 384`. Raðnúmer úr JSON-skránni er núllgrundað. Rammi sem heitir `_03.png` er í dálki 2. Skerðu 256 × 384 px reit við þessi hnit og teiknaðu hann við heimsstöðu persónunnar að frádregnum festipunktinum (128, 352). Við aðdrátt á að halda brúnum pixlanna skörpum, til dæmis með nearest-neighbor stækkun.

## Raven

![Raven í kyrrstöðu, á gangi og með fötuna.](../assets/characters/raven/model.png)

[Fyrirmyndablaðið](../assets/characters/raven/model.png) er 779 × 472 px. Það sýnir þrjár heilar fígúrur, frá vinstri til hægri.

| Stelling | Lýsing | Hvernig hún nýtist |
| --- | --- | --- |
| Kyrrstaða | Raven snýr fram með hendur við mjaðmir. Höfuðband, sólgleraugu og Hellfire Club-merkið þurfa að sjást. | Viðmiðun fyrir stellingu, fatnað og hlutföll. |
| Gönguskref | Hliðarsýn til hægri, fætur í sundur og handleggur sveiflast fram. | Viðmiðun fyrir lengd skrefs og líkamsstöðu. |
| Með fötu | Raven snýr lítillega til hliðar og heldur á grárri fötu. | Sérstaða hans í persónuvalinu og fyrirmynd fyrir klósettatvikið. |

[Rammasafn Raven](RAVEN-SPRITES.md) lýsir öllum 48 leikjarömmunum. Þeir hafa sömu stærð og festipunkt og rammar Gully. Kerran og fatan fylgja Raven í vinnuröðunum sem kamarerindið notar nú. Sérmyndir af þessum hlutum á jörðinni bíða.

| Skrá | Innihald |
| --- | --- |
| [frames](../assets/characters/raven/frames) | Fjórar gönguáttir, kerra, þrjár fötuhreyfingar, kyrrstaða, áhyggjur, umhugsun og fögnuður. Ein mappa á röð. |
| [sheet.png](../assets/characters/raven/sheet.png) og [animations.json](../assets/characters/raven/animations.json) | 1024 × 4608 px myndblað og hnit, heiti, lýsing og spilaröð fyrir hvern ramma. |
| [overview.png](../assets/characters/raven/overview.png) og [preview.gif](../assets/characters/raven/preview.gif) | Allir rammar merktir á einu blaði og stutt sýnishorn af hreyfingunum. |

## Allar myndir í viðmótinu

| Mynd | Stærð | Hvar hún birtist |
| --- | --- | --- |
| [start.png](../assets/screens/start.png) | 1672 × 941 | Upprunalegi byrjunarskjárinn. Leikurinn birtir [vefútgáfu myndarinnar](../assets/park/walk/start.webp) með virkum hnöppum og notar [útskurð af ljósbogunum](../assets/park/walk/start-portrait.webp) á lóðréttum skjám. |
| [selection.png](../assets/screens/selection.png) | 1440 × 810 | Skjáskot af virkri valmynd með Gully valda. Til samanburðar þegar útlitið breytist. |
| [gully.webp](../assets/menu/gully.webp) | 270 × 480 | Gully með símann við eyrað, á litlum snjóbletti. Birtist á spjaldi Gully í persónuvalinu. |
| [raven.webp](../assets/menu/raven.webp) | 270 × 480 | Raven með fötu á snjóbletti. Birtist á spjaldi Raven í persónuvalinu. |
| [winter-path.webp](../assets/menu/winter-path.webp) | 1672 × 489 | Útskurður af göngustígnum undir ljósbogunum. Bakgrunnur úr fyrstu útgáfu persónuvalsins. |
| [sprig.webp](../assets/menu/sprig.webp) | 103 × 57 | Kvistur við fyrirsögn persónuvalsins. Sama mynd er spegluð hægra megin. |

Persónuvalið notar heilar leikjafígúrur. Andlitsmyndirnar úr fyrstu skissunum voru teknar úr því. Hakið á valinni persónu, reitirnir fyrir eiginleikana og hnappar eru teiknuð með CSS í [persónuvalinu](../prototype/gardur.html).

## Garðurinn

[Vetrarkortið og staðaskráin](LEIKSVAEDI.md) tengja hverja af 12 skissunum við réttan stað. [Ljósmyndaskráin](../assets/park/references/README.md) sýnir hvaða fyrirmynd tilheyrir hverju númeri. Gönguprófunin notar [snjóþakinn grunn](../assets/park/walk/grunnur.webp), [samsett myndblað](../assets/park/walk/sprites.webp) og [rammahnit](../prototype/park/atlas.js). Báðar persónur nota 40 × 60 px útgáfur af fjórum gönguröðum og kyrrstöðu úr sínum persónusöfnum.

### Myndir í fyrsta erindinu

[`incident.webp`](../assets/park/walk/incident.webp) er gagnsætt 160 × 480 px myndblað með **32 fyrirliggjandi römmum**, hverjum í 40 × 60 px stærð. Gully á þrjár raðir fyrir símann; Raven fimm fyrir kerru, fötu og fögnuð. Upprunalegu PNG-skrárnar eru minnkaðar með LANCZOS og vistaðar í WebP án frekara upplýsingataps, eins og göngurammarnir eftir samræmingu myndgæða Raven. Stækkun í leiknum heldur pixlunum skörpum. Engar nýjar persónuteikningar bættust við.

| Eigandi | Hreyfingar | Notkun í `rink_toilet` |
| --- | --- | --- |
| Gully | `phone_draw`, `phone_talk`, `phone_pocket` | Tekur upp símann, talar og setur hann aftur í vasann. |
| Raven | `cart_pull` | Kemur með kerruna eftir staðfest símtal. Hliðarsýnin speglast með göngustefnunni á skjánum. |
| Raven | `bucket_lift`, `bucket_carry`, `bucket_pour`, `happy` | Vinnur til hliðar við dyr kamarsins og fagnar að verki loknu. |

[`tools/build_incident_art.py`](../tools/build_incident_art.py) býr til myndblaðið og [`incident-atlas.js`](../prototype/park/incident-atlas.js). `--check` ber pixla og rammahnit saman við upprunalegu myndirnar. Fótfestipunkturinn helst í sömu hlutföllum og í göngurömmunum: `(20, 55)` í 40 × 60 px reit.

Erindisspjald og símavalmynd eru HTML/CSS; staðarmerki, kortahringur og vinnumælir eru teiknuð á Canvas. Skautagesturinn kemur aðeins fram í textaábendingu.

### Pylsubarinn

Pylsubarinn á stað 16 notar sérstakar nýjar leikjamyndir í stað gömlu myndarinnar á sameiginlega myndblaðinu. Þær voru gerðar fyrir valið sjónarhorn og raunverulega göngu inn og út.

| Skrá | Stærð | Notkun |
| --- | --- | --- |
| [exterior.webp](../assets/park/shop/exterior.webp) | 320 × 194 | Gagnsæ bygging með opnum inngangi; sýnilegur þröskuldur er festipunktur á kortinu. |
| [interior.webp](../assets/park/shop/interior.webp) | 800 × 600 | Innra rými með afgreiðslu, starfsmanni, pylsuvél, matseðli og drykkjaskáp. Persónan er teiknuð sérstaklega á göngusvæðinu. |
| [Frummyndir](../assets/park/shop/source) | 1610 × 977 / 1448 × 1086 | PNG-frumskrár fyrir endurgeranlega LANCZOS-minnkun með `tools/build_shop_art.py`. |

[Myndlýsingar og uppruni](PYLSUBAR-MYNDEFNI.md) geyma nákvæm viðmið og allar myndlýsingar. [Pylsubarinn](PYLSUBARINN.md) lýsir virkni, hnitasvæðum og kaupum. Sýnileg pylsa, bitar og framvinda borðunar eru teiknuð ofan á persónuna í Canvas; verð og valmynd eru HTML.

## Myndefni sem bíður

| Fyrirhugað myndefni | Fyrsta notkun |
| --- | --- |
| Skautagestur, starfsmaður skúrs og hópur gesta | Fígúra og hreyfing skautagests; textaábending hans er komin. Aðrir gestir eiga síðar að benda á ljósin og ganga í kringum tréð. |
| Hundur, snúra og jólaskúr með kveiktum og slökktum ljósum | Atvikið við jólaskúrinn. |
| Sjálfstæð kerra og fata á jörðinni | Myndir áður en Raven tekur munina og eftir að hann leggur þá frá sér. Kamarinn og vinnurammar með kerru/fötu sjást þegar í leiknum. |
| Hljóðnemi, hljóðborð og Gully að syngja | Jólalagið festist og gestir þurfa hjálp við að klára það. |
| Póstkassi með loki, þrjú bréf, bekkur og tré | Viðvörun, vindhviða og leit að bréfunum. |
| Aðgerðir og vinnustellingar fyrir fleiri erindi | Símahnappur Gully og vinnuhreyfingar aðstoðarmannsins Raven eru komnar. Bein verkstýring þegar Raven er valinn bíður. |

## Næturmyndir garðsins

[Myndefni og nánari notkun](NATURAFANGAR.md). Jólatré og fáni hafa aðskildar hreyfistöður, íbúar í gluggum og jólasveinar eru teiknaðir á hreyfingu, og hreindýr nota hver sína gönguleið í gerði. Kamarinn fær sérstakt innra teiknilag.
