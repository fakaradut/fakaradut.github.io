// Fluffytail legal pages in Dutch: translated from the English in ../fluffytail.mjs.
export default {
  updated: '17 december 2026',
  t: {
    locale: 'nl_NL',
    language: 'Taal',
    game: 'Fluffytail: Eekhoornavontuur',
    skip: 'Naar de inhoud', home: 'Moon Arc Works – startpagina',
    nav: { game: 'Spel', privacy: 'Privacy', terms: 'Voorwaarden', support: 'Hulp' },
    foot: { studio: 'Moon Arc Works', contact: 'Contact', label: 'Voettekst' },
    pages: {
      privacy: {
        title: 'Privacybeleid – Fluffytail: Eekhoornavontuur | Moon Arc Works',
        desc: 'Fluffytail: Eekhoornavontuur verzamelt geen persoonsgegevens: geen advertenties, geen analyse, geen tracking, geen accounts. De opgeslagen voortgang blijft op het apparaat.',
      },
      terms: {
        title: 'Gebruiksvoorwaarden – Fluffytail: Eekhoornavontuur | Moon Arc Works',
        desc: 'Gebruiksvoorwaarden voor ouders: de licentie, de eenmalige aankoop van het Hele avontuur, Delen met gezin, terugbetalingen via Apple of Google en je rechten als consument.',
      },
      support: {
        title: 'Hulp – Fluffytail: Eekhoornavontuur | Moon Arc Works',
        desc: 'Hulp voor ouders: het Hele avontuur herstellen, Delen met gezin, de opslag wissen, talen en apparaatvereisten voor Fluffytail: Eekhoornavontuur.',
      },
    },
  },

  privacy: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Eekhoornavontuur</p>
  <h1>Privacybeleid</h1>
  <p class="updated">Laatst bijgewerkt: <time datetime="${h.iso}">${h.updated}</time></p>

  <div class="box">
    <h2>In het kort</h2>
    <ul>
      <li>Het spel verzamelt <strong>geen persoonsgegevens</strong>, van niemand, ook niet van kinderen.</li>
      <li>Geen advertenties, geen analyse, geen tracking, geen accounts en geen chat. Het spel werkt offline en stuurt niets naar ons of naar iemand anders.</li>
      <li>Voortgang en instellingen worden alleen op je apparaat bewaard (en in je eigen iCloud- of Google-back-up, als je die gebruikt), en je kunt ze altijd verwijderen.</li>
      <li>De enige, optionele aankoop wordt afgehandeld door Apple of Google. Alleen daarvoor maakt het spel contact met de App Store of Google Play op het apparaat. Betaalgegevens zien wij nooit.</li>
    </ul>
  </div>

  <h2>Wie we zijn en hoe je ons bereikt</h2>
  <p><strong>Fluffytail: Eekhoornavontuur</strong> (in het Engels <span lang="en">Fluffytail: Squirrel Adventure</span>; ‘het spel’) wordt ontwikkeld en uitgegeven door <strong>Moon Arc Works</strong> (‘wij’, ‘ons’). De enige persoonsgegevens die ons ooit bereiken, zijn e-mails die je ons stuurt, en Moon Arc Works is daarvoor verantwoordelijk (de ‘verwerkingsverantwoordelijke’ volgens de AVG, de ‘<span lang="tr">veri sorumlusu</span>’ volgens de Turkse KVKK). Voor alle vragen over privacy kun je mailen naar ${h.mail}.</p>
  <p>Dit beleid geldt voor het spel op iPhone, iPad en Android, en voor deze webpagina’s.</p>

  <h2>Wat het spel verzamelt</h2>
  <p><strong>Niets.</strong> Het spel verzamelt geen persoonsgegevens, bewaart ze niet bij ons, en gebruikt, deelt of verkoopt ze niet. In het bijzonder geldt het volgende. Het spel:</p>
  <ul>
    <li>vraagt nooit om een naam, leeftijd, geboortedatum, e-mailadres, telefoonnummer, foto, stem of locatie, en heeft ook geen plek om die in te typen;</li>
    <li>heeft geen accounts, geen inlog, geen chat, geen vriendenlijst, geen ranglijsten en geen manier om iets met andere spelers te delen;</li>
    <li>toont geen advertenties en bevat geen advertentie-, analyse-, crashrapportage-, socialemedia- of trackingsoftware (SDK’s) van wie dan ook;</li>
    <li>leest de advertentie-ID (IDFA of Android-advertentie-ID) en andere apparaat-ID’s niet uit;</li>
    <li>stuurt niets naar ons of naar iemand anders, en er zijn geen servers van ons waarmee het contact zou kunnen maken. De enige verbinding is met de App Store of Google Play op het apparaat, voor de aankoop die hieronder staat beschreven: bij het opstarten, om te controleren of het Hele avontuur is gekocht en om de prijs in jouw valuta te tonen, en wanneer een volwassene het koopt of herstelt. Zonder verbinding werkt het spel precies hetzelfde.</li>
  </ul>

  <h2>Wat op je apparaat blijft</h2>
  <p>Zodat je kind verder kan spelen waar het gebleven was, bewaart het spel een paar dingen in zijn eigen privéopslag op het apparaat:</p>
  <ul>
    <li>de voortgang van maximaal drie kinderen (één opslagplek per kind): bereikte hoofdstukken, gouden eikels, sterren, kostuums en stickers;</li>
    <li>instellingen: volume van muziek en geluid, trillen, besturing en taal;</li>
    <li>of het Hele avontuur is ontgrendeld;</li>
    <li>foto’s die met de fotomodus van het spel zijn gemaakt. Die blijven in het spel; ze worden niet aan je fotobibliotheek toegevoegd.</li>
  </ul>
  <p>Niets hiervan wordt naar ons of naar iemand anders gestuurd, en niets hiervan maakt duidelijk wie je kind is.</p>
  <ul>
    <li><strong>iPhone en iPad:</strong> als je iCloud-reservekopie gebruikt of een reservekopie op een computer maakt, kan de reservekopie van Apple de opgeslagen voortgang <strong>en de foto’s uit de fotomodus</strong> onder je eigen account bevatten. Wij hebben daar geen toegang toe.</li>
    <li><strong>Android:</strong> als back-up aanstaat, kan de back-up van Google de opgeslagen voortgang, de instellingen en de informatie of het Hele avontuur is ontgrendeld (nooit de foto’s) onder je eigen Google-account bevatten. Ook daar hebben wij geen toegang toe.</li>
  </ul>

  <h2>Hoe lang gegevens blijven en hoe je ze verwijdert</h2>
  <p>De opgeslagen voortgang blijft op het apparaat tot je die verwijdert. Wij bewaren niets over jou of je kind, want uit het spel bereikt ons niets.</p>
  <ul>
    <li><strong>Opnieuw beginnen:</strong> tik in het hoofdmenu op het tandwiel (Instellingen), dan op de prullenbak (Opslag wissen), en beantwoord de vraag voor ouders. Zo wis je de voortgang van het kind dat nu speelt; de andere opslagplekken blijven bestaan en het Hele avontuur blijft ontgrendeld.</li>
    <li><strong>Alles verwijderen:</strong> verwijder het spel van het apparaat. Daarmee verdwijnen de opgeslagen voortgang, de instellingen en alle foto’s uit de fotomodus. Een aankoop gaat nooit verloren: die blijft bij je Apple ID of Google-account en kan worden hersteld (zie <a href="${p.support}">Hulp</a>).</li>
  </ul>
  <p>Omdat het spel geen persoonsgegevens verzamelt, is er geen toestemming om te geven of in te trekken. Als je ons ooit hebt gemaild, kun je ons altijd vragen die berichten te verwijderen (zie hieronder).</p>

  <h2>Aankopen</h2>
  <p>De eerste twee hoofdstukken speel je zonder aankoop. Eén optionele, eenmalige aankoop, het Hele avontuur, ontgrendelt de rest. Voor het kopen of herstellen komt eerst een vraag voor ouders.</p>
  <ul>
    <li>De aankoop gaat via de App Store van Apple of via Google Play. Apple of Google handelt de betaling af volgens hun eigen privacybeleid (<a href="https://www.apple.com/legal/privacy/">Apple</a>, <a href="https://policies.google.com/privacy?hl=nl">Google</a>).</li>
    <li>Daarvoor bevat het spel, via een opensource-plug-in, de aankooponderdelen van Apple en Google. Die maken alleen contact met de store: bij het opstarten van het spel (om de aankoop te controleren en de prijs op te halen) en bij het kopen of herstellen.</li>
    <li><strong>Android:</strong> de aankoopbibliotheek van Google (Google Play Billing) vraagt zelf de internettoestemming aan. Google kan technische diagnosegegevens ontvangen over hoe die bibliotheek werkt, volgens het eigen privacybeleid van Google. Die gaan naar Google, nooit naar ons.</li>
    <li>Wij zien nooit je naam, account, kaart of andere betaalgegevens. Het spel hoort van de store op het apparaat alleen of het Hele avontuur is gekocht, en wat het kost. Apple en Google sturen ons verkooprapporten waaruit niet blijkt wie je bent.</li>
  </ul>

  <h2>Derden</h2>
  <p>We delen, verkopen of verhuren geen gegevens, en er gaan geen gegevens over jou of je kind vanuit het spel naar ons of naar andere derden. Het spel is gemaakt met de opensource-engine Godot, die niets verstuurt. Mocht dat ooit veranderen, dan zou elke partner gegevens minstens zo goed moeten beschermen als dit beleid en de regels van Apple en Google voor kinderapps vereisen, en zouden we eerst dit beleid en de privacylabels in de stores bijwerken.</p>
  <p>Als je in de instellingen van je apparaat delen met appontwikkelaars hebt aangezet, kunnen Apple of Google ons anonieme crash- en prestatierapporten laten zien (bijvoorbeeld het apparaatmodel, de systeemversie en waar het spel vastliep). Apple en Google verzamelen die volgens hun eigen beleid; ze laten niet zien wie jij of je kind bent, en we gebruiken ze alleen om fouten op te lossen. Je kunt dit altijd uitzetten: op iPhone en iPad via Instellingen › Privacy en beveiliging › Analyse en verbeteringen, en op Android in de gebruiks- en diagnose-instellingen van je apparaat.</p>

  <h2>Privacy van kinderen</h2>
  <p>Fluffytail is gemaakt voor kinderen van 6 tot 8 jaar en bedoeld voor de categorie Kinderen in de App Store en het gezinsprogramma van Google Play. We volgen de Amerikaanse wet ter bescherming van de online privacy van kinderen (<span lang="en">Children’s Online Privacy Protection Act</span>, COPPA), de regels van de AVG en de Britse AVG (UK GDPR) voor gegevens van kinderen, en vergelijkbare wetten zoals de Turkse KVKK. Omdat het spel geen persoonsgegevens verzamelt, hoeft het een kind of ouder nooit om persoonlijke gegevens of toestemming te vragen.</p>
  <p>Een kind kan geen persoonlijke gegevens intypen, geen foto’s delen, niet met andere spelers praten en het spel niet verlaten door op een link te tikken. Kopen, een aankoop herstellen, de opslag wissen en alles wat buiten het spel leidt (ook dit beleid en de beoordelingspagina in de store) zitten achter een vraag voor ouders.</p>

  <h2>Als je ons mailt</h2>
  <p><strong>Wat:</strong> je e-mailadres en wat je schrijft.<br><strong>Waarom en rechtsgrond:</strong> om je te antwoorden (art. 6, lid 1, onder b en f, AVG; art. 5, lid 2, onder c en f, KVKK).</p>
  <p>We gebruiken dit alleen om je te antwoorden; we zetten je nooit op een mailinglijst en delen je bericht niet. Onze e-mail bereikt ons via onze dienstverleners: Cloudflare, Inc. (VS), dat e-mail naar ons adres doorstuurt, en Google (VS, Ierland), dat de mailbox host, elk volgens hun eigen privacybeleid. Je e-mail wordt dus doorgegeven buiten Turkije en de EER, naar de VS. Vanuit Turkije is die doorgifte nodig om je verzoek te beantwoorden (art. 9, lid 6, onder b, KVKK). Vanuit de EER en het Verenigd Koninkrijk berust ze op het adequaatheidsbesluit voor het EU-VS-gegevensprivacykader (<span lang="en">Data Privacy Framework</span>) of op de standaardcontractbepalingen van de EU.</p>
  <p>We verwijderen supportgesprekken zodra ze niet meer nodig zijn, uiterlijk 12 maanden na het laatste bericht, en eerder als je daarom vraagt. <strong>Kinderen: vraag een volwassene om ons voor je te mailen.</strong></p>

  <h2>Je rechten</h2>
  <p>Afhankelijk van waar je woont (bijvoorbeeld onder de AVG, de Britse AVG, de KVKK, COPPA of wetten van Amerikaanse staten) kun jij, of voor een kind diens ouder of voogd, vragen of we persoonsgegevens over je verwerken, waarom en wie ze ontvangt; ze laten corrigeren of verwijderen of de verwerking laten beperken; bezwaar maken tegen het gebruik ervan; om een kopie vragen; en schadevergoeding eisen als onrechtmatige verwerking je schade heeft berokkend.</p>
  <p>Voor het spel is het antwoord eenvoudig: we hebben niets. Voor e-mails die je ons hebt gestuurd, mail je naar ${h.mail}; we antwoorden <strong>binnen 30 dagen</strong> en kosteloos.</p>
  <p><strong>Klachten:</strong></p>
  <ul>
    <li>In de EER: bij de gegevensbeschermingsautoriteit waar je woont of werkt (<a href="https://www.edpb.europa.eu/about-edpb/about-edpb/members_en">lijst</a>).</li>
    <li>In het Verenigd Koninkrijk: bij het <a href="https://ico.org.uk">ICO</a>.</li>
    <li>In de VS: bij de Federal Trade Commission (FTC) of de attorney general van je staat.</li>
    <li>In Turkije: je moet je eerst tot ons wenden (art. 13 KVKK). Als we weigeren, als je ons antwoord onvoldoende vindt of als we niet binnen 30 dagen antwoorden, kun je een klacht indienen bij de <a href="https://www.kvkk.gov.tr">Raad voor de Bescherming van Persoonsgegevens</a>, binnen 30 dagen nadat je ons antwoord hebt vernomen en in elk geval binnen 60 dagen na je verzoek (art. 14 KVKK).</li>
  </ul>

  <h2>Beveiliging</h2>
  <p>De opgeslagen voortgang staat in de privéopslag van het spel, die het besturingssysteem afschermt van andere apps. Betalingen lopen via de eigen beveiligde systemen van Apple en Google, en onze e-mail gaat via versleutelde verbindingen.</p>

  <h2>Deze webpagina’s</h2>
  <p>moonarcworks.com gebruikt geen cookies, geen analyse en geen trackers. De site wordt gehost op GitHub Pages (GitHub, Inc., VS) en geleverd via Cloudflare; zoals elke webserver kunnen zij kortstondige technische logs bijhouden, zoals IP-adressen, om de site veilig en draaiende te houden. Onze pagina’s onthouden een paar keuzes, zoals de taal die je hebt gekozen, in je eigen browser; dat verlaat je apparaat nooit.</p>

  <h2>Wijzigingen in dit beleid</h2>
  <p>Als we dit beleid wijzigen, werken we deze pagina en de datum bovenaan bij. Als we ooit zouden willen dat het spel gegevens verzamelt, zouden we dit beleid en de privacylabels in de stores aanpassen voordat die update jou bereikt, en overal waar de wet dat vereist om verifieerbare toestemming van een ouder vragen.</p>

  <h2>Contact</h2>
  <p>Moon Arc Works<br>${h.mail}</p>`,

  terms: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Eekhoornavontuur</p>
  <h1>Gebruiksvoorwaarden</h1>
  <p class="updated">Laatst bijgewerkt: <time datetime="${h.iso}">${h.updated}</time></p>
  <p class="lead">Deze voorwaarden zijn bedoeld voor ouders en voogden.</p>

  <h2>Wie het spel aanbiedt</h2>
  <p><strong>Fluffytail: Eekhoornavontuur</strong> (‘het spel’) wordt ontwikkeld en uitgegeven door <strong>Moon Arc Works</strong> (‘wij’, ‘ons’). Voor elke vraag: ${h.mail}.</p>
  <p>Door het spel te downloaden of je kind het te laten spelen, ga je akkoord met deze voorwaarden. Als je het spel uit de App Store hebt gedownload, geldt ook de <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">standaard licentieovereenkomst voor eindgebruikers</a> van Apple, en vullen deze voorwaarden die aan. Het <a href="${p.privacy}">privacybeleid</a> legt uit dat het spel geen persoonsgegevens verzamelt.</p>

  <h2>Gebruikslicentie</h2>
  <p>We geven je een persoonlijke, niet-overdraagbare, niet-exclusieve licentie zodat je gezin het spel op je apparaten kan spelen voor persoonlijke, niet-commerciële doeleinden. De code, personages, illustraties, muziek en teksten van het spel zijn van ons. Kopieer, wijzig, decompileer (reverse-engineer) of verkoop het spel niet door, behalve waar de wet dat uitdrukkelijk toestaat. Opensource-onderdelen en lettertypen in het spel vallen onder hun eigen licenties, die in het spel staan onder Instellingen › Licenties.</p>

  <h2>De eerste hoofdstukken en het Hele avontuur</h2>
  <ul>
    <li>De eerste twee hoofdstukken speel je zonder aankoop. Er zijn geen advertenties en er is geen abonnement.</li>
    <li>Het <strong>Hele avontuur</strong> is een optionele, eenmalige aankoop die de overige hoofdstukken ontgrendelt. De prijs staat vóór de aankoop in de store in jouw valuta. De betaling wordt van je Apple- of Google-account afgeschreven zodra je de aankoop bevestigt.</li>
    <li>Kopen en herstellen zitten achter een vraag voor ouders. Je kunt ook Vraag om te kopen van Apple of goedkeuringen in Google Family Link aanzetten.</li>
    <li>De aankoop blijft bij je Apple ID of Google-account en kan op een nieuw apparaat worden hersteld. Op iPhone en iPad kun je hem via Delen met gezin van Apple met je gezin delen.</li>
    <li>Aankopen worden gedaan bij Apple of Google. <strong>Verzoeken om terugbetaling en herroeping</strong> lopen via hen, volgens hun regels en de wet: <a href="https://reportaproblem.apple.com/">Apple</a>, <a href="https://support.google.com/googleplay/answer/2479637?hl=nl">Google Play</a>. Gaat er iets mis, mail ons dan en we helpen je.</li>
  </ul>

  <h2>Updates en beschikbaarheid</h2>
  <p>We doen ons best om het spel goed te laten werken, maar we kunnen niet beloven dat het foutloos is. Updates kunnen inhoud toevoegen of wijzigen. Inhoud van het Hele avontuur dat je hebt gekocht, nemen we niet terug. Het spel werkt offline; alleen kopen en herstellen vereisen een verbinding met de store.</p>

  <h2>Aansprakelijkheid</h2>
  <p>Voor zover de wet dat toestaat, wordt het spel geleverd ‘zoals het is’. Voor zover de wet dat toestaat, zijn we niet aansprakelijk voor indirecte schade door het gebruik van het spel. Deze beperking geldt niet voor schade die we opzettelijk of door grove nalatigheid veroorzaken, niet voor schade aan leven of gezondheid en niet voor andere aansprakelijkheid die we volgens de wet niet mogen beperken. Let op de schermtijd en op de omgeving van je kind terwijl het speelt.</p>

  <h2>Je rechten als consument</h2>
  <p><strong>Niets in deze voorwaarden ontneemt of beperkt de rechten die je als consument volgens de wet hebt.</strong></p>

  <h2>Toepasselijk recht</h2>
  <p>Op deze voorwaarden is het recht van de Republiek Turkije van toepassing. Als je consument bent, blijven de dwingende regels voor consumentenbescherming van het land waar je woont gelden, en kun je naar de rechter in je eigen land stappen. In Turkije kun je je ook wenden tot de consumentenarbitragecommissies en de consumentenrechtbanken. Gaat er iets mis, mail ons dan eerst; de meeste problemen zijn zo snel opgelost.</p>

  <h2>Wijzigingen in deze voorwaarden</h2>
  <p>We kunnen deze voorwaarden bijwerken. De datum bovenaan geeft de nieuwste versie aan. Als je het spel na een wijziging blijft gebruiken, ga je akkoord met de nieuwe versie.</p>

  <h2>Contact</h2>
  <p>Moon Arc Works<br>${h.mail}</p>`,

  support: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Eekhoornavontuur</p>
  <h1>Hulp</h1>
  <p class="lead">Hulp nodig? Mail ons; we lezen elk bericht en antwoorden meestal binnen een paar dagen.</p>
  <div class="actions"><a class="btn btn-gold" href="mailto:${h.MAIL}?subject=Fluffytail">${h.MAIL}</a></div>
  <p class="muted">Het helpt als je ons je apparaat vertelt (bijvoorbeeld iPhone 13 of Galaxy Tab A8), de systeemversie en wat er gebeurde. Stuur liever geen persoonlijke gegevens die we niet nodig hebben. Kinderen: vraag een volwassene om voor je te mailen.</p>

  <h2>Vragen van ouders</h2>

  <details>
    <summary>Hoe herstel ik het Hele avontuur?</summary>
    <div>
      <p>Het spel kijkt bij het opstarten in de store, dus op een nieuw apparaat of na opnieuw installeren komt het Hele avontuur meestal vanzelf terug. Lukt dat niet:</p>
      <ol>
        <li>Zorg dat het apparaat is ingelogd met dezelfde Apple ID of hetzelfde Google-account waarmee is gekocht, en dat het online is.</li>
        <li>Open het spel, tik in het hoofdmenu op het tandwiel (Instellingen) en dan op de ronde pijl (Aankoop herstellen).</li>
        <li>Beantwoord de vraag voor ouders.</li>
      </ol>
      <p>Nog steeds vergrendeld? Mail ons met de datum van het aankoopbewijs uit de store (graag zonder kaartgegevens).</p>
    </div>
  </details>

  <details>
    <summary>Kan het hele gezin één aankoop gebruiken?</summary>
    <div>
      <p><strong>iPhone en iPad:</strong> ja. Het Hele avontuur ondersteunt Delen met gezin van Apple, dus gezinsleden in je groep voor Delen met gezin kunnen het op hun eigen apparaten met hun eigen Apple ID herstellen, zolang het delen van aankopen aanstaat.</p>
      <p><strong>Android:</strong> Google Play deelt in-app-aankopen niet via de Gezinsbibliotheek. De aankoop werkt op elk Android-apparaat dat is ingelogd met het Google-account waarmee is gekocht.</p>
    </div>
  </details>

  <details>
    <summary>Wat zit er in het Hele avontuur? Is er een abonnement?</summary>
    <div>
      <p>De eerste twee hoofdstukken speel je zonder aankoop. Eén enkele, eenmalige aankoop ontgrendelt het Hele avontuur: hoofdstuk 3 tot en met 16, met Winterland, het eiland, de stad en de maan. Er is geen abonnement en verder niets te kopen. De prijs staat in de store in jouw valuta, en de betaling wordt van je Apple- of Google-account afgeschreven.</p>
    </div>
  </details>

  <details>
    <summary>Hoe voorkom ik dat mijn kind per ongeluk iets koopt?</summary>
    <div>
      <p>Elke aankoop en elk herstel begint met een vraag voor ouders (een vermenigvuldiging). Je kunt ook Vraag om te kopen (Delen met gezin van Apple) of goedkeuring van aankopen in Google Family Link aanzetten, of in de instellingen van de App Store of Google Play een wachtwoord voor aankopen verplicht maken.</p>
    </div>
  </details>

  <details>
    <summary>Hoe krijg ik mijn geld terug?</summary>
    <div>
      <p>Betalingen gaan naar Apple of Google, dus zij regelen terugbetalingen: op iPhone en iPad via <a href="https://reportaproblem.apple.com/">reportaproblem.apple.com</a>, op Android via je bestelgeschiedenis in Google Play (<a href="https://support.google.com/googleplay/answer/2479637?hl=nl">hulp van Google bij terugbetalingen</a>). We kunnen aankopen niet zelf terugbetalen, maar we helpen je graag als er iets is misgegaan.</p>
    </div>
  </details>

  <details>
    <summary>Hoe wis ik de opslag en begin ik opnieuw?</summary>
    <div>
      <p>Tik in het hoofdmenu op het tandwiel (Instellingen), dan op de prullenbak (Opslag wissen), en beantwoord de vraag voor ouders. Alleen de opslag van het kind dat nu speelt wordt gewist, en zijn of haar spel begint opnieuw. De andere opslagplekken en het Hele avontuur blijven. Als je het spel van het apparaat verwijdert, verdwijnt alles wat het heeft opgeslagen.</p>
    </div>
  </details>

  <details>
    <summary>Kunnen broers en zussen elk hun eigen spel hebben?</summary>
    <div>
      <p>Ja. Er zijn drie opslagplekken, één per kind, te zien als drie gezichtjes. Tik linksboven in het hoofdmenu op het gezichtje en kies wie er speelt. Elk kind houdt zijn eigen voortgang en sterren; het Hele avontuur, de instellingen en de foto’s deelt het gezin.</p>
    </div>
  </details>

  <details>
    <summary>Kunnen we met een controller spelen?</summary>
    <div>
      <p>Ja. Sluit een controller aan en speel: met de linkerstick ren je, met A spring je, met X laat je de staart draaien, met de rechterstick draai je de camera en met Start pauzeer je. De knoppen op het scherm verdwijnen zolang de controller wordt gebruikt en komen terug als je het scherm aanraakt. Sommige schermen, zoals de vraag voor ouders, vragen nog steeds om een tik.</p>
    </div>
  </details>

  <details>
    <summary>Is er internet nodig?</summary>
    <div>
      <p>Nee. Het spel werkt volledig offline, in het vliegtuig of in de auto. Alleen voor het kopen of herstellen van het Hele avontuur is een verbinding met de App Store of Google Play nodig.</p>
    </div>
  </details>

  <details>
    <summary>Welke talen spreekt het spel?</summary>
    <div>
      <p>39 talen. Het spel start in de taal van je apparaat; om die te wijzigen, tik je op het tandwiel (Instellingen) en dan op de wereldbol.</p>
      <p class="langs">${h.langList}</p>
    </div>
  </details>

  <details>
    <summary>Op welke apparaten werkt het?</summary>
    <div>
      <ul>
        <li><strong>iPhone en iPad</strong> met iOS of iPadOS 17 of nieuwer.</li>
        <li><strong>Android</strong>-telefoons en -tablets met Android 10 of nieuwer en een 64-bitsprocessor.</li>
      </ul>
      <p>Het is een 3D-spel, dus op nieuwere apparaten loopt het soepeler. Het wordt liggend gespeeld.</p>
    </div>
  </details>

  <details>
    <summary>Is er reclame? Verzamelt het spel gegevens?</summary>
    <div>
      <p>Geen reclame, geen tracking, geen accounts en geen chat, en het spel verzamelt geen persoonsgegevens. De opgeslagen voortgang blijft op het apparaat. Lees het volledige <a href="${p.privacy}">privacybeleid</a>.</p>
    </div>
  </details>

  <details>
    <summary>Mijn kind zit vast. Wat nu?</summary>
    <div>
      <p>Duurt een puzzel te lang, dan komt er een blauw vogeltje aanvliegen dat de weg wijst, en een pijl op het scherm wijst altijd naar het volgende doel. Geen hartjes meer? Ook geen probleem: het spel gaat verder vanaf het laatste checkpoint.</p>
    </div>
  </details>

  <div class="links">
    <a class="btn btn-ghost" href="${p.game}">Over het spel</a>
    <a class="btn btn-ghost" href="${p.privacy}">Privacybeleid</a>
  </div>`,
};
