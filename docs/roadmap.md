# RecipeBank – tulevien tehtävien kuvaukset

Siirretty AGENTS.md:stä 21.12.2026. Kun tehtävä aktivoidaan, kirjoita sen
tarkempi suunnitelma AGENTS.md:n kohtaan "Aktiivinen tehtävä": tavoite,
tiedostot, opittava asia, branch, työnjako, vihje ja hyväksymisehdot. Jaa iso
tehtävä pienempiin osiin. Merkitse valmis tehtävä AGENTS.md:n listaan ja
kirjaa se tiedostoon `docs/progress-log.md`. Tehtävät 1–10 on kuvattu
toteumalokissa ja AGENTS.md:ssä.

### Reseptien ydintoiminnot ja testijulkaisu

- [ ] **11. Reseptin tarkastelu.** Lisää yhden reseptin GET ja sitä vastaava
  käyttöliittymä. Testaa puuttuva resepti ja virheellinen tunniste.
- [ ] **12. Muokkaus.** Lisää päivitysreitti, validointi ja esitäytetty lomake.
  Valmis, kun muutos säilyy uudelleenlatauksessa ja virhe ei hävitä lomaketietoja.
- [ ] **13. Poisto.** Lisää DELETE ja käyttöliittymän poisto vahvistuksineen.
  Testaa luonti–poisto–haku-ketju, tuntematon ID ja muiden reseptien säilyminen.
- [ ] **14. Testijulkaisu.** Dokumentoi asennus, käynnistys ja ympäristömuuttujat
  README:hen. Julkaise käyttäjän pyynnöstä suojattuun testiympäristöön ilman
  oikeaa yksityistä käyttäjädataa. Suosi samaa alkuperää frontendille ja API:lle;
  kehitysproxy ei itsessään ratkaise tuotantoa. React Routerin vuoksi palvelimen
  on palautettava `index.html` frontendin osoitteille (esim. `/recipes/:id`),
  muuten suora osoite tai uudelleenlataus antaa 404.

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
