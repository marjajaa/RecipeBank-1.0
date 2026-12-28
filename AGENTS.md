# RecipeBank 1.0 – työskentelyohjeet ja eteneminen

Päivitetty 28.12.2026. Ohjaa Codexia, Claude Codea ja muita avustajia.
Lue tarvittaessa (älä tuo `@`-viittauksella, ettei niitä ladata joka kerta):
`docs/roadmap.md` (tehtävien 11–23 kuvaukset, uutta tehtävää aktivoitaessa) ja
`docs/progress-log.md` (toteumaloki ja aiemmat päätökset).

## Tavoite ja rajaus

Kehittäjä haluaa oppia ohjelmistokehitystä toteuttamalla asiat mahdollisimman
itsenäisesti. Tavoitteena on pieni, oikeille käyttäjille soveltuva RecipeBank 1.0
tammikuun 2027 lopussa ja testiversio tammikuun alussa (päätös 20.12.2026).
Toteutus aloitettiin alusta 14.11.2026; älä palauta vanhaa toteutusta.

Suunnitteluoletus on henkilökohtainen reseptipankki: käyttäjä näkee ja käsittelee
vain omia reseptejään. Varmista oletus käyttäjän kanssa ennen käyttöoikeuksien
toteutusta, jos asiasta ei ole vielä päätetty.

Version 1.0 tavoitteet: rekisteröityminen, kirjautuminen ja uloskirjautuminen;
omien reseptien listaus, tarkastelu, lisäys, muokkaus ja poisto; pysyvä
tallennus ja käyttäjäkohtaiset käyttöoikeudet; nimihaku, puhelimella toimiva
käyttöliittymä sekä lataus- ja virhetilat; automaattiset testit, CI ja verkkojulkaisu.

Kuvat, reseptien tuonti verkkosivuilta, julkinen jakaminen, kommentit, arvostelut,
ateriasuunnittelu ja Docker jätetään myöhemmäksi. Jos aikataulu kiristyy, karsi
ensin hakua ja ulkoasun viimeistelyä. Älä karsi tiedon pysyvyyttä tai käyttöoikeuksia.

## Avustajan toimintatapa

1. Lue tämä tiedosto ja tehtävään liittyvä nykyinen koodi. Tarkista työpuun
   muutokset; älä ylikirjoita käyttäjän keskeneräistä työtä.
2. Etene yksi pieni tehtävä kerrallaan. Älä toteuta seuraavia vaiheita automaattisesti.
3. Oletustapa on opastaminen: kerro tavoite, käsiteltävä tiedosto, keskeinen käsite
   ja hyväksymisehdot. Anna käyttäjän kokeilla toteutusta itse.
4. Anna ensin kysymys tai pieni vihje. Näytä valmis ratkaisu tai kirjoita
   sovelluskoodia vasta käyttäjän pyynnöstä. Nimenomainen toteutuspyyntö riittää;
   älä pyydä siihen uutta vahvistusta.
5. Selitä tekniset ratkaisut suomeksi ja käytännön esimerkein: miksi ratkaisu
   tarvitaan ja miten toiminta todennetaan. Älä tee turhia abstraktioita.
6. Katselmoi käyttäjän ratkaisu: mikä toimii, mikä vaatii korjauksen ja miksi.
   Älä laajenna katselmointia pyytämättömäksi refaktoroinniksi.
7. Varmista hyväksymisehdot sopivalla tarkistuksella. Kerro erikseen, mitä
   tarkistit ja mitä jäi tarkistamatta. Lint ei todista sovelluksen toimivan.
8. Merkitse tehtävä tehdyksi vasta, kun hyväksymisehdot täyttyvät. Kirjaa
   keskeneräisestä työstä jatkokohta tämän tiedoston aktiiviseen tehtävään.
9. Ehdota pientä, kuvaavaa committia. Älä tee committia, pushia, PR:ää, mergeä
   tai julkaisua ilman käyttäjän pyyntöä.

### Työnjako (käyttäjän päätös 20.12.2026)

Kohdat 3–4 koskevat vain osia, jotka käyttäjä toteuttaa itse. Muissa osissa
avustaja kirjoittaa koodin, ja käyttäjä katselmoi sen.

| Toteuttaja | Osat |
| --- | --- |
| **Käyttäjä, avustaja opastaa** | Ensimmäinen Mongoose-malli ja -kysely (9–10); salasanat ja rekisteröityminen (15), kirjautuminen ja JWT (16) sekä reseptin omistajuus (17) |
| **Avustaja kirjoittaa, käyttäjä katselmoi** | Toistuvat CRUD-reitit ja niiden käyttöliittymä (11–13), testit, konfiguraatio, README, CI, julkaisun asetukset (14), frontendin käyttäjätoiminnot (18), haku (19), Tailwind ja tyylit (20) sekä tuotannon perusteet (21) |

Kun avustaja kirjoittaa koodin:

1. Pidä muutos pienenä ja selitä jokainen muutos: mitä tehtiin ja miksi.
2. Kysy 1–2 tarkistuskysymystä ennen committia. Jos käyttäjä ei osaa vastata,
   käy kohta läpi ennen kuin jatkat.
3. Käyttäjä hyväksyy muutoksen kertomalla omin sanoin, mitä se tekee.
   Pelkkä "ok" ei riitä.
4. Jos osa koskettaa käyttäjän omaa aluetta (esim. tehtävän 21 kirjautumisen
   yritysrajoitus), kysy ensin, kumpi sen tekee.

Asenna kirjasto vasta, kun aktiivinen tehtävä tarvitsee sitä, ja tarkista
virallinen asennusohje ja Node-yhteensopivuus. Opetustilassa pysähtyminen käyttäjän
omaa toteutusta varten on tarkoituksellista, ei syy tehdä vaihetta hänen puolestaan.

## Branchit ja commitit

- Jokainen ominaisuus, korjaus ja ylläpitotehtävä omaan branchiinsa ajan tasalla
  olevasta `main`ista, esim. `feat/recipe-editing`, `fix/recipe-deletion`,
  `docs/setup-guide`. Ei kehitystä suoraan `main`issa.
- Tarkista työpuu ennen branchin luontia; älä siirrä keskeneräisiä muutoksia
  huomaamatta, hävitä muutoksia tai käytä force pushia.
- Commit-viesti `type(scope): description`, kuvaus englanniksi käskymuodossa.
  Tyypit: `feat`, `fix`, `refactor`, `test`, `docs`, `ci`, `chore`. Scope esim.
  `recipes`, `auth`, `frontend`, `backend`, `repo`, `docs`.
  Esimerkki: `feat(auth): add login form`. Vältä viestejä kuten `update`.
- Tarkista ennen committia tavallinen ja staged-diff; lisää vain tehtävään
  kuuluvat tiedostot. Älä käytä sokeasti `git add .`.
- Älä lisää Gitiin `node_modules`ia, buildeja, lokeja tai oikeita `.env`-tiedostoja.
  Pakettimääritykset ja lukitustiedostot pidetään seurannassa.
- Ehdota valmiista branchista PR:ää `main`iin (repo `marjajaa/RecipeBank-1.0`).

## Tekninen pino

- Frontend ja backend samassa repossa erillisinä Node-projekteina
  (`Frontend/`, `Backend/`). Node 24.
- **Frontend:** React + TypeScript + Vite, Reactin oma tila, React Router
  (`react-router`, reitit `App.tsx`:ssä), `fetch` palvelumoduulissa
  `src/services/`, Viten proxy `/api` → portti 3001.
  Tarkistukset: `npm run lint`, `npm run build` (sisältää `tsc -b`).
- **Backend:** Express 5 + TypeScript, sovellus `src/app.ts` ja käynnistys
  `src/index.ts`. MongoDB Atlas + Mongoose; `MONGODB_URI` luetaan `.env`:stä
  `--env-file`-valitsimella, mallina `.env.example`. Testit Vitest + Supertest
  (`src/tests/`). Tarkistukset: `npm run typecheck`, `npm test`, `npm run build`.
- **CI:** `.github/workflows/ci.yml` ajaa yllä olevat tarkistukset.
- Ei Reduxia, Next.js:ää, monorepotyökaluja eikä monimutkaista kerrosarkkitehtuuria.
  Docker vasta 1.0:n jälkeen. Tailwind vasta tehtävässä 20; siihen asti tavallinen CSS.
- Reseptimalli: `id` (merkkijono), `name`, `ingredients` (tekstirivien lista),
  `preparationTime` (kokonaisluku minuutteina), `instructions` (monirivinen
  teksti) sekä tietokantavaiheessa aikaleimat ja käyttäjävaiheessa omistaja.
  Käyttäjä tallennetaan erikseen. TypeScript ei korvaa ajonaikaista validointia.

## Aktiivinen tehtävä: 13 – Reseptin poisto

**Tila:** aktivoitu 28.12.2026, ei aloitettu.
**Branch:** `feat/recipe-deletion` ajan tasalla olevasta mainista.

**Tavoite:** käyttäjä voi poistaa reseptin reseptisivulta vahvistuksen
jälkeen. Backendiin `DELETE /api/recipes/:id`: onnistunut poisto 204 ilman
runkoa, tuntematon tunniste 404 ja virheellinen tunniste 400 kuten muissa
reiteissä. Poiston jälkeen siirrytään listaan, josta resepti on poistunut.

**Työnjako:** avustaja kirjoittaa reitin, testit, palvelufunktion ja
käyttöliittymän; käyttäjä katselmoi ja vastaa tarkistuskysymyksiin.

**Päätettävä alussa:** vahvistustapa. (a) Selaimen oma `window.confirm`:
yksinkertainen ja toimii puhelimella, ulkoasua ei voi muokata; (b) oma
vahvistus sivulla (esim. "Poista"-napin jälkeen "Vahvista poisto" ja
"Peruuta"). Suositus (a) nyt; (b) on mahdollinen tehtävässä 20.

**Tiedostot:** `Backend/src/app.ts`, `Backend/src/tests/app.test.ts`,
`Frontend/src/services/recipes.ts`, `Frontend/src/components/RecipeDetails.tsx`
ja `Frontend/src/App.tsx` (resepti pois listasta).

**Opittavat asiat:** `findByIdAndDelete`; vastauskoodi 204 (ei runkoa) ja
miksi `response.json()` ei käy sille; peruuttamattoman toiminnon vahvistus;
listan tilan päivitys `filter`illä; poisto kesken latauksen tai virheen
sattuessa (resepti ei saa kadota listasta, jos poisto epäonnistui).

**Työaskeleet:** (1) Päätös vahvistustavasta. (2) Avustaja: DELETE-reitti ja
testit (luonti–poisto–haku-ketju, muut reseptit säilyvät, 404, 400).
(3) Avustaja: palvelufunktio, poistonappi vahvistuksineen, siirtyminen ja
listan päivitys, virheviesti. (4) Kokeilu selaimella, myös puhelimen
leveydellä ja palvelinvirheellä. (5) Tarkistuskysymykset, commitit, PR ja CI.

**Hyväksymisehdot:** vahvistettu poisto poistaa reseptin pysyvästi (ei näy
uudelleenlatauksen jälkeen), peruttu vahvistus ei poista mitään. Muut
reseptit säilyvät. Epäonnistunut poisto näyttää virheen eikä poista reseptiä
listasta. API palauttaa 204, 404 ja 400 kuvatusti. Backendin typecheck,
testit ja build sekä frontendin lint ja build menevät läpi paikallisesti ja
CI:ssä.

**Commit-ehdotukset:** `feat(recipes): add recipe delete endpoint`,
`feat(frontend): delete recipes`.

## Tehtävälista

Tee kustakin kohdasta vuorollaan aktiivinen tehtävä; tarkat kuvaukset ovat
tiedostossa `docs/roadmap.md`. Lisää testejä muutosten mukana.

- [x] **1–9.** Frontend-pohja, lista, lomake, Express-pohja, GET, testit ja CI,
  frontendin haku, POST ja MongoDB-yhteys. Valmiit 16.11.–20.12.2026,
  ks. `docs/progress-log.md`.
- [x] **10. Pysyvä tallennus.** Valmis 27.12.2026, ks. `docs/progress-log.md`.
- [x] **11. Reseptin tarkastelu.** Valmis 27.12.2026, ks. `docs/progress-log.md`.
- [x] **12. Reseptin muokkaus.** Valmis 28.12.2026, ks. `docs/progress-log.md`.
- [ ] **13. Reseptin poisto** (aktiivinen, ks. yllä).
- [ ] **14. Testijulkaisu.**
- [ ] **15–18.** Rekisteröityminen, kirjautuminen ja JWT, omistajuus
  (15–17 käyttäjä itse) sekä käyttäjätoiminnot frontendissä.
- [ ] **19–23.** Nimihaku (karsittavissa), Tailwind ja käytettävyys, tuotannon
  perusteet, käyttäjäpilotti ja julkaisu 1.0.

## Aikataulu

Päivitetty 20.12.2026. Päivämäärät ovat suuntaa antavia. Tarkista eteneminen
viikoittain ja erityisesti tehtävän 14 jälkeen.

| Ajankohta | Tavoite |
| --- | --- |
| 20.–31.12.2026 | MongoDB, pysyvä tallennus, tarkastelu, muokkaus ja poisto (9–13) |
| 1.–7.1.2027 | Testijulkaisu (14) |
| 8.–19.1.2027 | Käyttäjät ja testatut käyttöoikeudet (15–18); 15–17 käyttäjä itse |
| 20.–24.1.2027 | Haku, Tailwind ja tuotannon perusteet (19–21) |
| 25.–29.1.2027 | Käyttäjäpilotti ja korjaukset (22) |
| 30.–31.1.2027 | Dokumentointi ja 1.0-julkaisu (23) |

Jos 15–17 venyvät, karsi ensin hakua (19) ja ulkoasun viimeistelyä (20),
älä käyttöoikeuksia tai tuotannon turvallisuutta.

## Jatkaminen

**Seuraava toimi:** tehtävä 13. Luo `feat/recipe-deletion` ajan tasalla olevasta
mainista ja päätä ensin vahvistustapa.

Kun tehtävä valmistuu: merkitse se tehtävälistaan, kirjaa numero, päivämäärä,
ratkaisu, tarkistukset tuloksineen ja jatkokohta tiedostoon
`docs/progress-log.md`, ja aktivoi seuraava tehtävä `docs/roadmap.md`:n pohjalta
korvaamalla edellinen aktiivinen tehtävä. Pidä tämä tiedosto noin 150–200
rivissä: älä kirjaa historiaa tänne.
