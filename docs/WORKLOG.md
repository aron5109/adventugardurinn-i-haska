# Framvinduskrá

Stuttar færslur eftir hvern afmarkaðan áfanga. Núverandi staða og næsta skref eru alltaf í [STATUS.md](STATUS.md).

## 3. desember 2026 — áfangi 1: staða og afhending

- Staðfest með GitHub: `main` á `9c3a176`, `gh-pages` á `2ab80e9`; birtingarvinnsla og byggingarprófun heppnuðust.
- `demo/gonguprofun.html` og `gh-pages/index.html` hafa sama Git-blob-auðkenni. Engin þörf á að hlaða upp aftur án breytinga.
- Óháð kóðayfirferð staðfesti 20/41 setningar, tímasetningar, endurtekningavörn og samræmi talblöðruskjals við kóða. Setningafræði og byggingarsamræmi standast.
- Bætt við `AGENTS.md`, þessari framvinduskrá og `docs/STATUS.md` svo næsta spjall geti byrjað á réttri stöðu.
- Nýjar vafraprófanir: frumgerð 21/21 og sjálfstæð skrá 21/21 í Chromium 158.0.8127.0. Fjórar skjástærðir og 200 sjálfvirkar setningar á persónu í hvorri útgáfu; engar prófvillur.
- Vefslóð svarar HTTP 200 og þjónar sömu 4.734.126 bætum og prófaða HTML-skráin; SHA-256 `909ec4ab49a9cf066832be3e0c24d6fea210ce7c5646c6f263ec99b489be0b5e`.
- Næst: vafraprófun á raunverulegu vefslóðinni og lokaskráning. Vafraprófun vefslóðar telst ekki staðfest fyrr en niðurstaða liggur fyrir.

## 3. desember 2026 — áfangi 2: birtur leikur staðfestur

- [Fyrri stöðuáfangi vistaður](https://github.com/aron5109/adventugardurinn-i-haska/commit/e1ecffb5734bb62d56edb8f83aad60152de7f6fb) áður en vafraprófun vefslóðar lauk.
- Raunverulega GitHub Pages-vefslóðin stóðst öll 21 vafraprófin. Með frumgerð og HTML-skrá eru það **63/63 án bilana**. Skjámyndir úr birtum leik einnig skoðaðar.
- [Niðurstöður hvers prófs](qa/2026-12-03-speech.json), útgáfuauðkenni, skráarsamanburður, umhverfisstillingar og takmarkanir vistaðar. `TALBLODRUR.md` og `STATUS.md` samræmd við niðurstöðurnar.
- Inngangur README leiðréttur svo fyrirhuguð tíu mínútna vakt sé skýrt aðgreind frá núverandi gönguprófun.
- Engin villa í talblöðrum fannst í þessum prófunum. Leikjakóða og birtingargrein þurfti ekki að breyta.
- Ólokið: ritstjórnarlegt mat á húmor, raunveruleg símatæki/aðrir vafrar og tenging atvikasetninga við væntanleg atvik. Næsti leikjaáfangi er útikamarinn samkvæmt verklista; hann var ekki hafinn í þessari yfirferð.
