# Frá gönguprófun að fyrstu vakt

**Kjarni fyrsta erindisins er kominn í leikinn: að bjarga útikamrinum við svellið.** Gully fær ábendingu í texta, gengur að dyrunum og hringir í Raven. Hún getur gengið áfram þegar símtalinu lýkur. Erindisspjaldið sýnir þegar Raven lýkur verkinu, líka þótt Gully sé komin annað. [Staða prófana og birtingar](docs/STATUS.md).

[Spila leikinn](https://aron5109.github.io/adventugardurinn-i-haska/) · [Skoða kortið með staðanúmerum](docs/LEIKSVAEDI.md) · [Lesa um allar 15 uppákomurnar](docs/ATVIK.md)

**Pylsubarinn (16)** er nú sérstakt innra göngusvæði með afgreiðslu, tveimur pylsutegundum á 750 kr., leikjaveski og endurheimt orku. Þetta er afmörkuð matarpása; hungur og þorsti eru tengd leiktíma og matarpásum; pylsuferð sem sérstakt erindi bíður. [Virkni](docs/PYLSUBARINN.md).

## Það sem við byggjum á

| Til í dag | Hvernig það nýtist í næstu útgáfu |
| --- | --- |
| Spilarinn velur Gully eða Raven og gengur frá ljósbogunum um garð með 16 merktum stöðum. Gully getur hringt við dyr kamarsins (10); kortið sýnir erindið og Raven á leiðinni. | Halda sömu leiðum og árekstrasvæðum þegar fleiri erindi bætast við. |
| Kortið er með föstum 170° snúningi og 40° halla. Aðdráttur byrjar í 150%. | Prófum hvort gesturinn, dyrnar og kerran þekkist í þessari sýn á tölvu og síma. |
| Persónuspjaldið sýnir orku, hungur, þorsta, stress og gönguhraða. Ganga eyðir orku og hvíld skilar henni aftur. | Pylsur, kaffi, sykurpúðar og kakó hafa nú áhrif. Fínstillum hraða og áhrif þarfanna í raunspilun. [Matarpása á vaktinni, verkefni #1](https://github.com/aron5109/adventugardurinn-i-haska/issues/1). |
| Talblöðrur fylgja persónunni. Gully á 20 setningar og Raven 41; T prófar þær allar. Tvær atvikasetningar Gully og þrjár Raven tengjast kamrinum. | Tengja hinar 6 atvikasetningar Gully og 13 Raven þegar viðeigandi atvik og þarfir verða innleidd. [Virkni og setningalistar](docs/TALBLODRUR.md). |
| Gully á 48 fullgerða ramma. Ganga, kyrrstaða og þrjár símahreyfingar eru notaðar í leiknum. | Bæta við viðbrögðum eftir þörfum næstu erinda. |
| Raven á [48 leikjaramma](docs/RAVEN-SPRITES.md). Sem aðstoðarmaður Gully dregur hann kerru, vinnur með fötu og fagnar. | Tengja vinnuhreyfingarnar við aðgerðir þegar spilarinn stýrir Raven sjálfur. |
| Göngustefið „Icelandic Christmas Park“ er komið í prufuna. Sölukofar, börn og hreindýr sjást þegar í garðinum. | Gefum atvikum sjáanlegt upphaf og lok, líka þegar slökkt er á tónlist. Kofar, hreindýr og jólasveinar hafa fengið hreyfingar. |

[Myndefni og spilanleg atvik næturáfanganna](docs/NATURAFANGAR.md)

## Tillaga að þróunarröð

| Röð | Hvað bætist við? | Hvað þarf að vera hægt að gera í spilaprófun? |
| --- | --- | --- |
| 1. Eitt erindi með Gully — kjarni kominn | Ábending skautagests í texta, aðgerð við kamar (10), sími með einum tengilið og Raven með kerru og fötu. | Finna kamarinn, hringja, ganga í burtu, fá staðfestingu og endurtaka. Tvö símtöl kalla ekki fram tvo Raven. Hreyfður skautagestur og sjálfstæðir leikmunir bíða. |
| 2. Tvö verk í einu | Hundurinn nálgast einn af fjórum jólakofum (2–5). Fyrsta tillaga er að nota kakókofann (3). | Á meðan Raven vinnur getur Gully gripið inn í hjá hundinum. Prófa bæði að koma snemma og að koma eftir að ljósin slokkna. Ljósin og kamarinn hafa hvort sína stöðu. |
| 3. Raven tekur sömu vakt | Tengja stýringu Raven við kerru, fötu og aðgerð við kofa. | Spila sömu tvö atvikin sem Raven. Hann gengur hraðar en Gully og þarf sjálfur að ljúka verkinu við kamarinn. |
| 4. Heil tíu mínútna vakt | Klukkan fer af stað þegar spilarinn fær stjórn. Bæta við endurtekningum, uppgjöri og nýrri vakt. | Ljúka vakt með hvorri persónu, sjá hvað tókst og hefja nýja vakt með hreinum upphafsstöðum. Prófa sérstaklega verk sem er í gangi þegar klukkan nær núlli. |
| 5. Fjölbreyttari vakt og Jólahornið | Bæta við jólalaginu sem festist og óskabréfunum sem fjúka. Prófa síðan valdar uppákomur úr hugmyndabankanum. Tengja fullprófaða vakt við Jólahornið. | Gully getur leyst tónlistarvandann með söng, Raven við hljóðborðið. Bæði geta bjargað bréfunum. Heila vakt má hefja úr Jólahorninu á tölvu og síma. |

### Fyrsta ferðin í gegnum garðinn

1. Gully byrjar við ljósbogana (7). Erindisspjald sýnir ábendingu skautagests og vísar á kamarinn (10). Hringur á kortinu og merki yfir kamrinum hjálpa við leitina.
2. Framan við dyrnar opnar **E** eða **Hringja í Raven** síma með einum tengilið. **Hætta við** sendir engan af stað. Staðfest símtal spilar `phone_draw`, `phone_talk` og `phone_pocket` á 3,6 sekúndum.
3. Gully fær aftur göngustjórn. Raven kemur frá þjónustustað við ljósbogana á um 10,1 sekúndu, vinnur í 8 sekúndur til hliðar við dyrnar og fagnar. Erindisspjaldið greinir á milli símtals, ferðar, vinnu og verkloka.
4. **Endurtaka erindið** byrjar nýja beiðni. Endurræsing við ljósbogana hreinsar allt erindið; nýtt val á Raven fer aftur í garðinn án símtalserindis Gully. Opnir gluggar og falinn vafraflipi stöðva framvinduna.

Skautagesturinn er enn aðeins textaábending. Mynd og hreyfing hans, auk kerru og fötu sem sjálfstæðra hluta á jörðinni, bíða. Hundurinn við kofana er einnig fyrirhugaður; hann hefur ekki verið innleiddur í þessum áfanga.

### Hvaða atvik komast í vaktina?

| Hópur | Atvik | Ákvörðun fyrir spilaprófun |
| --- | --- | --- |
| Fyrsta prófun | Kamarinn og hundurinn við kofann | Fyrst sitt í hvoru lagi, síðan saman. |
| Næstu tvö grunnatvik | Jólalagið festist og óskabréfin fjúka | Velja aðgengilegan stað fyrir póstkassann og staðfesta hvaðan sé hægt að sækja bréfið sem lendir á svellinu. |
| Þrjár uppákomur af vetrarkortinu | Bilun í ljósbogum, hreindýraskítur og snjóbolti | Snjóboltinn hægir á valinni persónu í 30 sekúndur samkvæmt hönnun. Prófa áhrifin á göngutíma áður en fleiri tafir bætast við. |
| Átta hugmyndir með húmor | Pylsuferð, upptaktur jólasveina, fjölskyldumynd, stígvél á kamrinum, strokuselur, Raven á sýningu, kvittunaröð og sykurpúði í skeggi | Fyrstu tilraunir úr þessum hópi eru selurinn við svellið og pylsuferðin frá Pulsuvagninum að sviðinu. Allar átta eru skráðar í [atvikaskránni](docs/ATVIK.md). |

## Það sem fyrsta spilaprófunin á að skera úr um

- **Ferðatími.** Raven fer fasta göngufæra leið, um 906 hnitaeiningar á kortinu á 10,1 sekúndu, og vinnur í 8 sekúndur. Meta þarf í spilaprófun hvort þetta gefi Gully hæfilegan tíma áður en annað erindi bætist við. Bein lína að kamrinum er ekki öll göngufær.
- **Tvö samtímis verkefni.** Tekur spilarinn eftir hundinum og veit hann hvort Raven er enn að vinna? Prófum þetta á litlum skjá með slökkt á hljóði.
- **Úthald og viska.** Eiginleikarnir sjást í persónuvalinu. Prófa þarf hvenær Gully fær vísbendingu og hvernig úthald hefur áhrif á verk Raven.
- **Lok vaktar.** Fyrsta tillaga er að ljósin logi og kamarinn sé nothæfur við 00:00. Ákveðum við prófun hvernig hálfkláruð verk, tónlistin og bréfin hafa áhrif á uppgjörið.

[Breytingaskrá](CHANGELOG.md) · [Leiðbeiningar um að prófa og uppfæra gönguprófunina](CONTRIBUTING.md)
