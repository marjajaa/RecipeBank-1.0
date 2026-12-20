# RecipeBank 1.0 – työskentelyohjeet ja eteneminen

Päivitetty 20.12.2026 (työtapa ja aikataulu). Tämä tiedosto ohjaa koko repositorion kehittämistä sekä
Codexin että muiden tätä tiedostoa lukevien tekoälyavustajien kanssa. Jos avustaja
ei lue AGENTS.md-tiedostoa automaattisesti, pyydä sitä lukemaan tämä ennen työtä.

## Tavoite ja rajaus

Kehittäjä haluaa oppia ohjelmistokehitystä toteuttamalla asiat mahdollisimman
itsenäisesti. Tavoitteena on julkaista pieni, oikeille käyttäjille soveltuva
RecipeBank 1.0 tammikuun 2027 lopussa; testiversio julkaistaan tammikuun
alussa (käyttäjän päätös 20.12.2026, aiempi tavoite oli ennen 1.1.2027).
Käyttäjä päätti 14.11.2026 aloittaa toteutuksen alusta. Vanha koodi ja
paikallinen Git-historia poistetaan; säilytetään kansiorakenne, ignore-säännöt
ja tämä ohje. Älä palauta vanhaa toteutusta tai aloita sen korjauslistasta.

Suunnitteluoletus on henkilökohtainen reseptipankki: käyttäjä näkee ja käsittelee
vain omia reseptejään. Varmista oletus käyttäjän kanssa ennen käyttöoikeuksien
toteutusta, jos keskustelussa ei ole vielä päätetty asiasta.

Version 1.0 tavoitteet:

- Rekisteröityminen, kirjautuminen ja uloskirjautuminen.
- Omien reseptien listaus, tarkastelu, lisäys, muokkaus ja poisto.
- Reseptien pysyvä tallennus ja käyttäjäkohtaiset käyttöoikeudet.
- Yksinkertainen nimihaku, puhelimella toimiva käyttöliittymä sekä lataus- ja virhetilat.
- Keskeisten toimintojen automaattiset testit, CI ja verkkojulkaisu.

Kuvat, reseptien tuonti verkkosivuilta, julkinen jakaminen, kommentit, arvostelut,
ateriasuunnittelu ja Docker jätetään myöhemmäksi. Jos aikataulu kiristyy, karsi
ensin hakua ja ulkoasun viimeistelyä. Älä karsi tiedon pysyvyyttä tai käyttöoikeuksia.

## Avustajan toimintatapa

1. Lue tämä tiedosto ja kyseiseen tehtävään liittyvä nykyinen koodi. Tarkista myös
   työpuun muutokset; älä ylikirjoita käyttäjän keskeneräistä työtä.
2. Etene yksi pieni tehtävä kerrallaan. Älä toteuta seuraavia vaiheita automaattisesti.
3. Oletustapa on opastaminen: kerro tavoite, käsiteltävä tiedosto, keskeinen käsite
   ja hyväksymisehdot. Anna käyttäjän kokeilla toteutusta itse.
4. Anna ensin kysymys tai pieni vihje. Näytä valmis ratkaisu tai kirjoita
   sovelluskoodia vasta käyttäjän pyynnöstä. Käyttäjän nimenomainen toteutuspyyntö
   riittää; älä pyydä siihen uutta vahvistusta.
5. Selitä tekniset ratkaisut suomeksi ja käytännön esimerkein. Kerro, miksi
   ratkaisu tarvitaan ja miten toiminta voidaan todentaa. Älä tee turhia abstraktioita.
6. Katselmoi käyttäjän ratkaisu: mikä toimii, mikä vaatii korjauksen ja miksi.
   Älä laajenna katselmointia pyytämättömäksi refaktoroinniksi.
7. Varmista tehtävän hyväksymisehdot sopivalla tarkistuksella. Kerro erikseen,
   mitä tarkistit ja mitä jäi tarkistamatta. Lint ei todista sovelluksen toimivan.
8. Päivitä tämän tiedoston tilanne ja merkitse tehtävä tehdyksi vasta, kun
   hyväksymisehdot on todettu täyttyviksi. Kirjaa keskeneräisestä työstä jatkokohta.
9. Ehdota pientä, kuvaavaa Git-committia. Älä tee committia tai julkaise ilman pyyntöä.

### Työnjako (käyttäjän päätös 20.12.2026)

Kohdat 3–4 ovat oletus vain niissä osissa, jotka käyttäjä toteuttaa itse.
Muissa osissa avustaja kirjoittaa koodin, ja käyttäjä katselmoi sen.

| Toteuttaja | Osat |
| --- | --- |
| **Käyttäjä, avustaja opastaa** | Ensimmäinen Mongoose-malli ja -kysely (9–10); salasanat ja rekisteröityminen (15), kirjautuminen ja JWT (16) sekä reseptin omistajuus (17) |
| **Avustaja kirjoittaa, käyttäjä katselmoi** | Toistuvat CRUD-reitit ja niiden käyttöliittymä (11–13), testit, konfiguraatio, README, CI, julkaisun asetukset (14), frontendin käyttäjätoiminnot (18), haku (19), Tailwind ja tyylit (20) sekä tuotannon perusteet (21) |

Kun avustaja kirjoittaa koodin:

1. Pidä muutos pienenä ja selitä jokainen muutos: mitä tehtiin ja miksi.
2. Kysy 1–2 tarkistuskysymystä ennen committia. Jos käyttäjä ei osaa vastata,
   käy kohta läpi ennen kuin jatkat.
3. Käyttäjä hyväksyy muutoksen kertomalla omin sanoin, mitä se tekee.
   Pelkkä "ok" ei riitä hyväksynnäksi.
4. Jos osa koskettaa käyttäjän itse toteuttamaa aluetta (esimerkiksi
   tehtävän 21 kirjautumisen yritysrajoitus), kysy ensin, kumpi sen tekee.

Älä lisää uutta kirjastoa vain varmuuden vuoksi. Suosi nykyiseen rakenteeseen
sopivia ratkaisuja. Opetustilassa pysähtyminen käyttäjän omaa toteutusta varten
on tarkoituksellista, ei syy tehdä koko vaihetta hänen puolestaan.

## Branchit ja commitit

- Alusta uusi Git-repositorio `main`-branchilla vastaavassa aloitustehtävässä.
  Ensimmäinen commit sisältää säilytetyn pohjan, ja se tehdään käyttäjän pyynnöstä.
  Älä liitä vanhaa etärepositoriota tai käytä force pushia automaattisesti.
- Jokainen ominaisuus tehdään omassa branchissaan. Myös erilliset bugikorjaukset
  ja ylläpitotehtävät saavat oman branchin. Älä kehitä suoraan `main`-branchissa.
- Käytä pieniä englanninkielisiä nimiä: `feat/recipe-editing`,
  `fix/recipe-deletion`, `chore/git-hygiene` tai `docs/setup-guide`.
- Luo branch ajan tasalla olevasta `main`-branchista ennen tehtävän muutoksia.
  Tarkista ensin työpuu; älä siirrä aiemman tehtävän keskeneräisiä muutoksia
  huomaamatta uuteen tehtävään. Älä hävitä muutoksia tai vaihda pohjaa väkisin.
- Pidä branch yhdessä asiakokonaisuudessa. Yksi ominaisuus voi sisältää useita
  pieniä committeja, myös siihen liittyvät testit ja dokumentoinnin.
- Käytä commit-viesteissä kaavaa `type(scope): description`.
  Kirjoita kuvaus englanniksi käskymuodossa, lyhyesti ja konkreettisesti.
  Scope kertoo osan, esimerkiksi `recipes`, `auth`, `frontend`, `repo` tai `docs`.
- Tyypit: `feat` uusi ominaisuus, `fix` bugikorjaus, `refactor` rakenteen muutos
  ilman toiminnan muutosta, `test` testit, `docs` dokumentaatio, `ci` automaatio
  ja `chore` ylläpito tai riippuvuudet.
- Esimerkkejä: `fix(recipes): persist deletion in memory`,
  `feat(auth): add login form`, `chore(repo): stop tracking node_modules` ja
  `docs(planning): define incremental development workflow`.
- Vältä viestejä kuten `update`, `fix stuff` tai `changes`. Tarkista ennen
  committia sekä tavallinen että staged-diff ja lisää vain tehtävään kuuluvat
  tiedostot. Älä käytä sokeasti `git add .`.
- Älä lisää `node_modules`-hakemistoja, buildeja, lokeja tai oikeita `.env`-tiedostoja
  Gitiin. Säilytä pakettimääritykset ja lukitustiedostot seurannassa.
- Ehdota valmiista branchista pull requestia `main`-branchiin. Commit, push,
  pull requestin luominen ja yhdistäminen tehdään käyttäjän pyynnöstä.

## Lähtötilanne ja tekniset valinnat

Projekti on tyhjennetty käyttäjän pyynnöstä uutta aloitusta varten. Säilytetty rakenne:

```text
RecipeBank/
├── .gitignore
├── AGENTS.md
├── Frontend/
│   ├── .gitignore
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
│       └── services/
└── Backend/
    ├── .gitignore
    └── controllers/
```

Sovelluskoodia, pakettimäärityksiä, asennettuja riippuvuuksia tai Git-repositoriota
ei vielä ole. Myös vanha paikallinen `.env` poistetaan aloitussiivouksessa.
GitHubin mahdollista vanhaa repositoriota ei ole muutettu. Tyhjät hakemistot
säilyvät paikallisesti, mutta Git ei seuraa niitä ilman tiedostoja; lisää tarvittaessa
`.gitkeep` vain hakemistoihin, jotka halutaan mukaan ensimmäiseen committiin.

Tavoitepino on React + TypeScript + Vite frontendissä ja Node.js + Express +
TypeScript backendissä. Ota TypeScript käyttöön heti kummankin osan luonnissa.
MongoDB ja Mongoose lisätään myöhemmin. Testeihin Vitest ja Supertest; frontendin
käyttäytymistesteihin React Testing Library tarpeen mukaan. GitHub Actions ajaa
olemassa olevat tarkistukset. Docker tulee vasta ensimmäisen version jälkeen.

Säilytä frontend ja backend samassa repositoriossa erillisinä Node-projekteina.
Reactin oma tila riittää alkuun. Älä lisää Reduxia, Next.js:ää, monorepotyökaluja
tai monimutkaista kerrosarkkitehtuuria nykyiseen rajaukseen.
Asenna kirjastot vasta, kun aktiivinen tehtävä niitä tarvitsee. Tarkista silloin
niiden nykyiset viralliset asennusohjeet ja Node-yhteensopivuus.

Tailwind CSS lisätään myöhemmin käyttöliittymän viimeistelyvaiheessa (tehtävä 20),
kun reseptien ydintoiminnot ja käyttäjäoikeudet toimivat. Käytä alkuvaiheessa
tarvittaessa yksinkertaista CSS:ää. Älä asenna Tailwindia sovelluspohjan mukana.

Ehdotettu reseptimalli: `id`, nimi merkkijonona, ainekset tekstirivien listana,
valmistusaika kokonaislukuna minuutteina ja ohje monirivisenä tekstinä.
Lisää tietokantavaiheessa aikaleimat ja käyttäjävaiheessa omistajaviittaus.
Käyttäjä tallennetaan erikseen. TypeScript ei korvaa ajonaikaista validointia.

## Aktiivinen tehtävä: 10 – Pysyvä tallennus

**Tila:** aktivoitu 20.12.2026, ei aloitettu. Sovelluskoodia ei ole muutettu.
**Branch:** `feat/recipe-model`, luodaan ajan tasalla olevasta mainista.

**Tavoite:** reseptit tallennetaan MongoDB:hen Mongoose-mallilla, ja
`app.ts`:n muistitaulukko poistetaan. `GET` ja `POST /api/recipes` toimivat
kuten ennen: API palauttaa kentät `id` (merkkijono), `name`, `ingredients`,
`preparationTime` ja `instructions` sekä aikaleimat, ei `_id`- tai `__v`-kenttää.
Resepti säilyy palvelimen uudelleenkäynnistyksen yli. Rajapintatestit käyttävät
erillistä testitietokantaa, eivät kehitystietokantaa.

**Työnjako:** käyttäjä kirjoittaa ensimmäisen mallin (skeema, `timestamps`,
`toJSON`-muunnos) ja reittien kyselyt (`find`, luonti ja tallennus);
avustaja opastaa. Avustaja kirjoittaa testitietokannan asetukset, testien
siivouksen ja CI-muutokset sekä selittää ne ja kysyy tarkistuskysymykset.

**Päätettävä tehtävän alussa:** testitietokannan toteutus. Vaihtoehdot:
(a) `mongodb-memory-server` kehitysriippuvuutena: toimii paikallisesti ja
CI:ssä ilman salaisuuksia tai verkkoasetuksia; (b) CI:hin MongoDB-
palvelukontti ja paikallisesti oma testitietokanta Atlasissa (eri tietokannan
nimi, muuttuja esimerkiksi `MONGODB_TEST_URI`). Atlas CI:ssä vaatisi
GitHub-salaisuuden ja verkkoavauksen kaikille IP-osoitteille, joten sitä ei
käytetä. Avustajan suositus on (a); tarkista kirjaston virallinen ohje
ja Vitest-yhteensopivuus ennen asennusta.

**Tiedostot:** uusi `Backend/src/models/recipe.ts`, `Backend/src/app.ts`
(muistitaulukko pois, reitit käyttävät mallia), `Backend/src/tests/`
(testitietokanta, tietokannan tyhjennys testien välillä, GET-testi ei enää
oleta kahta valmista reseptiä), tarvittaessa `Backend/vitest.config.ts` ja
`.github/workflows/ci.yml`. Frontendin `Recipe`-tyyppi ei vaadi muutoksia,
jos `id` säilyy merkkijonona.

**Opittavat asiat:** skeema ja malli, Mongoosen validointi suhteessa reitin
omaan validointiin (reitin validointi säilyy; skeeman `required` on toinen
suojakerros), `_id` (ObjectId) vs. API:n `id`, `toJSON`-muunnos, asynkroniset
reitit Express 5:ssä (hylätty Promise menee virheenkäsittelijälle), miksi
testit tarvitsevat oman tietokannan ja tyhjennyksen.

**Pienet työaskeleet:**

1. Päivitä main ja luo branch.
2. Tarkista Mongoosen virallinen skeema- ja malliohje (TypeScript-osuus).
   Käyttäjä kirjoittaa `models/recipe.ts`:n.
3. Lisää `toJSON`-muunnos: `_id` → merkkijono `id`, `_id` ja `__v` pois.
4. Käyttäjä vaihtaa `GET /api/recipes` -reitin käyttämään mallia.
5. Käyttäjä vaihtaa `POST`-reitin luomaan ja tallentamaan mallin; `randomUUID`
   ja muistitaulukko poistetaan. Validointi ja 400-vastaukset säilyvät.
6. Kokeile curlilla ja selaimella: lisäys, palvelimen uudelleenkäynnistys,
   resepti näkyy edelleen. Tarkista Atlasin Data Explorerista tallennettu
   dokumentti.
7. Avustaja: testitietokanta, tyhjennys ja testien päivitys (sovittu
   vaihtoehto), CI. Testit eivät saa koskea kehitystietokantaan.
8. Typecheck, testit, build, PR ja CI.

**Ensimmäinen vihje:** muistitaulukossa `recipes.push(recipe)` tapahtui
heti. Mitä eroa on sillä, että tallennus menee verkon yli Atlasiin? Mitä
reitin pitää tehdä ennen kuin se vastaa 201, ja mitä jos tallennus epäonnistuu?

**Hyväksymisehdot:** lisätty resepti säilyy backendin uudelleenkäynnistyksen
yli ja näkyy frontendissä. API palauttaa merkkijono-`id`:n ilman `_id`- ja
`__v`-kenttiä. Virheellinen syöte palauttaa edelleen 400 eikä tallennu.
Testit käyttävät erillistä tietokantaa ja menevät läpi paikallisesti ja CI:ssä.
Backendin typecheck ja build sekä frontendin lint ja build menevät läpi.

**Myöhemmin korjattava (havaittu tehtävässä 9):** Express 5 välittää
`app.listen`-käynnistysvirheen (esim. varattu portti) callbackille, mutta
`index.ts` tulostaa silti `Server running`. Korjaa callback käsittelemään
virhe tehtävän 10 yhteydessä tai viimeistään tehtävässä 21.

**Commit-ehdotukset:** `feat(recipes): add recipe model`,
`feat(recipes): store recipes in MongoDB` ja
`test(recipes): use a separate test database`.
Älä tee committia, pushia tai mergeä ilman käyttäjän pyyntöä.

## Rakennusjärjestys pieninä tehtävinä

Tee kustakin kohdasta vuorollaan aktiivinen tehtävä: tavoite, tiedostot,
opittava asia, branch, vihje ja hyväksymisehdot. Yksi kohta ei tarkoita yhden
istunnon työmäärää. Jaa sitä tarvittaessa pienemmäksi. Älä suorita koko listaa
kerralla. Lisää testejä muutosten mukana, kun testityökalut ovat käytössä.

### Frontend ilman backendia

- [x] **1. Pohja ja yksi resepti.** Valmis 16.11.2026; tarkistukset toteumalokissa.
- [x] **2. Reseptilista ja komponentit.** Näytä muutama paikallinen resepti
  tyypitetystä taulukosta. Erota reseptin esitys komponentiksi ja käytä vakaita
  ID-avaimia. Valmis, kun lista toimii ja käyttäjä ymmärtää propsit sekä `map`-metodin.
- [x] **3. Lisäyslomake ja Reactin tila.** Lisää resepti paikalliseen tilaan.
  Ainekset ovat tekstirivejä ja aika minuutteja. Näytä syötevirheet. Valmis, kun
  uusi resepti näkyy listassa; sivun uudelleenlataus saa vielä tyhjentää muutokset.

### Backend ja ensimmäinen kokonainen tietovirta

- [x] **4. Express + TypeScript -pohja.** Luo `Backend`-projekti, kehitysajo,
  tyypintarkistus ja tuotannon build/käynnistys. Erota sovellus ja palvelimen
  käynnistys. Valmis, kun yksinkertainen terveystarkistus palauttaa 200.
- [x] **5. Reseptien GET-reitti.** Palauta tyypitetty muistitaulukko osoitteesta
  `/api/recipes`. Valmis, kun pyyntö palauttaa sovitun rakenteen ja sisältötyypin.
- [x] **6. Ensimmäinen rajapintatesti ja CI.** Ota Vitest ja Supertest käyttöön,
  testaa GET-reitti ja lisää GitHub Actionsiin lint, tyypintarkistukset, testit
  ja build. Valmis, kun tarkistukset toimivat sekä paikallisesti että GitHubissa.
- [x] **7. Frontend hakee backendista.** Lisää palvelumoduuli ja kehitysproxy.
  Käytä yhtä HTTP-asiakasta (fetch riittää; Axios vain perustellusta syystä).
  Käsittele lataus, tyhjä lista ja verkkovirhe. Valmis, kun selain näyttää
  backendin datan ilman renderöinnin aiheuttamaa jatkuvaa hakua.
- [x] **8. POST ja palvelimelle tallentava lomake.** Validoi sallittu syöte
  backendissä ja luo ID palvelimella. Testaa onnistuminen ja virheellinen syöte.
  Valmis, kun frontend lisää vasta palvelimen palauttaman reseptin eikä tyhjennä
  lomaketta epäonnistumisen yhteydessä.

### MongoDB ja reseptien ydintoiminnot

- [x] **9. MongoDB-yhteys.** Lisää Mongoose, ympäristömuuttujat ja salaisuuksista
  vapaa `.env.example`. Valmis, kun yhteys ja yhteysvirheen käsittely toimivat.
- [ ] **10. Pysyvä tallennus.** Korvaa muistitaulukko reseptimallilla. Varmista
  yhtenäinen API:n ID-muoto. Valmis, kun resepti säilyy palvelimen käynnistyksen yli.
  Siirrä rajapintatestit käyttämään erillistä testitietokantaa.
- [ ] **11. Reseptin tarkastelu.** Lisää yhden reseptin GET ja sitä vastaava
  käyttöliittymä. Testaa puuttuva resepti ja virheellinen tunniste.
- [ ] **12. Muokkaus.** Lisää päivitysreitti, validointi ja esitäytetty lomake.
  Valmis, kun muutos säilyy uudelleenlatauksessa ja virhe ei hävitä lomaketietoja.
- [ ] **13. Poisto.** Lisää DELETE ja käyttöliittymän poisto vahvistuksineen.
  Testaa luonti–poisto–haku-ketju, tuntematon ID ja muiden reseptien säilyminen.
- [ ] **14. Testijulkaisu.** Dokumentoi asennus, käynnistys ja ympäristömuuttujat
  README:hen. Julkaise käyttäjän pyynnöstä suojattuun testiympäristöön ilman
  oikeaa yksityistä käyttäjädataa. Suosi samaa alkuperää frontendille ja API:lle;
  kehitysproxy ei itsessään ratkaise tuotantoa.

### Käyttäjät ja käyttöoikeudet

- [ ] **15. Käyttäjämalli ja rekisteröityminen.** Tallenna vain tarkoitukseen
  sopivalla kirjastolla hajautettu salasana. Testaa virheelliset syötteet ja
  duplikaatit. Älä palauta salasanoja tai niiden hajautuksia API:sta.
- [ ] **16. Kirjautuminen ja JWT.** Suunnittele säilytys, vanheneminen ja
  uloskirjautuminen ennen toteutusta. HttpOnly-evästeessä huomioi CSRF.
  Testaa väärä, puuttuva ja vanhentunut tunniste. Älä väitä uloskirjautumisen
  mitätöivän tokenia palvelimella ilman erillistä toteutusta.
- [ ] **17. Reseptin omistajuus.** Johda omistaja varmennetusta kirjautumisesta,
  älä selaimen antamasta omistajatunnuksesta. Rajaa kaikki reseptireitit
  omistajaan. Testaa kahden käyttäjän väliset luku- ja muokkausyritykset suoraan
  API:lla. Päätä, mitä vanhoille omistajattomille testiresepteille tehdään.
- [ ] **18. Käyttäjätoiminnot frontendissä.** Rekisteröityminen, kirjautuminen,
  uloskirjautuminen ja vanhentunut istunto. Tyhjennä edellisen käyttäjän data
  käyttäjää vaihdettaessa. Testaa keskeiset onnistumis- ja virhepolut.

### Pilotti ja 1.0

- [ ] **19. Nimihaku.** Hae vain omista resepteistä ja käsittele tyhjä tulos.
  Tämän voi jättää myöhemmäksi aikataulun vuoksi.
- [ ] **20. Tailwind ja käytettävyys.** Tee ensin oma pieni alitehtävä Tailwind
  CSS:n asentamiselle Vite-frontendiin senhetkisen virallisen ohjeen mukaan
  (branch `chore/tailwind-setup`). Varmista yhdellä näkyvällä tyylillä, että
  integraatio toimii ja build onnistuu. Viimeistele sitten reseptilista,
  reseptinäkymä ja lomakkeet pieninä tehtävinä (esimerkiksi branch
  `feat/responsive-recipe-ui`). Tarkista puhelinkäyttö, lomakkeiden nimet,
  näppäimistökäyttö, fokusmerkinnät, kontrasti ja luettavuus sekä onnistumis-
  ja virhepalautteet. Valmis, kun tyylit toimivat myös tuotantobuildissa ja
  ydintehtävät onnistuvat puhelimella sekä näppäimistöllä.
- [ ] **21. Tuotannon perusteet.** HTTPS, salaisuudet, kirjautumisen
  yritysrajoitus, turvalliset virhevastaukset ja lokit ilman tunnuksia.
  Varmista tietokannan varmuuskopio ja kokeile sen palautus.
- [ ] **22. Käyttäjäpilotti.** Muutama käyttäjä lisää, löytää, muokkaa ja poistaa
  omia reseptejään. Kirjaa ja korjaa ydintoimintojen esteet. Testaa tärkeät
  käyttäjäpolut tarkoituksenmukaisella tasolla, ei kattavuusprosentin vuoksi.
- [ ] **23. Julkaisu 1.0.** Tarkistukset vihreinä, README ja tunnetut puutteet
  ajan tasalla, julkaisu ja paluu edelliseen versioon dokumentoitu.
  Julkaise käyttäjän pyynnöstä; ei uusia ominaisuuksia viimeisinä päivinä.

## Aikataulun tavoiteikkunat

Tarkista eteneminen viikoittain. Uusi alku lisää pohjatyötä; päivämäärät ovat
suuntaa antavia, eivät lupaus valmistumisesta. Testejä lisätään jatkuvasti.

Päivitetty 20.12.2026 käyttäjän päätöksellä. Toteutuneet: tehtävät 1–9
valmistuivat 16.11.–20.12.2026.

| Ajankohta | Tavoite |
| --- | --- |
| 20.–31.12.2026 | MongoDB, pysyvä tallennus, tarkastelu, muokkaus ja poisto (9–13) |
| 1.–7.1.2027 | Testijulkaisu (14) |
| 8.–19.1.2027 | Käyttäjät ja testatut käyttöoikeudet (15–18); 15–17 käyttäjä itse |
| 20.–24.1.2027 | Haku, Tailwind ja tuotannon perusteet (19–21) |
| 25.–29.1.2027 | Käyttäjäpilotti ja korjaukset (22) |
| 30.–31.1.2027 | Dokumentointi ja 1.0-julkaisu (23) |

Toteutunut tahti: tehtävä 7 yksi pitkä työsessio, tehtävä 8 noin neljä päivää
opastustilassa. Tarkista eteneminen tehtävän 14 jälkeen. Jos käyttäjätehtävät
15–17 venyvät, karsi ensin hakua (19) ja ulkoasun viimeistelyä (20), älä
käyttöoikeuksia tai tuotannon turvallisuutta.

## Jatkaminen ja toteumaloki

**Seuraava toimi:** tehtävä 10, pysyvä tallennus Mongoose-mallilla. Luo
`feat/recipe-model` ajan tasalla olevasta mainista ja päätä ensin
testitietokannan vaihtoehto. Käyttäjä kirjoittaa mallin ja kyselyt, avustaja
opastaa sekä kirjoittaa testitietokannan asetukset ja CI-muutokset.
Aikataulu: tavoite tehtävät 10–13 vuoden loppuun, testijulkaisu tammikuun
alussa ja 1.0 tammikuun lopussa.

Kirjaa valmistuneen tehtävän numero, päivämäärä, ratkaisu lyhyesti,
tarkistukset tuloksineen ja seuraava keskeneräinen kohta. Päivitä myös aktiivinen
tehtävä ja tarkistuslista. Vanhan projektin tarkistustulokset eivät koske uutta.

- 14.11.2026: Käyttäjän pyynnöstä uusi alku. Vanha toteutus, paikalliset
  riippuvuudet, ympäristötiedosto ja paikallinen Git-historia poistettu.
  Sovelluksen kansiorakenne, kolme `.gitignore`-tiedostoa ja AGENTS.md säilytetty.
  Rakennusjärjestys uudistettu. Uutta sovellusta tai Git-historiaa ei vielä luotu.
  Uuden suunnitelman tehtävät 1–23 ovat tekemättä.
- 14.11.2026: Lisätty käyttäjän pyynnöstä Tailwind CSS tehtävään 20.
  Tyylikirjasto otetaan käyttöön vasta ydintoimintojen ja käyttäjäoikeuksien jälkeen.
- 15.11.2026: Tehtävä 1 edennyt viimeistelyyn. Git alustettu ja säilytetty pohja
  seurannassa; työbranch `chore/frontend-foundation`. Frontendissä React +
  TypeScript + Vite, paketin nimi `recipebank-frontend` täsmää package.jsonissa
  ja lukitustiedostossa. App.tsx näyttää Recipe-tyypillä määritellyn paikallisen
  reseptin; ainekset renderöidään map-metodilla omiksi listakohdikseen.
  Tarkistukset: `npm run lint` hyväksytty, `npm run build` hyväksytty (sisältää
  `tsc -b` -tyypintarkistuksen). Ignore-tarkistus hyväksytty: node_modules,
  dist ja oikea .env jäävät Gitin ulkopuolelle. Käyttäjä vahvisti reseptin
  kenttien näkyvän selaimessa ja ymmärtää App-komponentin näyttävän recipe-olion
  tiedot. Käyttäjä vahvisti selainkonsolin olevan ilman punaisia virheitä. Valmistusajan
  yksikkö ja projektikohtainen käynnistysohje ovat vielä lisäämättä.
  Tehtävää 1 ei vielä merkitty valmiiksi; seuraava kohta on yllä kuvattu
  viimeistely. Ei tehty committia. Commit-ehdotus valmistumisen jälkeen:
  `feat(recipes): display a typed sample recipe`.

- 16.11.2026: Käyttäjän pyynnöstä korvattu Frontend/README.md:n Vite-malliohje
  RecipeBankin kuvauksella, kehityksen käynnistys- ja tarkistusohjeilla sekä
  tuotantoversion paikallisella esikatselulla. Komennot tarkistettu
  package.jsonin skripteistä; asennusta ja palvelinta ei ajettu uudelleen
  dokumentointimuutoksen vuoksi. Tehtävä 1 odottaa vielä ajan yksikön lisäystä
  ja muutoksen tarkistusta.

- 16.11.2026: Frontend/README.md käännetty käyttäjän pyynnöstä englanniksi.
  Sisältö ja komennot säilytetty; dokumentoinnin tarkistus tehty, ei ajettu
  sovellustarkistuksia uudelleen pelkän käännöksen vuoksi.

- 16.11.2026: Tehtävä 1 valmis. App.tsx näyttää yhden tyypitetyn reseptin,
  ainekset listana ja valmistusajan yksiköllä minuuttia. Englanninkielinen
  Frontend/README.md dokumentoi käynnistyksen ja tarkistukset. Käyttäjä vahvisti
  selainnäkymän ja aiemmin konsolin virheettömyyden sekä selitti komponentin ja
  datan suhteen. Lopputarkistukset: npm run lint hyväksytty, npm run build
  hyväksytty (sisältää tsc -b), git diff --check hyväksytty. Gitin ignore-säännöt
  tarkistettu aiemmin; riippuvuuksia tai buildia ei ole lisätty seurantaan.
  Tehtävän 1 tarkistuslista merkitty valmiiksi. Ei tehty committia.
  Seuraava kohta: muutosten katselmointi ja käyttäjän pyynnöstä commit
  `feat(recipes): display a typed sample recipe`, sitten branchin yhdistäminen
  ennen tehtävän 2 aloittamista.

- 16.11.2026: Tehtävä 2 valmis branchissa feat/recipe-list. App näyttää kaksi
  reseptiä map-metodilla ja välittää ne RecipeCardille propsina. Recipe-tyyppi
  on yhteisessä types/recipe.ts-tiedostossa. Käyttäjä vahvisti selainnäkymän
  ja virheettömän konsolin sekä selitti mapin ja RecipeCardin vastuut; propsin
  ja tyypin ero täsmennettiin. Katselmointi: tavallinen diff ja uudet tiedostot
  tarkistettu, staged-diff tyhjä. Lint ja build (sisältää tsc -b) hyväksytty.
  RecipeCardin sisempi article-avain on tarpeeton mutta ei estä toimintaa.
  Ei tehty committia. Seuraava kohta: commit ja branchin yhdistäminen.

- 16.11.2026: Katselmoitu reseptilistan muutokset mainia vasten, ei estäviä
  löydöksiä. Lint, build (sisältää tyypintarkistuksen) ja diff-tarkistus hyväksytty.
  Luotu PR 2 ja yhdistetty käyttäjän pyynnöstä mainiin:
  https://github.com/marjajaa/RecipeBank-1.0/pull/2 . GitHubin CI-tarkistuksia
  ei vielä ole. Paikallinen main päivitetty ja siitä luotu feat/recipe-form.
  Tehtävä 3 aktivoitu; vain suunnitelma päivitetty, sovelluskoodia ei muutettu.

- 17.11.2026: Tehtävä 3 valmis. Appin reseptit ovat Reactin tilassa; hallitut
  kentät keräävät nimen, ainekset riveittäin, ajan ja ohjeen. Lisäys käsittelee
  tyhjät tiedot ja virheellisen ajan, luo UUID-tunnisteen ja päivittää listan
  muuttumattomasti. Kentät tyhjennetään vain onnistumisessa. Käyttäjä vahvisti
  ohjeistettujen selainkokeilujen toimivan. Lint ja build (sisältää tsc -b)
  hyväksytty. Selainkokeiluja ei ajettu avustajan toimesta. Tavallinen diff
  katselmoitu; käyttäjä pyysi commitin, pushin, PR:n ja yhdistämisen mainiin.
  Commit: feat(recipes): add recipes with a local form.


- 20.11.2026: Tehtävä 4 valmis. Express + TypeScript -backend, terveystarkistus,
  erillinen käynnistystiedosto sekä typecheck-, build-, start- ja dev-skriptit
  toteutettu käyttäjän toimesta opastuksessa. Tyypintarkistus ja build hyväksytty;
  käyttäjä vahvisti terveystarkistuksen ja kehitysajon uudelleenkäynnistyksen.
  Backendin ignore-säännöt täydennetty ja tarkistettu. Käyttäjä pyysi commitin,
  pushin ja yhdistämisen mainiin. Commit-viesti:
  `feat(backend): add Express and TypeScript foundation`.
  Seuraavana tehtävä 5; sitä ei ole aloitettu.

- 29.11.2026: Käyttäjä pyysi tehtävän 4 commitin, pushin ja mergen uudelleen.
  Viimeistelyssä poistettu backendin lähdetiedostojen loppuvälilyönnit.
  Frontend/src/App.tsx:n erillinen muutos jätetään commitin ulkopuolelle.
  Seuraava kehitystehtävä on 5; sitä ei ole aloitettu.

- 29.11.2026: Tehtävä 4 yhdistetty PR:ssä 4:
  https://github.com/marjajaa/RecipeBank-1.0/pull/4 . Mainin ajantasaisuus
  tarkistettu ja tehtävälle 5 luotu feat/recipes-api. Tehtävän 5 opastus
  aktivoitu; sovelluskoodia ei muutettu. Ensimmäinen askel on Recipe-tyyppi.

- 29.11.2026: Tehtävä 5 valmis branchissa feat/recipes-api. Backendin oma
  Recipe-tyyppi, kaksi tyypitettyä esimerkkireseptiä eri ID:illä ja
  GET /api/recipes toteutettu. Avustajan ajamat typecheck ja build hyväksytty.
  Käyttäjä vahvisti ohjeistetun reseptivastauksen, statuksen, sisältötyypin ja
  terveystarkistuksen toimivan. HTTP-kokeilut käyttäjän tekemiä.
  Ei tehty committia, pushia tai mergeä. Seuraavana tehtävän 5 Git-viimeistely.

- 8.12.2026: Tehtävä 5 todettu yhdistetyksi PR:ssä 5:
  https://github.com/marjajaa/RecipeBank-1.0/pull/5 . Paikallinen main on ajan
  tasalla origin/mainin kanssa. Lisätty juureen CLAUDE.md, joka viittaa tähän
  tiedostoon; ohjeet ylläpidetään edelleen vain AGENTS.md:ssä. Tehtävä 6
  aktivoitu, ei aloitettu. Sovelluskoodia ei muutettu, kirjastoja ei asennettu,
  branchia ei luotu eikä committia tehty. Tarkistuksia ei ajettu, koska
  muutos koskee vain dokumentaatiota.

- 13.12.2026: Tehtävä 6 valmis ja yhdistetty PR:ssä 6:
  https://github.com/marjajaa/RecipeBank-1.0/pull/6 . Backendiin Vitest,
  Supertest ja tyypit kehitysriippuvuuksina sekä `test`-skripti (`vitest run`).
  `src/tests/app.test.ts` testaa terveystarkistuksen (200) ja GET
  /api/recipes -reitin (200, JSON, kaksi reseptiä, viisi sovittua kenttää,
  eri ID:t). Testit jätetään buildista pois `tsconfig.build.json`illa
  (`build`: `tsc -p tsconfig.build.json`); `typecheck` tarkistaa myös testit.
  CI `.github/workflows/ci.yml`: Node 24, backendille ci, typecheck, test ja
  build, frontendille ci, lint ja build. Mainiin suoraan lisätty
  GitHubin `node.js.yml`-mallipohja kaatui (ei package.jsonia juuressa) ja
  korvattiin ci.yml:llä. Tarkistukset: npm test 2 passed, typecheck ja build
  hyväksytty, dist ilman testejä; tahallaan rikottu odotus (pituus 3) kaatoi
  testin ja tahallinen tyyppivirhe kaatoi typecheckin (avustajan väliaikaisilla
  tiedostoilla, poistettu); frontendin lint ja build hyväksytty; CI-ajo
  vihreä PR:ssä ja mainissa mergen jälkeen. Paikallinen main ajan tasalla.
  Tehtävä 7 aktivoitu, ei aloitettu.

- 13.12.2026: Aikataulun uudelleenarvio. Tehtävät 1–6 valmiit; 7–23 jäljellä
  ja aikaa 18 päivää vuoden loppuun. Tavoiteikkunoiden mukaan tehtävien 7–14
  piti valmistua 13.12. mennessä. Ehdotus käyttäjän päätettäväksi: tavoite
  1.1.2027 on kutsuttu pilotti (tehtävät 7–18 sekä 14:n ja 21:n välttämättömät
  osat: suojattu julkaisu, HTTPS, salaisuudet, yritysrajoitus, varmuuskopio).
  Haku (19) jätetään pois ja Tailwind (20) korvataan pelkällä puhelin- ja
  näppäimistötarkistuksella; 1.0-julkaisu (23) tammikuussa pilotin jälkeen.
  Käyttäjä päätti pitää alkuperäisen aikataulun; karsintaa harkitaan
  ennen tehtävää 19, jos aika ei näytä riittävän.

- 15.12.2026: Tehtävä 7 valmis ja yhdistetty PR:ssä 8:
  https://github.com/marjajaa/RecipeBank-1.0/pull/8 . Viten `server.proxy`
  ohjaa `/api`-pyynnöt porttiin 3001. Palvelumoduuli
  `Frontend/src/services/recipes.ts` (`getRecipes`) hakee reseptit ja heittää
  virheen, kun `response.ok` on epätosi. App.tsx hakee reseptit `useEffect`illä
  tyhjällä riippuvuuslistalla; `loading` (alkuarvo true), `loadError` ja
  try/catch/finally. Näkymässä latausteksti, virheilmoitus ja tyhjän listan
  teksti; lista piirretään aina, jotta lomakkeella lisätty resepti näkyy myös
  latausvirheen jälkeen. Käyttäjä toteutti proxyn, palvelumoduulin, efektin
  ja tilat; avustaja viimeisteli käyttäjän pyynnöstä efektin alkuarvon ja
  näkymän ehdot. Tarkistukset: tsc -b, lint ja build hyväksytty (avustaja);
  proxy todennettu curlilla ja käyttäjän selaimessa; käyttäjä vahvisti
  selaimessa reseptien näkymisen, virheilmoituksen sammutetulla backendilla
  ja lomakkeen toiminnan. Tyhjän listan ja lataustekstin selainkokeilua ei
  raportoitu erikseen. CI vihreä PR:ssä. Käyttäjä selitti finallyn tehtävän;
  täsmennetty, että se ajetaan sekä onnistumisessa että virheessä.
  Kerrattavaa: JSX:n `&&`-ehdot. Tehtävä 8 aktivoitu, ei aloitettu.

- 20.12.2026: Tehtävä 8 valmis ja yhdistetty PR:ssä 10:
  https://github.com/marjajaa/RecipeBank-1.0/pull/10 . Backend:
  `express.json()`, `POST /api/recipes`, palvelimen `randomUUID`, kenttien
  poiminta yksitellen, tekstien trimmaus, 201 luodulle reseptille. Validointi:
  nimi ja ohje ei-tyhjiä merkkijonoja, ainekset ei-tyhjä taulukko ei-tyhjiä
  merkkijonoja, aika positiivinen kokonaisluku; virhe → 400 `{ error }` eikä
  tallennusta; puuttuva runko → 400 (`request.body ?? {}`, oli 500).
  Frontend: `createRecipe` (nimetty vienti, `Omit<Recipe, 'id'>`), lomake
  lisää palvelimen palauttaman reseptin ja tyhjentää kentät vain onnistuessa.
  Käyttäjä toteutti reitin, luonnin, osan validoinnista ja frontendin;
  avustaja korjasi käyttäjän pyynnöstä ainesten ehdon ja puuttuvan rungon
  sekä kirjoitti POST-testit. Tarkistukset: backendin typecheck, build ja
  7 testiä hyväksytty; tahallaan rikottu aikaehto kaatoi kaksi testiä;
  avustajan curl-kokeilut kymmenellä syötteellä; frontendin tsc -b, lint ja
  build hyväksytty; käyttäjä vahvisti selaimessa lisäyksen, säilymisen
  sivun päivityksessä sekä virheilmoituksen ja kenttien säilymisen
  sammutetulla backendilla. CI vihreä PR:ssä. Tunnettu rajoitus: POST-testit
  jakavat muistitaulukon GET-testin kanssa ja ovat sen alapuolella;
  ratkeaa testitietokannalla tehtävässä 10. Kerrattavaa: ehtojen
  kirjoittaminen "onko arvo huono" -muodossa (`!`, `||`, `every`).
  Tehtävä 9 aktivoitu, ei aloitettu.

- 20.12.2026: Käyttäjä päätti työtavasta ja aikataulusta. Avustaja kirjoittaa
  toistuvat osat (CRUD-reitit 11–13, testit, konfiguraatio, julkaisu, tyylit)
  ja selittää ne sekä kysyy tarkistuskysymyksiä; käyttäjä toteuttaa itse
  ensimmäisen Mongoose-mallin ja -kyselyn sekä salasanat, JWT:n ja
  omistajuuden (15–17). Uusi aikataulu: 9–13 vuoden loppuun, testijulkaisu
  tammikuun alussa, 1.0 tammikuun lopussa. Avustajan arvio oli, että 1.0
  ennen 1.1.2027 ei ollut realistinen ilman käyttöoikeuksien kiirehtimistä.
  Työnjako ja aikataulutaulukko päivitetty. Tietokannaksi valittu
  MongoDB Atlas.

- 20.12.2026: Tehtävä 9 valmis ja yhdistetty PR:ssä 13:
  https://github.com/marjajaa/RecipeBank-1.0/pull/13 . Käyttäjä loi
  Atlas-klusterin, tietokantakäyttäjän ja paikallisen `Backend/.env`:n.
  `mongoose` 9.13.6 tavallisena riippuvuutena (Node 24.19 täyttää vaatimuksen
  >=20.19). `.env` luetaan Noden `--env-file=.env`-valitsimella `dev`- ja
  `start`-skripteissä; dotenviä ei tarvittu (tsx tukee valitsinta, tarkistettu).
  `Backend/.env.example` sisältää `MONGODB_URI`-nimen ilman arvoa.
  `index.ts`: `start`-funktio tarkistaa, että `MONGODB_URI` on ei-tyhjä
  merkkijono, yhdistää `mongoose.connect`illa ja kutsuu `listen`iä vasta
  sen jälkeen; puuttuva arvo tai yhteysvirhe tulostaa oman viestin (ja
  `error.message`n `instanceof Error` -tarkistuksen jälkeen) ilman
  yhteysosoitetta ja lopettaa koodilla 1. Käyttäjä kirjoitti yhteyskoodin;
  avustaja kirjoitti käyttäjän pyynnöstä `catch`-lohkon `instanceof`-ehdon ja
  poisti loppuvälilyönnit. Tarkistukset: typecheck, 7 testiä ja build
  hyväksytty; puuttuva ja tyhjä muuttuja → oma viesti ja koodi 1 (avustaja,
  väliaikaisilla env-tiedostoilla); oikealla `.env`:llä palvelin käynnistyi
  (avustaja); käyttäjä vahvisti väärällä salasanalla oman viestin ja
  `authentication failed` -syyn ilman salasanaa. `.env` ei ole Gitissä.
  CI vihreä PR:ssä ilman tietokantaa. Käyttäjä selitti oikein salaisuuksien
  säilymisen Git-historiassa, riippuvuustyypit ja yhteyden paikan
  (`index.ts`, koska testit tuovat `app.ts`:n). Kerrattavaa: lopetuskoodia
  (0 onnistui, muu virhe) lukee prosessin käynnistäjä (shell, npm, CI,
  julkaisupalvelu), ei MongoDB; `if` ilman aaltosulkeita koskee vain
  seuraavaa lausetta. Havainto: `listen`-callback ei käsittele
  käynnistysvirhettä (kirjattu tehtävään 10). Korjattu aikataulutaulukon
  ylimääräinen otsikkorivi. Tehtävä 10 aktivoitu, ei aloitettu.
