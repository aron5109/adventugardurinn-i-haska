# Leikurinn

**Verkefnið er að halda Aðventugarðinum gangandi í tíu mínútur.** Annar starfsmaðurinn er fljótari að sjá lausnina, hinn er fljótari á milli staða. Húmorinn felst í litlum vandamálum sem lenda á borðinu á versta mögulega tíma.

## Það sem er spilanlegt núna

Í [gönguprófuninni á GitHub Pages](https://aron5109.github.io/adventugardurinn-i-haska/) ýtirðu á **Hefja vakt**, velur Gully eða Raven og byrjar við ljósbogana. Þú getur gengið á milli 16 staða, opnað kortið með M, hlustað á göngustefið og fylgst með orku og gönguhraða á persónuspjaldinu. Í [persónuvalinu](../prototype/personuval.html) má bera saman báðar fígúrur. Til að prófa hina persónuna í sömu heimsókn velurðu **Stillingar → Aftur í persónuval**.

## Hvernig fyrsta vaktin á að spilast

| Skref | Hvað gerir spilarinn? | Hvað á eftir að útfæra? |
| --- | --- | --- |
| Byrjar | Velur Gully eða Raven og tekur vaktina. | Tengja upphaf tímasettrar vaktar við inngönguna í garðinn. |
| Sér vandamál | Skautagestur segir frá kamrinum við svellið. Spilarinn finnur hann á kortinu og gengur þangað. | Bæta við gesti, vísbendingu og aðgerð við dyrnar. |
| Bregst við | Gully hringir í Raven og getur haldið áfram. Ef spilarinn velur Raven sækir hann sjálfur kerruna og fötuna. | Tengja persónuhreyfingar við verkið og sýna þegar kamarinn er aftur nothæfur. |
| Velur hvað liggur á | Hundur birtist við kofa á meðan enn er unnið við kamarinn. | Láta tvö atvik ganga samtímis og gefa skýr skilaboð um bæði. |
| Lýkur vakt | Eftir tíu mínútur sér spilarinn hvað tókst og getur hafið aðra vakt. | Útfæra klukku, sigurskilyrði, lokaskjá og endurræsingu. |

Fyrstu tvö erindin eru prófuð áður en vaktin er tímasett. Í fullri vakt byrjar klukkan í 10:00 þegar spilarinn fær stjórn á persónunni. Sjá [þróunarröð og viðmið fyrir spilaprófun](../ROADMAP.md).

## Tvær leiðir í gegnum sömu vakt

| Eiginleiki í persónuvali | Gully | Raven | Merking í fyrirhuguðum leik |
| --- | --- | --- | --- |
| Úthald | 3/5 | 4/5 | Gully byrjar með 60 orkustig og Raven með 80. |
| Viska | 5/5 | 3/5 | Gully áttar sig fyrr á hvað er að gerast. Tími þar til vísbending birtist er óákveðinn. |
| Gönguhraði | 3/5 | 4/5 | Úthvíldur gengur Raven þriðjungi hraðar en Gully. |

**Gully** er eldri og fljót að hugsa. Í símanum hennar er einn tengiliður, Raven. Þegar hún hefur hringt vegna klósettsins getur hún sinnt gestum eða farið að jólaskúrunum meðan Raven kemur á staðinn. Símtalið á þannig að gefa spilaranum tíma til annars.

**Raven** gengur hraðar og reddar verklegu málunum sjálfur. Þegar klósettið fyllist þarf hann að finna kerruna, ná í fötuna og vinna verkið. Í persónuvalinu sést hann í Hellfire Club-bol, með höfuðband, sólgleraugu og fötu.

### Orka og gönguhraði

Persónuspjaldið neðst til vinstri sýnir núverandi orku af heildarorku og gönguhraða á sama fimm stiga kvarða og í persónuvalinu. Á göngu tapast eitt orkustig á tveimur sekúndum. Í hvíld fæst eitt stig á sekúndu. Tíminn stendur kyrr meðan kortið eða stillingarnar eru opnar.

| Hlutfall orku sem er eftir | Gully | Raven |
| --- | --- | --- |
| 50–100% | 3/5 | 4/5 |
| 25% | 2,7/5 | 3,6/5 |
| 0% | 2,4/5 | 3,2/5 |

Hraðinn lækkar jafnt undir hálfri orku og nær lægst 80% af venjulegum hraða. Viðmiðið er heildarorka hvorrar persónu. Gully fer því að hægja á sér undir 30 orkustigum og Raven undir 40. Tölurnar eru upphafsgildi til spilaprófunar.

### Matarpása í síðari útgáfu

Hungur, þorsti og stress byrja í 0% og haldast þar í gönguprófuninni. Hugmyndin er að spilarinn sjái á mælunum hvenær á að sækja mat eða drykk og velji það sem persónunni finnst gott.

| Persóna | Við hungri | Við þorsta |
| --- | --- | --- |
| Gully | Sykurpúðar | Kakó |
| Raven | Pylsa | Heitt kaffi |

Áhrif matar og drykkjar á orku og stress verða ákvörðuð í spilaprófun. [Matarpása á vaktinni, verkefni #1](https://github.com/aron5109/adventugardurinn-i-haska/issues/1).

## Leiksvæðið og íbúar þess

Garðurinn er eitt samfellt göngusvæði. Göngustefið „Icelandic Christmas Park“ fer í gang þegar gangan hefst og má slökkva á því í stillingum. Ljósbogarnir liggja að jólatrénu og fjórum sölukofum, en útikamarinn er við skautasvellið. Á [vetrarkortinu](LEIKSVAEDI.md) eru sextán staðir merktir eftir loftmyndinni. Staðsetning kerrunnar og póstkassans bíður spilaprófunar. Taflan sýnir staðina sem tengjast fjórum grunnatvikum.

| Staður | Hver eða hvað er þar? | Hlutverk |
| --- | --- | --- |
| Skautasvell og klósett | Skautagestur, kerra og fata | Gestur lætur vita þegar þarf að tæma klósettið. |
| Jólaskúrar | Starfsmaður og hundur | Hundurinn sést fara bak við skúrinn áður en ljósin slokkna. |
| Jólatré | Gestir, hljóðnemi og hljóðborð | Gestir byrja að ganga í hring þegar jólalagið festist. |
| Jólapóstkassi | Kassi, bréf og bekkur | Skrölt í lokinu gefur spilaranum færi á að bjarga bréfunum. |

Raven verður líka aukapersóna í vakt Gully þegar hún hringir. Í vakt Raven stjórnar spilarinn honum allan tímann.

## Hraði og leikslok

Þegar tveggja atvika prófunin virkar getum við prófað þessa skiptingu á fyrstu heilu vaktinni. Mínúturnar eru viðmið fyrir spilaprófun.

| Tími eftir | Upplifun spilarans |
| --- | --- |
| 10:00–08:00 | Eitt erindi kynnir leiðina, aðgerðarhnappinn og sérstöðu valinnar persónu. Spilarinn sér hvernig leikurinn gefur til kynna að verki sé lokið. |
| 08:00–03:00 | Tvö vandamál geta skarast. Ef Raven er á leið að kamrinum getur Gully elt hundinn. Leiki spilarinn Raven þarf hann að velja hvort verkið bíður. |
| 03:00–00:00 | Spilarinn fær svigrúm til að ljúka opnum verkum. Prófum hve seint má hefja nýtt erindi með hliðsjón af raunverulegum göngutíma. |

Hámark tveggja samtímis vandamála er tillaga. Tíðni, endurtekningar og biðtímar ráðast af því hversu lengi tekur að fara milli svells og sölukofa í spilaprófun.

Fyrsta tillaga að sigri var að ljósin loguðu og klósettið væri í lagi við 00:00. Þegar tónlistin og bréfin bætast við grunnvaktina þarf að ákveða hvort jólalag og bréf telji líka við uppgjör, hvað gerist ef verk er hálfnað og hvernig vakt sem mistekst endar. Sjá [verklistann](../ROADMAP.md).

## Útlit, stýring og endurgjöf

Notum 16 bita leikjafígúrurnar í fullri lengd. Fíngerð andlitstjáning fær stuðning frá líkamsstöðunni. Gully spennir til dæmis greipar þegar hún hefur áhyggjur og lyftir hnefa þegar vel tekst til. Tilkynningar um bilun eiga að sjást líka þegar slökkt er á hljóði.

Persónuvalið sýnir hvaða fígúra er valin með haki og ramma. Örvar skipta um persónu og Enter staðfestir. Í gönguprófuninni fylgir myndavélin þeirri persónu sem þú velur. Örvar, WASD og snertihnappar stýra göngu. M sýnir kortið. Aðgerðarhnappur fyrir verkefni og hljóðmerki fyrir atvik eru næsta viðbót við þessa stýringu.
