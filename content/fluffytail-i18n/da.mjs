// Fluffytail legal pages in Danish: translated from the English in ../fluffytail.mjs.
export default {
  updated: '17. december 2026',
  t: {
    locale: 'da_DK',
    language: 'Sprog',
    game: 'Fluffytail: Egern-eventyr',
    skip: 'Spring til indholdet', home: 'Moon Arc Works forside',
    nav: { game: 'Spillet', privacy: 'Privatliv', terms: 'Vilkår', support: 'Support' },
    foot: { studio: 'Moon Arc Works', contact: 'Kontakt', label: 'Sidefod' },
    pages: {
      privacy: {
        title: 'Privatlivspolitik – Fluffytail: Egern-eventyr | Moon Arc Works',
        desc: 'Fluffytail: Egern-eventyr indsamler ingen personoplysninger: ingen reklamer, ingen analyse, ingen sporing, ingen konti. Gemte spil bliver på enheden.',
      },
      terms: {
        title: 'Brugsvilkår – Fluffytail: Egern-eventyr | Moon Arc Works',
        desc: 'Brugsvilkår for forældre: licensen, engangskøbet Hele eventyret, Familiedeling, refusion gennem Apple eller Google og dine rettigheder som forbruger.',
      },
      support: {
        title: 'Support – Fluffytail: Egern-eventyr | Moon Arc Works',
        desc: 'Hjælp til forældre: gendan Hele eventyret, Familiedeling, slet det gemte spil, sprog og krav til enheden for Fluffytail: Egern-eventyr.',
      },
    },
  },

  privacy: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Egern-eventyr</p>
  <h1>Privatlivspolitik</h1>
  <p class="updated">Senest opdateret: <time datetime="${h.iso}">${h.updated}</time></p>

  <div class="box">
    <h2>Kort fortalt</h2>
    <ul>
      <li>Spillet indsamler <strong>ingen personoplysninger</strong> fra nogen, heller ikke fra børn.</li>
      <li>Ingen reklamer, ingen analyse, ingen sporing, ingen konti og ingen chat. Spillet kan spilles offline og sender intet til os eller til andre.</li>
      <li>Fremskridt og indstillinger gemmes kun på din enhed (og i din egen sikkerhedskopi i iCloud eller hos Google, hvis du bruger en), og du kan til enhver tid slette dem.</li>
      <li>Det ene, frivillige køb håndteres af Apple eller Google. Kun til det taler spillet med App Store eller Google Play på enheden. Vi ser aldrig nogen betalingsoplysninger.</li>
    </ul>
  </div>

  <h2>Hvem vi er, og hvordan du kontakter os</h2>
  <p><strong>Fluffytail: Egern-eventyr</strong> (på engelsk <span lang="en">Fluffytail: Squirrel Adventure</span>; »spillet«) udvikles og udgives af <strong>Moon Arc Works</strong> (»vi«, »os«). De eneste personoplysninger, der nogensinde når os, er e-mails, som du sender til os, og Moon Arc Works er ansvarlig for dem (»dataansvarlig« efter GDPR, »<span lang="tr">veri sorumlusu</span>« efter Tyrkiets KVKK). Skriv til ${h.mail}, hvis du har spørgsmål om privatliv.</p>
  <p>Denne politik dækker spillet på iPhone, iPad og Android og disse websider.</p>

  <h2>Hvad spillet indsamler</h2>
  <p><strong>Ingenting.</strong> Spillet indsamler, gemmer hos os, bruger, deler og sælger ingen personoplysninger. Især gælder det, at spillet:</p>
  <ul>
    <li>aldrig spørger om navn, alder, fødselsdag, e-mailadresse, telefonnummer, foto, stemme eller placering, og at der ikke er noget sted at skrive den slags;</li>
    <li>ikke har konti, login, chat, venneliste eller ranglister og ingen mulighed for at dele noget med andre spillere;</li>
    <li>ikke viser reklamer og ikke indeholder software (SDK’er) til reklamer, analyse, nedbrudsrapporter, sociale medier eller sporing, uanset fra hvem;</li>
    <li>ikke læser annonce-id’et (IDFA eller Androids annonce-id) eller noget andet enheds-id;</li>
    <li>ikke sender noget til os eller til andre, og at der ikke er nogen servere hos os, som det kunne tale med. Dets eneste forbindelse er til App Store eller Google Play på enheden, til det køb, der er beskrevet nedenfor: når spillet starter, for at tjekke, om Hele eventyret er købt, og vise prisen i din valuta, og når en voksen køber eller gendanner det. Uden forbindelse kan spillet spilles på samme måde.</li>
  </ul>

  <h2>Hvad der bliver på din enhed</h2>
  <p>For at dit barn kan fortsætte, hvor det slap, gemmer spillet nogle få ting i sit eget private lagerområde på enheden:</p>
  <ul>
    <li>fremskridt for op til tre børn (ét gemt spil til hver): nåede kapitler, gyldne agern, stjerner, kostumer og klistermærker;</li>
    <li>indstillinger: lydstyrke for musik og lyd, vibration, styring og sprog;</li>
    <li>om Hele eventyret er låst op;</li>
    <li>billeder taget med spillets fototilstand. De bliver i spillet; de føjes ikke til dit fotobibliotek.</li>
  </ul>
  <p>Intet af dette sendes til os eller til andre, og intet af det viser, hvem dit barn er.</p>
  <ul>
    <li><strong>iPhone og iPad:</strong> Hvis du bruger iCloud-sikkerhedskopi eller tager sikkerhedskopi til en computer, kan Apples sikkerhedskopi indeholde spillets gemte spil <strong>og billederne fra fototilstanden</strong> under din egen konto. Vi har ikke adgang til den.</li>
    <li><strong>Android:</strong> Hvis sikkerhedskopiering er slået til, kan Googles sikkerhedskopi indeholde de gemte spil, indstillingerne og om Hele eventyret er låst op (aldrig billederne) under din egen Google-konto. Den har vi heller ikke adgang til.</li>
  </ul>

  <h2>Hvor længe data opbevares, og hvordan du sletter dem</h2>
  <p>Gemte spil bliver på enheden, indtil du sletter dem. Vi opbevarer intet om dig eller dit barn, fordi intet når os fra spillet.</p>
  <ul>
    <li><strong>Start forfra:</strong> Tryk på tandhjulet (Indstillinger) i hovedmenuen, derefter på skraldespanden (Slet gemt spil), og svar på spørgsmålet til voksne. Det sletter fremskridtet for det barn, der spiller nu; de andre gemte spil bliver, og Hele eventyret forbliver låst op.</li>
    <li><strong>Slet alt:</strong> Slet spillet fra enheden. Det fjerner de gemte spil, indstillingerne og alle billeder fra fototilstanden. Et køb går aldrig tabt: Det bliver på dit Apple-id eller din Google-konto og kan gendannes (se <a href="${p.support}">Support</a>).</li>
  </ul>
  <p>Da spillet ikke indsamler personoplysninger, er der intet samtykke at give eller trække tilbage. Hvis du nogensinde har skrevet til os, kan du til enhver tid bede os slette disse beskeder (se nedenfor).</p>

  <h2>Køb</h2>
  <p>De første to kapitler kan spilles uden køb. Ét frivilligt engangskøb, Hele eventyret, låser op for resten. Før du køber eller gendanner, kommer der først et spørgsmål til voksne.</p>
  <ul>
    <li>Købet foretages gennem Apples App Store eller Google Play. Apple eller Google håndterer betalingen efter deres egne privatlivspolitikker (<a href="https://www.apple.com/legal/privacy/">Apple</a>, <a href="https://policies.google.com/privacy?hl=da">Google</a>).</li>
    <li>Til det indeholder spillet Apples og Googles købskomponenter via et plugin med åben kildekode. De taler kun med butikken: når spillet starter (for at tjekke købet og hente prisen), og ved køb eller gendannelse.</li>
    <li><strong>Android:</strong> Googles købsbibliotek (Google Play Billing) beder selv om tilladelse til internettet. Google kan modtage tekniske diagnosticeringsdata om, hvordan biblioteket kører, efter Googles egen privatlivspolitik. De går til Google, aldrig til os.</li>
    <li>Vi ser aldrig dit navn, din konto, dit kort eller andre betalingsoplysninger. Spillet får kun at vide af butikken på enheden, om Hele eventyret er købt, og hvad det koster. Apple og Google sender os salgsrapporter, der ikke viser, hvem du er.</li>
  </ul>

  <h2>Tredjeparter</h2>
  <p>Vi deler, sælger og udlejer ingen data, og ingen data om dig eller dit barn går fra spillet til os eller til nogen anden tredjepart. Spillet er bygget med spilmotoren Godot, som har åben kildekode og ikke sender noget. Hvis det nogensinde ændrer sig, skal enhver partner beskytte data mindst lige så godt, som denne politik og Apples og Googles regler for børneapps kræver, og vi vil først opdatere denne politik og privatlivsoplysningerne i butikkerne.</p>
  <p>Hvis du har slået deling med appudviklere til i enhedens indstillinger, kan Apple eller Google vise os anonyme nedbruds- og ydeevnerapporter (for eksempel enhedsmodel, systemversion og hvor spillet stoppede). Apple og Google indsamler dem efter deres egne politikker; de viser ikke, hvem du eller dit barn er, og vi bruger dem kun til at rette fejl. Du kan til enhver tid slå det fra: på iPhone og iPad under Indstillinger › Anonymitet &amp; sikkerhed › Analyse &amp; forbedringer, og på Android i enhedens indstillinger for brug og diagnosticering.</p>

  <h2>Børns privatliv</h2>
  <p>Fluffytail er lavet til børn på 6 til 8 år og er beregnet til kategorien Børn i App Store og Google Plays familieprogram. Vi følger den amerikanske lov om beskyttelse af børns privatliv på nettet (<span lang="en">Children’s Online Privacy Protection Act</span>, COPPA), EU’s og Storbritanniens GDPR-regler for børns data og lignende love som Tyrkiets KVKK. Da spillet ikke indsamler personoplysninger, behøver det aldrig at bede et barn eller en forælder om personoplysninger eller samtykke.</p>
  <p>Et barn kan ikke skrive personoplysninger ind, dele billeder, tale med andre spillere eller forlade spillet ved at trykke på et link. Køb, gendannelse af køb, sletning af det gemte spil og alt, hvad der fører ud af spillet (også denne politik og bedømmelsessiden i butikken), ligger bag et spørgsmål, der er beregnet til voksne.</p>

  <h2>Hvis du skriver til os</h2>
  <p><strong>Hvad:</strong> din e-mailadresse og det, du skriver.<br><strong>Hvorfor og retsgrundlag:</strong> for at svare dig (artikel 6, stk. 1, litra b og f, i GDPR, artikel 5, stk. 2, litra c og f, i KVKK).</p>
  <p>Vi bruger oplysningerne kun til at svare dig; vi sætter dig aldrig på en mailingliste og deler ikke din besked. Vores e-mail når os gennem vores udbydere: Cloudflare, Inc. (USA), som videresender e-mail til vores adresse, og Google (USA, Irland), som hoster postkassen, hver efter sin egen privatlivspolitik. Det betyder, at din e-mail overføres uden for Tyrkiet og EØS, til USA. Fra Tyrkiet er overførslen nødvendig for at besvare din henvendelse (artikel 9, stk. 6, litra b, i KVKK). Fra EØS og Storbritannien bygger den på afgørelsen om tilstrækkeligt beskyttelsesniveau for databeskyttelsesrammen mellem EU og USA (<span lang="en">Data Privacy Framework</span>) eller på EU’s standardkontraktbestemmelser.</p>
  <p>Vi sletter supportsamtaler, når der ikke længere er brug for dem, senest 12 måneder efter den sidste besked, og tidligere, hvis du beder om det. <strong>Børn: Bed en voksen om at skrive til os for dig.</strong></p>

  <h2>Dine rettigheder</h2>
  <p>Afhængigt af hvor du bor (for eksempel efter GDPR, britisk GDPR, KVKK, COPPA eller delstatslove i USA), kan du, eller for et barn dets forælder eller værge, spørge, om vi behandler personoplysninger om dig, hvorfor og hvem der modtager dem; få dem rettet eller slettet eller behandlingen begrænset; gøre indsigelse mod brugen af dem; bede om en kopi; og kræve erstatning, hvis ulovlig behandling har påført dig skade.</p>
  <p>For spillet er svaret enkelt: Vi har ingen. For e-mails, du har sendt os, skriv til ${h.mail}, så svarer vi <strong>inden for 30 dage</strong> og gratis.</p>
  <p><strong>Klager:</strong></p>
  <ul>
    <li>I EØS: til databeskyttelsesmyndigheden, hvor du bor eller arbejder (<a href="https://www.edpb.europa.eu/about-edpb/about-edpb/members_en">liste</a>).</li>
    <li>I Storbritannien: til <a href="https://ico.org.uk">ICO</a>.</li>
    <li>I USA: til Federal Trade Commission (FTC) eller din delstats justitsminister (attorney general).</li>
    <li>I Tyrkiet: Du skal først henvende dig til os (artikel 13 i KVKK). Hvis vi afviser, hvis du finder vores svar utilstrækkeligt, eller hvis vi ikke svarer inden for 30 dage, kan du klage til <a href="https://www.kvkk.gov.tr">Rådet for beskyttelse af personoplysninger</a> inden for 30 dage efter, at du har fået vores svar, og under alle omstændigheder inden for 60 dage efter din henvendelse (artikel 14 i KVKK).</li>
  </ul>

  <h2>Sikkerhed</h2>
  <p>Gemte spil opbevares i spillets private lagerområde, som styresystemet beskytter mod andre apps. Betalinger går gennem Apples og Googles egne sikre systemer, og vores e-mail sendes over krypterede forbindelser.</p>

  <h2>Disse websider</h2>
  <p>moonarcworks.com bruger ingen cookies, ingen analyse og ingen sporingsværktøjer. Siden hostes på GitHub Pages (GitHub, Inc., USA) og leveres via Cloudflare; som enhver webserver kan de gemme kortvarige tekniske logfiler, såsom IP-adresser, for at holde siden sikker og kørende. Vores sider husker nogle få valg, såsom det sprog, du har valgt, i din egen browser; det forlader aldrig din enhed.</p>

  <h2>Ændringer i denne politik</h2>
  <p>Hvis vi ændrer denne politik, opdaterer vi denne side og datoen øverst. Hvis vi nogensinde ville have spillet til at indsamle data, ville vi ændre denne politik og privatlivsoplysningerne i butikkerne, før den opdatering nåede dig, og bede om en forælders verificerbare samtykke overalt, hvor loven kræver det.</p>

  <h2>Kontakt</h2>
  <p>Moon Arc Works<br>${h.mail}</p>`,

  terms: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Egern-eventyr</p>
  <h1>Brugsvilkår</h1>
  <p class="updated">Senest opdateret: <time datetime="${h.iso}">${h.updated}</time></p>
  <p class="lead">Disse vilkår er til forældre og værger.</p>

  <h2>Hvem der udbyder spillet</h2>
  <p><strong>Fluffytail: Egern-eventyr</strong> (»spillet«) udvikles og udgives af <strong>Moon Arc Works</strong> (»vi«, »os«). Har du spørgsmål: ${h.mail}.</p>
  <p>Ved at downloade spillet eller lade dit barn spille det accepterer du disse vilkår. Hvis du har downloadet spillet fra App Store, gælder Apples <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">standardlicensaftale for slutbrugere</a> også, og disse vilkår supplerer den. <a href="${p.privacy}">Privatlivspolitikken</a> forklarer, at spillet ikke indsamler personoplysninger.</p>

  <h2>Licens til brug</h2>
  <p>Vi giver dig en personlig, ikke-overdragelig, ikke-eksklusiv licens, så din familie kan spille spillet på dine enheder til personlige, ikke-kommercielle formål. Spillets kode, figurer, grafik, musik og tekster tilhører os. Du må ikke kopiere, ændre, dekompilere (reverse engineering) eller videresælge det, undtagen hvor loven udtrykkeligt tillader det. Komponenter med åben kildekode og skrifttyper i spillet er omfattet af deres egne licenser, som er listet i spillet under Indstillinger › Licenser.</p>

  <h2>De første kapitler og Hele eventyret</h2>
  <ul>
    <li>De første to kapitler kan spilles uden køb. Der er ingen reklamer og intet abonnement.</li>
    <li><strong>Hele eventyret</strong> er et frivilligt engangskøb, der låser op for de resterende kapitler. Prisen vises i butikken i din valuta, før du køber. Betalingen trækkes på din Apple- eller Google-konto, når du bekræfter købet.</li>
    <li>Køb og gendannelse ligger bag et spørgsmål, der er beregnet til voksne. Du kan også slå Apples Bed om køb eller godkendelser i Google Family Link til.</li>
    <li>Købet bliver på dit Apple-id eller din Google-konto og kan gendannes på en ny enhed. På iPhone og iPad kan det deles med din familie via Apples Familiedeling.</li>
    <li>Køb foretages hos Apple eller Google. <strong>Anmodninger om refusion og fortrydelse</strong> går gennem dem, efter deres regler og loven: <a href="https://reportaproblem.apple.com/">Apple</a>, <a href="https://support.google.com/googleplay/answer/2479637?hl=da">Google Play</a>. Hvis noget går galt, så skriv til os, så hjælper vi.</li>
  </ul>

  <h2>Opdateringer og tilgængelighed</h2>
  <p>Vi arbejder for, at spillet kører godt, men vi kan ikke love, at det er fejlfrit. Opdateringer kan tilføje eller ændre indhold. Har du købt Hele eventyret, tager vi ikke indholdet tilbage. Spillet kan spilles offline; kun køb og gendannelse kræver forbindelse til butikken.</p>

  <h2>Ansvar</h2>
  <p>I det omfang loven tillader det, leveres spillet »som beset«. I det omfang loven tillader det, er vi ikke ansvarlige for indirekte tab som følge af brugen af spillet. Denne begrænsning gælder ikke for skade, som vi forvolder forsætligt eller ved grov uagtsomhed, for skade på liv eller helbred eller for andet ansvar, som loven ikke tillader os at begrænse. Hold gerne øje med skærmtiden og med dit barns omgivelser, mens barnet spiller.</p>

  <h2>Dine rettigheder som forbruger</h2>
  <p><strong>Intet i disse vilkår fjerner eller begrænser de rettigheder, du har som forbruger efter loven.</strong></p>

  <h2>Lovvalg</h2>
  <p>Disse vilkår er underlagt lovgivningen i Republikken Tyrkiet. Hvis du er forbruger, gælder de ufravigelige forbrugerbeskyttelsesregler i det land, hvor du bor, stadig, og du kan gå til domstolene i dit eget land. I Tyrkiet kan du også henvende dig til forbrugervoldgiftsnævn og forbrugerdomstole. Hvis noget går galt, så skriv gerne til os først; de fleste problemer løses hurtigt på den måde.</p>

  <h2>Ændringer i disse vilkår</h2>
  <p>Vi kan opdatere disse vilkår. Datoen øverst viser den seneste version. Hvis du fortsætter med at bruge spillet efter en ændring, accepterer du den nye version.</p>

  <h2>Kontakt</h2>
  <p>Moon Arc Works<br>${h.mail}</p>`,

  support: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Egern-eventyr</p>
  <h1>Support</h1>
  <p class="lead">Brug for hjælp? Skriv til os; vi læser hver besked og svarer som regel inden for et par dage.</p>
  <div class="actions"><a class="btn btn-gold" href="mailto:${h.MAIL}?subject=Fluffytail">${h.MAIL}</a></div>
  <p class="muted">Det hjælper, hvis du fortæller os, hvilken enhed du har (for eksempel iPhone 13 eller Galaxy Tab A8), dens systemversion, og hvad der skete. Send venligst ikke personoplysninger, vi ikke har brug for. Børn: Bed en voksen om at skrive for dig.</p>

  <h2>Spørgsmål fra forældre</h2>

  <details>
    <summary>Hvordan gendanner jeg Hele eventyret?</summary>
    <div>
      <p>Spillet tjekker med butikken, når det starter, så på en ny enhed eller efter geninstallation kommer Hele eventyret som regel tilbage af sig selv. Hvis ikke:</p>
      <ol>
        <li>Sørg for, at enheden er logget ind med det samme Apple-id eller den samme Google-konto, som købet blev foretaget med, og at den er online.</li>
        <li>Åbn spillet, tryk på tandhjulet i hovedmenuen (Indstillinger) og derefter på den runde pil (Gendan køb).</li>
        <li>Svar på spørgsmålet til voksne.</li>
      </ol>
      <p>Stadig låst? Skriv til os med datoen på kvitteringen fra butikken (ingen kortoplysninger, tak).</p>
    </div>
  </details>

  <details>
    <summary>Kan hele familien bruge ét køb?</summary>
    <div>
      <p><strong>iPhone og iPad:</strong> Ja. Hele eventyret understøtter Apples Familiedeling, så familiemedlemmer i din Familiedelingsgruppe kan gendanne det på deres egne enheder med deres eget Apple-id, så længe deling af køb er slået til.</p>
      <p><strong>Android:</strong> Google Play deler ikke køb i apps via Familiebibliotek. Købet virker på alle Android-enheder, der er logget ind med den Google-konto, som købet blev foretaget med.</p>
    </div>
  </details>

  <details>
    <summary>Hvad indeholder Hele eventyret? Er der et abonnement?</summary>
    <div>
      <p>De første to kapitler kan spilles uden køb. Ét enkelt engangskøb låser op for Hele eventyret: kapitel 3 til 16 med Vinterland, øen, byen og Månen. Der er intet abonnement og intet andet at købe. Prisen vises i butikken i din valuta, og betalingen trækkes på din Apple- eller Google-konto.</p>
    </div>
  </details>

  <details>
    <summary>Hvordan undgår jeg, at mit barn køber noget ved et uheld?</summary>
    <div>
      <p>Hvert køb og hver gendannelse stiller først et spørgsmål til voksne (et gangestykke). Du kan også slå Bed om køb (Apples Familiedeling) eller godkendelse af køb i Google Family Link til eller kræve en adgangskode til køb i indstillingerne for App Store eller Google Play.</p>
    </div>
  </details>

  <details>
    <summary>Hvordan får jeg pengene tilbage?</summary>
    <div>
      <p>Betalinger sker til Apple eller Google, så det er dem, der håndterer refusioner: på iPhone og iPad på <a href="https://reportaproblem.apple.com/">reportaproblem.apple.com</a>, på Android fra din ordrehistorik i Google Play (<a href="https://support.google.com/googleplay/answer/2479637?hl=da">Googles hjælp til refusion</a>). Vi kan ikke selv refundere køb, men vi hjælper gerne, hvis noget er gået galt.</p>
    </div>
  </details>

  <details>
    <summary>Hvordan sletter jeg det gemte spil og starter forfra?</summary>
    <div>
      <p>Tryk på tandhjulet (Indstillinger) i hovedmenuen, derefter på skraldespanden (Slet gemt spil), og svar på spørgsmålet til voksne. Kun det gemte spil for det barn, der spiller nu, slettes, og barnets spil starter forfra. De andre gemte spil og Hele eventyret bliver. Sletter du spillet fra enheden, fjernes alt, hvad det har gemt.</p>
    </div>
  </details>

  <details>
    <summary>Kan søskende have hver sit spil?</summary>
    <div>
      <p>Ja. Der er tre gemte spil, ét til hvert barn, vist som tre ansigter. Tryk på ansigtet øverst til venstre i hovedmenuen, og vælg så, hvem der spiller. Hvert barn beholder sit eget fremskridt og sine egne stjerner; Hele eventyret, indstillingerne og billederne deles af familien.</p>
    </div>
  </details>

  <details>
    <summary>Kan vi spille med en controller?</summary>
    <div>
      <p>Ja. Tilslut en controller, og spil: Med venstre stick løber du, med A hopper du, med X snurrer du med halen, med højre stick drejer du kameraet, og med Start sætter du spillet på pause. Knapperne på skærmen skjules, mens controlleren bruges, og kommer tilbage, når du rører ved skærmen. Nogle skærme, som spørgsmålet til voksne, kræver stadig et tryk.</p>
    </div>
  </details>

  <details>
    <summary>Skal man have internet?</summary>
    <div>
      <p>Nej. Spillet kan spilles helt offline, i flyet eller i bilen. Kun køb eller gendannelse af Hele eventyret kræver forbindelse til App Store eller Google Play.</p>
    </div>
  </details>

  <details>
    <summary>Hvilke sprog taler spillet?</summary>
    <div>
      <p>39 sprog. Spillet starter på enhedens sprog; tryk på tandhjulet (Indstillinger) og derefter på globussen for at skifte.</p>
      <p class="langs">${h.langList}</p>
    </div>
  </details>

  <details>
    <summary>Hvilke enheder virker spillet på?</summary>
    <div>
      <ul>
        <li><strong>iPhone og iPad</strong> med iOS eller iPadOS 17 eller nyere.</li>
        <li><strong>Android</strong>-telefoner og -tablets med Android 10 eller nyere og en 64-bit-processor.</li>
      </ul>
      <p>Det er et 3D-spil, så nyere enheder kører det mere glidende. Det spilles på tværs.</p>
    </div>
  </details>

  <details>
    <summary>Er der reklamer? Indsamler spillet data?</summary>
    <div>
      <p>Ingen reklamer, ingen sporing, ingen konti og ingen chat, og spillet indsamler ingen personoplysninger. Gemte spil bliver på enheden. Læs hele <a href="${p.privacy}">privatlivspolitikken</a>.</p>
    </div>
  </details>

  <details>
    <summary>Mit barn sidder fast. Hvad nu?</summary>
    <div>
      <p>Hvis en opgave tager for lang tid, flyver en lille blå fugl hen og viser vejen, og en pil på skærmen peger altid mod det næste mål. Det gør heller ikke noget, hvis hjerterne slipper op: Spillet fortsætter fra det seneste checkpoint.</p>
    </div>
  </details>

  <div class="links">
    <a class="btn btn-ghost" href="${p.game}">Om spillet</a>
    <a class="btn btn-ghost" href="${p.privacy}">Privatlivspolitik</a>
  </div>`,
};
