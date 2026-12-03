# Atvik á vakt

Hér eru 15 uppákomur í hönnun. Gönguprófunin sýnir marga staðina og íbúa þeirra. Verkefnin sjálf bíða útfærslu. [Verklistinn](../ROADMAP.md) lýsir röðinni sem lagt er til að prófa þau í.

| Fjöldi | Hvað tilheyrir hópnum? |
| --- | --- |
| 2 | Kamarinn og hundurinn eru fyrsta parið sem á að verða spilanlegt. |
| 2 | Jólalagið og óskabréfin bætast við til að gefa vaktinni fjölbreytni. |
| 3 | Ljósbogarnir, hreindýrin og snjóboltinn tengjast vetrarkortinu. |
| 8 | Stuttar uppákomur sem hægt er að prófa og velja á milli. |

Staðanúmer vísa í [leiksvæðið](LEIKSVAEDI.md). Auðkennið við hvert atvik tengir saman lýsingu, myndefni og framtíðarkóða.

### Klósettið við svellið fyllist · `rink_toilet`

- **Vísbending.** Skautagestur við svellið (6) segir frá útikamrinum (10). Aðgerðin birtist þegar spilarinn kemst að dyrunum.
- **Raven.** Sækir kerruna í nágrenninu, kemur að klósettinu með fötuna og tæmir það.
- **Gully.** Tekur upp símann og velur Raven, eina tengiliðinn. Hann kemur, sækir kerruna og sér um verkið. Gully getur snúið sér að öðru.
- **Hreyfingar.** Spila `phone_draw`, síðan `phone_talk` og loks `phone_pocket`. Þegar Raven kemur að kerrunni tekur við `cart_pull`. Við kamarinn sækir hann fötuna með `bucket_lift`, ber hana með `bucket_carry` og tæmir hana með `bucket_pour`. [Vinnurammar Raven](RAVEN-SPRITES.md) sýna hverja stellingu. Símtalið eitt lýkur ekki verkefninu.
- **Prófun.** Klósettið verður aftur nothæft þegar Raven lýkur verkinu. Endurtekið símtal á meðan hann er á leiðinni á ekki að kalla fram annan Raven.

### Hundurinn og ljósin · `stall_power`

- **Vísbending.** Hundurinn laumast bak við skúrinn og byrjar að naga rafmagnssnúruna. Starfsmaðurinn tekur eftir að ljósin slokkna.
- **Báðar persónur.** Hugmyndin er að hægt sé að stöðva hundinn snemma. Sé þegar myrkur þarf að lokka hann frá og koma ljósunum aftur á. Enn á eftir að velja aðgerð hvorrar persónu og hlutinn sem hundurinn eltir.
- **Myndefni.** Hundur að ganga, naga og fara frá skúrnum. Tvær útfærslur af skúr, ljós kveikt og slökkt.
- **Prófun.** Spilarinn á að greina hvaða skúr varð rafmagnslaus. Eftir lausn loga ljósin og gestirnir halda sínu striki.

### Jólalagið festist · `tree_music`

- **Vísbending.** „Göngum við í kringum … kringum … kringum …“ Gestirnir halda áfram hring eftir hring og fleiri slást í hópinn.
- **Gully.** Lækkar í tónlistinni, tekur hljóðnemann og syngur næstu línu. Gestirnir klára lagið með henni.
- **Raven.** Fer að hljóðborðinu og skiptir um lag. Einn gestur má taka aukahring áður en hann gengur burt.
- **Prófun.** Báðar lausnir rjúfa lykkjuna. Gestirnir gefa sjónræna vísbendingu sem virkar líka með slökkt á hljóði.

### Óskabréfin fjúka · `wish_letters`

- **Vísbending.** Lokið á póstkassanum skröltir áður en vindhviðan kemur. Sá sem tekur eftir því getur lokað kassanum í tæka tíð.
- **Báðar persónur.** Fjúki bréfin þarf að sækja þrjú. Eitt festist í trénu, annað lendir undir bekk og það þriðja á svellinu. Þeim er síðan skilað og lokið fest.
- **Prófun.** Komi spilarinn tímanlega má ljúka atvikinu áður en bréfin fjúka. Annars þarf að skila þremur ólíkum bréfum. Sama bréf á aðeins að teljast einu sinni. Í gönguprófuninni kemst Gully ekki út á ísinn. Prófum að láta þriðja bréfið renna að bakkanum þar sem hægt er að ná til þess.

## Fyrsta spilaprófun

Prófum símtal Gully við kamarinn fyrst. Þegar hún getur gengið frá verkinu og fengið staðfestingu síðar bætist hundurinn við, til að byrja með við einn kofa. Spilarinn á þá að geta yfirgefið svellið, sinnt hundinum og séð hvenær Raven lýkur verkinu. Þegar Raven verður spilanlegur prófum við sömu tvö atvikin frá hans sjónarhorni.

## Þrjár uppákomur af vetrarkortinu

Númer staða fylgja [kortinu](LEIKSVAEDI.md). Atvikin hér fyrir neðan eru fyrirhuguð verkefni í tíu mínútna vaktinni. Í gönguprófuninni er hægt að ganga um svæðið og reyna á úthald persónanna.

| Staður og auðkenni | Hvað gerist? | Aðgerð og lok |
| --- | --- | --- |
| 7 · `arch_blackout` | Rafmagnið fer af ljósbogunum. Ef bilunin stendur of lengi kviknar eldur í þeim. | Gully eða Raven þarf að bregðast við áður en eldurinn kviknar. Tími til viðbragða, viðgerð og afleiðing elds bíða spilaprófunar. |
| 13 · `reindeer_droppings` | Hreindýrin skilja eftir sig skít þar sem þau ganga um. | Starfsmaður fer á staðinn og hreinsar upp. Atvikinu lýkur þegar svæðið er orðið hreint. |
| 12 · `snowball_hit` | Barn kastar snjóbolta í þá persónu sem spilarinn stýrir. Þetta getur hent bæði Gully og Raven. | Gönguhraði lækkar í **30 sekúndur** frá höggi og fer síðan aftur í venjulegan hraða viðkomandi persónu. Stærð hraðalækkunar og áhrif annars höggs bíða prófunar. |

## Átta hugmyndir með húmor

| Staður og auðkenni | Uppákoman | Hvað gerir spilarinn og hvernig endar þetta? |
| --- | --- | --- |
| 16 → 8 · `hotdog_gull` | **„Ein með öllu!“** Raven heldur að pylsan sé handa sér. Hún er fyrir jólasveininn á sviðinu. Máfurinn á þakinu hefur líka augastað á henni. | Komdu pylsunni frá Pulsuvagninum á sviðið. Náði máfurinn henni? Sæktu aðra. Afgreiðslumaðurinn spyr: „Máfurinn aftur?“ |
| 8 · `stage_count_in` | **„Einn, tveir, þrír og …“** Jólasveinarnir telja í lagið en enginn man hver á að byrja. Gestirnir byrja að telja með. | Gefðu gítarleikaranum merki á fjórða slagi. Missirðu af því segir hann: „Fínt. Tökum þetta frá byrjun.“ |
| 9 · `family_photo` | **„Geturðu tekið eina mynd?“** Fyrst eru þau tvö. Svo kemur amma. Pabbi er enn í pylsuröðinni. | Veldu hvenær þú smellir af. Bíðirðu of lengi er hreindýr komið fremst og fjölskyldan horfin á bak við hornin. |
| 10 · `occupied_boots` | **„Það er búið að vera einhver þarna inni í korter!“** Röðin lengist og undan hurðinni sjást tvö stígvél. | Bankaðu og athugaðu málið. Raven skildi stígvélin eftir til þerris. Gully getur hringt í hann: „Raven. Ertu nokkuð berfættur?“ |
| 6 · `runaway_seal` | **Selurinn er strokinn.** Barn ýtir of fast í sellaga skautahjálpina. Hún rennur ein yfir svellið og gestur við bakkann klappar fyrir henni. | Gakktu meðfram svellinu og gríptu selinn þar sem hann kemur að bakkanum. Barnið kallar: „Aftur!“ |
| 11 · `raven_exhibit` | **Raven er orðinn hluti af sýningunni.** Hekluð lengja á trénu hefur krækst í úlpuna hans. Barn bendir á hann: „Þennan gerði ég!“ | Raven rekur sporin að réttri grein. Ef þú stýrir Gully geturðu losað hann á meðan hann stendur grafkyrr fyrir myndatöku. |
| 2 · `receipt_queue` | **„Viltu kvittun?“** Prentarinn í baksturskofanum heldur áfram eftir eina piparköku. Gestur heldur að ný röð byrji þar sem pappírinn endar. | Stöðvaðu prentarann og rúllaðu kvittuninni upp áður en röðin nær að næsta kofa. Á miðanum stendur *1 stk. piparkaka.* |
| 15 → 8 · `marshmallow_beard` | **Sykurpúðinn situr eftir.** Gestur lyftir tómum grillpinna. Sykurpúðinn situr fastur á skegginu á jólasveininum við hliðina. | Náðu til sveinsins áður en hann fer á sviðið. Verðirðu of seinn byrjar hann næsta lag með sykurpúðann enn í skegginu. |

### Tillaga að spilaprófun á húmornum

Prófum snjóboltann, selinn og pylsuferðina fyrst úr þessum hugmyndum. Selurinn reynir á staðsetningu og pylsan á ferðatíma. Síðan má láta snjóbolta hitta Raven í miðri pylsuferðinni. Raven hægir á sér í 30 sekúndur. Máfurinn heldur sínum hraða.
