# Talblöðrur og setningar persónanna

Talblöðrurnar gefa Gully og Raven eigin rödd meðan þau ganga um Aðventugarðinn. Gully er hlý, úrræðagóð og með hugann við kakó. Raven er sjálfsöruggur, afslappaður og notar stundum ensk tilsvör. Setningarnar hér að neðan eru afrit af listunum í [frumkóðanum](../prototype/park/gardur.js); sá listi ræður því sem birtist í leiknum.

[Opna leikjaprófun](https://aron5109.github.io/adventugardurinn-i-haska/) · [Leiðbeiningar um breytingar og birtingu](../CONTRIBUTING.md)

## Prófa talblöðrurnar

1. Ýttu á **Hefja vakt**, veldu **Gully** eða **Raven** og staðfestu valið.
2. Bíddu í um þrjár sekúndur meðan leikurinn er í gangi. Fyrsta sjálfvirka setningin birtist þá.
3. Ýttu á **T** til að sýna næstu setningu úr prófunarlistanum. Hvert stakt ýt sýnir eina setningu; hnappnum er ekki ætlað að fletta hratt þótt honum sé haldið niðri.
4. Prófaðu allar **20 setningar Gully** eða **41 setningu Raven**. Listinn byrjar aftur á fyrstu setningunni þegar komið er að enda hans.
5. Gakktu með **örvatökkunum eða WASD** á meðan talblaðran sést. Breyttu síðan **Aðdrætti** í stillingum og lokaðu stillingaglugganum til að halda áfram.
6. Veldu **Stillingar → Aftur í persónuval** og prófaðu hina persónuna.

**T er tímabundin prófunarstýring.** Hún virkar meðan gengið er um garðinn og er óvirk á upphafs- og valskjám og þegar kort eða stillingar eru opin. Prófunin sýnir fyrst sjálfvirku setningarnar og síðan atvikasetningarnar í röðinni hér að neðan. Hún tekur við af talblöðru sem er þegar á skjánum.

## Virkni og tímasetningar

| Atriði | Hegðun |
| --- | --- |
| Fyrsta sjálfvirka setning | Birtist eftir þrjár sekúndur af leiktíma þegar persóna er valin eða staðsetning er endurstillt. |
| Sýnilegur tími | 3–5 sekúndur eftir lengd setningar. Útreikningurinn er `Math.max(3, Math.min(5, line.length / 12))`. |
| Hlé milli sjálfvirkra setninga | Slembið 25–45 sekúndna hlé **frá því talblaðran hverfur** þar til sú næsta birtist. Birtingartíminn bætist því við bilið milli upphafs tveggja talblaðra. |
| Endurtekningarvörn | Næsta sjálfvirka setning er valin úr `idle` að undanskildum síðustu fimm sjálfvirku setningunum. |
| T-prófun | Fer í gegnum `idle` og síðan `events`. Breytir ekki síðustu fimm sjálfvirku setningunum, en endurstillir tímann fram að næstu sjálfvirku setningu. |
| Opnir gluggar | Leiktíminn og talblöðrutíminn stöðvast meðan kort eða stillingar eru opin. Tímarnir halda áfram þegar glugganum er lokað. |
| Endurræsing eða ný persóna | Tæmir núverandi talblöðru og endurtekningasögu, byrjar T-listann aftur og stillir fyrstu sjálfvirku setninguna eftir þrjár sekúndur. |
| Ekkert hljóðtal | Setningarnar birtast sem texti; þær hafa ekki upptökur eða talgervil. |

`idle` merkir almennar athugasemdir. Þær geta birst bæði á göngu og þegar persónan stendur kyrr.

### Útlit og staðsetning

Talblaðran er teiknuð á sama Canvas og persónan, með stölluðum kanti í 16 bita stíl, ljósum bakgrunni og dökkum texta. Nafnið er gullbrúnt hjá Gully (`#8a5b12`) og blágrænt hjá Raven (`#176577`).

Festipunkturinn notar sömu vörpun staðsetningar og persónan. Blaðran fylgir því göngu og breytingum á aðdrætti. Leturstærðin er föst í hnitum Canvas svo textinn minnki ekki með persónunni þegar dregið er frá. Breiddin er að hámarki 220 Canvas-pixlar og textinn skiptist á línur eftir mældri breidd. Staðsetning er færð inn frá köntum teikniflatarins þegar þörf er á.

## Það sem bíður innleiðingar

**Atvikasetningarnar eru aðeins prófanlegar með T.** Þær eru tilbúinn texti fyrir framtíðarviðbrögð, en raunveruleg leikjatvik kalla ekki á þær enn. Til dæmis hefur „Kaffi. Svart. Strax.“ ekki verið tengt við þorsta og „Okkur tókst það! Hver vill kakó?“ ekki við lok vaktar.

Hungur, þorsti, stress, matar- og kaffipásur og önnur fyrirhuguð atvik þurfa eigin tengingar þegar sú leikjavirkni bætist við. Orka og þreyta hafa þegar áhrif á gönguhraða, en láta persónuna ekki segja ákveðna setningu. Sjá [verklistann](../ROADMAP.md) og [atvikaskrána](ATVIK.md).

Við innleiðingu atvika þarf að velja viðeigandi setningar, tengja þær við raunverulega stöðubreytingu og ákveða hvernig mikilvæg atvik fá forgang fram yfir almennar athugasemdir. Ekki velja atvikasetningar af handahófi úr sjálfvirka göngulistanum.

## Setningalistar

| Persóna | Sjálfvirkar setningar (`idle`) | Atvikasetningar (`events`) | Samtals í T-prófun |
| --- | ---: | ---: | ---: |
| Gully | 12 | 8 | 20 |
| Raven | 25 | 16 | 41 |

Röðin hér er sama röð og T-prófunin notar. Talan fyrir framan atvikasetningu heldur áfram frá sjálfvirka listanum.

### Gully: sjálfvirkar setningar

1. Þetta verður nú ljómandi hjá okkur.
2. Gaman að sjá svona líf hérna.
3. Hvar lagði ég nú hanskana?
4. Ég átti einhvers staðar heitt kakó.
5. Það er nú ansi notalegt hérna.
6. Þetta reddast. Ég er með límband.
7. Aðeins að anda. Svo áfram!
8. Ætli ég nái einum kakósopa?
9. Ég ætti að telja skrefin mín.
10. Mikið eru þessi ljós nú falleg.
11. Mikið væri nú gott að setjast aðeins.
12. Jæja, tökum einn hring í viðbót.

### Gully: atvikasetningar, eingöngu í T-prófun

13. Já, ég kem! Hvar ertu?
14. Haldið í húfurnar!
15. Ó, ekki þessi sería líka.
16. Æ, grípið þetta áður en það fer lengra!
17. Ég þarf eiginlega að vera tvær.
18. Svona! Nú er þetta jólalegt.
19. Við náum þessu. Bara aðeins áfram!
20. Okkur tókst það! Hver vill kakó?

### Raven: sjálfvirkar setningar

1. Þetta er létt.
2. Ég er með þetta.
3. Hvar eru pylsurnar?
4. Það vantar aðeins meiri bassa í þetta jólalag.
5. Ég væri til í einn tvöfaldan espresso.
6. Engin pressa.
7. Þetta er bara góð upphitun.
8. Ég er eiginlega of svalur fyrir þennan kulda.
9. Einn með öllu, takk.
10. Góður fílingur hérna.
11. Ég vinn best undir pressu.
12. Spurning um að setja upp sólhlífðargleraugun.
13. Kaffi fyrst. Svo heimsyfirráð.
14. Þetta er minn heimavöllur.
15. Ég er í mínu elementi.
16. Jólasveinninn mætti taka sér mig til fyrirmyndar.
17. Pylsa væri ekki vitlaus núna.
18. Smooth.
19. Easy peasy.
20. Það er ákveðinn stíll yfir þessu.
21. Hver er DJ hérna?
22. Kaffi er lykillinn að árangri.
23. Bara business as usual.
24. Living the dream.
25. Ekki amalegt að vera ég.

### Raven: atvikasetningar, eingöngu í T-prófun

26. Challenge accepted.
27. Ekki í minni vakt.
28. Raven speaking.
29. Bring it on.
30. Like a boss.
31. Smá gola.
32. Vantar eldsneyti á vélina.
33. Þetta er orðið pylsumál.
34. Kaffi. Svart. Strax.
35. Stay cool, Raven.
36. That's what I'm talking about.
37. Og þá erum við mættir aftur.
38. Full power, baby.
39. Let's finish this.
40. Einhver hissa?
41. Við tölum ekkert um þetta.

## Skrár og uppfærsla

| Skrá eða útgáfa | Hlutverk |
| --- | --- |
| [`prototype/park/gardur.js`](../prototype/park/gardur.js) | `dialogue`, tímasetningar, endurtekningavörn, teiknun talblöðru og T-stýring. |
| [`prototype/gardur.html`](../prototype/gardur.html) | Leikurinn sem sækir stíl, kóða og myndir úr verkefninu. |
| [`tools/bundle_walk.py`](../tools/bundle_walk.py) | Setur kóða, stíl, myndir og tónlist saman í sjálfstæða HTML-skrá. |
| [`demo/gonguprofun.html`](../demo/gonguprofun.html) | Byggð útgáfa til niðurhals og spilunar án nets. Henni er ekki breytt handvirkt. |
| `gh-pages/index.html` | Birt leikjaútgáfa á GitHub Pages; á að vera nákvæmlega sama skrá og endurbyggð `demo/gonguprofun.html`. |
| [`tools/check_speech.cjs`](../tools/check_speech.cjs) | Vafraprófun talblöðranna með Playwright. Tekur við slóð á þá útgáfu sem á að prófa. |

### Þegar setningum er breytt

1. Breyttu réttum lista í `dialogue` í frumkóðanum. Hafðu almennar athugasemdir í `idle` og framtíðarviðbrögð í `events`.
2. Haltu a.m.k. sex ólíkum setningum í hverjum `idle`-lista svo alltaf sé til setning utan síðustu fimm. Gully hefur nú 12 og Raven 25.
3. Uppfærðu setningalistana og fjöldana í þessu skjali. Prófaðu sérstaklega lengstu setninguna á mjóum skjá og í láréttri símasýn.
4. Endurbyggðu sjálfstæðu skrána og staðfestu samræmi:

   ```sh
   python tools/bundle_walk.py
   python tools/bundle_walk.py --check
   ```

5. Prófaðu bæði frumgerðina og sjálfstæðu HTML-skrána í vafra. Niðurstaða fyrir aðra útgáfuna staðfestir ekki sjálfkrafa hina.
6. Skráðu breytinguna í [breytingaskrá](../CHANGELOG.md), vistaðu á `main` og birtu sömu HTML-skrá sem `index.html` á `gh-pages` samkvæmt [birtingarleiðbeiningunum](../CONTRIBUTING.md#birta-gönguprófun-á-github-pages).
7. Staðfestu að **Actions → pages build and deployment** hafi lokið og prófaðu birtu slóðina. Ef eldri útgáfa sést skaltu endurhlaða síðuna án þess að nota skyndiminni.

## Prófunarlisti

### Staðfest 3. desember 2026

Frumgerðin (`prototype/gardur.html`) og endurbyggða sjálfstæða útgáfan (`demo/gonguprofun.html`) stóðust hvor um sig **21 af 21 vafraprófunum** í Chromium 158. Prófað var með raunverulegum lyklaborðsatburðum og mælingum á teiknuðum Canvas-texta. Skjámyndir af tölvu-, lítilli síma- og láréttri sýn voru einnig skoðaðar.

- Allar 61 setningarnar rúmuðust innan talblöðru við 1280 × 720, 390 × 844, 320 × 568 og 844 × 390 skjástærðir.
- Fyrsta sjálfvirka talblaðran birtist við um 3,02 sekúndur á leikklukkunni í báðum útgáfum, í prófun með raunverulegum biðtíma.
- 200 sjálfvirkar setningar hjá hvorri persónu voru prófaðar með hraðaðri leikklukku. Allar komu úr almennu listunum, birtust í 3–5 sekúndur og skildu eftir 25–45 sekúndna hlé; engin var meðal síðustu fimm sjálfvirku setninga.
- Ganga, 70% / 150% / 160% aðdráttur, hlé með kort og stillingar opin, T-endurtekningar, endurræsing og skipti á persónu stóðust prófanir. Engar ómeðhöndlaðar JavaScript-villur komu upp.
- `python tools/bundle_walk.py --check` staðfesti samræmi frumkóða og sjálfstæðu skrárinnar. Eldri skrá var greind sem úrelt áður en hún var endurbyggð.

Birting á GitHub Pages er staðfest sérstaklega eftir upphleðslu. Tölvuprófun með símahlutföllum staðfestir útlit við þessar stærðir; hún er ekki prófun á raunverulegu iOS- eða Android-tæki. Safari og Firefox hafa ekki verið prófaðir í þessari yfirferð.

| Nr. | Prófun | Hvað þarf að staðfesta? | Staða |
| --- | --- | --- | --- |
| 1 | Allar setningar Gully | T sýnir 20 setningar í réttri röð og byrjar svo aftur. | Staðfest í báðum staðbundnum útgáfum. |
| 2 | Allar setningar Raven | T sýnir 41 setningu í réttri röð og byrjar svo aftur. | Staðfest í báðum staðbundnum útgáfum. |
| 3 | Stærð og staðsetning | Blaðran og nafn persónu eru læsileg á tölvu og síma. | Staðfest við fjórar skjástærðir og með sjónrænni yfirferð. |
| 4 | Lengri setningar | Orðaskipting heldur öllum texta innan talblöðrunnar. | Allar 61 setningarnar mældar við fjórar skjástærðir. |
| 5 | Talblaðra á göngu | Blaðran fylgir persónunni án þess að stöðva gönguna. | Staðfest með göngu beggja persóna. |
| 6 | Aðdráttur | Festipunktur fylgir persónu við 70%, 150% og 160% aðdrátt; texti helst læsilegur. | Staðfest fyrir báðar persónur. |
| 7 | Húmor og orðalag | Gully og Raven hafa ólíka rödd og setningarnar passa við persónurnar. | Ritstjórnarlegt mat í spilaprófun. |

Tímasetningar, síðustu fimm setninga vörn, hlé við opna glugga og endurstillingar voru einnig staðfestar eins og lýst er hér að ofan. Tæknipróf staðfesta ekki hvort húmorinn hitti rétt; það er metið með því að lesa og prófa setningarnar í samhengi leiksins.
