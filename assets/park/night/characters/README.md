# Jólasveinar og hreindýr

© 2026 Aron Þór Guðmundsson. Sjá [höfundarréttarskrá](../../../../COPYRIGHT.md).

Hver af jólasveinunum þrettán og hreindýrunum þremur er til sem sér PNG með gegnsæjum bakgrunni. Skrár sem enda á `-rammar.png` sýna alla ramma á hreyfimyndablaði; lesið frá vinstri til hægri og ofan frá niður, án bils milli ramma.

| Myndefni | Stærð ramma | Myndblað | Hreyfing |
| --- | --- | --- | --- |
| [Jólasveinar](jolasveinar/) | 30 × 28 px | 8 dálkar × 3 raðir | 24 rammar, 8 rammar á sekúndu; 3 sekúndna dans- og sönglykkja |
| [Hreindýr](hreindyr/) | 56 × 51 px | 4 dálkar × 2 raðir | 8 rammar, 6 rammar á sekúndu; göngulykkja. Speglað við göngu í gagnstæða átt. |

PNG-skrárnar eru útfluttar úr sömu teikniaðgerðum og leikurinn notar, án bakgrunns, kofa eða sviðs. Teikniaðgerðirnar í [night-characters.js](../../../../prototype/park/night-characters.js) eru frumheimild og leikurinn þarf ekki að sækja PNG-skrárnar sérstaklega.

Endurgerð: `node tools/export_night_character_pngs.cjs`. Bætið við `--check` til að bera saman við vistaðar skrár. Nota þarf Playwright og Chromium (eða velja Chromium með `CHROMIUM_PATH`).
