# Breytingar og viðbætur

## Prófa persónuvalið

Opnaðu `prototype/gardur.html`, ýttu á **Hefja vakt** og veldu Gully. Gakktu frá ljósbogunum og opnaðu **Stillingar → Aftur í persónuval** til að prófa Raven. Bein slóð á `prototype/personuval.html` opnar valskjáinn. Prófaðu líka örvatakka og Enter og athugaðu að báðar fígúrur sjáist frá toppi til táar á mjóum skjá.

## Breyta ramma Gully eða Raven

1. Finndu hreyfinguna í rammaskrá [Gully](docs/GULLY-SPRITES.md) eða [Raven](docs/RAVEN-SPRITES.md). Breyttu samsvarandi PNG-skrá í `frames/` undir nafni persónunnar í `assets/characters/`. Haltu 256 × 384 px myndfleti, gagnsæjum bakgrunni og festipunkti (128, 352).
2. Ef stellingin breytist skaltu uppfæra rammalýsinguna í `animations.json` í möppu sömu persónu. Fyrir nýja fjögurra ramma röð bætirðu við auðkenni, næsta raðnúmeri, skráarslóðum og lýsingum. Skráðu spilaröðina sem 01, 02, 03 og 04.
3. Settu upp Pillow og endurbyggðu atlasinn og Markdown-skrána með skipununum hér að neðan. Dæmið sýnir Raven. Fyrir Gully seturðu `gully` á eftir `--character`.
4. Berðu útlitið saman við persónublaðið og spilaðu hreyfinguna. Ef yfirlitsmyndin eða GIF-sýnishornið sýnir eldri stellingu skaltu uppfæra það með breytingunni.

```sh
python -m pip install -r requirements-dev.txt
python tools/sprites.py --character raven --refresh
python tools/sprites.py
```

Síðasta skipunin les eingöngu skrár. Hún prófar skráarnöfn, fjölda ramma, gagnsæi og stærð. Síðan setur hún rammana saman í minni og ber útkomuna saman við atlasinn, pixil fyrir pixil. Hún ber einnig rammaskrána saman við JSON-lýsingarnar.

## Bæta við atviki eða persónu

- Lýstu því fyrst hvað spilarinn sér, hvernig Gully bregst við, hvað Raven gerir og hvernig má sjá að atvikinu sé lokið. [Atvikaskráin](docs/ATVIK.md) sýnir dæmi.
- Skráðu nýtt myndefni, eiganda hreyfingarinnar og notkun í [myndaskrána](docs/MYNDEFNI.md). Notaðu stöðug auðkenni á borð við `walk_left` og `phone_draw`.
- Haltu hugmyndum og opnum ákvörðunum á [verklistanum](ROADMAP.md). Þegar viðbót er komin inn skaltu skrá hvað breyttist í [breytingaskrána](CHANGELOG.md).
- GitHub Issue getur haldið utan um eina villu eða viðbót. Í pull request má tengja verkefnið, lýsa því sem hægt er að prófa og sýna mynd eða GIF þegar útlitið breytist.

## Uppfæra gönguprófunina

Opnaðu `prototype/gardur.html` til að prófa breytingar á kortinu, stýringunni eða myndavélinni. Staðir og árekstrasvæði eru í `prototype/park/world.js`. Í `prototype/park/camera.js` eru fastur snúningur og halli kortsins. Vörpun kortsins og göngustýringin eru í `prototype/park/gardur.js`.

Keyrðu `python tools/bundle_walk.py` eftir breytingar og opnaðu svo `demo/gonguprofun.html` í vafra. Sú skrá inniheldur myndir, stíl og kóða og má færa hana eina og sér milli tækja.

Keyrðu `python tools/bundle_walk.py --check` áður en breytingar fara inn. Skipunin breytir engum skrám og skilar villu ef sjálfstæða HTML-skráin vantar eða passar ekki við frumkóðann. GitHub Actions keyrir sömu athugun ásamt JavaScript-setningafræðiprófun undir **Staðfesta gönguprófun**. Athugunin birtir ekki leikinn sjálfkrafa.

## Prófa talblöðrur og setningar

Veldu persónu og ýttu á **T** á leikskjánum. Gully á 20 setningar og Raven 41. T sýnir fyrst almennar athugasemdir og síðan atvikasetningar; atvikasetningarnar hafa enn ekki verið tengdar raunverulegum uppákomum. [Virkni, allir setningalistarnir og prófunarlisti](docs/TALBLODRUR.md).

Vafraprófið notar Node.js og Playwright. Settu upp prófunartólin einu sinni úr rót verkefnisins:

```sh
npm install --no-save --package-lock=false playwright
npx playwright install chromium
```

Keyrðu síðan frumgerðina og sjálfstæðu útgáfuna:

```sh
node tools/check_speech.cjs prototype/gardur.html
node tools/check_speech.cjs demo/gonguprofun.html
```

Prófið opnar raunverulegan Chromium-vafra án sýnilegs glugga, velur báðar persónur og prófar T-röðina, teiknaðan texta, göngu, aðdrátt, hlé og endurstillingar. Fyrsta sjálfvirka setningin er prófuð í rauntíma; lengri runur af slembnum setningum nota hraðaðan leiktíma. Prófun á fjórum skjástærðum kemur ekki í stað spilaprófunar á eigin síma eða í öðrum vöfrum.

`CHROMIUM_PATH` má vísa á fyrirliggjandi Chromium-forrit. `SPEECH_SCREENSHOTS` má vísa á möppu fyrir skjámyndir. Vafraprófið er keyrt sérstaklega; sjálfvirka GitHub-prófunin athugar aðeins setningafræði og samræmi byggðu skrárinnar.

## Birta gönguprófun á GitHub Pages

GitHub Pages birtir rót greinarinnar `gh-pages`. Við nýja útgáfu skaltu endurbyggja og prófa `demo/gonguprofun.html` á `main`, afrita hana sem `index.html` á `gh-pages` og ýta breytingunni á þá grein. Skráin `.nojekyll` fylgir svo GitHub þjóni leiknum sem kyrrstæðri vefsíðu. Framvinda birtist undir **Actions → pages build and deployment**. Uppfærsla á `main` ein og sér uppfærir ekki þessa birtu leikjaútgáfu.

Þegar birting hefur heppnast skaltu prófa sjálfa vefslóðina:

```sh
node tools/check_speech.cjs https://aron5109.github.io/adventugardurinn-i-haska/
```

Staðfestu líka að birt `index.html` sé sama skrá og prófaða `demo/gonguprofun.html`, til dæmis með SHA-256-gildi. Skráðu dagsetningu, hvaða útgáfur voru prófaðar og raunverulegar niðurstöður í [talblöðruskjalið](docs/TALBLODRUR.md#prófunarlisti).
