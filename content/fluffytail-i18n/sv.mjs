// Fluffytail legal pages in Swedish: translated from the English in ../fluffytail.mjs.
export default {
  updated: '17 december 2026',
  t: {
    locale: 'sv_SE',
    language: 'Språk',
    game: 'Fluffytail: Ekorrens äventyr',
    skip: 'Hoppa till innehållet', home: 'Moon Arc Works startsida',
    nav: { game: 'Spelet', privacy: 'Integritet', terms: 'Villkor', support: 'Support' },
    foot: { studio: 'Moon Arc Works', contact: 'Kontakt', label: 'Sidfot' },
    pages: {
      privacy: {
        title: 'Integritetspolicy – Fluffytail: Ekorrens äventyr | Moon Arc Works',
        desc: 'Fluffytail: Ekorrens äventyr samlar inte in några personuppgifter: ingen reklam, ingen analys, ingen spårning, inga konton. Sparade spel stannar på enheten.',
      },
      terms: {
        title: 'Användarvillkor – Fluffytail: Ekorrens äventyr | Moon Arc Works',
        desc: 'Användarvillkor för föräldrar: licensen, engångsköpet Hela äventyret, Familjedelning, återbetalning via Apple eller Google och dina rättigheter som konsument.',
      },
      support: {
        title: 'Support – Fluffytail: Ekorrens äventyr | Moon Arc Works',
        desc: 'Hjälp för föräldrar: återställa Hela äventyret, Familjedelning, radera sparningen, språk och enhetskrav för Fluffytail: Ekorrens äventyr.',
      },
    },
  },

  privacy: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Ekorrens äventyr</p>
  <h1>Integritetspolicy</h1>
  <p class="updated">Senast uppdaterad: <time datetime="${h.iso}">${h.updated}</time></p>

  <div class="box">
    <h2>I korthet</h2>
    <ul>
      <li>Spelet samlar <strong>inte in några personuppgifter</strong> från någon, inte heller från barn.</li>
      <li>Ingen reklam, ingen analys, ingen spårning, inga konton och ingen chatt. Spelet fungerar offline och skickar ingenting till oss eller till någon annan.</li>
      <li>Framsteg och inställningar sparas bara på din enhet (och i din egen säkerhetskopia i iCloud eller hos Google, om du använder en), och du kan radera dem när du vill.</li>
      <li>Det enda, frivilliga köpet sköts av Apple eller Google. Bara för det kontaktar spelet App Store eller Google Play på enheten. Vi ser aldrig några betalningsuppgifter.</li>
    </ul>
  </div>

  <h2>Vilka vi är och hur du når oss</h2>
  <p><strong>Fluffytail: Ekorrens äventyr</strong> (på engelska <span lang="en">Fluffytail: Squirrel Adventure</span>; ”spelet”) utvecklas och ges ut av <strong>Moon Arc Works</strong> (”vi”, ”oss”). De enda personuppgifter som någonsin når oss är e-post som du skickar till oss, och Moon Arc Works ansvarar för dem (”personuppgiftsansvarig” enligt GDPR, ”<span lang="tr">veri sorumlusu</span>” enligt Turkiets KVKK). Skriv till ${h.mail} om du har frågor om integritet.</p>
  <p>Den här policyn gäller spelet på iPhone, iPad och Android, och de här webbsidorna.</p>

  <h2>Vad spelet samlar in</h2>
  <p><strong>Ingenting.</strong> Spelet samlar inte in, lagrar inte hos oss, använder inte, delar inte och säljer inte några personuppgifter. Framför allt gäller att spelet:</p>
  <ul>
    <li>aldrig frågar efter namn, ålder, födelsedag, e-postadress, telefonnummer, foto, röst eller plats, och inte har någonstans att skriva in sådant;</li>
    <li>inte har några konton, ingen inloggning, ingen chatt, ingen vänlista, inga topplistor och inget sätt att dela något med andra spelare;</li>
    <li>inte visar reklam och inte innehåller programvara (SDK:er) för reklam, analys, kraschrapportering, sociala medier eller spårning, oavsett från vem;</li>
    <li>inte läser annons-ID:t (IDFA eller Androids annons-ID) eller någon annan enhetsidentifierare;</li>
    <li>inte skickar något till oss eller till någon annan, och det finns inga servrar hos oss som det skulle kunna kontakta. Dess enda anslutning är till App Store eller Google Play på enheten, för köpet som beskrivs nedan: när spelet startar, för att kontrollera om Hela äventyret har köpts och visa priset i din valuta, och när en vuxen köper eller återställer det. Utan anslutning fungerar spelet precis likadant.</li>
  </ul>

  <h2>Vad som stannar på din enhet</h2>
  <p>För att ditt barn ska kunna fortsätta där hen slutade sparar spelet några saker i sitt eget privata lagringsutrymme på enheten:</p>
  <ul>
    <li>framsteg för upp till tre barn (en sparplats var): kapitel som nåtts, gyllene ekollon, stjärnor, dräkter och klistermärken;</li>
    <li>inställningar: volym för musik och ljud, vibration, kontroller och språk;</li>
    <li>om Hela äventyret är upplåst;</li>
    <li>bilder som tagits med spelets fotoläge. De stannar i spelet; de läggs inte till i ditt bildbibliotek.</li>
  </ul>
  <p>Inget av detta skickas till oss eller till någon annan, och inget av det visar vem ditt barn är.</p>
  <ul>
    <li><strong>iPhone och iPad:</strong> om du använder iCloud-säkerhetskopiering eller säkerhetskopierar till en dator kan Apples säkerhetskopia innehålla spelets sparningar <strong>och bilderna från fotoläget</strong> under ditt eget konto. Vi har ingen åtkomst till den.</li>
    <li><strong>Android:</strong> om säkerhetskopiering är påslagen kan Googles säkerhetskopia innehålla sparningarna, inställningarna och om Hela äventyret är upplåst (aldrig bilderna) under ditt eget Google-konto. Inte heller till den har vi någon åtkomst.</li>
  </ul>

  <h2>Hur länge uppgifter sparas och hur du raderar dem</h2>
  <p>Sparningar stannar på enheten tills du raderar dem. Vi sparar ingenting om dig eller ditt barn, eftersom ingenting når oss från spelet.</p>
  <ul>
    <li><strong>Börja om:</strong> tryck på kugghjulet (Inställningar) i huvudmenyn, sedan på papperskorgen (Radera sparning), och svara på frågan för vuxna. Det raderar framstegen för det barn som spelar just nu; de andra sparningarna finns kvar och Hela äventyret förblir upplåst.</li>
    <li><strong>Radera allt:</strong> radera spelet från enheten. Det tar bort sparningarna, inställningarna och alla bilder från fotoläget. Ett köp går aldrig förlorat: det stannar på ditt Apple-ID eller Google-konto och kan återställas (se <a href="${p.support}">Support</a>).</li>
  </ul>
  <p>Eftersom spelet inte samlar in några personuppgifter finns det inget samtycke att ge eller återkalla. Om du någon gång har mejlat oss kan du när som helst be oss radera de meddelandena (se nedan).</p>

  <h2>Köp</h2>
  <p>De två första kapitlen kan spelas utan köp. Ett frivilligt engångsköp, Hela äventyret, låser upp resten. Innan du köper eller återställer kommer först en fråga för vuxna.</p>
  <ul>
    <li>Köpet görs via Apples App Store eller Google Play. Apple eller Google hanterar betalningen enligt sina egna integritetspolicyer (<a href="https://www.apple.com/legal/privacy/">Apple</a>, <a href="https://policies.google.com/privacy?hl=sv">Google</a>).</li>
    <li>För detta innehåller spelet Apples och Googles köpkomponenter, via ett insticksprogram med öppen källkod. De kontaktar bara butiken: när spelet startar (för att kontrollera köpet och hämta priset) och vid köp eller återställning.</li>
    <li><strong>Android:</strong> Googles köpbibliotek (Google Play Billing) begär själv behörighet till internet. Google kan få teknisk diagnostik om hur biblioteket körs, enligt Googles egen integritetspolicy. Den går till Google, aldrig till oss.</li>
    <li>Vi ser aldrig ditt namn, konto, kort eller några andra betalningsuppgifter. Spelet får bara veta av butiken på enheten om Hela äventyret har köpts, och vad det kostar. Apple och Google skickar oss försäljningsrapporter som inte visar vem du är.</li>
  </ul>

  <h2>Tredje parter</h2>
  <p>Vi delar, säljer och hyr inte ut några uppgifter, och inga uppgifter om dig eller ditt barn går från spelet till oss eller till någon annan tredje part. Spelet är byggt med spelmotorn Godot, som har öppen källkod och inte skickar något. Om detta någon gång skulle ändras måste varje partner skydda uppgifter minst lika väl som den här policyn och Apples och Googles regler för barnappar kräver, och vi skulle först uppdatera den här policyn och integritetsuppgifterna i butikerna.</p>
  <p>Om du har slagit på delning med apputvecklare i enhetens inställningar kan Apple eller Google visa oss anonyma krasch- och prestandarapporter (till exempel enhetsmodell, systemversion och var spelet stannade). Apple och Google samlar in dem enligt sina egna policyer; de visar inte vem du eller ditt barn är, och vi använder dem bara för att rätta fel. Du kan stänga av det när som helst: på iPhone och iPad under Inställningar › Integritet och säkerhet › Analys och förbättringar, och på Android i enhetens inställningar för användning och diagnostik.</p>

  <h2>Barns integritet</h2>
  <p>Fluffytail är gjort för barn mellan 6 och 8 år och är avsett för kategorin Barn i App Store och Google Plays program för familjer. Vi följer den amerikanska lagen om barns integritet på nätet (<span lang="en">Children’s Online Privacy Protection Act</span>, COPPA), EU:s och Storbritanniens GDPR-regler för barns uppgifter och liknande lagar som Turkiets KVKK. Eftersom spelet inte samlar in några personuppgifter behöver det aldrig be ett barn eller en förälder om personuppgifter eller samtycke.</p>
  <p>Ett barn kan inte skriva in personuppgifter, dela bilder, prata med andra spelare eller lämna spelet genom att trycka på en länk. Köp, återställning av köp, radering av sparningen och allt som leder ut ur spelet (även den här policyn och betygssidan i butiken) ligger bakom en fråga som är avsedd för vuxna.</p>

  <h2>Om du skriver till oss</h2>
  <p><strong>Vad:</strong> din e-postadress och det du skriver.<br><strong>Varför och rättslig grund:</strong> för att svara dig (artikel 6.1 b och f i GDPR, artikel 5.2 c och f i KVKK).</p>
  <p>Vi använder uppgifterna bara för att svara dig; vi lägger aldrig till dig i någon utskickslista och delar inte ditt meddelande. Vår e-post når oss via våra leverantörer: Cloudflare, Inc. (USA), som vidarebefordrar e-post till vår adress, och Google (USA, Irland), som tillhandahåller brevlådan, var och en enligt sin egen integritetspolicy. Det betyder att din e-post överförs utanför Turkiet och EES, till USA. Från Turkiet är överföringen nödvändig för att besvara din begäran (artikel 9.6 b i KVKK). Från EES och Storbritannien bygger den på beslutet om adekvat skyddsnivå för ramen för dataskydd mellan EU och USA (<span lang="en">Data Privacy Framework</span>) eller på EU:s standardavtalsklausuler.</p>
  <p>Vi raderar supportkonversationer när de inte längre behövs, senast 12 månader efter det sista meddelandet, och tidigare om du ber om det. <strong>Barn: be en vuxen att skriva till oss åt dig.</strong></p>

  <h2>Dina rättigheter</h2>
  <p>Beroende på var du bor (till exempel enligt GDPR, brittiska GDPR, KVKK, COPPA eller delstatliga lagar i USA) kan du, eller för ett barn dess förälder eller vårdnadshavare, fråga om vi behandlar personuppgifter om dig, varför och vem som tar emot dem; få dem rättade eller raderade eller behandlingen begränsad; invända mot att de används; begära en kopia; och kräva skadestånd om olaglig behandling har orsakat dig skada.</p>
  <p>För spelet är svaret enkelt: vi har inga. För e-post som du har skickat oss, skriv till ${h.mail} så svarar vi <strong>inom 30 dagar</strong>, kostnadsfritt.</p>
  <p><strong>Klagomål:</strong></p>
  <ul>
    <li>Inom EES: till dataskyddsmyndigheten där du bor eller arbetar (<a href="https://www.edpb.europa.eu/about-edpb/about-edpb/members_en">lista</a>).</li>
    <li>I Storbritannien: till <a href="https://ico.org.uk">ICO</a>.</li>
    <li>I USA: till Federal Trade Commission (FTC) eller din delstats justitieminister (attorney general).</li>
    <li>I Turkiet: du måste först vända dig till oss (artikel 13 i KVKK). Om vi avslår, om du tycker att vårt svar är otillräckligt eller om vi inte svarar inom 30 dagar kan du klaga hos <a href="https://www.kvkk.gov.tr">Nämnden för skydd av personuppgifter</a> inom 30 dagar från att du fick del av vårt svar, och i alla fall inom 60 dagar från din begäran (artikel 14 i KVKK).</li>
  </ul>

  <h2>Säkerhet</h2>
  <p>Sparningar förvaras i spelets privata lagringsutrymme, som operativsystemet skyddar från andra appar. Betalningar går via Apples och Googles egna säkra system, och vår e-post skickas över krypterade anslutningar.</p>

  <h2>De här webbsidorna</h2>
  <p>moonarcworks.com använder inga cookies, ingen analys och inga spårare. Webbplatsen ligger på GitHub Pages (GitHub, Inc., USA) och levereras via Cloudflare; som alla webbservrar kan de spara kortlivade tekniska loggar, till exempel IP-adresser, för att hålla webbplatsen säker och igång. Våra sidor kommer ihåg några val, till exempel språket du valt, i din egen webbläsare; det lämnar aldrig din enhet.</p>

  <h2>Ändringar i den här policyn</h2>
  <p>Om vi ändrar den här policyn uppdaterar vi den här sidan och datumet högst upp. Om vi någon gång ville att spelet skulle samla in några uppgifter skulle vi ändra den här policyn och integritetsuppgifterna i butikerna innan den uppdateringen nådde dig, och be om en förälders verifierbara samtycke överallt där lagen kräver det.</p>

  <h2>Kontakt</h2>
  <p>Moon Arc Works<br>${h.mail}</p>`,

  terms: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Ekorrens äventyr</p>
  <h1>Användarvillkor</h1>
  <p class="updated">Senast uppdaterad: <time datetime="${h.iso}">${h.updated}</time></p>
  <p class="lead">De här villkoren riktar sig till föräldrar och vårdnadshavare.</p>

  <h2>Vem som tillhandahåller spelet</h2>
  <p><strong>Fluffytail: Ekorrens äventyr</strong> (”spelet”) utvecklas och ges ut av <strong>Moon Arc Works</strong> (”vi”, ”oss”). Vid frågor: ${h.mail}.</p>
  <p>Genom att ladda ner spelet eller låta ditt barn spela det godkänner du de här villkoren. Om du laddade ner spelet från App Store gäller även Apples <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">standardlicensavtal för slutanvändare</a>, och de här villkoren kompletterar det. <a href="${p.privacy}">Integritetspolicyn</a> förklarar att spelet inte samlar in några personuppgifter.</p>

  <h2>Licens att använda spelet</h2>
  <p>Vi ger dig en personlig, icke överlåtbar, icke exklusiv licens så att din familj kan spela spelet på dina enheter för personligt, icke-kommersiellt bruk. Spelets kod, figurer, bilder, musik och texter tillhör oss. Kopiera, ändra, dekompilera (bakåtkompilera) eller sälj inte vidare spelet, utom där lagen uttryckligen tillåter det. Komponenter med öppen källkod och typsnitt i spelet omfattas av sina egna licenser, som finns listade i spelet under Inställningar › Licenser.</p>

  <h2>De första kapitlen och Hela äventyret</h2>
  <ul>
    <li>De två första kapitlen kan spelas utan köp. Det finns ingen reklam och ingen prenumeration.</li>
    <li><strong>Hela äventyret</strong> är ett frivilligt engångsköp som låser upp resten av kapitlen. Priset visas i butiken i din valuta innan du köper. Betalningen dras från ditt Apple- eller Google-konto när du bekräftar köpet.</li>
    <li>Köp och återställning ligger bakom en fråga som är avsedd för vuxna. Du kan också slå på Apples Fråga om köp eller godkännanden i Google Family Link.</li>
    <li>Köpet stannar på ditt Apple-ID eller Google-konto och kan återställas på en ny enhet. På iPhone och iPad kan det delas med din familj via Apples Familjedelning.</li>
    <li>Köp görs hos Apple eller Google. <strong>Begäran om återbetalning och om att ångra köpet</strong> går via dem, enligt deras regler och lagen: <a href="https://reportaproblem.apple.com/">Apple</a>, <a href="https://support.google.com/googleplay/answer/2479637?hl=sv">Google Play</a>. Om något går fel, skriv till oss så hjälper vi till.</li>
  </ul>

  <h2>Uppdateringar och tillgänglighet</h2>
  <p>Vi arbetar för att spelet ska fungera bra, men vi kan inte lova att det är felfritt. Uppdateringar kan lägga till eller ändra innehåll. Har du köpt Hela äventyret tar vi inte tillbaka dess innehåll. Spelet fungerar offline; bara köp och återställning kräver anslutning till butiken.</p>

  <h2>Ansvar</h2>
  <p>I den utsträckning lagen tillåter tillhandahålls spelet ”i befintligt skick”. I den utsträckning lagen tillåter ansvarar vi inte för indirekta förluster som uppstår när spelet används. Denna begränsning gäller inte skada som vi orsakar med avsikt eller genom grov vårdslöshet, skada på liv eller hälsa eller något annat ansvar som lagen inte tillåter oss att begränsa. Håll gärna ett öga på skärmtiden och på ditt barns omgivning medan barnet spelar.</p>

  <h2>Dina rättigheter som konsument</h2>
  <p><strong>Ingenting i de här villkoren tar bort eller begränsar de rättigheter du har som konsument enligt lag.</strong></p>

  <h2>Tillämplig lag</h2>
  <p>På de här villkoren tillämpas lagarna i Republiken Turkiet. Om du är konsument gäller fortfarande de tvingande konsumentskyddsreglerna i det land där du bor, och du kan vända dig till domstolarna i ditt eget land. I Turkiet kan du också vända dig till konsumentskiljenämnder och konsumentdomstolar. Om något går fel, skriv gärna till oss först; de flesta problem löses snabbt på det sättet.</p>

  <h2>Ändringar i de här villkoren</h2>
  <p>Vi kan uppdatera de här villkoren. Datumet högst upp visar den senaste versionen. Om du fortsätter att använda spelet efter en ändring godkänner du den nya versionen.</p>

  <h2>Kontakt</h2>
  <p>Moon Arc Works<br>${h.mail}</p>`,

  support: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Ekorrens äventyr</p>
  <h1>Support</h1>
  <p class="lead">Behöver du hjälp? Skriv till oss; vi läser varje meddelande och svarar oftast inom några dagar.</p>
  <div class="actions"><a class="btn btn-gold" href="mailto:${h.MAIL}?subject=Fluffytail">${h.MAIL}</a></div>
  <p class="muted">Det hjälper om du berättar vilken enhet du har (till exempel iPhone 13 eller Galaxy Tab A8), vilken systemversion den har och vad som hände. Skicka inga personuppgifter som vi inte behöver. Barn: be en vuxen att skriva åt dig.</p>

  <h2>Frågor från föräldrar</h2>

  <details>
    <summary>Hur återställer jag Hela äventyret?</summary>
    <div>
      <p>Spelet kontrollerar med butiken när det startar, så på en ny enhet eller efter en ominstallation kommer Hela äventyret oftast tillbaka av sig självt. Om det inte gör det:</p>
      <ol>
        <li>Se till att enheten är inloggad med samma Apple-ID eller Google-konto som köpet gjordes med, och att den är ansluten till internet.</li>
        <li>Öppna spelet, tryck på kugghjulet i huvudmenyn (Inställningar) och sedan på den runda pilen (Återställ köp).</li>
        <li>Svara på frågan för vuxna.</li>
      </ol>
      <p>Fortfarande låst? Skriv till oss och ange datumet på kvittot från butiken (inga kortuppgifter, tack).</p>
    </div>
  </details>

  <details>
    <summary>Kan hela familjen använda ett köp?</summary>
    <div>
      <p><strong>iPhone och iPad:</strong> ja. Hela äventyret har stöd för Apples Familjedelning, så familjemedlemmar i din Familjedelningsgrupp kan återställa det på sina egna enheter med sina egna Apple-ID, så länge köpdelning är påslagen.</p>
      <p><strong>Android:</strong> Google Play delar inte köp i appar via Familjebiblioteket. Köpet fungerar på alla Android-enheter som är inloggade med det Google-konto som köpet gjordes med.</p>
    </div>
  </details>

  <details>
    <summary>Vad ingår i Hela äventyret? Finns det någon prenumeration?</summary>
    <div>
      <p>De två första kapitlen kan spelas utan köp. Ett enda engångsköp låser upp Hela äventyret: kapitel 3 till 16, med Vinterlandet, ön, staden och Månen. Det finns ingen prenumeration och inget mer att köpa. Priset visas i butiken i din valuta, och betalningen dras från ditt Apple- eller Google-konto.</p>
    </div>
  </details>

  <details>
    <summary>Hur hindrar jag mitt barn från att råka köpa något?</summary>
    <div>
      <p>Varje köp och återställning ställer först en fråga för vuxna (en multiplikation). Du kan också slå på Fråga om köp (Apples Familjedelning) eller godkännande av köp i Google Family Link, eller kräva lösenord för köp i inställningarna för App Store eller Google Play.</p>
    </div>
  </details>

  <details>
    <summary>Hur får jag pengarna tillbaka?</summary>
    <div>
      <p>Betalningar görs till Apple eller Google, så det är de som sköter återbetalningar: på iPhone och iPad via <a href="https://reportaproblem.apple.com/">reportaproblem.apple.com</a>, på Android från din orderhistorik i Google Play (<a href="https://support.google.com/googleplay/answer/2479637?hl=sv">Googles hjälp om återbetalning</a>). Vi kan inte själva återbetala köp, men vi hjälper gärna till om något har gått fel.</p>
    </div>
  </details>

  <details>
    <summary>Hur raderar jag sparningen och börjar om?</summary>
    <div>
      <p>Tryck på kugghjulet (Inställningar) i huvudmenyn, sedan på papperskorgen (Radera sparning), och svara på frågan för vuxna. Bara sparningen för det barn som spelar just nu raderas, och barnets spel börjar om från början. De andra sparningarna och Hela äventyret finns kvar. Om du raderar spelet från enheten tas allt som det har sparat bort.</p>
    </div>
  </details>

  <details>
    <summary>Kan syskon ha varsitt eget spel?</summary>
    <div>
      <p>Ja. Det finns tre sparplatser, en för varje barn, som visas som tre ansikten. Tryck på ansiktet uppe till vänster i huvudmenyn och välj sedan vem som spelar. Varje barn behåller sina egna framsteg och stjärnor; Hela äventyret, inställningarna och bilderna delas av familjen.</p>
    </div>
  </details>

  <details>
    <summary>Kan vi spela med en handkontroll?</summary>
    <div>
      <p>Ja. Anslut en handkontroll och spela: med vänster spak springer du, med A hoppar du, med X snurrar du på svansen, med höger spak vrider du kameran och med Start pausar du. Knapparna på skärmen döljs medan handkontrollen används och kommer tillbaka när du rör vid skärmen. Vissa skärmar, som frågan för vuxna, kräver ändå ett tryck.</p>
    </div>
  </details>

  <details>
    <summary>Behövs internet?</summary>
    <div>
      <p>Nej. Spelet fungerar helt offline, på flyget eller i bilen. Bara köp eller återställning av Hela äventyret kräver anslutning till App Store eller Google Play.</p>
    </div>
  </details>

  <details>
    <summary>Vilka språk talar spelet?</summary>
    <div>
      <p>39 språk. Spelet startar på enhetens språk; tryck på kugghjulet (Inställningar) och sedan på jordgloben för att byta.</p>
      <p class="langs">${h.langList}</p>
    </div>
  </details>

  <details>
    <summary>Vilka enheter fungerar spelet på?</summary>
    <div>
      <ul>
        <li><strong>iPhone och iPad</strong> med iOS eller iPadOS 17 eller senare.</li>
        <li><strong>Android</strong>-mobiler och surfplattor med Android 10 eller senare och en 64-bitarsprocessor.</li>
      </ul>
      <p>Det är ett 3D-spel, så nyare enheter kör det smidigare. Det spelas i liggande läge.</p>
    </div>
  </details>

  <details>
    <summary>Finns det reklam? Samlar spelet in data?</summary>
    <div>
      <p>Ingen reklam, ingen spårning, inga konton och ingen chatt, och spelet samlar inte in några personuppgifter. Sparade spel stannar på enheten. Läs hela <a href="${p.privacy}">integritetspolicyn</a>.</p>
    </div>
  </details>

  <details>
    <summary>Mitt barn har kört fast. Vad gör vi nu?</summary>
    <div>
      <p>Om en klurig uppgift tar för lång tid flyger en liten blå fågel fram och visar vägen, och en pil på skärmen pekar alltid mot nästa mål. Att hjärtana tar slut gör inte heller något: spelet fortsätter från den senaste kontrollpunkten.</p>
    </div>
  </details>

  <div class="links">
    <a class="btn btn-ghost" href="${p.game}">Om spelet</a>
    <a class="btn btn-ghost" href="${p.privacy}">Integritetspolicy</a>
  </div>`,
};
