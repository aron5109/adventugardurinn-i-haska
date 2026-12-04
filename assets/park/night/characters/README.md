# Jólasveinar og hreindýr

© 2026 Aron Þór Guðmundsson. Sjá [höfundarréttarskrá](../../../../COPYRIGHT.md).

Þrjú hreindýr og endurteiknað sviðstríó úr fyrri prófun eru til sem sér PNG með gegnsæjum bakgrunni. Sviðið í leiknum notar nú upprunalegu sviðsmyndina með hreyfingu úr stage-motion.js, ekki þessi eldri sviðs-PNG. Eldri 13-sveina myndasafnið er varðveitt til endurnýtingar en er ekki teiknað á svið leiksins. Skrár sem enda á `-rammar.png` sýna alla ramma á hreyfimyndablaði; lesið frá vinstri til hægri og ofan frá niður, án bils milli ramma.

| Myndefni | Stærð ramma | Myndblað | Hreyfing |
| --- | --- | --- | --- |
| [Eldra jólasveinasafn](jolasveinar/) | 30 × 28 px | 8 dálkar × 3 raðir | 24 rammar, 8 rammar á sekúndu; 3 sekúndna dans- og sönglykkja |
| [Fyrri sviðsprófun](svid/) | 190 × 150 px | 8 dálkar × 3 raðir | 24 rammar; tveir söngvarar og gítarleikari, hver í sínu lagi. |
| [Hreindýr](hreindyr/) | 56 × 51 px | 4 dálkar × 3 raðir | 12 rammar; göngulykkja með lyftum hófum og höfuðhreyfingu. Speglað við göngu í gagnstæða átt. |

PNG-skrárnar eru útfluttar úr sömu teikniaðgerðum og leikurinn notar, án bakgrunns, kofa eða sviðs. Teikniaðgerðirnar í [night-characters.js](../../../../prototype/park/night-characters.js) eru frumheimild og leikurinn þarf ekki að sækja PNG-skrárnar sérstaklega.

Endurgerð: `node tools/export_night_character_pngs.cjs`. Bætið við `--check` til að bera saman við vistaðar skrár. Nota þarf Playwright og Chromium (eða velja Chromium með `CHROMIUM_PATH`).
