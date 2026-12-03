# Leikurinn

**Verkefnið er að halda Aðventugarðinum gangandi í tíu mínútur.** Annar starfsmaðurinn er fljótari að sjá lausnina, hinn er fljótari á milli staða. Húmorinn felst í litlum vandamálum sem lenda á borðinu á versta mögulega tíma.

## Frá upphafi til leiksloka

| Skref | Það sem spilarinn sér og gerir | Staða |
| --- | --- | --- |
| Byrjun | Ljósbogar yfir snævi þöktum stíg og jólatré við enda hans. „Hefja vakt“ á að opna persónuvalið. | Mynd tilbúin. Tenging hnappsins er eftir. |
| Persónuval | „Hver tekur vaktina?“ Berðu saman Gully og Raven, veldu fígúru og staðfestu. | Virk frumgerð með mús, snertingu og lyklaborði. |
| Inn í garðinn | Valda persónan birtist á leiksvæðinu. Klukkan byrjar í 10:00 þegar spilarinn fær stjórn. | Gully getur gengið um allt svæðið í gönguprófun. Vaktarklukkan er í hönnun. |
| Á vakt | Taktu eftir vísbendingu, farðu á staðinn og veldu aðgerð. Annað atvik getur þurft athygli á meðan. | Hönnun. |
| Vakt lýkur | Klukkan nær 00:00. Tillagan er að kveikja á jólatrénu og sýna „Þú bjargaðir jólunum!“ þegar vaktin tekst. | Úrslitareglur og lokaskjár bíða prófunar. |

Sæktu [gönguprófunina](../demo/gonguprofun.html) og veldu Gully. Í [eldra persónuvalinu](../prototype/personuval.html) má skoða bæði Gully og Raven.

## Tvær leiðir í gegnum sömu vakt

| Eiginleiki í persónuvali | Gully | Raven | Merking í fyrirhuguðum leik |
| --- | --- | --- | --- |
| Úthald | 3/5 | 4/5 | Raven hefur meira úthald. Það á eftir að prófa hvernig það hefur áhrif á verkefnin. |
| Viska | 5/5 | 3/5 | Gully áttar sig fyrr á hvað er að gerast. Tími þar til vísbending birtist er óákveðinn. |
| Gönguhraði | 3/5 | 4/5 | Raven kemst hraðar á milli staða. Raunhraði ræðst af stærð leiksvæðisins. |

**Gully** er eldri og fljót að hugsa. Í símanum hennar er einn tengiliður, Raven. Þegar hún hefur hringt vegna klósettsins getur hún sinnt gestum eða farið að jólaskúrunum meðan Raven kemur á staðinn. Símtalið á þannig að gefa spilaranum tíma til annars.

**Raven** gengur hraðar og reddar verklegu málunum sjálfur. Þegar klósettið fyllist þarf hann að finna kerruna, ná í fötuna og vinna verkið. Í persónuvalinu sést hann í Hellfire Club-bol, með höfuðband, sólgleraugu og fötu.

## Leiksvæðið og íbúar þess

Garðurinn er eitt samfellt göngusvæði. Ljósbogarnir liggja að jólatrénu og fjórum sölukofum, en útikamarinn er við skautasvellið. Á [vetrarkortinu](LEIKSVAEDI.md) eru sextán staðir merktir eftir loftmyndinni. Staðsetning verkfæra og ferðatími milli verkefna bíða spilaprófunar.

| Staður | Hver eða hvað er þar? | Hlutverk |
| --- | --- | --- |
| Skautasvell og klósett | Skautagestur, kerra og fata | Gestur lætur vita þegar þarf að tæma klósettið. |
| Jólaskúrar | Starfsmaður og hundur | Hundurinn sést fara bak við skúrinn áður en ljósin slokkna. |
| Jólatré | Gestir, hljóðnemi og hljóðborð | Gestir byrja að ganga í hring þegar jólalagið festist. |
| Jólapóstkassi | Kassi, bréf og bekkur | Skrölt í lokinu gefur spilaranum færi á að bjarga bréfunum. |

Raven verður líka aukapersóna í vakt Gully þegar hún hringir. Í vakt Raven stjórnar spilarinn honum allan tímann.

## Hraði og leikslok

Fyrsta prófun á að sýna eitt vandamál í einu. Síðan má láta tvö skarast svo spilarinn þurfi að velja hvort liggur meira á. Hámark tveggja samtímis er hönnunartillaga. Stillingar fyrir líkur, biðtíma, endurtekningar og lok vaktar eru óákveðnar.

Fyrsta tillaga að sigri var að ljósin loguðu og klósettið væri í lagi við 00:00. Áður en allir fjórir atburðirnir fara í leik þarf að ákveða hvort jólalag og bréf telji líka við uppgjör, hvað gerist ef verk er hálfnað og hvernig vakt sem mistekst endar. Sjá [verklistann](../ROADMAP.md).

## Útlit, stýring og endurgjöf

Notum 16 bita leikjafígúrurnar í fullri lengd. Fíngerð andlitstjáning fær stuðning frá líkamsstöðunni. Gully spennir til dæmis greipar þegar hún hefur áhyggjur og lyftir hnefa þegar vel tekst til. Tilkynningar um bilun eiga að sjást líka þegar slökkt er á hljóði.

Persónuvalið sýnir hvaða fígúra er valin með haki og ramma. Örvar skipta um persónu og Enter staðfestir. Í gönguprófuninni fylgir myndavélin Gully. Örvar, WASD og snertihnappar stýra göngu, V skiptir um sjónarhorn og M sýnir kortið. Aðgerðarhnappur og hljóð fyrir vaktina bíða síðari prófunar.
