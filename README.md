# Aðventugarðurinn í háska

Gully og Raven sjá um Aðventugarðinn í Reykjanesbæ. Fyrirhugaður leikur er lítill 16 bita hermileikur fyrir Jólahornið þar sem spilarinn heldur garðinum gangandi á tíu mínútna vakt. Núverandi útgáfa hefur persónuval, göngu, orkukerfi, talblöðrur, gagnvirkan pylsubar og eitt erindi með Gully: að kalla Raven að útikamrinum við svellið. Heil vakt bíður innleiðingar.

![Ljósbogarnir við inngang Aðventugarðsins á byrjunarskjá leiksins.](assets/screens/start.png)

## Halda áfram í nýju spjalli

Byrjaðu á [núverandi stöðu og næsta skrefi](docs/STATUS.md). [Framvinduskráin](docs/WORKLOG.md) geymir stutta áfanga og [AGENTS.md](AGENTS.md) lýsir hvernig breytingar og prófanir eru vistaðar jafnóðum.

## Hvað er hægt að prófa?

**[Spila í vafra](https://aron5109.github.io/adventugardurinn-i-haska/)**

Ýttu á **Hefja vakt** og veldu **Gully** eða **Raven**. Bæði byrja við ljósbogana og geta gengið að öllum 16 stöðum garðsins. Úthvíldur gengur Raven þriðjungi hraðar en Gully. Til að spila án nets skaltu [sækja HTML-skrána](demo/gonguprofun.html) með **Download raw file** á GitHub og opna hana í vafra.

Með **Gully** færðu ábendingu um kamarinn og getur lokið fyrsta erindinu. **Báðar persónur geta farið inn á pylsubarinn og keypt pylsu; Raven hefur ekki eigið erindi enn.** [Staða prófana og birtingar](docs/STATUS.md) tilgreinir hvaða útgáfa hefur verið staðfest.

| Stýring | Aðgerð |
| --- | --- |
| Örvar eða WASD | Ganga. Á snertiskjá notarðu örvarnar á skjánum. |
| M | Skoða staðsetningu persónunnar og alla 16 staðina. |
| E eða aðgerðarhnappur | Hringja í Raven við kamarinn, ganga inn á pylsubarinn eða tala við afgreiðslumanninn þegar þú stendur við borðið. |
| T | Prófa næstu talblöðru: allar 20 setningar Gully eða 41 setningu Raven í röð. |
| Stillingar | Kveikja eða slökkva á tónlist, breyta aðdrætti, fara aftur að ljósbogunum eða opna persónuvalið. |

Neðst til vinstri sést sama fígúra og í persónuvalinu ásamt mælum fyrir orku, hungur, þorsta og stress. Gönguhraðinn undir mælunum lækkar þegar orkan fer undir helming. Stattu kyrr til að hvílast. Pylsa á pylsubarnum (16) endurheimtir allt að 25 orkustig. Hungur og þorsti bíða enn tengingar við mat og drykk.

Talblaðra fylgir persónunni þegar hún gengur og þegar aðdráttur breytist. Fyrsta sjálfvirka athugasemdin kemur eftir 3 sekúndur í leiknum. Hún sést í 3–5 sekúndur og síðan líða 25–45 sekúndur þar til næsta birtist. Sjálfvirka spjallið velur úr 12 setningum Gully og 25 setningum Raven og sleppir síðustu fimm. Tvær atvikasetningar Gully birtast við framvindu kamarerindisins; þrjár Raven eru merktar honum á erindisspjaldinu. Aðrar atvikasetningar eru enn aðeins prófanlegar með T. [Setningalistar, tengingar og prófanir](docs/TALBLODRUR.md).

[Frumkóðinn](prototype/gardur.html) sækir myndirnar úr safni leiksins. [Persónuvalið](prototype/personuval.html) opnar sömu prófun beint á valskjánum. Tíu mínútna vaktin og fleiri atvik eru á [verklistanum](ROADMAP.md).

## Fyrsta erindið: kamarinn við svellið

1. Veldu **Gully**. Erindisspjald sýnir skilaboð skautagests: „Kamarinn er að fyllast!“ Gesturinn sjálfur er ekki teiknaður í þessari útgáfu.
2. Opnaðu **Kort** og finndu **stað 10**. Gakktu meðfram vinstri bakka svellsins á kortinu að dyrum kamarsins.
3. Ýttu á **E** eða **Hringja í Raven** og veldu eina tengiliðinn, **Raven**. Gully tekur upp símann, talar og setur hann aftur í vasann á 3,6 sekúndum. Þá geturðu gengið áfram.
4. Raven kemur með kerruna á um 10,1 sekúndu og vinnur með fötuna í 8 sekúndur. Hann stendur til hliðar við dyrnar. Erindisspjaldið staðfestir verklok þótt þú sért komin annað, og þá má velja **Endurtaka erindið**.

Kort, stillingar og opið tengiliðaval símans stöðva leiktímann; atvikið stöðvast einnig þegar vafraflipi er falinn. Endurræsing eða nýtt persónuval byrjar með hreina stöðu. Hundurinn við kofana og verkefni sem Raven leysir sjálfur bíða næstu áfanga. [Sjá þróunarröðina](ROADMAP.md).

## Pylsubarinn: ganga inn, kaupa og borða

1. Finndu **Pylsubarinn, stað 16**, á kortinu. Gakktu inn um opnu dyrnar; **Ganga inn · E** er líka í boði við innganginn.
2. Gakktu að afgreiðsluborðinu. Starfsmaðurinn býður: **„Má bjóða þér pylsu?“** Ýttu á **E / Kaupa pylsu** til að sjá matseðilinn.
3. Veldu **Pylsu með öllu** eða **Pylsu með tómatsósu**, báðar á **750 kr.**, og ýttu á **Kaupa pylsu**. **Hætta við** kostar ekkert.
4. Persónan borðar í tvær sekúndur og fær allt að **25 orkustig**, að hámarki fulla orku. Hún byrjar með **1.500 kr. í leikjaveskinu**; engin raunveruleg greiðsla fer fram.
5. Gakktu að dyrunum neðst í rýminu og út aftur. Staða garðsins helst, og Raven heldur áfram að sinna kamrinum meðan þú ert inni. Opnir gluggar og falinn vafraflipi gera hlé.

Kaup eru óvirk þegar orkan er full eða peningur dugar ekki. Endurræsing og nýtt persónuval hefja nýja tilraun með 1.500 kr. [Nánari lýsing og stillanleg gildi](docs/PYLSUBARINN.md).

## Hvar finn ég hvað?

| Ég vil … | Opna |
| --- | --- |
| Hlusta á göngustef Gully, „Icelandic Christmas Park“ | [MP3](assets/audio/music/icelandic-christmas-park.mp3) · [WAV (XZ-þjappað)](assets/audio/music/icelandic-christmas-park.wav.xz) · [M4A](assets/audio/music/icelandic-christmas-park.m4a) |
| Skoða kort, 16 staði, leikskissur og upprunalegu ljósmyndirnar | [Leiksvæði og fyrirmyndir](docs/LEIKSVAEDI.md) |
| Skilja vaktina, persónurnar og leikslokin | [Leiklýsingu](docs/LEIKUR.md) |
| Skoða fyrsta erindið og hugmyndir að hinum 14 uppákomunum | [Atvik og lausnir](docs/ATVIK.md) |
| Prófa talblöðrur, fara yfir allar 61 setningarnar eða breyta orðalagi | [Talblöðrur og setningar](docs/TALBLODRUR.md) |
| Finna nákvæman ramma, myndina sjálfa og lýsingu á stellingunni | [48 rammar Gully](docs/GULLY-SPRITES.md) · [48 rammar Raven](docs/RAVEN-SPRITES.md) |
| Sækja tölvulesnar upplýsingar um sömu ramma | [Gully](assets/characters/gully/animations.json) · [Raven](assets/characters/raven/animations.json) |
| Finna persónuval, fyrirmynd Raven, bakgrunna eða hluti sem vantar | [Myndefni og skráaskipan](docs/MYNDEFNI.md) |
| Sjá hvað er næst eða hvað hefur breyst | [Verklisti](ROADMAP.md) · [Breytingaskrá](CHANGELOG.md) |
| Bæta við ramma eða gera breytingu á leiknum | [Leiðbeiningar um breytingar](CONTRIBUTING.md) |

![Dæmi um göngu Gully, símtal og viðbrögð.](assets/characters/gully/preview.gif)

![Raven gengur, dregur kerru, vinnur með fötuna og bregst við.](assets/characters/raven/preview.gif)

## Höfundarréttur

© 2026 Aron Þór Guðmundsson. Allur réttur áskilinn á frumefni hans. Sjá [höfundarrétt og efni þriðju aðila](COPYRIGHT.md).
