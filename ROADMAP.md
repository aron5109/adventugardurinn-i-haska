# Frá gönguprófun að fyrstu vakt

**Fyrsta spilanlega verkefnið í þessari tillögu er að bjarga útikamrinum við svellið.** Gully tekur við ábendingu, gengur að kamrinum og hringir í Raven. Hún getur farið á meðan hann sækir kerruna. Þegar hann hefur tæmt kamarinn sér spilarinn að verkinu er lokið, jafnvel þótt Gully sé komin aftur að kofunum.

[Spila gönguprófunina](https://aron5109.github.io/adventugardurinn-i-haska/) · [Skoða kortið með staðanúmerum](docs/LEIKSVAEDI.md) · [Lesa um allar 15 uppákomurnar](docs/ATVIK.md)

## Það sem við byggjum á

| Til í dag | Hvernig það nýtist í næstu útgáfu |
| --- | --- |
| Spilarinn velur Gully eða Raven á eftir byrjunarskjánum. Bæði ganga frá ljósbogunum um garð með 16 merktum stöðum. Kortið sýnir staðsetningu persónunnar og stýringin virkar á lyklaborði og snertiskjá. | Notum sömu leiðir og árekstrasvæði. Látum Gully geta hringt frá göngustígnum við dyr kamarsins (10). |
| Kortið er með föstum 170° snúningi og 40° halla. Aðdráttur byrjar í 150%. | Prófum hvort gesturinn, dyrnar og kerran þekkist í þessari sýn á tölvu og síma. |
| Persónuspjaldið sýnir orku, hungur, þorsta, stress og gönguhraða. Ganga eyðir orku og hvíld skilar henni aftur. | Tengja hungur og þorsta við pylsur og heitt kaffi fyrir Raven, sykurpúða og kakó fyrir Gully. [Matarpása á vaktinni, verkefni #1](https://github.com/aron5109/adventugardurinn-i-haska/issues/1). |
| Talblöðrur fylgja persónunni. Gully á 20 setningar og Raven 41; T prófar þær allar. Sjálfvirkt spjall notar eingöngu almennu setningarnar. | Tengja 8 atvikasetningar Gully og 16 Raven við raunveruleg atvik, símtöl, þarfir og verklok þegar þau kerfi verða innleidd. [Virkni og setningalistar](docs/TALBLODRUR.md). |
| Gully á 48 fullgerða ramma. Gönguprófunin notar minna myndblað með göngu og kyrrstöðu. | Færum símarammana yfir í leikinn og notum við hringinguna. |
| Raven á [48 leikjaramma](docs/RAVEN-SPRITES.md) fyrir göngu, kerru, fötu og viðbrögð. Raven notar eigin gönguramma og gengur hraðar en Gully. | Tengjum kerru og fötu við vinnu Raven, bæði þegar Gully hringir og þegar spilarinn stýrir honum. |
| Göngustefið „Icelandic Christmas Park“ er komið í prufuna. Sölukofar, börn og hreindýr sjást þegar í garðinum. | Gefum atvikum sjáanlegt upphaf og lok, líka þegar slökkt er á tónlist. Hreyfingar og viðbrögð þessara aukapersóna eru enn fram undan. |

## Tillaga að þróunarröð

| Röð | Hvað bætist við? | Hvað þarf að vera hægt að gera í spilaprófun? |
| --- | --- | --- |
| 1. Eitt erindi með Gully | Skautagestur við svell (6), aðgerð við kamar (10), sími með einum tengilið og Raven með kerru og fötu. | Finna kamarinn, hringja, ganga í burtu og fá staðfestingu þegar verkinu lýkur. Tvö símtöl kalla ekki fram tvo Raven. |
| 2. Tvö verk í einu | Hundurinn nálgast einn af fjórum jólakofum (2–5). Fyrsta tillaga er að nota kakókofann (3). | Á meðan Raven vinnur getur Gully gripið inn í hjá hundinum. Prófa bæði að koma snemma og að koma eftir að ljósin slokkna. Ljósin og kamarinn hafa hvort sína stöðu. |
| 3. Raven tekur sömu vakt | Tengja stýringu Raven við kerru, fötu og aðgerð við kofa. | Spila sömu tvö atvikin sem Raven. Hann gengur hraðar en Gully og þarf sjálfur að ljúka verkinu við kamarinn. |
| 4. Heil tíu mínútna vakt | Klukkan fer af stað þegar spilarinn fær stjórn. Bæta við endurtekningum, uppgjöri og nýrri vakt. | Ljúka vakt með hvorri persónu, sjá hvað tókst og hefja nýja vakt með hreinum upphafsstöðum. Prófa sérstaklega verk sem er í gangi þegar klukkan nær núlli. |
| 5. Fjölbreyttari vakt og Jólahornið | Bæta við jólalaginu sem festist og óskabréfunum sem fjúka. Prófa síðan valdar uppákomur úr hugmyndabankanum. Tengja fullprófaða vakt við Jólahornið. | Gully getur leyst tónlistarvandann með söng, Raven við hljóðborðið. Bæði geta bjargað bréfunum. Heila vakt má hefja úr Jólahorninu á tölvu og síma. |

### Fyrsta ferðin í gegnum garðinn

1. Gully byrjar við ljósbogana (7). Skautagestur lætur hana vita að kamarinn sé að fyllast. Spilarinn á að skilja hvert á að fara, líka með slökkt á hljóði.
2. Við dyrnar birtist aðgerðin **Hringja í Raven**. Í símanum er aðeins Raven. Spila má `phone_draw`, `phone_talk` og `phone_pocket` úr [rammasafni Gully](docs/GULLY-SPRITES.md).
3. Eftir símtalið fær Gully aftur stjórn. Raven kemur með kerruna og sér um verkið. Stutt skilaboð greina á milli þess að hann sé á leiðinni og þess að kamarinn sé aftur tilbúinn.
4. Í fyrstu prófun má endurtaka erindið strax. Í þeirri næstu birtist hundurinn við kofana á meðan Raven vinnur. Þar kemur í ljós hvort símtalið gefur Gully forskot á hinum enda garðsins.

### Hvaða atvik komast í vaktina?

| Hópur | Atvik | Ákvörðun fyrir spilaprófun |
| --- | --- | --- |
| Fyrsta prófun | Kamarinn og hundurinn við kofann | Fyrst sitt í hvoru lagi, síðan saman. |
| Næstu tvö grunnatvik | Jólalagið festist og óskabréfin fjúka | Velja aðgengilegan stað fyrir póstkassann og staðfesta hvaðan sé hægt að sækja bréfið sem lendir á svellinu. |
| Þrjár uppákomur af vetrarkortinu | Bilun í ljósbogum, hreindýraskítur og snjóbolti | Snjóboltinn hægir á valinni persónu í 30 sekúndur samkvæmt hönnun. Prófa áhrifin á göngutíma áður en fleiri tafir bætast við. |
| Átta hugmyndir með húmor | Pylsuferð, upptaktur jólasveina, fjölskyldumynd, stígvél á kamrinum, strokuselur, Raven á sýningu, kvittunaröð og sykurpúði í skeggi | Fyrstu tilraunir úr þessum hópi eru selurinn við svellið og pylsuferðin frá Pulsuvagninum að sviðinu. Allar átta eru skráðar í [atvikaskránni](docs/ATVIK.md). |

## Það sem fyrsta spilaprófunin á að skera úr um

- **Ferðatími.** Á núverandi gönguhraða tæki Gully um 15 sekúndur að ganga í beinni línu frá ljósbogunum að kamrinum. Mælum göngufæra leið fram hjá hindrunum áður en við veljum stað fyrir kerruna og ákveðum hvað Raven er lengi á leiðinni.
- **Tvö samtímis verkefni.** Tekur spilarinn eftir hundinum og veit hann hvort Raven er enn að vinna? Prófum þetta á litlum skjá með slökkt á hljóði.
- **Úthald og viska.** Eiginleikarnir sjást í persónuvalinu. Prófa þarf hvenær Gully fær vísbendingu og hvernig úthald hefur áhrif á verk Raven.
- **Lok vaktar.** Fyrsta tillaga er að ljósin logi og kamarinn sé nothæfur við 00:00. Ákveðum við prófun hvernig hálfkláruð verk, tónlistin og bréfin hafa áhrif á uppgjörið.

[Breytingaskrá](CHANGELOG.md) · [Leiðbeiningar um að prófa og uppfæra gönguprófunina](CONTRIBUTING.md)
