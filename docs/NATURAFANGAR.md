# Næturáfangar Aðventugarðsins

[Opna leikinn](https://aron5109.github.io/adventugardurinn-i-haska/) · [Núverandi staða](STATUS.md) · [Framvinda og próf](WORKLOG.md)

## Spila nýju atriðin

| Atriði | Hvar og hvernig |
| --- | --- |
| Jólatré og rafmagnsbilun | Staður 1. Venjuleg ljós blikka rólega. Eftir 17 sekúndur af virkum leiktíma koma neistar. Óleyst bilun verður að eldi 32 sekúndum síðar. Við tréð virkar F eða hnappurinn á skjánum til að slökkva á ljósunum eða eldinum. |
| Kofar og fólk | Staðir 2–5. Persónur vinna í bökun, kakói, prjónaskap og jólaskreytingum. |
| Hreindýr | Staður 13. Þrjú hreindýr hafa eigin leiðir og tólf ramma göngu með lyftum hófum og höfuðhreyfingu. Gerðið er með hlið. |
| Skautasvell | Staður 6. Ljósalínur fylgja fláa svellsins; fjórir hátalarar sitja umhverfis það. |
| Jaðartré | Fleiri tré mynda skjól umhverfis garðinn án þess að loka gönguleiðum í leiknum. |
| Fáni | Staður 14. Fáninn blaktir og fellur eftir 32 sekúndur af virkum leiktíma. Gully eða Raven getur híft hann upp með F eða hnappi við stöngina. |
| Kamar | Staður 10. Notaðu K eða hnappinn **Fara inn í kamar**. Gakktu út í gegnum miðjudyr. E opnar enn símtal Gully þegar kamarerindið er óleyst. |
| Jólasveinar | Staður 8. Aðeins þrír jólasveinar eru á sviðinu og þeir eru álíka háir og Gully og Raven. Tveir syngja við hljóðnema og einn spilar á gítar. Upprunalega grafíkin er notuð óendurteiknuð; afmörkuð hreyfing á hverri fígúru er teiknuð úr eigin atlaspixlum. Frumsamið hljóðgert 16-bita jólastemmi heyrist nálægt sviðinu þegar tónlist er virk og vafrinn heimilar hljóð. |
| Höfundarréttur | © 2026 Aron Þór Guðmundsson í stillingum, README og [höfundarréttartilkynningu](../COPYRIGHT.md). Réttindi þriðju aðila haldast. |
| Orka, hungur, þorsti og streita | Ganga eyðir orku og hækkar hungur og þorsta hraðar. Kakókofinn býður Gully kakó og sykurpúða og Raven kaffi; drykkur fæst einnig á pylsubarnum. Pylsur draga úr hungri og endurheimta orku. Viðbrögð við óleystum atvikum hækka streitu; kyrrð við eldstæðið lækkar hana hraðar þegar ekkert atvik liggur á. |

Kort og stillingar stöðva virkan leiktíma. Endurræsing hreinsar atvik og færir þarfir í upphafsstöðu. Prufutímasetningar eru viljandi stuttar og eru ekki endanleg tíu mínútna vakt. Hreyfingar taka mið af stillingu tækis fyrir minni hreyfingu; bilun, eldur og fallinn fáni eru áfram sjáanleg.

## Endurnýtanlegar myndir

- [Jólatréð](qa/tree-2026-12-04/sprites.png): ljós, neistar, eldur og dimmd staða á gagnsæjum bakgrunni.
- [Fyrri sviðsprófun og þrjú hreindýr](../assets/park/night/characters/README.md): sér PNG og hreyfiblöð fyrir hverja fígúru.
- [Fallinn fáni](../assets/park/night/flag/flag-down.png) · [Hífing](../assets/park/night/flag/flag-hoisting.png) · [Tíu blaktrammar](../assets/park/night/flag/flag-flutter-strip.png).

## Viðhald

- `prototype/park/night-needs.js` sér um þarfir og hvíld; `night-events.js` tímasetur trés- og fánaatvikið.
- `night-characters.js`, `night-tree.js` og `night-scenery.js` teikna nýja umhverfið, en `night-kamar.js` sér um innréttingu og árekstra hennar.
- `gardur.js` tengir einingarnar, hnappa, hljóð, kort og leiktímann. Endurbyggðu sjálfstæðu HTML-skrána með `python tools/bundle_walk.py`.

Notaðu `node tools/check_night_needs.cjs`, `node tools/check_night_events.cjs` og `node tools/check_night_kamar.cjs` fyrir rökpróf. Vafrapróf eru `node tools/check_night_browser.cjs`, `node tools/check_night_kamar_browser.cjs` og `node tools/check_night_characters.cjs`; sjá [vafrauppsetningu](../CONTRIBUTING.md#prófa-talblöðrur-og-setningar). Herma þarf ekki eftir eigin síma til að keyra prófin, en þau koma ekki í stað prófunar á símanum.
