// Fluffytail legal pages in Finnish: translated from the English in ../fluffytail.mjs.
export default {
  updated: '17. joulukuuta 2026',
  t: {
    locale: 'fi_FI',
    language: 'Kieli',
    game: 'Fluffytail: Oravaseikkailu',
    skip: 'Siirry sisältöön', home: 'Moon Arc Works -etusivu',
    nav: { game: 'Peli', privacy: 'Tietosuoja', terms: 'Ehdot', support: 'Tuki' },
    foot: { studio: 'Moon Arc Works', contact: 'Yhteystiedot', label: 'Alatunniste' },
    pages: {
      privacy: {
        title: 'Tietosuojaseloste – Fluffytail: Oravaseikkailu | Moon Arc Works',
        desc: 'Fluffytail: Oravaseikkailu ei kerää henkilötietoja: ei mainoksia, ei analytiikkaa, ei seurantaa, ei tilejä. Tallennukset pysyvät laitteella.',
      },
      terms: {
        title: 'Käyttöehdot – Fluffytail: Oravaseikkailu | Moon Arc Works',
        desc: 'Käyttöehdot vanhemmille: käyttöoikeus, kertaosto Koko seikkailu, Perhejako, hyvitykset Applen tai Googlen kautta ja kuluttajan oikeutesi.',
      },
      support: {
        title: 'Tuki – Fluffytail: Oravaseikkailu | Moon Arc Works',
        desc: 'Apua vanhemmille: Koko seikkailun palauttaminen, Perhejako, tallennuksen poistaminen, kielet ja laitevaatimukset – Fluffytail: Oravaseikkailu.',
      },
    },
  },

  privacy: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Oravaseikkailu</p>
  <h1>Tietosuojaseloste</h1>
  <p class="updated">Päivitetty viimeksi: <time datetime="${h.iso}">${h.updated}</time></p>

  <div class="box">
    <h2>Lyhyesti</h2>
    <ul>
      <li>Peli <strong>ei kerää henkilötietoja</strong> keneltäkään, ei myöskään lapsilta.</li>
      <li>Ei mainoksia, ei analytiikkaa, ei seurantaa, ei tilejä eikä chattia. Peliä pelataan ilman verkkoyhteyttä, eikä se lähetä mitään meille eikä kenellekään muulle.</li>
      <li>Edistyminen ja asetukset tallentuvat vain laitteellesi (ja omaan iCloud- tai Google-varmuuskopioosi, jos käytät sellaista), ja voit poistaa ne milloin tahansa.</li>
      <li>Ainoan vapaaehtoisen oston hoitaa Apple tai Google. Vain sitä varten peli on yhteydessä laitteen App Storeen tai Google Playhin. Emme koskaan näe maksutietoja.</li>
    </ul>
  </div>

  <h2>Keitä olemme ja miten tavoitat meidät</h2>
  <p><strong>Fluffytail: Oravaseikkailu</strong> (englanniksi <span lang="en">Fluffytail: Squirrel Adventure</span>; ”peli”) on <strong>Moon Arc Worksin</strong> (”me”) kehittämä ja julkaisema peli. Ainoat henkilötiedot, jotka koskaan päätyvät meille, ovat meille lähettämäsi sähköpostiviestit, ja niistä vastaa Moon Arc Works (EU:n yleisen tietosuoja-asetuksen eli GDPR:n mukainen ”rekisterinpitäjä”, Turkin KVKK-lain mukainen ”<span lang="tr">veri sorumlusu</span>”). Kaikissa tietosuojaa koskevissa asioissa kirjoita osoitteeseen ${h.mail}.</p>
  <p>Tämä seloste koskee peliä iPhonella, iPadilla ja Androidilla sekä näitä verkkosivuja.</p>

  <h2>Mitä peli kerää</h2>
  <p><strong>Ei mitään.</strong> Peli ei kerää, tallenna meidän puolellemme, käytä, jaa eikä myy mitään henkilötietoja. Erityisesti peli:</p>
  <ul>
    <li>ei koskaan kysy nimeä, ikää, syntymäpäivää, sähköpostiosoitetta, puhelinnumeroa, valokuvaa, ääntä tai sijaintia, eikä siinä ole paikkaa, johon niitä voisi kirjoittaa;</li>
    <li>ei sisällä tilejä, kirjautumista, chattia, kaverilistaa, tulostaulukoita eikä mitään tapaa jakaa mitään muiden pelaajien kanssa;</li>
    <li>ei näytä mainoksia eikä sisällä kenenkään mainonta-, analytiikka-, kaatumisraportointi-, some- tai seurantaohjelmistoja (SDK);</li>
    <li>ei lue mainostunnistetta (IDFA tai Androidin mainostunnus) eikä mitään muuta laitteen tunnistetta;</li>
    <li>ei lähetä mitään meille eikä kenellekään muulle, eikä meillä ole palvelimia, joihin se voisi olla yhteydessä. Sen ainoa yhteys on laitteen App Storeen tai Google Playhin alla kuvattua ostoa varten: pelin käynnistyessä, jotta se voi tarkistaa, onko Koko seikkailu ostettu, ja näyttää sen hinnan omassa valuutassasi, sekä silloin, kun aikuinen ostaa tai palauttaa sen. Ilman verkkoyhteyttä peli toimii aivan samoin.</li>
  </ul>

  <h2>Mitä laitteellesi jää</h2>
  <p>Jotta lapsesi voi jatkaa siitä, mihin jäi, peli tallentaa muutamia asioita omaan yksityiseen tallennustilaansa laitteella:</p>
  <ul>
    <li>enintään kolmen lapsen edistymisen (yksi tallennuspaikka kullekin): saavutetut luvut, kultaiset tammenterhot, tähdet, asut ja tarrat;</li>
    <li>asetukset: musiikin ja äänien voimakkuus, värinä, ohjaus ja kieli;</li>
    <li>tiedon siitä, onko Koko seikkailu avattu;</li>
    <li>pelin kuvatilassa otetut kuvat. Ne pysyvät pelin sisällä, eikä niitä lisätä kuvakirjastoosi.</li>
  </ul>
  <p>Mitään näistä ei lähetetä meille eikä kenellekään muulle, eikä mikään niistä paljasta lapsesi henkilöllisyyttä.</p>
  <ul>
    <li><strong>iPhone ja iPad:</strong> jos käytät iCloud-varmuuskopiointia tai varmuuskopioit tietokoneelle, Applen varmuuskopio voi sisältää pelin tallennukset <strong>ja kuvatilan kuvat</strong> omalla tililläsi. Meillä ei ole siihen pääsyä.</li>
    <li><strong>Android:</strong> jos varmuuskopiointi on päällä, Googlen varmuuskopio voi sisältää tallennukset, asetukset ja tiedon siitä, onko Koko seikkailu avattu (ei koskaan kuvia), omalla Google-tililläsi. Meillä ei ole pääsyä siihenkään.</li>
  </ul>

  <h2>Kuinka kauan tietoja säilytetään ja miten ne poistetaan</h2>
  <p>Tallennukset pysyvät laitteella, kunnes poistat ne. Emme säilytä mitään sinusta tai lapsestasi, koska pelistä ei tule meille mitään.</p>
  <ul>
    <li><strong>Aloita alusta:</strong> napauta päävalikossa ratasta (Asetukset), sitten roskakoria (Poista tallennus) ja vastaa aikuisille tarkoitettuun kysymykseen. Tämä poistaa nyt pelaavan lapsen edistymisen; muut tallennukset säilyvät, ja Koko seikkailu pysyy avattuna.</li>
    <li><strong>Poista kaikki:</strong> poista peli laitteelta. Silloin poistuvat tallennukset, asetukset ja kaikki kuvatilan kuvat. Osto ei koskaan katoa: se säilyy Apple ID:ssäsi tai Google-tililläsi ja voidaan palauttaa (katso <a href="${p.support}">Tuki</a>).</li>
  </ul>
  <p>Koska peli ei kerää henkilötietoja, ei ole suostumusta, jota pitäisi antaa tai perua. Jos olet joskus lähettänyt meille sähköpostia, voit milloin tahansa pyytää meitä poistamaan ne viestit (katso alta).</p>

  <h2>Ostot</h2>
  <p>Kaksi ensimmäistä lukua voi pelata ostamatta. Yksi vapaaehtoinen kertaosto, Koko seikkailu, avaa loput. Ennen ostoa tai palautusta peli kysyy aikuisille tarkoitetun kysymyksen.</p>
  <ul>
    <li>Osto tehdään Applen App Storen tai Google Playn kautta. Apple tai Google käsittelee maksun omien tietosuojakäytäntöjensä mukaisesti (<a href="https://www.apple.com/legal/privacy/">Apple</a>, <a href="https://policies.google.com/privacy?hl=fi">Google</a>).</li>
    <li>Tätä varten pelissä on Applen ja Googlen ostokomponentit avoimen lähdekoodin laajennuksen kautta. Ne ovat yhteydessä vain kauppaan: pelin käynnistyessä (oston tarkistamiseksi ja hinnan hakemiseksi) sekä ostettaessa tai palautettaessa.</li>
    <li><strong>Android:</strong> Googlen ostokirjasto (Google Play Billing) pyytää itse internetkäyttöoikeuden. Google voi saada teknisiä diagnostiikkatietoja tämän kirjaston toiminnasta oman tietosuojakäytäntönsä mukaisesti. Nämä tiedot menevät Googlelle, eivät koskaan meille.</li>
    <li>Emme koskaan näe nimeäsi, tiliäsi, korttiasi tai muita maksutietoja. Peli saa laitteen kaupasta tietää vain sen, onko Koko seikkailu ostettu, sekä sen hinnan. Apple ja Google lähettävät meille myyntiraportteja, joista sinua ei voi tunnistaa.</li>
  </ul>

  <h2>Kolmannet osapuolet</h2>
  <p>Emme jaa, myy emmekä vuokraa mitään tietoja, eikä pelistä siirry mitään sinua tai lastasi koskevia tietoja meille tai muille kolmansille osapuolille. Peli on tehty avoimen lähdekoodin Godot-pelimoottorilla, joka ei lähetä mitään. Jos tämä joskus muuttuisi, jokaisen kumppanin pitäisi suojata tietoja vähintään niin hyvin kuin tämä seloste sekä Applen ja Googlen lasten sovelluksia koskevat säännöt edellyttävät, ja päivittäisimme ensin tämän selosteen ja kauppojen tietosuojamerkinnät.</p>
  <p>Jos olet laitteesi asetuksissa sallinut tietojen jakamisen sovelluskehittäjille, Apple tai Google voi näyttää meille nimettömiä kaatumis- ja suorituskykyraportteja (esimerkiksi laitteen mallin, järjestelmän version ja kohdan, jossa peli pysähtyi). Apple ja Google keräävät ne omien käytäntöjensä mukaisesti; niistä ei voi tunnistaa sinua eikä lastasi, ja käytämme niitä vain virheiden korjaamiseen. Voit poistaa tämän käytöstä milloin tahansa: iPhonessa ja iPadissa kohdassa Asetukset › Tietosuoja ja suojaus › Analyysi ja parannukset ja Androidissa laitteesi käyttö- ja diagnostiikka-asetuksissa.</p>

  <h2>Lasten yksityisyys</h2>
  <p>Fluffytail on tehty 6–8-vuotiaille lapsille, ja se on tarkoitettu App Storen Lapset-kategoriaan ja Google Playn Families-ohjelmaan. Noudatamme Yhdysvaltain lasten yksityisyyden suojaa verkossa koskevaa lakia (COPPA), EU:n ja Yhdistyneen kuningaskunnan GDPR:n lasten tietoja koskevia sääntöjä sekä vastaavia lakeja, kuten Turkin KVKK-lakia. Koska peli ei kerää henkilötietoja, sen ei koskaan tarvitse pyytää lapselta tai vanhemmalta henkilötietoja tai suostumusta.</p>
  <p>Lapsi ei voi kirjoittaa henkilötietoja, jakaa kuvia, puhua muiden pelaajien kanssa eikä poistua pelistä napauttamalla linkkiä. Ostaminen, oston palauttaminen, tallennuksen poistaminen ja kaikki, mikä vie pelin ulkopuolelle (myös tämä seloste ja kaupan arviointisivu), ovat aikuisille tarkoitetun kysymyksen takana.</p>

  <h2>Jos kirjoitat meille</h2>
  <p><strong>Mitä:</strong> sähköpostiosoitteesi ja se, mitä kirjoitat.<br><strong>Miksi ja millä oikeusperusteella:</strong> vastataksemme sinulle (GDPR:n 6 artiklan 1 kohdan b ja f alakohta, KVKK:n 5 artiklan 2 kohdan c ja f alakohta).</p>
  <p>Käytämme niitä vain vastataksemme sinulle; emme koskaan lisää sinua postituslistalle emmekä jaa viestiäsi. Sähköpostimme tulee meille palveluntarjoajiemme kautta: Cloudflare, Inc. (Yhdysvallat) välittää osoitteeseemme lähetetyt viestit eteenpäin, ja Google (Yhdysvallat, Irlanti) ylläpitää postilaatikkoa, kumpikin oman tietosuojakäytäntönsä mukaisesti. Tämä tarkoittaa, että sähköpostisi siirretään Turkin ja ETA-alueen ulkopuolelle, Yhdysvaltoihin. Turkista siirto on välttämätön pyyntöösi vastaamiseksi (KVKK:n 9 artiklan 6 kohdan b alakohta). ETA-alueelta ja Yhdistyneestä kuningaskunnasta siirto perustuu EU:n ja Yhdysvaltojen välistä tietosuojakehystä (EU-U.S. Data Privacy Framework) koskevaan tietosuojan riittävyyspäätökseen tai EU:n vakiosopimuslausekkeisiin.</p>
  <p>Poistamme tukikeskustelut, kun niitä ei enää tarvita, viimeistään 12 kuukauden kuluttua viimeisestä viestistä, ja aiemmin, jos pyydät. <strong>Lapset: pyytäkää aikuista kirjoittamaan meille puolestanne.</strong></p>

  <h2>Oikeutesi</h2>
  <p>Asuinpaikastasi riippuen (esimerkiksi GDPR:n, Yhdistyneen kuningaskunnan GDPR:n, KVKK:n, COPPA:n tai Yhdysvaltain osavaltioiden lakien nojalla) sinä tai lapsesi vanhempi tai huoltaja voitte kysyä, käsittelemmekö teitä koskevia henkilötietoja, miksi ja kuka niitä saa; pyytää niiden oikaisemista tai poistamista tai niiden käsittelyn rajoittamista; vastustaa niiden käyttöä; pyytää jäljennöstä; ja vaatia korvausta, jos lainvastainen käsittely on aiheuttanut teille vahinkoa.</p>
  <p>Pelin osalta vastaus on yksinkertainen: meillä ei ole mitään tietoja. Meille lähettämiesi sähköpostien osalta kirjoita osoitteeseen ${h.mail}, niin vastaamme maksutta <strong>30 päivän kuluessa</strong>.</p>
  <p><strong>Valitukset:</strong></p>
  <ul>
    <li>ETA-alueella: asuin- tai työpaikkasi tietosuojaviranomaiselle (<a href="https://www.edpb.europa.eu/about-edpb/about-edpb/members_en">luettelo</a>).</li>
    <li>Yhdistyneessä kuningaskunnassa: <a href="https://ico.org.uk">ICO</a>:lle.</li>
    <li>Yhdysvalloissa: liittovaltion kauppakomissiolle (FTC) tai osavaltiosi oikeusministerille (attorney general).</li>
    <li>Turkissa: sinun on ensin käännyttävä meidän puoleemme (KVKK:n 13 artikla). Jos kieltäydymme, jos pidät vastaustamme riittämättömänä tai jos emme vastaa 30 päivän kuluessa, voit tehdä valituksen <a href="https://www.kvkk.gov.tr">Henkilötietosuojalautakunnalle</a> 30 päivän kuluessa siitä, kun sait tietää vastauksestamme, ja joka tapauksessa 60 päivän kuluessa hakemuksestasi (KVKK:n 14 artikla).</li>
  </ul>

  <h2>Tietoturva</h2>
  <p>Tallennukset säilytetään pelin omassa yksityisessä tallennustilassa, jonka käyttöjärjestelmä suojaa muilta sovelluksilta. Maksut kulkevat Applen ja Googlen omien turvallisten järjestelmien kautta, ja sähköpostimme kulkee salattuja yhteyksiä pitkin.</p>

  <h2>Nämä verkkosivut</h2>
  <p>moonarcworks.com ei käytä evästeitä, analytiikkaa eikä seurantatyökaluja. Sivusto on GitHub Pagesissa (GitHub, Inc., Yhdysvallat), ja se toimitetaan Cloudflaren kautta; kuten mikä tahansa verkkopalvelin, GitHub ja Cloudflare voivat säilyttää lyhytaikaisia teknisiä lokeja, kuten IP-osoitteita, pitääkseen sivuston turvallisena ja toiminnassa. Sivumme muistavat muutamia valintoja, kuten valitsemasi kielen, omassa selaimessasi; se tieto ei koskaan poistu laitteeltasi.</p>

  <h2>Muutokset tähän selosteeseen</h2>
  <p>Jos muutamme tätä selostetta, päivitämme tämän sivun ja yläreunan päivämäärän. Jos joskus haluaisimme pelin keräävän mitä tahansa tietoja, muuttaisimme tätä selostetta ja kauppojen tietosuojamerkintöjä ennen kuin kyseinen päivitys tulisi sinulle, ja pyytäisimme vanhemman todennettavissa olevan suostumuksen kaikkialla, missä laki sitä edellyttää.</p>

  <h2>Yhteystiedot</h2>
  <p>Moon Arc Works<br>${h.mail}</p>`,

  terms: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Oravaseikkailu</p>
  <h1>Käyttöehdot</h1>
  <p class="updated">Päivitetty viimeksi: <time datetime="${h.iso}">${h.updated}</time></p>
  <p class="lead">Nämä ehdot on tarkoitettu vanhemmille ja huoltajille.</p>

  <h2>Kuka pelin tarjoaa</h2>
  <p><strong>Fluffytail: Oravaseikkailu</strong> (”peli”) on <strong>Moon Arc Worksin</strong> (”me”) kehittämä ja julkaisema peli. Kaikissa kysymyksissä: ${h.mail}.</p>
  <p>Lataamalla pelin tai antamalla lapsesi pelata sitä hyväksyt nämä ehdot. Jos latasit pelin App Storesta, myös Applen <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">vakiomuotoinen loppukäyttäjän käyttöoikeussopimus</a> on voimassa, ja nämä ehdot täydentävät sitä. <a href="${p.privacy}">Tietosuojaseloste</a> kertoo, että peli ei kerää henkilötietoja.</p>

  <h2>Käyttöoikeus</h2>
  <p>Annamme sinulle henkilökohtaisen, ei-siirrettävän ja ei-yksinomaisen käyttöoikeuden, jotta perheesi voi pelata peliä laitteillasi henkilökohtaisiin, ei-kaupallisiin tarkoituksiin. Pelin koodi, hahmot, kuvitus, musiikki ja tekstit kuuluvat meille. Älä kopioi, muokkaa, takaisinmallinna tai myy sitä edelleen, paitsi jos laki nimenomaisesti sen sallii. Pelin avoimen lähdekoodin osiin ja fontteihin sovelletaan niiden omia lisenssejä, jotka on lueteltu pelin sivulla Asetukset › Lisenssit.</p>

  <h2>Ensimmäiset luvut ja Koko seikkailu</h2>
  <ul>
    <li>Kaksi ensimmäistä lukua voi pelata ostamatta. Pelissä ei ole mainoksia eikä tilausta.</li>
    <li><strong>Koko seikkailu</strong> on vapaaehtoinen kertaosto, joka avaa loput luvut. Sen hinta näytetään kaupassa omassa valuutassasi ennen ostoa. Maksu veloitetaan Apple- tai Google-tililtäsi, kun vahvistat oston.</li>
    <li>Ostaminen ja palauttaminen ovat aikuisille tarkoitetun kysymyksen takana. Voit myös ottaa käyttöön Applen Kysy lupaa ostaa -toiminnon tai Google Family Linkin ostohyväksynnät.</li>
    <li>Osto säilyy Apple ID:ssäsi tai Google-tililläsi, ja sen voi palauttaa uudelle laitteelle. iPhonessa ja iPadissa sen voi jakaa perheesi kanssa Applen Perhejaon avulla.</li>
    <li>Ostot tehdään Applen tai Googlen kautta. <strong>Hyvitys- ja peruutuspyynnöt</strong> käsitellään niiden kautta niiden sääntöjen ja lain mukaisesti: <a href="https://reportaproblem.apple.com/">Apple</a>, <a href="https://support.google.com/googleplay/answer/2479637?hl=fi">Google Play</a>. Jos jokin menee vikaan, kirjoita meille, niin autamme.</li>
  </ul>

  <h2>Päivitykset ja saatavuus</h2>
  <p>Teemme työtä, jotta peli toimisi hyvin, mutta emme voi luvata, että se on virheetön. Päivitykset voivat lisätä tai muuttaa sisältöä. Emme ota pois ostamasi Koko seikkailun sisältöä. Peliä pelataan ilman verkkoyhteyttä; vain ostaminen ja palauttaminen vaativat yhteyden kauppaan.</p>

  <h2>Vastuu</h2>
  <p>Siinä määrin kuin laki sallii, peli tarjotaan ”sellaisenaan”. Siinä määrin kuin laki sallii, emme vastaa pelin käytöstä aiheutuvista välillisistä vahingoista. Tämä rajoitus ei koske vahinkoja, jotka aiheutamme tahallaan tai törkeällä huolimattomuudella, hengelle tai terveydelle aiheutuvaa haittaa eikä mitään muuta vastuuta, jota laki ei salli meidän rajoittaa. Pidä silmällä ruutuaikaa ja lapsesi ympäristöä tämän pelatessa.</p>

  <h2>Kuluttajan oikeutesi</h2>
  <p><strong>Mikään näissä ehdoissa ei poista tai rajoita oikeuksia, jotka sinulla on lain mukaan kuluttajana.</strong></p>

  <h2>Sovellettava laki</h2>
  <p>Näihin ehtoihin sovelletaan Turkin tasavallan lakia. Jos olet kuluttaja, asuinmaasi pakottavat kuluttajansuojasäännöt ovat silti voimassa, ja voit kääntyä oman maasi tuomioistuinten puoleen. Turkissa voit myös kääntyä kuluttajariitalautakuntien ja kuluttajatuomioistuinten puoleen. Jos jokin menee vikaan, kirjoita ensin meille; useimmat ongelmat ratkeavat niin nopeasti.</p>

  <h2>Muutokset näihin ehtoihin</h2>
  <p>Voimme päivittää näitä ehtoja. Yläreunan päivämäärä näyttää uusimman version. Jos jatkat pelin käyttöä muutoksen jälkeen, hyväksyt uuden version.</p>

  <h2>Yhteystiedot</h2>
  <p>Moon Arc Works<br>${h.mail}</p>`,

  support: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Oravaseikkailu</p>
  <h1>Tuki</h1>
  <p class="lead">Tarvitsetko apua? Kirjoita meille; luemme jokaisen viestin ja vastaamme yleensä muutamassa päivässä.</p>
  <div class="actions"><a class="btn btn-gold" href="mailto:${h.MAIL}?subject=Fluffytail">${h.MAIL}</a></div>
  <p class="muted">Auttaa, jos kerrot laitteesi (esimerkiksi iPhone 13 tai Galaxy Tab A8), sen järjestelmäversion ja mitä tapahtui. Älä lähetä henkilötietoja, joita emme tarvitse. Lapset: pyytäkää aikuista kirjoittamaan puolestanne.</p>

  <h2>Vanhempien kysymyksiä</h2>

  <details>
    <summary>Miten palautan Koko seikkailun?</summary>
    <div>
      <p>Peli tarkistaa kaupasta oston aina käynnistyessään, joten uudella laitteella tai uudelleenasennuksen jälkeen Koko seikkailu palaa yleensä itsestään. Jos se ei palaa:</p>
      <ol>
        <li>Varmista, että laitteella on kirjauduttu samalla Apple ID:llä tai Google-tilillä, jolla osto tehtiin, ja että laite on yhteydessä verkkoon.</li>
        <li>Avaa peli, napauta päävalikossa ratasta (Asetukset) ja sitten pyöreää nuolta (Palauta osto).</li>
        <li>Vastaa aikuisille tarkoitettuun kysymykseen.</li>
      </ol>
      <p>Onko se yhä lukittu? Kirjoita meille ja kerro kaupan kuitin päivämäärä (älä lähetä korttitietoja).</p>
    </div>
  </details>

  <details>
    <summary>Voiko koko perhe käyttää samaa ostoa?</summary>
    <div>
      <p><strong>iPhone ja iPad:</strong> kyllä. Koko seikkailu tukee Applen Perhejakoa, joten Perhejako-ryhmäsi jäsenet voivat palauttaa sen omille laitteilleen omalla Apple ID:llään, kunhan ostosten jakaminen on päällä.</p>
      <p><strong>Android:</strong> Google Play ei jaa sovelluksen sisäisiä ostoja Perhekirjaston kautta. Osto toimii jokaisella Android-laitteella, jolla on kirjauduttu ostoon käytetyllä Google-tilillä.</p>
    </div>
  </details>

  <details>
    <summary>Mitä Koko seikkailuun kuuluu? Onko siinä tilaus?</summary>
    <div>
      <p>Kaksi ensimmäistä lukua voi pelata ostamatta. Yksi ainoa kertaosto avaa Koko seikkailun: luvut 3–16, joissa ovat Talvimaa, saari, kaupunki ja Kuu. Tilausta ei ole, eikä mitään muuta tarvitse ostaa. Hinta näytetään kaupassa omassa valuutassasi, ja maksu veloitetaan Apple- tai Google-tililtäsi.</p>
    </div>
  </details>

  <details>
    <summary>Miten estän lastani ostamasta vahingossa?</summary>
    <div>
      <p>Jokainen osto ja palautus kysyy ensin aikuisille tarkoitetun kysymyksen (kertolaskun). Voit myös ottaa käyttöön Kysy lupaa ostaa -toiminnon (Applen Perhejako) tai ostohyväksynnät Google Family Linkissä tai vaatia salasanan ostoihin App Storen tai Google Playn asetuksissa.</p>
    </div>
  </details>

  <details>
    <summary>Miten saan rahani takaisin?</summary>
    <div>
      <p>Maksut tehdään Applelle tai Googlelle, joten ne myös hoitavat hyvitykset: iPhonessa ja iPadissa osoitteessa <a href="https://reportaproblem.apple.com/">reportaproblem.apple.com</a>, Androidissa Google Playn tilaushistoriasta (<a href="https://support.google.com/googleplay/answer/2479637?hl=fi">Googlen ohje hyvityksistä</a>). Emme itse voi hyvittää ostoja, mutta autamme mielellämme, jos jokin meni vikaan.</p>
    </div>
  </details>

  <details>
    <summary>Miten poistan tallennuksen ja aloitan alusta?</summary>
    <div>
      <p>Napauta päävalikossa ratasta (Asetukset), sitten roskakoria (Poista tallennus) ja vastaa aikuisille tarkoitettuun kysymykseen. Vain nyt pelaavan lapsen tallennus poistetaan, ja hänen pelinsä alkaa alusta. Muut tallennukset ja Koko seikkailu säilyvät. Kun poistat pelin laitteelta, kaikki sen tallentama poistuu.</p>
    </div>
  </details>

  <details>
    <summary>Voiko jokaisella sisaruksella olla oma pelinsä?</summary>
    <div>
      <p>Kyllä. Tallennuspaikkoja on kolme, yksi kullekin lapselle, ja ne näkyvät kolmena kasvokuvana. Napauta kasvokuvaa päävalikon vasemmassa yläkulmassa ja valitse sitten, kuka pelaa. Jokaisella lapsella on oma edistymisensä ja omat tähtensä; Koko seikkailu, asetukset ja kuvat ovat koko perheen yhteisiä.</p>
    </div>
  </details>

  <details>
    <summary>Voiko peliä pelata peliohjaimella?</summary>
    <div>
      <p>Kyllä. Yhdistä peliohjain ja pelaa: vasemmalla sauvalla juostaan, A:lla hypätään, X:llä pyöritetään häntää, oikealla sauvalla käännetään kameraa ja Startilla pidetään tauko. Näytön painikkeet piiloutuvat, kun ohjainta käytetään, ja palaavat, kun kosketat näyttöä. Jotkin näkymät, kuten aikuisille tarkoitettu kysymys, vaativat silti napautuksen.</p>
    </div>
  </details>

  <details>
    <summary>Tarvitaanko nettiä?</summary>
    <div>
      <p>Ei. Peliä voi pelata kokonaan ilman verkkoyhteyttä, lentokoneessa tai autossa. Vain Koko seikkailun ostaminen tai palauttaminen vaatii yhteyden App Storeen tai Google Playhin.</p>
    </div>
  </details>

  <details>
    <summary>Mitä kieliä peli puhuu?</summary>
    <div>
      <p>39 kieltä. Peli käynnistyy laitteesi kielellä; vaihda kieli napauttamalla ratasta (Asetukset) ja sitten maapalloa.</p>
      <p class="langs">${h.langList}</p>
    </div>
  </details>

  <details>
    <summary>Millä laitteilla peli toimii?</summary>
    <div>
      <ul>
        <li><strong>iPhone ja iPad</strong>, joissa on iOS tai iPadOS 17 tai uudempi.</li>
        <li><strong>Android</strong>-puhelimet ja -tabletit, joissa on Android 10 tai uudempi ja 64-bittinen suoritin.</li>
      </ul>
      <p>Se on 3D-peli, joten uudemmilla laitteilla se toimii sujuvammin. Peliä pelataan vaaka-asennossa.</p>
    </div>
  </details>

  <details>
    <summary>Onko pelissä mainoksia? Kerääkö peli tietoja?</summary>
    <div>
      <p>Ei mainoksia, ei seurantaa, ei tilejä eikä chattia, eikä peli kerää henkilötietoja. Tallennukset pysyvät laitteella. Lue koko <a href="${p.privacy}">tietosuojaseloste</a>.</p>
    </div>
  </details>

  <details>
    <summary>Lapseni on jumissa. Mitä nyt?</summary>
    <div>
      <p>Jos pulma kestää liian kauan, pieni sinilintu lentää paikalle näyttämään tietä, ja näytöllä oleva nuoli osoittaa aina seuraavaan tavoitteeseen. Sydänten loppuminenkaan ei haittaa: peli jatkuu viimeisestä tarkistuspisteestä.</p>
    </div>
  </details>

  <div class="links">
    <a class="btn btn-ghost" href="${p.game}">Tietoa pelistä</a>
    <a class="btn btn-ghost" href="${p.privacy}">Tietosuojaseloste</a>
  </div>`,
};
