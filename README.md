# Aðventugarðurinn í háska

Gully og Raven sjá um Aðventugarðinn í Reykjanesbæ. Fyrirhugaður leikur er lítill 16 bita hermileikur fyrir Jólahornið þar sem spilarinn heldur garðinum gangandi á tíu mínútna vakt. Núverandi útgáfa er gönguprófun með persónuvali, orkukerfi og talblöðrum.

![Ljósbogarnir við inngang Aðventugarðsins á byrjunarskjá leiksins.](assets/screens/start.png)

## Halda áfram í nýju spjalli

Byrjaðu á [núverandi stöðu og næsta skrefi](docs/STATUS.md). [Framvinduskráin](docs/WORKLOG.md) geymir stutta áfanga og [AGENTS.md](AGENTS.md) lýsir hvernig breytingar og prófanir eru vistaðar jafnóðum.

## Hvað er hægt að prófa?

**[Spila gönguprófunina í vafra](https://aron5109.github.io/adventugardurinn-i-haska/)**

Ýttu á **Hefja vakt** og veldu **Gully** eða **Raven**. Bæði byrja við ljósbogana og geta gengið að öllum 16 stöðum garðsins. Úthvíldur gengur Raven þriðjungi hraðar en Gully. Til að spila án nets skaltu [sækja HTML-skrána](demo/gonguprofun.html) með **Download raw file** á GitHub og opna hana í vafra.

| Stýring | Aðgerð |
| --- | --- |
| Örvar eða WASD | Ganga. Á snertiskjá notarðu örvarnar á skjánum. |
| M | Skoða staðsetningu persónunnar og alla 16 staðina. |
| T | Prófa næstu talblöðru: allar 20 setningar Gully eða 41 setningu Raven í röð. |
| Stillingar | Kveikja eða slökkva á tónlist, breyta aðdrætti, fara aftur að ljósbogunum eða opna persónuvalið. |

Neðst til vinstri sést sama fígúra og í persónuvalinu ásamt mælum fyrir orku, hungur, þorsta og stress. Gönguhraðinn undir mælunum lækkar þegar orkan fer undir helming. Stattu kyrr til að hvílast. Matarpásur eru á [verklistanum](https://github.com/aron5109/adventugardurinn-i-haska/issues/1).

Talblaðra fylgir persónunni þegar hún gengur og þegar aðdráttur breytist. Fyrsta sjálfvirka athugasemdin kemur eftir 3 sekúndur í leiknum. Hún sést í 3–5 sekúndur og síðan líða 25–45 sekúndur þar til næsta birtist. Sjálfvirka spjallið velur úr 12 setningum Gully og 25 setningum Raven og sleppir síðustu fimm. Atvikasetningarnar (8 hjá Gully og 16 hjá Raven) eru enn aðeins prófanlegar með T. [Setningalistar, virkni og prófanir](docs/TALBLODRUR.md).

[Frumkóði gönguprófunarinnar](prototype/gardur.html) sækir myndirnar úr safni leiksins. [Persónuvalið](prototype/personuval.html) opnar sömu prófun beint á valskjánum. Tíu mínútna vaktin og atvikin eru á [verklistanum](ROADMAP.md).

## Næsta spilaprófun

Gully fær ábendingu um útikamarinn við svellið. Hún hringir í Raven og getur farið aftur að kofunum á meðan hann sækir kerruna. Þetta er næsta fyrirhugaða verkefni ofan á gönguprófunina. Þar á eftir kemur hundurinn við jólakofana, svo hægt sé að prófa tvö erindi í einu. [Sjá þróunarröðina og hvað þarf að virka í hverjum áfanga](ROADMAP.md).

## Hvar finn ég hvað?

| Ég vil … | Opna |
| --- | --- |
| Hlusta á göngustef Gully, „Icelandic Christmas Park“ | [MP3](assets/audio/music/icelandic-christmas-park.mp3) · [WAV (XZ-þjappað)](assets/audio/music/icelandic-christmas-park.wav.xz) · [M4A](assets/audio/music/icelandic-christmas-park.m4a) |
| Skoða kort, 16 staði, leikskissur og upprunalegu ljósmyndirnar | [Leiksvæði og fyrirmyndir](docs/LEIKSVAEDI.md) |
| Skilja vaktina, persónurnar og leikslokin | [Leiklýsingu](docs/LEIKUR.md) |
| Skoða 15 fyrirhugaðar uppákomur og lausnir | [Atvik og lausnir](docs/ATVIK.md) |
| Prófa talblöðrur, fara yfir allar 61 setningarnar eða breyta orðalagi | [Talblöðrur og setningar](docs/TALBLODRUR.md) |
| Finna nákvæman ramma, myndina sjálfa og lýsingu á stellingunni | [48 rammar Gully](docs/GULLY-SPRITES.md) · [48 rammar Raven](docs/RAVEN-SPRITES.md) |
| Sækja tölvulesnar upplýsingar um sömu ramma | [Gully](assets/characters/gully/animations.json) · [Raven](assets/characters/raven/animations.json) |
| Finna persónuval, fyrirmynd Raven, bakgrunna eða hluti sem vantar | [Myndefni og skráaskipan](docs/MYNDEFNI.md) |
| Sjá hvað er næst eða hvað hefur breyst | [Verklisti](ROADMAP.md) · [Breytingaskrá](CHANGELOG.md) |
| Bæta við ramma eða gera breytingu á leiknum | [Leiðbeiningar um breytingar](CONTRIBUTING.md) |

![Dæmi um göngu Gully, símtal og viðbrögð.](assets/characters/gully/preview.gif)

![Raven gengur, dregur kerru, vinnur með fötuna og bregst við.](assets/characters/raven/preview.gif)
