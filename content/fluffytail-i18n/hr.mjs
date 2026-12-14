// Fluffytail legal pages in Croatian: translated from the English in ../fluffytail.mjs.
export default {
  updated: '17. prosinca 2026.',
  t: {
    locale: 'hr_HR',
    language: 'Jezik',
    game: 'Fluffytail: Hrabra vjeverica',
    skip: 'Preskoči na sadržaj', home: 'Moon Arc Works – početna stranica',
    nav: { game: 'Igra', privacy: 'Privatnost', terms: 'Uvjeti', support: 'Podrška' },
    foot: { studio: 'Moon Arc Works', contact: 'Kontakt', label: 'Podnožje' },
    pages: {
      privacy: {
        title: 'Pravila privatnosti – Fluffytail: Hrabra vjeverica | Moon Arc Works',
        desc: 'Fluffytail: Hrabra vjeverica ne prikuplja osobne podatke: bez reklama, bez analitike, bez praćenja, bez računa. Spremljene igre ostaju na uređaju.',
      },
      terms: {
        title: 'Uvjeti korištenja – Fluffytail: Hrabra vjeverica | Moon Arc Works',
        desc: 'Uvjeti korištenja za roditelje: licencija, jednokratna kupnja Cijele pustolovine, Dijeljenje s obitelji, povrat novca preko Applea ili Googlea i vaša potrošačka prava.',
      },
      support: {
        title: 'Podrška – Fluffytail: Hrabra vjeverica | Moon Arc Works',
        desc: 'Pomoć za roditelje: vraćanje Cijele pustolovine, Dijeljenje s obitelji, brisanje napretka, jezici i podržani uređaji za Fluffytail: Hrabra vjeverica.',
      },
    },
  },
  privacy: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Hrabra vjeverica</p>
  <h1>Pravila privatnosti</h1>
  <p class="updated">Posljednje ažuriranje: <time datetime="${h.iso}">${h.updated}</time></p>

  <div class="box">
    <h2>Ukratko</h2>
    <ul>
      <li>Igra <strong>ne prikuplja nikakve osobne podatke</strong> ni od koga, pa ni od djece.</li>
      <li>Bez reklama, bez analitike, bez praćenja, bez računa i bez chata. Igra radi bez interneta i ne šalje ništa ni nama ni bilo kome drugome.</li>
      <li>Napredak i postavke spremaju se samo na vašem uređaju (i u vašoj vlastitoj sigurnosnoj kopiji na iCloudu ili Googleu, ako je koristite) i možete ih obrisati u bilo kojem trenutku.</li>
      <li>Jedinu neobveznu kupnju obrađuju Apple ili Google. Samo zbog nje igra na uređaju komunicira s App Storeom ili Google Playem. Nikada ne vidimo podatke o plaćanju.</li>
    </ul>
  </div>

  <h2>Tko smo i kako nas možete kontaktirati</h2>
  <p><strong>Fluffytail: Hrabra vjeverica</strong> (na engleskom <span lang="en">Fluffytail: Squirrel Adventure</span>; „igra“) razvija i objavljuje <strong>Moon Arc Works</strong> („mi“). Jedini osobni podaci koji ikada stignu do nas jesu e-poruke koje nam pošaljete, a za njih je odgovoran Moon Arc Works („voditelj obrade“ prema GDPR-u, „<span lang="tr">veri sorumlusu</span>“ prema turskom KVKK-u). Za sve u vezi s privatnošću pišite na ${h.mail}.</p>
  <p>Ova pravila odnose se na igru na iPhoneu, iPadu i Androidu te na ove web-stranice.</p>

  <h2>Što igra prikuplja</h2>
  <p><strong>Ništa.</strong> Igra ne prikuplja, ne pohranjuje kod nas, ne koristi, ne dijeli niti prodaje nikakve osobne podatke. Konkretno, igra:</p>
  <ul>
    <li>nikada ne traži ime, dob, datum rođenja, adresu e-pošte, broj telefona, fotografiju, glas ni lokaciju i nema mjesta na koje bi se to moglo upisati;</li>
    <li>nema račune, prijavu, chat, popis prijatelja, ljestvice ni način da se bilo što podijeli s drugim igračima;</li>
    <li>ne prikazuje reklame i ne sadrži ničiji softver (SDK) za oglašavanje, analitiku, prijavu rušenja, društvene mreže ili praćenje;</li>
    <li>ne čita identifikator za oglašavanje (IDFA ili Androidov ID za oglašavanje) ni bilo koji drugi identifikator uređaja;</li>
    <li>ne šalje ništa ni nama ni bilo kome drugome i nema naših poslužitelja s kojima bi komunicirala. Jedina joj je veza s App Storeom ili Google Playem na uređaju, zbog kupnje opisane u nastavku: pri pokretanju igre, kako bi provjerila je li Cijela pustolovina kupljena i prikazala njezinu cijenu u vašoj valuti, te kada je odrasla osoba kupi ili vrati. Bez veze igra radi jednako.</li>
  </ul>

  <h2>Što ostaje na vašem uređaju</h2>
  <p>Kako bi vaše dijete moglo nastaviti ondje gdje je stalo, igra sprema nekoliko stvari u svoju privatnu pohranu na uređaju:</p>
  <ul>
    <li>napredak za najviše troje djece (svako ima svoje mjesto za spremanje): dosegnuta poglavlja, zlatni žirevi, zvjezdice, kostimi i naljepnice;</li>
    <li>postavke: glasnoća glazbe i zvuka, vibracija, kontrole i jezik;</li>
    <li>je li Cijela pustolovina otključana;</li>
    <li>slike snimljene u foto-načinu igre. One ostaju u igri; ne dodaju se u vašu fototeku.</li>
  </ul>
  <p>Ništa od toga ne šalje se nama ni bilo kome drugome i ništa od toga ne otkriva tko je vaše dijete.</p>
  <ul>
    <li><strong>iPhone i iPad:</strong> ako koristite iCloud sigurnosnu kopiju ili radite sigurnosnu kopiju na računalu, Appleova sigurnosna kopija može sadržavati spremljene igre <strong>i slike iz foto-načina</strong> pod vašim vlastitim računom. Mi joj nemamo pristup.</li>
    <li><strong>Android:</strong> ako je sigurnosno kopiranje uključeno, Googleova sigurnosna kopija može sadržavati spremljene igre, postavke i podatak je li Cijela pustolovina otključana (nikada slike) pod vašim vlastitim Google računom. Ni njoj nemamo pristup.</li>
  </ul>

  <h2>Koliko se dugo podaci čuvaju i kako ih obrisati</h2>
  <p>Spremljene igre ostaju na uređaju dok ih ne obrišete. O vama ni o vašem djetetu ne čuvamo ništa jer iz igre do nas ništa ne stiže.</p>
  <ul>
    <li><strong>Novi početak:</strong> u glavnom izborniku dodirnite zupčanik (Postavke), zatim kantu (Obriši napredak) i odgovorite na pitanje za odrasle. Tako se briše napredak djeteta koje trenutačno igra; ostale spremljene igre ostaju, a Cijela pustolovina ostaje otključana.</li>
    <li><strong>Brisanje svega:</strong> obrišite igru s uređaja. Time se uklanjaju spremljene igre, postavke i sve slike iz foto-načina. Kupnja se nikada ne gubi: ostaje uz vaš Apple ID ili Google račun i može se vratiti (pogledajte <a href="${p.support}">Podršku</a>).</li>
  </ul>
  <p>Budući da igra ne prikuplja osobne podatke, nema privole koju biste dali ili povukli. Ako ste nam ikada poslali e-poruku, u bilo kojem trenutku možete zatražiti da te poruke obrišemo (pogledajte niže).</p>

  <h2>Kupnje</h2>
  <p>Prva dva poglavlja igraju se bez kupnje. Jedna neobvezna, jednokratna kupnja, Cijela pustolovina, otključava ostatak. Prije kupnje ili vraćanja najprije se pojavljuje pitanje za odrasle.</p>
  <ul>
    <li>Kupnja se obavlja putem Appleova App Storea ili Google Playa. Apple ili Google obrađuju plaćanje prema vlastitim pravilima privatnosti (<a href="https://www.apple.com/legal/privacy/">Apple</a>, <a href="https://policies.google.com/privacy?hl=hr">Google</a>).</li>
    <li>Za to igra sadrži Appleove i Googleove komponente za kupnju, putem dodatka otvorenog koda. One komuniciraju samo s trgovinom: pri pokretanju igre (kako bi provjerile kupnju i dohvatile cijenu) te pri kupnji ili vraćanju.</li>
    <li><strong>Android:</strong> Googleova biblioteka za kupnju (Google Play Billing) sama traži dopuštenje za pristup internetu. Google može primati tehničke dijagnostičke podatke o radu te biblioteke, prema vlastitim pravilima privatnosti. To ide Googleu, nikada nama.</li>
    <li>Nikada ne vidimo vaše ime, račun, karticu ni bilo koje druge podatke o plaćanju. Igra od trgovine na uređaju saznaje samo je li Cijela pustolovina kupljena i koja joj je cijena. Apple i Google šalju nam izvješća o prodaji koja vas ne identificiraju.</li>
  </ul>

  <h2>Treće strane</h2>
  <p>Ne dijelimo, ne prodajemo i ne iznajmljujemo nikakve podatke, a nikakvi podaci o vama ili vašem djetetu ne idu iz igre ni nama ni bilo kojoj drugoj trećoj strani. Igra je izrađena s pomoću Godota, pogona otvorenog koda koji ništa ne šalje. Ako se to ikada promijeni, svaki bi partner morao štititi podatke barem onoliko dobro koliko zahtijevaju ova pravila te Appleova i Googleova pravila za aplikacije za djecu, a mi bismo najprije ažurirali ova pravila i oznake privatnosti u trgovinama.</p>
  <p>Ako ste u postavkama uređaja uključili dijeljenje s programerima aplikacija, Apple ili Google mogu nam prikazati anonimna izvješća o rušenjima i performansama (na primjer model uređaja, verziju sustava i mjesto na kojem se igra zaustavila). Apple i Google prikupljaju ih prema vlastitim pravilima; ona ne otkrivaju ni vas ni vaše dijete, a mi ih koristimo samo za ispravljanje pogrešaka. To možete isključiti u bilo kojem trenutku: na iPhoneu i iPadu u izborniku Postavke › Privatnost i sigurnost › Analitika i poboljšanja, a na Androidu u postavkama uporabe i dijagnostike na uređaju.</p>

  <h2>Privatnost djece</h2>
  <p>Fluffytail je namijenjen djeci od 6 do 8 godina i predviđen je za kategoriju Djeca u App Storeu i program za obitelji na Google Playu. Pridržavamo se američkog Zakona o zaštiti privatnosti djece na internetu (COPPA), pravila GDPR-a EU-a i Ujedinjene Kraljevine o podacima djece te sličnih zakona, kao što je turski KVKK. Budući da igra ne prikuplja osobne podatke, nikada ne mora tražiti od djeteta ni roditelja osobne podatke ili privolu.</p>
  <p>Dijete ne može upisati osobne podatke, dijeliti slike, razgovarati s drugim igračima ni napustiti igru dodirom poveznice. Kupnja, vraćanje kupnje, brisanje napretka i sve što vodi izvan igre (uključujući ova pravila i stranicu za ocjenjivanje u trgovini) nalaze se iza pitanja namijenjenog odraslima.</p>

  <h2>Ako nam pišete</h2>
  <p><strong>Što:</strong> vaša adresa e-pošte i ono što napišete.<br><strong>Zašto i pravna osnova:</strong> kako bismo vam odgovorili (čl. 6. st. 1. toč. (b) i (f) GDPR-a, čl. 5. st. 2. toč. (c) i (f) KVKK-a).</p>
  <p>Koristimo ih samo da vam odgovorimo; nikada vas ne dodajemo na popis za slanje e-pošte niti dijelimo vašu poruku. Naša e-pošta stiže do nas preko naših pružatelja usluga: Cloudflare, Inc. (SAD), koji prosljeđuje poštu poslanu na našu adresu, i Google (SAD, Irska), koji ugošćuje poštanski sandučić, svaki prema vlastitim pravilima privatnosti. To znači da se vaša e-poruka prenosi izvan Turske i EGP-a, u SAD. Iz Turske je prijenos nužan kako bismo odgovorili na vaš zahtjev (čl. 9. st. 6. toč. (b) KVKK-a). Iz EGP-a i Ujedinjene Kraljevine prijenos se temelji na odluci o primjerenosti za Okvir EU-a i SAD-a za privatnost podataka ili na standardnim ugovornim klauzulama EU-a.</p>
  <p>Razgovore s podrškom brišemo kad više nisu potrebni, najkasnije 12 mjeseci nakon posljednje poruke, a ranije ako to zatražite. <strong>Djeco: zamolite odraslu osobu da nam piše umjesto vas.</strong></p>

  <h2>Vaša prava</h2>
  <p>Ovisno o tome gdje živite (na primjer prema GDPR-u, GDPR-u Ujedinjene Kraljevine, KVKK-u, COPPA-i ili zakonima saveznih država SAD-a), vi, odnosno, ako je riječ o djetetu, njegov roditelj ili skrbnik, možete pitati obrađujemo li osobne podatke o vama, zašto i tko ih prima; tražiti njihov ispravak, brisanje ili ograničenje obrade; prigovoriti njihovoj uporabi; zatražiti kopiju; i tražiti naknadu ako vam je nezakonita obrada prouzročila štetu.</p>
  <p>Za igru je odgovor jednostavan: ne čuvamo nikakve podatke. Za e-poruke koje ste nam poslali pišite na ${h.mail} i odgovorit ćemo <strong>u roku od 30 dana</strong>, besplatno.</p>
  <p><strong>Pritužbe:</strong></p>
  <ul>
    <li>U EGP-u: nadzornom tijelu za zaštitu podataka u zemlji u kojoj živite ili radite (<a href="https://www.edpb.europa.eu/about-edpb/about-edpb/members_en">popis</a>).</li>
    <li>U Ujedinjenoj Kraljevini: uredu <a href="https://ico.org.uk"><span lang="en">ICO</span></a>.</li>
    <li>U SAD-u: Saveznoj komisiji za trgovinu (FTC) ili glavnom državnom odvjetniku vaše savezne države.</li>
    <li>U Turskoj: najprije se morate obratiti nama (čl. 13. KVKK-a). Ako odbijemo, ako naš odgovor smatrate nedostatnim ili ako ne odgovorimo u roku od 30 dana, možete podnijeti pritužbu <a href="https://www.kvkk.gov.tr">Odboru za zaštitu osobnih podataka</a> u roku od 30 dana od dana kada ste saznali za naš odgovor, a u svakom slučaju u roku od 60 dana od podnošenja zahtjeva (čl. 14. KVKK-a).</li>
  </ul>

  <h2>Sigurnost</h2>
  <p>Spremljene igre čuvaju se u privatnoj pohrani igre, koju operacijski sustav štiti od drugih aplikacija. Plaćanja se obavljaju kroz Appleove i Googleove vlastite sigurne sustave, a naša e-pošta putuje šifriranim vezama.</p>

  <h2>Ove web-stranice</h2>
  <p>moonarcworks.com ne koristi kolačiće, analitiku ni alate za praćenje. Stranica se nalazi na GitHub Pagesu (GitHub, Inc., SAD) i isporučuje se putem Cloudflarea; kao i svaki web-poslužitelj, oni mogu kratko čuvati tehničke zapise, poput IP adresa, kako bi stranica ostala sigurna i radila. Naše stranice pamte nekoliko vaših odabira, poput odabranog jezika, u vašem vlastitom pregledniku; to nikada ne napušta vaš uređaj.</p>

  <h2>Izmjene ovih pravila</h2>
  <p>Ako izmijenimo ova pravila, ažurirat ćemo ovu stranicu i datum na vrhu. Ako bismo ikada htjeli da igra prikuplja bilo kakve podatke, izmijenili bismo ova pravila i oznake privatnosti u trgovinama prije nego što to ažuriranje stigne do vas te bismo zatražili provjerljivu privolu roditelja svugdje gdje to zakon zahtijeva.</p>

  <h2>Kontakt</h2>
  <p>Moon Arc Works<br>${h.mail}</p>`,
  terms: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Hrabra vjeverica</p>
  <h1>Uvjeti korištenja</h1>
  <p class="updated">Posljednje ažuriranje: <time datetime="${h.iso}">${h.updated}</time></p>
  <p class="lead">Ovi su uvjeti namijenjeni roditeljima i skrbnicima.</p>

  <h2>Tko pruža igru</h2>
  <p><strong>Fluffytail: Hrabra vjeverica</strong> („igra“) razvija i objavljuje <strong>Moon Arc Works</strong> („mi“). Za sva pitanja: ${h.mail}.</p>
  <p>Preuzimanjem igre ili time što djetetu dopuštate da je igra, prihvaćate ove uvjete. Ako ste igru preuzeli s App Storea, primjenjuje se i Appleov <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Standardni licencni ugovor s krajnjim korisnikom</a>, a ovi ga uvjeti dopunjuju. <a href="${p.privacy}">Pravila privatnosti</a> objašnjavaju da igra ne prikuplja osobne podatke.</p>

  <h2>Licencija za korištenje</h2>
  <p>Dajemo vam osobnu, neprenosivu i neisključivu licenciju da vaša obitelj igra igru na vašim uređajima u osobne, nekomercijalne svrhe. Kod, likovi, ilustracije, glazba i tekstovi igre pripadaju nama. Igru nemojte kopirati, mijenjati, podvrgavati obrnutom inženjeringu ni preprodavati, osim ako to zakon izričito dopušta. Komponente otvorenog koda i fontovi u igri podliježu vlastitim licencijama, navedenima u igri na stranici Postavke › Licencije.</p>

  <h2>Prva poglavlja i Cijela pustolovina</h2>
  <ul>
    <li>Prva dva poglavlja igraju se bez kupnje. Nema reklama ni pretplate.</li>
    <li><strong>Cijela pustolovina</strong> neobvezna je jednokratna kupnja koja otključava preostala poglavlja. Njezina je cijena prije kupnje prikazana u trgovini u vašoj valuti. Iznos se naplaćuje s vašeg Apple ili Google računa kada potvrdite kupnju.</li>
    <li>Kupnja i vraćanje nalaze se iza pitanja namijenjenog odraslima. Možete uključiti i Appleovu značajku Pitaj za kupnju ili odobrenja u Google Family Linku.</li>
    <li>Kupnja ostaje uz vaš Apple ID ili Google račun i može se vratiti na novom uređaju. Na iPhoneu i iPadu možete je podijeliti s obitelji putem Appleova Dijeljenja s obitelji.</li>
    <li>Kupnje se obavljaju preko Applea ili Googlea. <strong>Zahtjevi za povrat novca i jednostrani raskid ugovora</strong> idu preko njih, prema njihovim pravilima i zakonu: <a href="https://reportaproblem.apple.com/">Apple</a>, <a href="https://support.google.com/googleplay/answer/2479637?hl=hr">Google Play</a>. Ako nešto pođe po zlu, pišite nam i pomoći ćemo.</li>
  </ul>

  <h2>Ažuriranja i dostupnost</h2>
  <p>Trudimo se da igra dobro radi, ali ne možemo obećati da će biti bez pogrešaka. Ažuriranja mogu dodati ili promijeniti sadržaj. Nećemo oduzeti sadržaj Cijele pustolovine koju ste kupili. Igra radi bez interneta; samo kupnja i vraćanje zahtijevaju vezu s trgovinom.</p>

  <h2>Odgovornost</h2>
  <p>U mjeri u kojoj to zakon dopušta, igra se pruža „takva kakva jest“. U mjeri u kojoj to zakon dopušta, ne odgovaramo za neizravne gubitke nastale korištenjem igre. To se ograničenje ne odnosi na štetu koju prouzročimo namjerno ili krajnjom nepažnjom, na štetu zbog povrede života ili zdravlja ni na bilo koju drugu odgovornost koju nam zakon ne dopušta ograničiti. Pazite na vrijeme pred ekranom i na okolinu svojeg djeteta dok igra.</p>

  <h2>Vaša potrošačka prava</h2>
  <p><strong>Ništa u ovim uvjetima ne uklanja niti ograničava prava koja kao potrošač imate prema zakonu.</strong></p>

  <h2>Mjerodavno pravo</h2>
  <p>Na ove se uvjete primjenjuje pravo Republike Turske. Ako ste potrošač, i dalje se primjenjuju obvezna pravila o zaštiti potrošača zemlje u kojoj živite, a možete se obratiti i sudovima vlastite zemlje. U Turskoj se možete obratiti i povjerenstvima za potrošačku arbitražu i potrošačkim sudovima. Ako nešto pođe po zlu, molimo vas da nam najprije pišete; većina se problema tako brzo riješi.</p>

  <h2>Izmjene ovih uvjeta</h2>
  <p>Ove uvjete možemo ažurirati. Datum na vrhu pokazuje najnoviju verziju. Ako nastavite koristiti igru nakon izmjene, prihvaćate novu verziju.</p>

  <h2>Kontakt</h2>
  <p>Moon Arc Works<br>${h.mail}</p>`,
  support: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Hrabra vjeverica</p>
  <h1>Podrška</h1>
  <p class="lead">Trebate pomoć? Pišite nam; čitamo svaku poruku i obično odgovaramo u roku od nekoliko dana.</p>
  <div class="actions"><a class="btn btn-gold" href="mailto:${h.MAIL}?subject=Fluffytail">${h.MAIL}</a></div>
  <p class="muted">Pomaže nam ako navedete svoj uređaj (na primjer iPhone 13 ili Galaxy Tab A8), verziju sustava i što se dogodilo. Molimo vas da ne šaljete osobne podatke koji nam nisu potrebni. Djeco: zamolite odraslu osobu da piše umjesto vas.</p>

  <h2>Pitanja roditelja</h2>

  <details>
    <summary>Kako vratiti Cijelu pustolovinu?</summary>
    <div>
      <p>Igra pri pokretanju provjerava trgovinu, pa se na novom uređaju ili nakon ponovne instalacije Cijela pustolovina obično sama vrati. Ako se ne vrati:</p>
      <ol>
        <li>Provjerite je li uređaj prijavljen istim Apple ID-om ili Google računom kojim je kupljena i je li povezan s internetom.</li>
        <li>Otvorite igru, u glavnom izborniku dodirnite zupčanik (Postavke), a zatim okruglu strelicu (Vrati kupnju).</li>
        <li>Odgovorite na pitanje za odrasle.</li>
      </ol>
      <p>I dalje je zaključana? Pišite nam i navedite datum s računa iz trgovine (molimo bez podataka o kartici).</p>
    </div>
  </details>

  <details>
    <summary>Može li cijela obitelj koristiti jednu kupnju?</summary>
    <div>
      <p><strong>iPhone i iPad:</strong> da. Cijela pustolovina podržava Appleovo Dijeljenje s obitelji, pa je članovi vaše grupe za Dijeljenje s obitelji mogu vratiti na vlastitim uređajima sa svojim Apple ID-om, ako je dijeljenje kupnji uključeno.</p>
      <p><strong>Android:</strong> Google Play ne dijeli kupnje unutar aplikacija putem Obiteljske zbirke. Kupnja radi na svakom Android uređaju prijavljenom Google računom kojim je obavljena.</p>
    </div>
  </details>

  <details>
    <summary>Što uključuje Cijela pustolovina? Postoji li pretplata?</summary>
    <div>
      <p>Prva dva poglavlja igraju se bez kupnje. Jedna jedina, jednokratna kupnja otključava Cijelu pustolovinu: poglavlja od 3 do 16, sa Zimskom zemljom, otokom, gradom i Mjesecom. Nema pretplate i ništa drugo se ne kupuje. Cijena je prikazana u trgovini u vašoj valuti, a iznos se naplaćuje s vašeg Apple ili Google računa.</p>
    </div>
  </details>

  <details>
    <summary>Kako spriječiti da dijete nešto kupi slučajno?</summary>
    <div>
      <p>Svaka kupnja i svako vraćanje najprije postavljaju pitanje za odrasle (množenje). Možete uključiti i Pitaj za kupnju (Appleovo Dijeljenje s obitelji) ili odobrenja kupnji u Google Family Linku, ili zahtijevati lozinku za kupnje u postavkama App Storea ili Google Playa.</p>
    </div>
  </details>

  <details>
    <summary>Kako dobiti povrat novca?</summary>
    <div>
      <p>Plaća se Appleu ili Googleu, pa povrat novca rješavaju oni: na iPhoneu i iPadu na <a href="https://reportaproblem.apple.com/">reportaproblem.apple.com</a>, na Androidu iz povijesti narudžbi u Google Playu (<a href="https://support.google.com/googleplay/answer/2479637?hl=hr">Googleova pomoć za povrat novca</a>). Sami ne možemo vratiti novac za kupnje, ali rado ćemo pomoći ako je nešto pošlo po zlu.</p>
    </div>
  </details>

  <details>
    <summary>Kako obrisati napredak i početi ispočetka?</summary>
    <div>
      <p>U glavnom izborniku dodirnite zupčanik (Postavke), zatim kantu (Obriši napredak) i odgovorite na pitanje za odrasle. Briše se samo spremljena igra djeteta koje trenutačno igra i njegova igra kreće od početka. Ostale spremljene igre i Cijela pustolovina ostaju. Brisanjem igre s uređaja uklanja se sve što je spremila.</p>
    </div>
  </details>

  <details>
    <summary>Mogu li braća i sestre imati svaki svoju igru?</summary>
    <div>
      <p>Da. Postoje tri mjesta za spremanje, po jedno za svako dijete, prikazana kao tri lica. Dodirnite lice gore lijevo u glavnom izborniku, a zatim odaberite tko igra. Svako dijete zadržava svoj napredak i zvjezdice; Cijela pustolovina, postavke i fotografije zajedničke su cijeloj obitelji.</p>
    </div>
  </details>

  <details>
    <summary>Može li se igrati s kontrolerom?</summary>
    <div>
      <p>Da. Spojite kontroler i igrajte: lijeva palica služi za trčanje, A za skok, X vrti rep, desna palica okreće kameru, a Start pauzira igru. Gumbi na zaslonu skrivaju se dok se koristi kontroler i vraćaju se kad dodirnete zaslon. Neki zasloni, poput pitanja za odrasle, i dalje traže dodir.</p>
    </div>
  </details>

  <details>
    <summary>Treba li internet?</summary>
    <div>
      <p>Ne. Igra radi potpuno bez interneta, u avionu ili u autu. Samo za kupnju ili vraćanje Cijele pustolovine treba veza s App Storeom ili Google Playem.</p>
    </div>
  </details>

  <details>
    <summary>Na kojim jezicima govori?</summary>
    <div>
      <p>Na 39 jezika. Igra se pokreće na jeziku vašeg uređaja; za promjenu dodirnite zupčanik (Postavke), a zatim globus.</p>
      <p class="langs">${h.langList}</p>
    </div>
  </details>

  <details>
    <summary>Na kojim uređajima radi?</summary>
    <div>
      <ul>
        <li><strong>iPhone i iPad</strong> sa sustavom iOS ili iPadOS 17 ili novijim.</li>
        <li><strong>Android</strong> mobiteli i tableti sa sustavom Android 10 ili novijim i 64-bitnim procesorom.</li>
      </ul>
      <p>Riječ je o 3D igri, pa na novijim uređajima radi glađe. Igra se u vodoravnom položaju.</p>
    </div>
  </details>

  <details>
    <summary>Ima li reklama? Prikuplja li igra podatke?</summary>
    <div>
      <p>Bez reklama, bez praćenja, bez računa i bez chata, a igra ne prikuplja osobne podatke. Spremljene igre ostaju na uređaju. Pročitajte cijela <a href="${p.privacy}">pravila privatnosti</a>.</p>
    </div>
  </details>

  <details>
    <summary>Dijete je zapelo. Što sada?</summary>
    <div>
      <p>Ako zagonetka predugo traje, doleti mala plava ptičica i pokaže put, a strelica na zaslonu uvijek pokazuje sljedeći cilj. Nije problem ni ako ponestane srca: igra se nastavlja od posljednje kontrolne točke.</p>
    </div>
  </details>

  <div class="links">
    <a class="btn btn-ghost" href="${p.game}">O igri</a>
    <a class="btn btn-ghost" href="${p.privacy}">Pravila privatnosti</a>
  </div>`,
};
