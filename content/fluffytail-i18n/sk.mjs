// Fluffytail legal pages in Slovak: translated from the English in ../fluffytail.mjs.
export default {
  updated: '17. decembra 2026',
  t: {
    locale: 'sk_SK',
    language: 'Jazyk',
    game: 'Fluffytail: Odvážna veverička',
    skip: 'Prejsť na obsah', home: 'Moon Arc Works – úvodná stránka',
    nav: { game: 'Hra', privacy: 'Súkromie', terms: 'Podmienky', support: 'Podpora' },
    foot: { studio: 'Moon Arc Works', contact: 'Kontakt', label: 'Päta stránky' },
    pages: {
      privacy: {
        title: 'Zásady ochrany súkromia – Fluffytail: Odvážna veverička | Moon Arc Works',
        desc: 'Fluffytail: Odvážna veverička nezbiera žiadne osobné údaje: žiadne reklamy, žiadna analytika, žiadne sledovanie ani účty. Uložené hry zostávajú v zariadení.',
      },
      terms: {
        title: 'Podmienky používania – Fluffytail: Odvážna veverička | Moon Arc Works',
        desc: 'Podmienky používania pre rodičov: licencia, jednorazový nákup Celého dobrodružstva, Rodinné zdieľanie, vrátenie peňazí cez Apple alebo Google a vaše spotrebiteľské práva.',
      },
      support: {
        title: 'Podpora – Fluffytail: Odvážna veverička | Moon Arc Works',
        desc: 'Pomoc pre rodičov: obnovenie Celého dobrodružstva, Rodinné zdieľanie, zmazanie postupu, jazyky a požiadavky na zariadenie pre hru Fluffytail: Odvážna veverička.',
      },
    },
  },

  privacy: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Odvážna veverička</p>
  <h1>Zásady ochrany súkromia</h1>
  <p class="updated">Posledná aktualizácia: <time datetime="${h.iso}">${h.updated}</time></p>

  <div class="box">
    <h2>Stručne</h2>
    <ul>
      <li>Hra od nikoho, ani od detí, nezbiera <strong>žiadne osobné údaje</strong>.</li>
      <li>Žiadne reklamy, žiadna analytika, žiadne sledovanie, účty ani chat. Hra funguje offline a nič neposiela nám ani nikomu inému.</li>
      <li>Postup a nastavenia sa ukladajú len vo vašom zariadení (a vo vašej vlastnej zálohe iCloud alebo Google, ak ju používate) a kedykoľvek ich môžete zmazať.</li>
      <li>Jediný, nepovinný nákup zabezpečuje Apple alebo Google. Len kvôli nemu sa hra spája s App Storom alebo Google Play v zariadení. Žiadne platobné údaje nikdy nevidíme.</li>
    </ul>
  </div>

  <h2>Kto sme a ako nás kontaktovať</h2>
  <p><strong>Fluffytail: Odvážna veverička</strong> (po anglicky <span lang="en">Fluffytail: Squirrel Adventure</span>; „hra“) vyvíja a vydáva <strong>Moon Arc Works</strong> („my“). Jediné osobné údaje, ktoré sa k nám kedy dostanú, sú e-maily, ktoré nám pošlete, a zodpovedá za ne Moon Arc Works („prevádzkovateľ“ podľa GDPR, „<span lang="tr">veri sorumlusu</span>“ podľa tureckého zákona KVKK). So všetkým, čo sa týka súkromia, sa obráťte na ${h.mail}.</p>
  <p>Tieto zásady sa vzťahujú na hru pre iPhone, iPad a Android a na tieto webové stránky.</p>

  <h2>Čo hra zhromažďuje</h2>
  <p><strong>Nič.</strong> Hra nezhromažďuje, na našej strane neukladá, nepoužíva, nezdieľa ani nepredáva žiadne osobné údaje. Konkrétne:</p>
  <ul>
    <li>nikdy sa nepýta na meno, vek, dátum narodenia, e-mailovú adresu, telefónne číslo, fotku, hlas ani polohu a nemá žiadne miesto, kam by sa dali zadať;</li>
    <li>nemá účty, prihlasovanie, chat, zoznam priateľov, rebríčky ani žiadny spôsob, ako niečo zdieľať s inými hráčmi;</li>
    <li>nezobrazuje reklamy a neobsahuje od nikoho žiadny softvér (SDK) na reklamu, analytiku, hlásenie pádov, sociálne siete ani sledovanie;</li>
    <li>nečíta reklamný identifikátor (IDFA ani reklamné ID Androidu) ani žiadny iný identifikátor zariadenia;</li>
    <li>nič neposiela nám ani nikomu inému a nemá žiadne naše servery, s ktorými by komunikovala. Jediné spojenie nadväzuje s App Storom alebo Google Play v zariadení kvôli nákupu opísanému nižšie: pri spustení hry, aby overila, či bolo Celé dobrodružstvo kúpené, a zobrazila jeho cenu vo vašej mene, a keď ho dospelý kupuje alebo obnovuje. Bez pripojenia sa hra hrá úplne rovnako.</li>
  </ul>

  <h2>Čo zostáva vo vašom zariadení</h2>
  <p>Aby dieťa mohlo pokračovať tam, kde skončilo, hra ukladá niekoľko vecí do svojho vlastného súkromného úložiska v zariadení:</p>
  <ul>
    <li>postup najviac troch detí (každé má jednu pozíciu na uloženie): dosiahnuté kapitoly, zlaté žalude, hviezdy, kostýmy a nálepky;</li>
    <li>nastavenia: hlasitosť hudby a zvukov, vibrácie, ovládanie a jazyk;</li>
    <li>či je Celé dobrodružstvo odomknuté;</li>
    <li>obrázky nasnímané vo fotorežime hry. Zostávajú v hre; nepridávajú sa do vašej knižnice fotiek.</li>
  </ul>
  <p>Nič z toho sa neposiela nám ani nikomu inému a nič z toho vaše dieťa neidentifikuje.</p>
  <ul>
    <li><strong>iPhone a iPad:</strong> ak používate zálohu na iCloude alebo zálohujete do počítača, záloha od Apple môže obsahovať uložené hry <strong>a obrázky z fotorežimu</strong> vo vašom vlastnom účte. Nemáme k nej prístup.</li>
    <li><strong>Android:</strong> ak je zálohovanie zapnuté, záloha od Google môže obsahovať uložené hry, nastavenia a informáciu, či je Celé dobrodružstvo odomknuté (nikdy fotky), vo vašom vlastnom účte Google. Ani k nej nemáme prístup.</li>
  </ul>

  <h2>Ako dlho sa údaje uchovávajú a ako ich zmazať</h2>
  <p>Uložené hry zostávajú v zariadení, kým ich nezmažete. O vás ani o vašom dieťati nič neuchovávame, pretože z hry sa k nám nič nedostane.</p>
  <ul>
    <li><strong>Začať odznova:</strong> v hlavnej ponuke ťuknite na ozubené koliesko (Nastavenia), potom na kôš (Zmazať postup) a odpovedzte na otázku pre dospelých. Tým sa zmaže postup dieťaťa, ktoré práve hrá; ostatné uložené hry zostanú a Celé dobrodružstvo zostane odomknuté.</li>
    <li><strong>Zmazať všetko:</strong> odstráňte hru zo zariadenia. Tým sa odstránia uložené hry, nastavenia a všetky obrázky z fotorežimu. Nákup sa nikdy nestratí: zostáva pri vašom Apple ID alebo účte Google a dá sa obnoviť (pozrite si stránku <a href="${p.support}">Podpora</a>).</li>
  </ul>
  <p>Keďže hra nezbiera žiadne osobné údaje, nie je čo odsúhlasiť ani odvolať. Ak od vás máme nejaké e-maily, môžete nás kedykoľvek požiadať o ich zmazanie (pozrite nižšie).</p>

  <h2>Nákupy</h2>
  <p>Prvé dve kapitoly sa hrajú bez nákupu. Zvyšok odomkne jediný nepovinný, jednorazový nákup – Celé dobrodružstvo. Pred kúpou alebo obnovením sa najprv objaví otázka pre dospelých.</p>
  <ul>
    <li>Nákup prebieha cez App Store od Apple alebo Google Play. Platbu spracúva Apple alebo Google podľa svojich vlastných zásad ochrany súkromia (<a href="https://www.apple.com/legal/privacy/">Apple</a>, <a href="https://policies.google.com/privacy?hl=sk">Google</a>).</li>
    <li>Na tento účel hra obsahuje nákupné komponenty Apple a Google, a to prostredníctvom open-source doplnku. Komunikujú len s obchodom: pri spustení hry (aby overili nákup a načítali jeho cenu) a pri kúpe alebo obnovení.</li>
    <li><strong>Android:</strong> nákupná knižnica Google (Google Play Billing) si sama vyžaduje povolenie na prístup k internetu. Google môže podľa svojich vlastných zásad ochrany súkromia dostávať technické diagnostické údaje o tom, ako táto knižnica funguje. Tie idú spoločnosti Google, nikdy nám.</li>
    <li>Nikdy nevidíme vaše meno, účet, kartu ani žiadne iné platobné údaje. Hra sa od obchodu v zariadení dozvie len to, či bolo Celé dobrodružstvo kúpené, a jeho cenu. Apple a Google nám posielajú prehľady predaja, ktoré vás neidentifikujú.</li>
  </ul>

  <h2>Tretie strany</h2>
  <p>Žiadne údaje nezdieľame, nepredávame ani neprenajímame a žiadne údaje o vás ani o vašom dieťati sa z hry nedostanú k nám ani k žiadnej inej tretej strane. Hra je postavená na open-source engine Godot, ktorý nič neposiela. Ak by sa to niekedy zmenilo, každý partner by musel chrániť údaje aspoň tak dobre, ako to vyžadujú tieto zásady a pravidlá Apple a Google pre detské aplikácie, a my by sme najprv aktualizovali tieto zásady a štítky ochrany súkromia v obchodoch.</p>
  <p>Ak máte v nastaveniach zariadenia zapnuté zdieľanie s vývojármi aplikácií, Apple alebo Google nám môžu zobrazovať anonymné hlásenia o pádoch a výkone (napríklad model zariadenia, verziu systému a miesto, kde sa hra zastavila). Apple a Google ich zhromažďujú podľa svojich vlastných zásad; neidentifikujú vás ani vaše dieťa a používame ich len na opravu chýb. Kedykoľvek to môžete vypnúť: na iPhone a iPade v ponuke Nastavenia › Súkromie a bezpečnosť › Analýza a vylepšenia, na Androide v nastaveniach používania a diagnostiky zariadenia.</p>

  <h2>Súkromie detí</h2>
  <p>Fluffytail je určený deťom vo veku 6 až 8 rokov a je pripravený pre kategóriu Deti v App Store a program Google Play pre rodiny. Dodržiavame americký zákon o ochrane súkromia detí na internete (COPPA), pravidlá GDPR v EÚ a Spojenom kráľovstve týkajúce sa údajov detí a podobné zákony, napríklad turecký zákon KVKK. Keďže hra nezbiera žiadne osobné údaje, nikdy nemusí žiadať dieťa ani rodiča o osobné údaje ani o súhlas.</p>
  <p>Dieťa nemôže zadať osobné údaje, zdieľať obrázky, rozprávať sa s inými hráčmi ani opustiť hru ťuknutím na odkaz. Nákup, obnovenie nákupu, zmazanie postupu a všetko, čo vedie von z hry (vrátane týchto zásad a stránky na hodnotenie v obchode), je chránené otázkou určenou dospelým.</p>

  <h2>Keď nám napíšete</h2>
  <p><strong>Čo:</strong> vaša e-mailová adresa a obsah správy.<br><strong>Prečo a právny základ:</strong> aby sme vám mohli odpovedať (čl. 6 ods. 1 písm. b) a f) GDPR, čl. 5 ods. 2 písm. c) a f) KVKK).</p>
  <p>Používame ich len na to, aby sme vám odpovedali; nikdy vás nepridáme do žiadneho zoznamu adresátov ani vašu správu nezdieľame. Naše e-maily k nám prichádzajú cez našich poskytovateľov: Cloudflare, Inc. (USA), ktorý preposiela poštu zaslanú na našu adresu, a Google (USA, Írsko), ktorý hosťuje poštovú schránku, každý podľa svojich vlastných zásad ochrany súkromia. To znamená, že sa váš e-mail prenáša mimo Turecka a EHP, do USA. Z Turecka je prenos nevyhnutný na vybavenie vašej žiadosti (čl. 9 ods. 6 písm. b) KVKK). Z EHP a Spojeného kráľovstva sa opiera o rozhodnutie o primeranosti pre rámec ochrany údajov medzi EÚ a USA alebo o štandardné zmluvné doložky EÚ.</p>
  <p>Konverzácie s podporou mažeme, keď už nie sú potrebné, najneskôr 12 mesiacov po poslednej správe, a skôr, ak o to požiadate. <strong>Deti: požiadajte, prosím, dospelého, nech nám napíše za vás.</strong></p>

  <h2>Vaše práva</h2>
  <p>Podľa toho, kde žijete (napríklad podľa GDPR, britského GDPR, KVKK, COPPA alebo zákonov jednotlivých štátov USA), môžete vy alebo rodič či zákonný zástupca vášho dieťaťa požiadať o informáciu, či o vás spracúvame osobné údaje, prečo a kto ich dostáva; požadovať ich opravu, vymazanie alebo obmedzenie spracúvania; namietať proti ich použitiu; požiadať o kópiu; a požadovať náhradu škody, ak vám ju spôsobilo nezákonné spracúvanie.</p>
  <p>Pri hre je odpoveď jednoduchá: žiadne údaje nemáme. Ohľadom e-mailov, ktoré od vás máme, píšte na ${h.mail} a odpovieme vám <strong>do 30 dní</strong>, bezplatne.</p>
  <p><strong>Sťažnosti:</strong></p>
  <ul>
    <li>V EHP: úradu na ochranu osobných údajov v krajine, kde žijete alebo pracujete (<a href="https://www.edpb.europa.eu/about-edpb/about-edpb/members_en">zoznam</a>).</li>
    <li>V Spojenom kráľovstve: úradu <a href="https://ico.org.uk"><span lang="en">ICO</span></a>.</li>
    <li>V USA: Federálnej obchodnej komisii (FTC) alebo generálnemu prokurátorovi vášho štátu.</li>
    <li>V Turecku: najprv sa musíte obrátiť na nás (čl. 13 KVKK). Ak vašu žiadosť odmietneme, ak považujete našu odpoveď za nedostatočnú alebo ak neodpovieme do 30 dní, môžete podať sťažnosť <a href="https://www.kvkk.gov.tr">Rade pre ochranu osobných údajov</a> do 30 dní odo dňa, keď sa s našou odpoveďou oboznámite, a v každom prípade do 60 dní od podania žiadosti (čl. 14 KVKK).</li>
  </ul>

  <h2>Bezpečnosť</h2>
  <p>Uložené hry sú v súkromnom úložisku hry, ktoré operačný systém chráni pred ostatnými aplikáciami. Platby prebiehajú cez vlastné zabezpečené systémy Apple a Google a naše e-maily putujú šifrovaným spojením.</p>

  <h2>Tieto webové stránky</h2>
  <p>moonarcworks.com nepoužíva žiadne súbory cookie, analytiku ani sledovacie nástroje. Web beží na GitHub Pages (GitHub, Inc., USA) a doručuje sa cez Cloudflare; rovnako ako každý webový server môžu tieto služby uchovávať krátkodobé technické záznamy, napríklad IP adresy, aby web zostal bezpečný a funkčný. Naše stránky si pamätajú niekoľko volieb, napríklad zvolený jazyk, vo vašom vlastnom prehliadači; tieto informácie nikdy neopustia vaše zariadenie.</p>

  <h2>Zmeny týchto zásad</h2>
  <p>Ak tieto zásady zmeníme, aktualizujeme túto stránku a dátum hore. Ak by sme niekedy chceli, aby hra zhromažďovala akékoľvek údaje, zmenili by sme tieto zásady a štítky ochrany súkromia v obchodoch skôr, než sa k vám taká aktualizácia dostane, a všade, kde to vyžaduje zákon, by sme požiadali o overiteľný súhlas rodiča.</p>

  <h2>Kontakt</h2>
  <p>Moon Arc Works<br>${h.mail}</p>`,

  terms: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Odvážna veverička</p>
  <h1>Podmienky používania</h1>
  <p class="updated">Posledná aktualizácia: <time datetime="${h.iso}">${h.updated}</time></p>
  <p class="lead">Tieto podmienky sú určené rodičom a zákonným zástupcom.</p>

  <h2>Kto hru poskytuje</h2>
  <p><strong>Fluffytail: Odvážna veverička</strong> („hra“) vyvíja a vydáva <strong>Moon Arc Works</strong> („my“). S akoukoľvek otázkou: ${h.mail}.</p>
  <p>Stiahnutím hry alebo tým, že ju dovolíte hrať svojmu dieťaťu, súhlasíte s týmito podmienkami. Ak bola hra stiahnutá z App Store, platí aj <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Štandardná licenčná zmluva s koncovým používateľom</a> od Apple a tieto podmienky ju dopĺňajú. <a href="${p.privacy}">Zásady ochrany súkromia</a> vysvetľujú, že hra nezbiera žiadne osobné údaje.</p>

  <h2>Licencia na používanie</h2>
  <p>Poskytujeme vám osobnú, neprenosnú a nevýhradnú licenciu, aby vaša rodina mohla hrať hru na vašich zariadeniach na osobné, nekomerčné účely. Kód hry, postavy, grafika, hudba a texty patria nám. Hru nekopírujte, neupravujte, neskúmajte spätným inžinierstvom ani ju ďalej nepredávajte, pokiaľ to zákon výslovne nedovoľuje. Open-source komponenty a písma v hre sa riadia vlastnými licenciami, ktoré sú uvedené v hre na stránke Nastavenia › Licencie.</p>

  <h2>Prvé kapitoly a Celé dobrodružstvo</h2>
  <ul>
    <li>Prvé dve kapitoly sa hrajú bez nákupu. Nie sú tu žiadne reklamy ani predplatné.</li>
    <li><strong>Celé dobrodružstvo</strong> je nepovinný, jednorazový nákup, ktorý odomkne zvyšné kapitoly. Jeho cena sa pred nákupom zobrazí v obchode vo vašej mene. Platba sa strhne z vášho účtu Apple alebo Google, keď nákup potvrdíte.</li>
    <li>Nákup a obnovenie chráni otázka určená dospelým. Môžete tiež zapnúť funkciu Žiadosť o kúpu od Apple alebo schvaľovanie nákupov v Google Family Link.</li>
    <li>Nákup zostáva pri vašom Apple ID alebo účte Google a dá sa obnoviť v novom zariadení. Na iPhone a iPade ho môžete zdieľať s rodinou cez Rodinné zdieľanie od Apple.</li>
    <li>Nákupy prebiehajú cez Apple alebo Google. <strong>Žiadosti o vrátenie peňazí a odstúpenie od zmluvy</strong> sa vybavujú u nich, podľa ich pravidiel a zákona: <a href="https://reportaproblem.apple.com/">Apple</a>, <a href="https://support.google.com/googleplay/answer/2479637?hl=sk">Google Play</a>. Ak sa niečo pokazí, napíšte nám a pomôžeme.</li>
  </ul>

  <h2>Aktualizácie a dostupnosť</h2>
  <p>Snažíme sa, aby hra fungovala dobre, ale nemôžeme sľúbiť, že bude bez chýb. Aktualizácie môžu obsah pridávať alebo meniť. Obsah kúpeného Celého dobrodružstva vám nevezmeme. Hra funguje offline; pripojenie k obchodu treba len na kúpu a obnovenie.</p>

  <h2>Zodpovednosť</h2>
  <p>V rozsahu povolenom zákonom sa hra poskytuje „tak, ako je“. V rozsahu povolenom zákonom nezodpovedáme za nepriame straty vzniknuté používaním hry. Toto obmedzenie sa nevzťahuje na škodu, ktorú spôsobíme úmyselne alebo z hrubej nedbanlivosti, na ujmu na živote alebo zdraví ani na inú zodpovednosť, ktorú nám zákon nedovoľuje obmedziť. Sledujte, prosím, čas strávený pri obrazovke a okolie dieťaťa počas hrania.</p>

  <h2>Vaše spotrebiteľské práva</h2>
  <p><strong>Nič v týchto podmienkach neodníma ani neobmedzuje práva, ktoré vám ako spotrebiteľovi dáva zákon.</strong></p>

  <h2>Rozhodné právo</h2>
  <p>Tieto podmienky sa riadia právom Tureckej republiky. Ak ste spotrebiteľ, stále platia kogentné pravidlá na ochranu spotrebiteľa krajiny, kde žijete, a môžete sa obrátiť na súdy svojej vlastnej krajiny. V Turecku sa môžete obrátiť aj na spotrebiteľské rozhodcovské komisie a spotrebiteľské súdy. Ak sa niečo pokazí, napíšte najprv nám; väčšinu problémov tak vyriešime rýchlo.</p>

  <h2>Zmeny týchto podmienok</h2>
  <p>Tieto podmienky môžeme aktualizovať. Dátum hore ukazuje najnovšiu verziu. Ak po zmene hru ďalej používate, prijímate novú verziu.</p>

  <h2>Kontakt</h2>
  <p>Moon Arc Works<br>${h.mail}</p>`,

  support: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Odvážna veverička</p>
  <h1>Podpora</h1>
  <p class="lead">Potrebujete pomôcť? Napíšte nám; čítame každú správu a zvyčajne odpovedáme do niekoľkých dní.</p>
  <div class="actions"><a class="btn btn-gold" href="mailto:${h.MAIL}?subject=Fluffytail">${h.MAIL}</a></div>
  <p class="muted">Pomôže nám, keď uvediete svoje zariadenie (napríklad iPhone 13 alebo Galaxy Tab A8), verziu jeho systému a čo sa stalo. Neposielajte, prosím, osobné údaje, ktoré nepotrebujeme. Deti: požiadajte dospelého, nech napíše za vás.</p>

  <h2>Otázky rodičov</h2>

  <details>
    <summary>Ako obnovím Celé dobrodružstvo?</summary>
    <div>
      <p>Hra pri spustení kontroluje obchod, takže v novom zariadení alebo po preinštalovaní sa Celé dobrodružstvo zvyčajne vráti samo. Ak nie:</p>
      <ol>
        <li>Skontrolujte, či je zariadenie prihlásené do toho istého Apple ID alebo účtu Google, z ktorého sa nákup uskutočnil, a či je online.</li>
        <li>Otvorte hru, v hlavnej ponuke ťuknite na ozubené koliesko (Nastavenia), potom na okrúhlu šípku (Obnoviť nákup).</li>
        <li>Odpovedzte na otázku pre dospelých.</li>
      </ol>
      <p>Stále zamknuté? Napíšte nám s dátumom potvrdenky z obchodu (prosím, bez údajov o karte).</p>
    </div>
  </details>

  <details>
    <summary>Môže jeden nákup používať celá rodina?</summary>
    <div>
      <p><strong>iPhone a iPad:</strong> áno. Celé dobrodružstvo podporuje Rodinné zdieľanie od Apple, takže členovia vašej skupiny Rodinného zdieľania ho môžu obnoviť vo svojich zariadeniach s vlastným Apple ID, ak je zapnuté zdieľanie nákupov.</p>
      <p><strong>Android:</strong> Google Play nezdieľa nákupy v aplikáciách cez Rodinnú knižnicu. Nákup funguje v každom zariadení s Androidom, ktoré je prihlásené do účtu Google, z ktorého sa uskutočnil.</p>
    </div>
  </details>

  <details>
    <summary>Čo obsahuje Celé dobrodružstvo? Je tu predplatné?</summary>
    <div>
      <p>Prvé dve kapitoly sa hrajú bez nákupu. Jediný jednorazový nákup odomkne Celé dobrodružstvo: kapitoly 3 až 16 so Zimnou ríšou, ostrovom, mestom a Mesiacom. Žiadne predplatné ani nič ďalšie na kúpu. Cena sa zobrazí v obchode vo vašej mene a platba sa strhne z vášho účtu Apple alebo Google.</p>
    </div>
  </details>

  <details>
    <summary>Ako zabrániť tomu, aby dieťa omylom niečo kúpilo?</summary>
    <div>
      <p>Pred každým nákupom a obnovením sa najprv objaví otázka pre dospelých (násobenie). Môžete tiež zapnúť Žiadosť o kúpu (Rodinné zdieľanie od Apple) alebo schvaľovanie nákupov v Google Family Link, prípadne v nastaveniach App Store alebo Google Play vyžadovať pri nákupoch heslo.</p>
    </div>
  </details>

  <details>
    <summary>Ako dostanem peniaze späť?</summary>
    <div>
      <p>Platby idú spoločnosti Apple alebo Google, takže vrátenie peňazí vybavujú oni: na iPhone a iPade na <a href="https://reportaproblem.apple.com/">reportaproblem.apple.com</a>, na Androide z histórie objednávok v Google Play (<a href="https://support.google.com/googleplay/answer/2479637?hl=sk">pomocník Google k vráteniu peňazí</a>). Sami peniaze za nákupy vrátiť nemôžeme, ale radi pomôžeme, ak sa niečo pokazilo.</p>
    </div>
  </details>

  <details>
    <summary>Ako zmažem postup a začnem odznova?</summary>
    <div>
      <p>V hlavnej ponuke ťuknite na ozubené koliesko (Nastavenia), potom na kôš (Zmazať postup) a odpovedzte na otázku pre dospelých. Zmaže sa len uložená hra dieťaťa, ktoré práve hrá, a jeho hra začne od začiatku. Ostatné uložené hry aj Celé dobrodružstvo zostanú. Odstránením hry zo zariadenia odstránite všetko, čo uložila.</p>
    </div>
  </details>

  <details>
    <summary>Môže mať každý súrodenec vlastnú hru?</summary>
    <div>
      <p>Áno. Sú tu tri pozície na uloženie, jedna pre každé dieťa, zobrazené ako tri tváričky. Ťuknite na tváričku vľavo hore v hlavnej ponuke a potom vyberte, kto hrá. Každé dieťa má svoj vlastný postup a hviezdy; Celé dobrodružstvo, nastavenia a fotky zdieľa celá rodina.</p>
    </div>
  </details>

  <details>
    <summary>Dá sa hrať s herným ovládačom?</summary>
    <div>
      <p>Áno. Pripojte herný ovládač a hrajte: ľavou páčkou sa beží, A je skok, X roztočí chvost, pravou páčkou sa otáča kamera a Start hru pozastaví. Tlačidlá na obrazovke sa počas používania ovládača skryjú a vrátia sa, keď sa dotknete obrazovky. Niektoré obrazovky, napríklad otázka pre dospelých, stále vyžadujú ťuknutie.</p>
    </div>
  </details>

  <details>
    <summary>Potrebuje hra internet?</summary>
    <div>
      <p>Nie. Hra funguje úplne offline, v lietadle aj v aute. Pripojenie k App Store alebo Google Play treba len na kúpu alebo obnovenie Celého dobrodružstva.</p>
    </div>
  </details>

  <details>
    <summary>Akými jazykmi hra hovorí?</summary>
    <div>
      <p>V 39 jazykoch. Hra sa spustí v jazyku vášho zariadenia; ak ho chcete zmeniť, ťuknite na ozubené koliesko (Nastavenia) a potom na zemeguľu.</p>
      <p class="langs">${h.langList}</p>
    </div>
  </details>

  <details>
    <summary>Na akých zariadeniach hra beží?</summary>
    <div>
      <ul>
        <li><strong>iPhone a iPad</strong> s iOS alebo iPadOS 17 či novším.</li>
        <li>Telefóny a tablety s <strong>Androidom</strong> 10 či novším a 64-bitovým procesorom.</li>
      </ul>
      <p>Je to 3D hra, takže na novších zariadeniach beží plynulejšie. Hrá sa na šírku.</p>
    </div>
  </details>

  <details>
    <summary>Sú v hre reklamy? Zbiera hra údaje?</summary>
    <div>
      <p>Žiadne reklamy, žiadne sledovanie, žiadne účty a žiadny chat a hra nezbiera žiadne osobné údaje. Uložené hry zostávajú v zariadení. Prečítajte si celé <a href="${p.privacy}">zásady ochrany súkromia</a>.</p>
    </div>
  </details>

  <details>
    <summary>Moje dieťa sa zaseklo. Čo teraz?</summary>
    <div>
      <p>Keď hádanka trvá pridlho, priletí malý modrý vtáčik a ukáže cestu a šípka na obrazovke vždy ukazuje na ďalší cieľ. Nevadí ani, keď sa minú srdiečka: hra pokračuje od posledného kontrolného bodu.</p>
    </div>
  </details>

  <div class="links">
    <a class="btn btn-ghost" href="${p.game}">O hre</a>
    <a class="btn btn-ghost" href="${p.privacy}">Ochrana súkromia</a>
  </div>`,
};
