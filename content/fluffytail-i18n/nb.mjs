// Fluffytail legal pages in Norwegian Bokmål: translated from the English in ../fluffytail.mjs.
export default {
  updated: '17. desember 2026',
  t: {
    locale: 'nb_NO',
    language: 'Språk',
    game: 'Fluffytail: Ekorneventyr',
    skip: 'Hopp til innholdet', home: 'Moon Arc Works – startside',
    nav: { game: 'Spillet', privacy: 'Personvern', terms: 'Vilkår', support: 'Kundestøtte' },
    foot: { studio: 'Moon Arc Works', contact: 'Kontakt', label: 'Bunntekst' },
    pages: {
      privacy: {
        title: 'Personvernerklæring – Fluffytail: Ekorneventyr | Moon Arc Works',
        desc: 'Fluffytail: Ekorneventyr samler ikke inn personopplysninger: ingen reklame, ingen analyse, ingen sporing, ingen kontoer. Lagringene blir på enheten.',
      },
      terms: {
        title: 'Bruksvilkår – Fluffytail: Ekorneventyr | Moon Arc Works',
        desc: 'Bruksvilkår for foreldre: lisensen, engangskjøpet Hele eventyret, Familiedeling, refusjon via Apple eller Google og rettighetene dine som forbruker.',
      },
      support: {
        title: 'Kundestøtte – Fluffytail: Ekorneventyr | Moon Arc Works',
        desc: 'Hjelp for foreldre: gjenopprett Hele eventyret, Familiedeling, slett lagringen, språk og enhetskrav for Fluffytail: Ekorneventyr.',
      },
    },
  },

  privacy: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Ekorneventyr</p>
  <h1>Personvernerklæring</h1>
  <p class="updated">Sist oppdatert: <time datetime="${h.iso}">${h.updated}</time></p>

  <div class="box">
    <h2>Kort fortalt</h2>
    <ul>
      <li>Spillet samler <strong>ikke inn personopplysninger</strong> fra noen, heller ikke fra barn.</li>
      <li>Ingen reklame, ingen analyse, ingen sporing, ingen kontoer og ingen chat. Spillet fungerer uten nett og sender ingenting til oss eller til noen andre.</li>
      <li>Fremgang og innstillinger lagres bare på enheten din (og i din egen sikkerhetskopi i iCloud eller hos Google, hvis du bruker en), og du kan slette dem når som helst.</li>
      <li>Det eneste valgfrie kjøpet håndteres av Apple eller Google. Bare for dette kommuniserer spillet med App Store eller Google Play på enheten. Vi ser aldri noen betalingsopplysninger.</li>
    </ul>
  </div>

  <h2>Hvem vi er og hvordan du når oss</h2>
  <p><strong>Fluffytail: Ekorneventyr</strong> (på engelsk <span lang="en">Fluffytail: Squirrel Adventure</span>; «spillet») er utviklet og utgitt av <strong>Moon Arc Works</strong> («vi», «oss»). De eneste personopplysningene som noen gang når oss, er e-post du sender oss, og Moon Arc Works er ansvarlig for dem («behandlingsansvarlig» etter personvernforordningen (GDPR), «<span lang="tr">veri sorumlusu</span>» etter Tyrkias KVKK). Skriv til ${h.mail} om alt som gjelder personvern.</p>
  <p>Denne erklæringen gjelder spillet på iPhone, iPad og Android, og disse nettsidene.</p>

  <h2>Hva spillet samler inn</h2>
  <p><strong>Ingenting.</strong> Spillet samler ikke inn, lagrer ikke hos oss, bruker ikke, deler ikke og selger ikke personopplysninger. Særlig gjelder det at spillet:</p>
  <ul>
    <li>aldri spør om navn, alder, fødselsdato, e-postadresse, telefonnummer, bilde, stemme eller posisjon, og ikke har noe sted å skrive dem inn;</li>
    <li>ikke har kontoer, innlogging, chat, venneliste eller ledertavler, og ikke har noen måte å dele noe med andre spillere på;</li>
    <li>ikke viser reklame og ikke inneholder programvare (SDK-er) for reklame, analyse, krasjrapportering, sosiale medier eller sporing fra noen som helst;</li>
    <li>ikke leser annonse-ID-en (IDFA eller Androids annonse-ID) eller noen annen enhetsidentifikator;</li>
    <li>ikke sender noe til oss eller til noen andre, og ikke har noen servere hos oss å kommunisere med. Den eneste forbindelsen er til App Store eller Google Play på enheten, for kjøpet som er beskrevet nedenfor: når spillet starter, for å sjekke om Hele eventyret er kjøpt og vise prisen i din valuta, og når en voksen kjøper eller gjenoppretter det. Uten tilkobling fungerer spillet akkurat like godt.</li>
  </ul>

  <h2>Hva som blir på enheten din</h2>
  <p>For at barnet ditt skal kunne fortsette der det slapp, lagrer spillet noen få ting i sin egen private lagringsplass på enheten:</p>
  <ul>
    <li>fremgang for opptil tre barn (én lagringsplass hver): kapitler barnet har nådd, gylne eikenøtter, stjerner, kostymer og klistremerker;</li>
    <li>innstillinger: volum for musikk og lyd, vibrering, kontroller og språk;</li>
    <li>om Hele eventyret er låst opp;</li>
    <li>bilder tatt med spillets fotomodus. De blir i spillet; de legges ikke til i bildebiblioteket ditt.</li>
  </ul>
  <p>Ingenting av dette sendes til oss eller til noen andre, og ingenting av det identifiserer barnet ditt.</p>
  <ul>
    <li><strong>iPhone og iPad:</strong> Hvis du bruker iCloud-sikkerhetskopi eller tar sikkerhetskopi til en datamaskin, kan Apples sikkerhetskopi inneholde spillets lagringer <strong>og bildene fra fotomodus</strong> under din egen konto. Vi har ikke tilgang til den.</li>
    <li><strong>Android:</strong> Hvis sikkerhetskopiering er slått på, kan Googles sikkerhetskopi inneholde lagringene, innstillingene og om Hele eventyret er låst opp (aldri bildene) under din egen Google-konto. Heller ikke den har vi tilgang til.</li>
  </ul>

  <h2>Hvor lenge data lagres, og hvordan du sletter dem</h2>
  <p>Lagringene blir på enheten til du sletter dem. Vi oppbevarer ingenting om deg eller barnet ditt, fordi ingenting når oss fra spillet.</p>
  <ul>
    <li><strong>Begynne på nytt:</strong> Trykk på tannhjulet (Innstillinger) i hovedmenyen, deretter på søppelbøtten (Slett lagring), og svar på spørsmålet for voksne. Dette sletter fremgangen til barnet som spiller nå; de andre lagringene blir værende, og Hele eventyret forblir låst opp.</li>
    <li><strong>Slette alt:</strong> Slett spillet fra enheten. Da fjernes lagringene, innstillingene og eventuelle bilder fra fotomodus. Et kjøp går aldri tapt: Det følger Apple-ID-en eller Google-kontoen din og kan gjenopprettes (se <a href="${p.support}">Kundestøtte</a>).</li>
  </ul>
  <p>Siden spillet ikke samler inn personopplysninger, finnes det ikke noe samtykke å gi eller trekke tilbake. Hvis du noen gang har sendt oss e-post, kan du når som helst be oss slette disse meldingene (se nedenfor).</p>

  <h2>Kjøp</h2>
  <p>De to første kapitlene kan spilles uten kjøp. Ett valgfritt engangskjøp, Hele eventyret, låser opp resten. Før det kjøpes eller gjenopprettes, kommer det først et spørsmål for voksne.</p>
  <ul>
    <li>Kjøpet gjøres gjennom Apples App Store eller Google Play. Apple eller Google håndterer betalingen etter sine egne personvernerklæringer (<a href="https://www.apple.com/legal/privacy/">Apple</a>, <a href="https://policies.google.com/privacy?hl=no">Google</a>).</li>
    <li>Til dette inneholder spillet Apples og Googles kjøpskomponenter, via et programtillegg med åpen kildekode. De kommuniserer bare med butikken: når spillet starter (for å sjekke kjøpet og hente prisen) og ved kjøp eller gjenoppretting.</li>
    <li><strong>Android:</strong> Googles kjøpsbibliotek (Google Play Billing) ber selv om tillatelse til internettilgang. Google kan motta teknisk diagnostikk om hvordan biblioteket kjører, etter Googles egen personvernerklæring. Dette går til Google, aldri til oss.</li>
    <li>Vi ser aldri navnet ditt, kontoen din, kortet ditt eller andre betalingsopplysninger. Spillet får bare vite fra butikken på enheten om Hele eventyret er kjøpt, og hva det koster. Apple og Google sender oss salgsrapporter som ikke identifiserer deg.</li>
  </ul>

  <h2>Tredjeparter</h2>
  <p>Vi deler, selger og leier ikke ut data, og ingen data om deg eller barnet ditt går fra spillet til oss eller til noen annen tredjepart. Spillet er laget med spillmotoren Godot, som har åpen kildekode og ikke sender noe. Skulle dette noen gang endre seg, måtte enhver samarbeidspartner beskytte data minst like godt som denne erklæringen og Apples og Googles regler for barneapper krever, og vi ville først oppdatere denne erklæringen og personvernopplysningene i butikkene.</p>
  <p>Hvis du har slått på deling med apputviklere i enhetens innstillinger, kan Apple eller Google vise oss anonyme krasj- og ytelsesrapporter (for eksempel enhetsmodell, systemversjon og hvor spillet stoppet). Apple og Google samler inn disse etter sine egne regler; de identifiserer ikke deg eller barnet ditt, og vi bruker dem bare til å rette feil. Du kan slå dette av når som helst: på iPhone og iPad under Innstillinger › Personvern og sikkerhet › Analyse og forbedringer, og på Android i enhetens innstillinger for bruk og diagnostikk.</p>

  <h2>Barns personvern</h2>
  <p>Fluffytail er laget for barn mellom 6 og 8 år og er beregnet på App Stores Barn-kategori og Google Plays familieprogram. Vi følger den amerikanske loven om barns personvern på nett (COPPA), reglene i EUs og Storbritannias GDPR om barns personopplysninger, og lignende lover som Tyrkias KVKK. Fordi spillet ikke samler inn personopplysninger, trenger det aldri å be et barn eller en forelder om personopplysninger eller samtykke.</p>
  <p>Et barn kan ikke skrive inn personopplysninger, dele bilder, snakke med andre spillere eller forlate spillet ved å trykke på en lenke. Kjøp, gjenoppretting av kjøp, sletting av lagringen og alt som fører ut av spillet (også denne erklæringen og butikkens vurderingsside) ligger bak et spørsmål ment for voksne.</p>

  <h2>Hvis du skriver til oss</h2>
  <p><strong>Hva:</strong> e-postadressen din og det du skriver.<br><strong>Hvorfor og rettslig grunnlag:</strong> for å svare deg (GDPR art. 6 nr. 1 bokstav b og f, KVKK art. 5(2)(c) og (f)).</p>
  <p>Vi bruker dette bare til å svare deg; vi legger deg aldri til på en e-postliste og deler aldri meldingen din. E-posten vår når oss via leverandørene våre: Cloudflare, Inc. (USA), som videresender e-post sendt til adressen vår, og Google (USA, Irland), som drifter postkassen, hver etter sin egen personvernerklæring. Det betyr at e-posten din overføres ut av Tyrkia og EØS, til USA. Fra Tyrkia er overføringen nødvendig for å svare på henvendelsen din (KVKK art. 9(6)(b)). Fra EØS og Storbritannia bygger den på beslutningen om tilstrekkelig beskyttelsesnivå for rammeverket for personvern mellom EU og USA (EU-U.S. Data Privacy Framework) eller på EUs standard personvernbestemmelser.</p>
  <p>Vi sletter samtaler med kundestøtten når de ikke lenger trengs, senest 12 måneder etter siste melding, og tidligere hvis du ber om det. <strong>Barn: be en voksen om å skrive til oss for deg.</strong></p>

  <h2>Dine rettigheter</h2>
  <p>Avhengig av hvor du bor (for eksempel etter GDPR, UK GDPR, KVKK, COPPA eller delstatslover i USA), kan du eller barnets forelder eller verge spørre om vi behandler personopplysninger om deg, hvorfor og hvem som mottar dem; få dem rettet eller slettet eller behandlingen begrenset; protestere mot bruken; be om en kopi; og kreve erstatning hvis ulovlig behandling har påført deg skade.</p>
  <p>For spillet er svaret enkelt: Vi har ingen. For e-post du har sendt oss, skriv til ${h.mail}, så svarer vi <strong>innen 30 dager</strong>, kostnadsfritt.</p>
  <p><strong>Klager:</strong></p>
  <ul>
    <li>I EØS: til personvernmyndigheten der du bor eller arbeider (<a href="https://www.edpb.europa.eu/about-edpb/about-edpb/members_en">liste</a>).</li>
    <li>I Storbritannia: til <a href="https://ico.org.uk">ICO</a>.</li>
    <li>I USA: til Federal Trade Commission (FTC) eller justisministeren (attorney general) i delstaten din.</li>
    <li>I Tyrkia: Du må først henvende deg til oss (KVKK art. 13). Hvis vi avslår, hvis du synes svaret vårt er utilstrekkelig, eller hvis vi ikke svarer innen 30 dager, kan du klage til <a href="https://www.kvkk.gov.tr">Rådet for vern av personopplysninger</a> innen 30 dager etter at du fikk kjennskap til svaret vårt, og i alle tilfeller innen 60 dager etter henvendelsen (KVKK art. 14).</li>
  </ul>

  <h2>Sikkerhet</h2>
  <p>Lagringene ligger i spillets private lagringsplass, som operativsystemet skjermer mot andre apper. Betalinger går gjennom Apples og Googles egne sikre systemer, og e-posten vår sendes over krypterte forbindelser.</p>

  <h2>Disse nettsidene</h2>
  <p>moonarcworks.com bruker ingen informasjonskapsler, ingen analyse og ingen sporing. Nettstedet ligger på GitHub Pages (GitHub, Inc., USA) og leveres via Cloudflare; som alle webservere kan de føre kortvarige tekniske logger, for eksempel IP-adresser, for å holde nettstedet sikkert og i drift. Sidene våre husker noen få valg, for eksempel språket du har valgt, i din egen nettleser; det forlater aldri enheten din.</p>

  <h2>Endringer i denne erklæringen</h2>
  <p>Hvis vi endrer denne erklæringen, oppdaterer vi denne siden og datoen øverst. Hvis vi noen gang ville at spillet skulle samle inn data, ville vi endre denne erklæringen og personvernopplysningene i butikkene før den oppdateringen nådde deg, og be om verifiserbart samtykke fra en forelder der loven krever det.</p>

  <h2>Kontakt</h2>
  <p>Moon Arc Works<br>${h.mail}</p>`,

  terms: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Ekorneventyr</p>
  <h1>Bruksvilkår</h1>
  <p class="updated">Sist oppdatert: <time datetime="${h.iso}">${h.updated}</time></p>
  <p class="lead">Disse vilkårene er for foreldre og foresatte.</p>

  <h2>Hvem som tilbyr spillet</h2>
  <p><strong>Fluffytail: Ekorneventyr</strong> («spillet») er utviklet og utgitt av <strong>Moon Arc Works</strong> («vi», «oss»). Har du spørsmål: ${h.mail}.</p>
  <p>Ved å laste ned spillet eller la barnet ditt spille det godtar du disse vilkårene. Hvis du lastet ned spillet fra App Store, gjelder også Apples <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">standard lisensavtale for sluttbrukere</a>, og disse vilkårene kommer i tillegg til den. <a href="${p.privacy}">Personvernerklæringen</a> forklarer at spillet ikke samler inn personopplysninger.</p>

  <h2>Lisens til bruk</h2>
  <p>Vi gir deg en personlig, ikke-overførbar, ikke-eksklusiv lisens til at familien din kan spille spillet på enhetene dine til personlige, ikke-kommersielle formål. Spillets kode, figurer, illustrasjoner, musikk og tekst tilhører oss. Du må ikke kopiere, endre, foreta omvendt utvikling av eller videreselge det, unntatt der loven uttrykkelig tillater det. Komponenter med åpen kildekode og skrifttyper i spillet har sine egne lisenser, som er listet opp på spillets side Innstillinger › Lisenser.</p>

  <h2>De første kapitlene og Hele eventyret</h2>
  <ul>
    <li>De to første kapitlene kan spilles uten kjøp. Det er ingen reklame og ikke noe abonnement.</li>
    <li><strong>Hele eventyret</strong> er et valgfritt engangskjøp som låser opp de resterende kapitlene. Prisen vises i butikken i din valuta før du kjøper. Betalingen belastes Apple- eller Google-kontoen din når du bekrefter kjøpet.</li>
    <li>Kjøp og gjenoppretting ligger bak et spørsmål ment for voksne. Du kan også slå på Apples Be om å kjøpe eller godkjenninger i Google Family Link.</li>
    <li>Kjøpet følger Apple-ID-en eller Google-kontoen din og kan gjenopprettes på en ny enhet. På iPhone og iPad kan det deles med familien din gjennom Apples Familiedeling.</li>
    <li>Kjøp gjøres hos Apple eller Google. <strong>Krav om refusjon og bruk av angreretten</strong> går gjennom dem, etter deres regler og loven: <a href="https://reportaproblem.apple.com/">Apple</a>, <a href="https://support.google.com/googleplay/answer/2479637?hl=no">Google Play</a>. Hvis noe går galt, skriv til oss, så hjelper vi.</li>
  </ul>

  <h2>Oppdateringer og tilgjengelighet</h2>
  <p>Vi jobber for at spillet skal fungere godt, men vi kan ikke love at det er feilfritt. Oppdateringer kan legge til eller endre innhold. Innhold i Hele eventyret som du har kjøpt, tar vi ikke tilbake. Spillet fungerer uten nett; bare kjøp og gjenoppretting krever tilkobling til butikken.</p>

  <h2>Ansvar</h2>
  <p>I den grad loven tillater det, leveres spillet «som det er». I den grad loven tillater det, er vi ikke ansvarlige for indirekte tap som følge av bruk av spillet. Denne begrensningen gjelder ikke skade vi volder med vilje eller ved grov uaktsomhet, skade på liv eller helse, eller annet ansvar som loven ikke tillater oss å begrense. Følg med på skjermtiden og på omgivelsene til barnet ditt mens det spiller.</p>

  <h2>Dine forbrukerrettigheter</h2>
  <p><strong>Ingenting i disse vilkårene fjerner eller begrenser rettighetene du har som forbruker etter loven.</strong></p>

  <h2>Lovvalg</h2>
  <p>Disse vilkårene er underlagt lovene i Republikken Tyrkia. Hvis du er forbruker, gjelder fortsatt de ufravikelige forbrukervernreglene i landet der du bor, og du kan gå til domstolene i ditt eget land. I Tyrkia kan du også henvende deg til forbrukernemnder og forbrukerdomstoler. Hvis noe går galt, skriv gjerne til oss først; de fleste problemer løses raskt på den måten.</p>

  <h2>Endringer i disse vilkårene</h2>
  <p>Vi kan oppdatere disse vilkårene. Datoen øverst viser den nyeste versjonen. Hvis du fortsetter å bruke spillet etter en endring, godtar du den nye versjonen.</p>

  <h2>Kontakt</h2>
  <p>Moon Arc Works<br>${h.mail}</p>`,

  support: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Ekorneventyr</p>
  <h1>Kundestøtte</h1>
  <p class="lead">Trenger du hjelp? Skriv til oss; vi leser hver melding og svarer vanligvis i løpet av noen få dager.</p>
  <div class="actions"><a class="btn btn-gold" href="mailto:${h.MAIL}?subject=Fluffytail">${h.MAIL}</a></div>
  <p class="muted">Det hjelper om du forteller oss hvilken enhet du har (for eksempel iPhone 13 eller Galaxy Tab A8), hvilken systemversjon den har, og hva som skjedde. Ikke send personopplysninger vi ikke trenger. Barn: be en voksen om å skrive for deg.</p>

  <h2>Spørsmål fra foreldre</h2>

  <details>
    <summary>Hvordan gjenoppretter jeg Hele eventyret?</summary>
    <div>
      <p>Spillet sjekker butikken når det starter, så på en ny enhet eller etter at spillet er installert på nytt, kommer Hele eventyret vanligvis tilbake av seg selv. Hvis ikke:</p>
      <ol>
        <li>Sørg for at enheten er logget på med den samme Apple-ID-en eller Google-kontoen som kjøpte det, og at den er koblet til internett.</li>
        <li>Åpne spillet, trykk på tannhjulet i hovedmenyen (Innstillinger) og deretter på den runde pilen (Gjenopprett kjøp).</li>
        <li>Svar på spørsmålet for voksne.</li>
      </ol>
      <p>Fortsatt låst? Skriv til oss med datoen på kvitteringen fra butikken (ingen kortopplysninger, takk).</p>
    </div>
  </details>

  <details>
    <summary>Kan hele familien bruke ett kjøp?</summary>
    <div>
      <p><strong>iPhone og iPad:</strong> Ja. Hele eventyret støtter Apples Familiedeling, så familiemedlemmer i familiedelingsgruppen din kan gjenopprette det på sine egne enheter med sin egen Apple-ID, så lenge kjøpsdeling er slått på.</p>
      <p><strong>Android:</strong> Google Play deler ikke kjøp i apper gjennom Familiebibliotek. Kjøpet fungerer på alle Android-enheter som er logget på med Google-kontoen som kjøpte det.</p>
    </div>
  </details>

  <details>
    <summary>Hva inneholder Hele eventyret? Er det et abonnement?</summary>
    <div>
      <p>De to første kapitlene kan spilles uten kjøp. Ett enkelt engangskjøp låser opp Hele eventyret: kapittel 3 til 16, med Vinterland, øya, byen og Månen. Det er ikke noe abonnement og ingenting annet å kjøpe. Prisen vises i butikken i din valuta, og betalingen belastes Apple- eller Google-kontoen din.</p>
    </div>
  </details>

  <details>
    <summary>Hvordan hindrer jeg at barnet mitt kjøper noe ved et uhell?</summary>
    <div>
      <p>Hvert kjøp og hver gjenoppretting stiller først et spørsmål for voksne (et gangestykke). Du kan også slå på Be om å kjøpe (Apples Familiedeling) eller kjøpsgodkjenninger i Google Family Link, eller kreve passord for kjøp i innstillingene for App Store eller Google Play.</p>
    </div>
  </details>

  <details>
    <summary>Hvordan får jeg pengene tilbake?</summary>
    <div>
      <p>Betalingen går til Apple eller Google, så det er de som behandler refusjoner: på iPhone og iPad på <a href="https://reportaproblem.apple.com/">reportaproblem.apple.com</a>, på Android fra bestillingsloggen i Google Play (<a href="https://support.google.com/googleplay/answer/2479637?hl=no">Googles hjelp for refusjon</a>). Vi kan ikke refundere kjøp selv, men vi hjelper gjerne hvis noe gikk galt.</p>
    </div>
  </details>

  <details>
    <summary>Hvordan sletter jeg lagringen og begynner på nytt?</summary>
    <div>
      <p>Trykk på tannhjulet (Innstillinger) i hovedmenyen, deretter på søppelbøtten (Slett lagring), og svar på spørsmålet for voksne. Bare lagringen til barnet som spiller nå, slettes, og spillet til det barnet starter fra begynnelsen. De andre lagringene og Hele eventyret blir værende. Hvis du sletter spillet fra enheten, fjernes alt det har lagret.</p>
    </div>
  </details>

  <details>
    <summary>Kan søsken ha hvert sitt spill?</summary>
    <div>
      <p>Ja. Det er tre lagringsplasser, én for hvert barn, vist som tre ansikter. Trykk på ansiktet øverst til venstre i hovedmenyen, og velg hvem som spiller. Hvert barn har sin egen fremgang og sine egne stjerner; Hele eventyret, innstillingene og bildene deles av familien.</p>
    </div>
  </details>

  <details>
    <summary>Kan vi spille med håndkontroll?</summary>
    <div>
      <p>Ja. Koble til en håndkontroll og spill: venstre spak for å løpe, A for å hoppe, X for å snurre halen, høyre spak for å snu kameraet og Start for pause. Knappene på skjermen skjules mens håndkontrollen er i bruk, og kommer tilbake når du berører skjermen. Noen skjermbilder, som spørsmålet for voksne, krever fortsatt et trykk.</p>
    </div>
  </details>

  <details>
    <summary>Trenger spillet internett?</summary>
    <div>
      <p>Nei. Spillet fungerer helt uten nett, på flyet eller i bilen. Bare kjøp eller gjenoppretting av Hele eventyret krever tilkobling til App Store eller Google Play.</p>
    </div>
  </details>

  <details>
    <summary>Hvilke språk snakker spillet?</summary>
    <div>
      <p>39 språk. Spillet starter på enhetens språk; for å bytte, trykk på tannhjulet (Innstillinger) og deretter på globusen.</p>
      <p class="langs">${h.langList}</p>
    </div>
  </details>

  <details>
    <summary>Hvilke enheter fungerer spillet på?</summary>
    <div>
      <ul>
        <li><strong>iPhone og iPad</strong> med iOS eller iPadOS 17 eller nyere.</li>
        <li><strong>Android</strong>-mobiler og -nettbrett med Android 10 eller nyere og 64-bits prosessor.</li>
      </ul>
      <p>Det er et 3D-spill, så nyere enheter kjører det jevnere. Det spilles i liggende format.</p>
    </div>
  </details>

  <details>
    <summary>Er det reklame? Samler spillet inn data?</summary>
    <div>
      <p>Ingen reklame, ingen sporing, ingen kontoer og ingen chat, og spillet samler ikke inn personopplysninger. Lagringene blir på enheten. Les hele <a href="${p.privacy}">personvernerklæringen</a>.</p>
    </div>
  </details>

  <details>
    <summary>Barnet mitt står fast. Hva nå?</summary>
    <div>
      <p>Hvis en oppgave tar for lang tid, kommer en liten blåfugl flygende for å vise veien, og en pil på skjermen peker alltid mot neste mål. Det går også fint å gå tom for hjerter: Spillet fortsetter fra siste sjekkpunkt.</p>
    </div>
  </details>

  <div class="links">
    <a class="btn btn-ghost" href="${p.game}">Om spillet</a>
    <a class="btn btn-ghost" href="${p.privacy}">Personvernerklæring</a>
  </div>`,
};
