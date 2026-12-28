# RecipeBank – toteumaloki

Siirretty AGENTS.md:stä 21.12.2026. Kirjaa jokaisesta valmistuneesta tehtävästä
numero, päivämäärä, ratkaisu lyhyesti, tarkistukset tuloksineen ja seuraava
keskeneräinen kohta. Uusin merkintä loppuun. Vanhan projektin (ennen 14.11.2026)
tarkistustulokset eivät koske uutta.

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

- 21.12.2026: Käyttäjän pyynnöstä AGENTS.md lyhennetty (566 → noin 200 riviä),
  koska se luetaan joka promptilla. Toteumaloki siirretty sellaisenaan tähän
  tiedostoon ja tehtävien 11–23 kuvaukset tiedostoon `docs/roadmap.md`.
  Vanhentunut lähtötilanne korvattu teknisen pinon kuvauksella. Siirretyn
  sisällön muuttumattomuus tarkistettu diffillä. Sovelluskoodia ei muutettu,
  joten sovellustarkistuksia ei ajettu. Branch `docs/split-agents-md`.
  Tehtävä 10 edelleen aktiivinen, ei aloitettu.

- 22.12.2026: AGENTS.md:n jako yhdistetty PR:ssä 15:
  https://github.com/marjajaa/RecipeBank-1.0/pull/15 (CI vihreä). Branchissa
  `docs/readme` lisätty juureen englanninkielinen README: kuvaus ja tila,
  toiminnot (muistiin tallennus mainittu rajoituksena), tekninen pino, rakenne,
  vaatimukset, asennus ja `.env`, käynnistys kahdessa terminaalissa,
  skriptit ja CI, työtapa ja tunnetut rajoitukset. API-osio jätetty käyttäjän
  päätöksellä pois toistaiseksi. Frontend/README.md lyhennetty viittaamaan
  juuren READMEen. Väitteet tarkistettu package.json-, ci.yml-, .gitignore-,
  index.ts- ja vite.config.ts-tiedostoista; asennusta puhtaalta pohjalta ei
  kokeiltu. Käyttäjä selitti rajoituksen kertomisen syyn ja yhden ohjelähteen
  hyödyn; täsmennetty ylläpidon näkökulma. Tehtävän 10 lopussa päivitetään
  README:n Features- ja Known limitations -kohdat.

- 27.12.2026: Tehtävä 10 valmis ja yhdistetty PR:ssä 17:
  https://github.com/marjajaa/RecipeBank-1.0/pull/17 . Käyttäjä kirjoitti
  `Backend/src/models/recipe.ts`:n (skeema, `required`, `timestamps`,
  `toJSON`-muunnos destrukturoinnilla, koska `delete` ei käy TypeScriptissä;
  avustaja korjasi pyynnöstä skeeman argumentit ja antoi transform-esimerkin)
  sekä reittien kyselyt (GET `find()`, POST `new Recipe` + `await save()`);
  muistitaulukko, `randomUUID` ja `types/recipe.ts` poistettu, validointi ja
  400-vastaukset ennallaan. Kehityskanta `recipebank`, testikanta
  `recipebank-test`. Testitietokanta käyttäjän päätöksellä: paikallisesti
  Atlas (`MONGODB_TEST_URI`), CI:ssä `mongo:8`-palvelukontti;
  `mongodb-memory-server` hylätty. Avustaja kirjoitti `vitest.config.ts`:n
  (`.env` `process.loadEnvFile`illä, tiedostot peräkkäin), `tests/setup.ts`:n
  (ajo estetään, jos testiosoite puuttuu tai on sama kuin `MONGODB_URI`;
  kokoelmat tyhjennetään ennen jokaista testiä), päivitetyt testit (8),
  CI-muutoksen, `.env.example`n, `listen`-callbackin virheenkäsittelyn
  (varattu portti → oma viesti ja koodi 1) ja README-päivityksen.
  Tarkistukset: curl POST 201 (trimmaus, `id`, aikaleimat, ei `_id`/`__v`),
  tyhjät ainekset 400, resepti säilyi uudelleenkäynnistyksen yli; käyttäjä
  vahvisti selaimessa; suojaukset, rikottu `toJSON` ja varattu portti
  kokeiltu; paikallisesti typecheck, 8/8 testiä ja build ok; CI vihreä
  (backend 8/8 Mongo-konttia vasten, frontend lint ja build). Käyttäjä
  selitti tyhjennyksen ja suojauksen tarpeen sekä paikallisen ja CI:n
  tietokannan eron. Kerrattavaa: samaan kantaan osoittava testiosoite
  tyhjentäisi kehityskannan pysyvästi; `localhost` tarkoittaa konetta, jolla
  koodi ajetaan (CI:ssä GitHubin palvelin, jolle `services:` käynnistää
  kontin), ja CI saa osoitteen työnkulun `env:`-kohdasta. Tehtävä 11
  aktivoitu, ei aloitettu.

- 27.12.2026: Tehtävä 10 suljettu PR:ssä 18 (dokumentit). Käyttäjä valitsi
  tehtävään 11 React Routerin Reactin oman tilan sijaan (takaisin-nappi,
  uudelleenlataus, tulevat näkymät); avustaja muutti aiemman suosituksensa.

- 27.12.2026: Tehtävä 11 valmis ja yhdistetty PR:ssä 19:
  https://github.com/marjajaa/RecipeBank-1.0/pull/19 . Avustaja kirjoitti
  kaiken, käyttäjä katselmoi. Backend: `GET /api/recipes/:id`;
  `mongoose.isObjectIdOrHexString` → 400, `findById` `null` → 404, muuten 200;
  kolme testiä (yhteensä 11). Avustajan väite, että `isValidObjectId`
  hyväksyisi 12-merkkisen merkkijonon, osoittautui kokeilla vääräksi
  Mongoose 9.13.6:ssa; kommentti poistettu. Frontend: `react-router` 8.5.5
  (vaatii Node >=22.22 ja React >=19.2.7, tarkistettu npm-rekisteristä),
  `BrowserRouter` `main.tsx`:ssä, reitit `/`, `/recipes/:id` ja `*`;
  `getRecipe` palauttaa 400/404:lle `null` ja heittää muut virheet;
  `RecipeDetails` (lataus, ei löytynyt, virhe, `ignore`-lippu); listakortti
  tiivistetty nimilinkiksi ja valmistusajaksi; `.recipe-instructions`
  (`white-space: pre-line`). Tarkistukset: typecheck, 11/11 testiä ja build;
  tarkistuksen poisto kaatoi 400-testin (500); lint ja build; Viten proxyn
  kautta 200/404/400 ja frontendin osoitteet palauttavat `index.html`:n;
  käyttäjä vahvisti selaimessa; CI vihreä (backend 11/11). Paikallinen
  testiajo vaati ensin käyttäjän IP-osoitteen lisäämisen Atlasiin.
  Kerrattavaa: väärämuotoinen tunniste ilman tarkistusta → `CastError` →
  500 (ei 404); `null` tavalliselle "ei ole" -tulokselle, poikkeus vialle;
  "Sivua ei löytynyt" (`*`-reitti) vs. "Reseptiä ei löytynyt"
  (`RecipeDetails`); lukitustiedosto takaa samat versiot (`npm ci`).
  Tehtävään 14 kirjattu `index.html`-paluu frontendin osoitteille.
  Tehtävä 12 aktivoitu, ei aloitettu.

- 28.12.2026: Tehtävä 11 suljettu PR:ssä 20 (dokumentit). Tehtävä 12 valmis
  ja yhdistetty PR:ssä 21: https://github.com/marjajaa/RecipeBank-1.0/pull/21 .
  Käyttäjän päätökset: `PUT` (koko resepti, sama validointi kuin POSTissa) ja
  oma osoite `/recipes/:id/edit`. Avustaja kirjoitti kaiken, käyttäjä
  katselmoi. Backend: POSTin tarkistukset yhteiseen `validateRecipe`-funktioon
  (palauttaa `{ error }` tai trimmatun `{ recipe }`, vain neljä kenttää);
  `PUT /api/recipes/:id` (virheellinen tunniste 400, syöte 400,
  `findByIdAndUpdate` + `returnDocument: 'after'` ja `runValidators: true`,
  `null` → 404); neljä testiä, yhteensä 15. Havainto: skeeman `required` ei
  hylkää tyhjää taulukkoa (Mongoosen taulukon oletus on `[]`), joten reitin
  validointi on ainoa este tyhjille aineksille. Frontend: `updateRecipe`
  (kaikki virheet heitetään); lisäyslomake siirretty yhteiseksi
  `RecipeForm`-komponentiksi (`initialRecipe`, `onSubmit`, `resetAfterSubmit`;
  virhe ei koske kenttiin); `RecipeEdit` (haku kuten `RecipeDetails`, lomake
  vasta haun jälkeen, `useNavigate` tallennuksen jälkeen); `App` vaihtaa
  päivitetyn reseptin listaan `map`illa; Muokkaa-linkki. Hakulogiikan toisto
  `RecipeDetails`/`RecipeEdit` jätetty tarkoituksella. Tarkistukset:
  typecheck, 15/15 ja build; PUTin validoinnin ohitus kaatoi 400-testin
  (200); lint ja build; käyttäjä kokeili selaimessa lisäyksen, virheen
  säilyttämät kentät, esitäytön, listan päivittymisen, uudelleenlatauksen ja
  muokkauksen virheen; CI vihreä (backend 15/15). Curl-kokeilu PUTille
  jätettiin tekemättä, jottei kehityskantaan jäisi testiresepti ilman
  poistoreittiä. Kerrattavaa: validointi yhdessä paikassa estää sääntöjen
  eriytymisen; ilman `returnDocument: 'after'` vastaus olisi vanha resepti;
  `useState`-alkuarvo luetaan vain kerran; kentät tyhjennetään vasta
  onnistuneen tallennuksen jälkeen. Tehtävä 13 aktivoitu, ei aloitettu.
