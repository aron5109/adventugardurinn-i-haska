# Myndefni leiksins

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

[Rammasafn Raven](RAVEN-SPRITES.md) lýsir öllum 48 leikjarömmunum. Þeir hafa sömu stærð og festipunkt og rammar Gully. Kerran og fatan fylgja Raven í vinnuröðunum. Á kortinu þarf sérmynd af hvorum hlut á meðan hann stendur á jörðinni.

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

## Myndefni sem bíður

| Fyrirhugað myndefni | Fyrsta notkun |
| --- | --- |
| Skautagestur, starfsmaður skúrs og hópur gesta | Segja frá klósettinu, benda á ljósin og ganga í kringum tréð. |
| Hundur, snúra og jólaskúr með kveiktum og slökktum ljósum | Atvikið við jólaskúrinn. |
| Klósett, kerra og fata sem leikmunur | Myndir á kortinu fyrir og eftir að Raven tekur munina. Kerra og fata sjást þegar í vinnurömmum hans. |
| Hljóðnemi, hljóðborð og Gully að syngja | Jólalagið festist og gestir þurfa hjálp við að klára það. |
| Póstkassi með loki, þrjú bréf, bekkur og tré | Viðvörun, vindhviða og leit að bréfunum. |
| Aðgerðarhnappur og vinnustellingar | Leyfa persónunni að nota muni og leysa atvik á göngusvæðinu. |
