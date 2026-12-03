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
