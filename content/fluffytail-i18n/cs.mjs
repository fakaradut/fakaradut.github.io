// Fluffytail legal pages in Czech: translated from the English in ../fluffytail.mjs.
export default {
  updated: '17. prosince 2026',
  t: {
    locale: 'cs_CZ',
    language: 'Jazyk',
    game: 'Fluffytail: Veverčí výprava',
    skip: 'Přejít na obsah', home: 'Moon Arc Works – úvodní stránka',
    nav: { game: 'Hra', privacy: 'Soukromí', terms: 'Podmínky', support: 'Podpora' },
    foot: { studio: 'Moon Arc Works', contact: 'Kontakt', label: 'Zápatí' },
    pages: {
      privacy: {
        title: 'Zásady ochrany soukromí – Fluffytail: Veverčí výprava | Moon Arc Works',
        desc: 'Fluffytail: Veverčí výprava nesbírá žádné osobní údaje: žádné reklamy, žádná analytika, žádné sledování ani účty. Uložené hry zůstávají v zařízení.',
      },
      terms: {
        title: 'Podmínky použití – Fluffytail: Veverčí výprava | Moon Arc Works',
        desc: 'Podmínky použití pro rodiče: licence, jednorázový nákup Celého dobrodružství, Rodinné sdílení, vrácení peněz přes Apple nebo Google a vaše spotřebitelská práva.',
      },
      support: {
        title: 'Podpora – Fluffytail: Veverčí výprava | Moon Arc Works',
        desc: 'Pomoc pro rodiče: obnovení Celého dobrodružství, Rodinné sdílení, smazání postupu, jazyky a požadavky na zařízení pro hru Fluffytail: Veverčí výprava.',
      },
    },
  },

  privacy: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Veverčí výprava</p>
  <h1>Zásady ochrany soukromí</h1>
  <p class="updated">Poslední aktualizace: <time datetime="${h.iso}">${h.updated}</time></p>

  <div class="box">
    <h2>Stručně</h2>
    <ul>
      <li>Hra od nikoho, ani od dětí, nesbírá <strong>žádné osobní údaje</strong>.</li>
      <li>Žádné reklamy, žádná analytika, žádné sledování, účty ani chat. Hra funguje offline a nic neposílá nám ani nikomu jinému.</li>
      <li>Postup a nastavení se ukládají jen ve vašem zařízení (a ve vaší vlastní záloze na iCloudu nebo u Googlu, pokud ji používáte) a kdykoli je můžete smazat.</li>
      <li>Jediný, nepovinný nákup zajišťuje Apple nebo Google. Jen kvůli němu se hra spojuje s App Storem nebo Google Play v zařízení. Žádné platební údaje nikdy nevidíme.</li>
    </ul>
  </div>

  <h2>Kdo jsme a jak nás kontaktovat</h2>
  <p><strong>Fluffytail: Veverčí výprava</strong> (anglicky <span lang="en">Fluffytail: Squirrel Adventure</span>; „hra“) vyvíjí a vydává <strong>Moon Arc Works</strong> („my“). Jediné osobní údaje, které se k nám kdy dostanou, jsou e-maily, které nám pošlete, a odpovídá za ně Moon Arc Works („správce“ podle GDPR, „<span lang="tr">veri sorumlusu</span>“ podle tureckého zákona KVKK). Ve všech otázkách soukromí pište na ${h.mail}.</p>
  <p>Tyto zásady se vztahují na hru pro iPhone, iPad a Android a na tyto webové stránky.</p>

  <h2>Co hra shromažďuje</h2>
  <p><strong>Nic.</strong> Hra neshromažďuje, na naší straně neukládá, nepoužívá, nesdílí ani neprodává žádné osobní údaje. Konkrétně:</p>
  <ul>
    <li>nikdy se neptá na jméno, věk, datum narození, e-mailovou adresu, telefonní číslo, fotku, hlas ani polohu a nemá žádné místo, kam by se daly zadat;</li>
    <li>nemá účty, přihlašování, chat, seznam přátel, žebříčky ani žádný způsob, jak něco sdílet s jinými hráči;</li>
    <li>nezobrazuje reklamy a neobsahuje od nikoho žádný software (SDK) pro reklamu, analytiku, hlášení pádů, sociální sítě ani sledování;</li>
    <li>nečte reklamní identifikátor (IDFA ani reklamní ID Androidu) ani žádný jiný identifikátor zařízení;</li>
    <li>nic neposílá nám ani nikomu jinému a nemá žádné naše servery, se kterými by komunikovala. Jediné spojení navazuje s App Storem nebo Google Play v zařízení kvůli nákupu popsanému níže: při spuštění hry, aby ověřila, zda bylo Celé dobrodružství zakoupeno, a zobrazila jeho cenu ve vaší měně, a když ho dospělý kupuje nebo obnovuje. Bez připojení se hra hraje úplně stejně.</li>
  </ul>

  <h2>Co zůstává ve vašem zařízení</h2>
  <p>Aby dítě mohlo pokračovat tam, kde skončilo, ukládá hra několik věcí do svého vlastního soukromého úložiště v zařízení:</p>
  <ul>
    <li>postup až tří dětí (každé má jednu pozici pro uložení): dosažené kapitoly, zlaté žaludy, hvězdy, kostýmy a samolepky;</li>
    <li>nastavení: hlasitost hudby a zvuků, vibrace, ovládání a jazyk;</li>
    <li>zda je Celé dobrodružství odemčené;</li>
    <li>obrázky pořízené ve fotorežimu hry. Zůstávají ve hře; nepřidávají se do vaší knihovny fotek.</li>
  </ul>
  <p>Nic z toho se neposílá nám ani nikomu jinému a nic z toho vaše dítě neidentifikuje.</p>
  <ul>
    <li><strong>iPhone a iPad:</strong> pokud používáte zálohu na iCloudu nebo zálohujete do počítače, může záloha od Applu obsahovat uložené hry <strong>a obrázky z fotorežimu</strong> ve vašem vlastním účtu. Nemáme k ní přístup.</li>
    <li><strong>Android:</strong> pokud je zálohování zapnuté, může záloha od Googlu obsahovat uložené hry, nastavení a informaci, zda je Celé dobrodružství odemčené (nikdy fotky), ve vašem vlastním účtu Google. Ani k ní nemáme přístup.</li>
  </ul>

  <h2>Jak dlouho se údaje uchovávají a jak je smazat</h2>
  <p>Uložené hry zůstávají v zařízení, dokud je nesmažete. O vás ani o vašem dítěti nic neuchováváme, protože ze hry se k nám nic nedostane.</p>
  <ul>
    <li><strong>Začít znovu:</strong> v hlavní nabídce klepněte na ozubené kolo (Nastavení), pak na koš (Smazat postup) a odpovězte na otázku pro dospělé. Tím se smaže postup dítěte, které právě hraje; ostatní uložené hry zůstanou a Celé dobrodružství zůstane odemčené.</li>
    <li><strong>Smazat vše:</strong> smažte hru ze zařízení. Tím odstraníte uložené hry, nastavení a všechny obrázky z fotorežimu. Nákup se nikdy neztratí: zůstává u vašeho Apple ID nebo účtu Google a lze ho obnovit (viz <a href="${p.support}">Podpora</a>).</li>
  </ul>
  <p>Protože hra nesbírá žádné osobní údaje, není co odsouhlasit ani odvolat. Pokud od vás máme nějaké e-maily, můžete nás kdykoli požádat o jejich smazání (viz níže).</p>

  <h2>Nákupy</h2>
  <p>První dvě kapitoly se hrají bez nákupu. Zbytek odemkne jediný nepovinný, jednorázový nákup – Celé dobrodružství. Před nákupem nebo obnovením se nejdřív objeví otázka pro dospělé.</p>
  <ul>
    <li>Nákup probíhá přes App Store od Applu nebo Google Play. Platbu zpracovává Apple nebo Google podle svých vlastních zásad ochrany soukromí (<a href="https://www.apple.com/legal/privacy/">Apple</a>, <a href="https://policies.google.com/privacy?hl=cs">Google</a>).</li>
    <li>Kvůli tomu hra obsahuje nákupní komponenty Applu a Googlu, a to prostřednictvím open-source pluginu. Komunikují jen s obchodem: při spuštění hry (aby ověřily nákup a načetly jeho cenu) a při nákupu nebo obnovení.</li>
    <li><strong>Android:</strong> nákupní knihovna Googlu (Google Play Billing) si sama vyžaduje oprávnění k internetu. Google může podle svých vlastních zásad ochrany soukromí dostávat technické diagnostické údaje o tom, jak tato knihovna funguje. Ty jdou Googlu, nikdy nám.</li>
    <li>Nikdy nevidíme vaše jméno, účet, kartu ani žádné jiné platební údaje. Hra se od obchodu v zařízení dozví jen to, zda bylo Celé dobrodružství zakoupeno, a jeho cenu. Apple a Google nám posílají přehledy prodejů, které vás neidentifikují.</li>
  </ul>

  <h2>Třetí strany</h2>
  <p>Žádné údaje nesdílíme, neprodáváme ani nepronajímáme a žádné údaje o vás ani o vašem dítěti se ze hry nedostanou k nám ani k žádné jiné třetí straně. Hra je postavená na open-source enginu Godot, který nic neposílá. Pokud by se to někdy změnilo, musel by každý partner chránit údaje alespoň tak dobře, jak to vyžadují tyto zásady a pravidla Applu a Googlu pro dětské aplikace, a my bychom nejdřív aktualizovali tyto zásady a štítky ochrany soukromí v obchodech.</p>
  <p>Pokud máte v nastavení zařízení zapnuté sdílení s vývojáři aplikací, mohou nám Apple nebo Google zobrazovat anonymní hlášení o pádech a výkonu (například model zařízení, verzi systému a místo, kde se hra zastavila). Apple a Google je shromažďují podle svých vlastních zásad; neidentifikují vás ani vaše dítě a používáme je jen k opravě chyb. Kdykoli to můžete vypnout: na iPhonu a iPadu v Nastavení › Soukromí a zabezpečení › Analýza a vylepšení, na Androidu v nastavení využití a diagnostiky zařízení.</p>

  <h2>Soukromí dětí</h2>
  <p>Fluffytail je určený dětem ve věku 6 až 8 let a je připravený pro kategorii Děti v App Storu a program Google Play pro rodiny. Dodržujeme americký zákon o ochraně soukromí dětí na internetu (COPPA), pravidla GDPR v EU a Spojeném království týkající se údajů dětí a podobné zákony, například turecký zákon KVKK. Protože hra nesbírá žádné osobní údaje, nikdy nemusí žádat dítě ani rodiče o osobní údaje ani o souhlas.</p>
  <p>Dítě nemůže zadat osobní údaje, sdílet obrázky, mluvit s jinými hráči ani opustit hru klepnutím na odkaz. Nákup, obnovení nákupu, smazání postupu a vše, co vede ven ze hry (včetně těchto zásad a stránky pro hodnocení v obchodě), je chráněno otázkou určenou dospělým.</p>

  <h2>Když nám napíšete</h2>
  <p><strong>Co:</strong> vaše e-mailová adresa a obsah zprávy.<br><strong>Proč a právní základ:</strong> abychom vám mohli odpovědět (čl. 6 odst. 1 písm. b) a f) GDPR, čl. 5 odst. 2 písm. c) a f) KVKK).</p>
  <p>Používáme je jen k tomu, abychom vám odpověděli; nikdy vás nepřidáme do žádného seznamu adresátů ani vaši zprávu nesdílíme. Naše e-maily k nám putují přes naše poskytovatele: Cloudflare, Inc. (USA), který přeposílá poštu zaslanou na naši adresu, a Google (USA, Irsko), který hostuje poštovní schránku, každý podle svých vlastních zásad ochrany soukromí. To znamená, že se váš e-mail předává mimo Turecko a EHP, do USA. Z Turecka je předání nezbytné k vyřízení vaší žádosti (čl. 9 odst. 6 písm. b) KVKK). Z EHP a Spojeného království se opírá o rozhodnutí o odpovídající ochraně pro rámec EU-USA pro ochranu osobních údajů nebo o standardní smluvní doložky EU.</p>
  <p>Konverzace s podporou mažeme, jakmile už nejsou potřeba, nejpozději 12 měsíců po poslední zprávě, a dříve, pokud o to požádáte. <strong>Děti: požádejte prosím dospělého, ať nám napíše za vás.</strong></p>

  <h2>Vaše práva</h2>
  <p>Podle toho, kde žijete (například podle GDPR, britského GDPR, KVKK, COPPA nebo zákonů jednotlivých států USA), můžete vy nebo rodič či opatrovník vašeho dítěte požádat o informaci, zda o vás zpracováváme osobní údaje, proč a kdo je dostává; požadovat jejich opravu, výmaz nebo omezení zpracování; vznést námitku proti jejich použití; požádat o kopii; a požadovat náhradu škody, pokud vám ji způsobilo protiprávní zpracování.</p>
  <p>U hry je odpověď jednoduchá: žádné údaje nemáme. Ohledně e-mailů, které od vás máme, pište na ${h.mail} a odpovíme vám <strong>do 30 dnů</strong>, bezplatně.</p>
  <p><strong>Stížnosti:</strong></p>
  <ul>
    <li>V EHP: u úřadu pro ochranu osobních údajů v zemi, kde žijete nebo pracujete (<a href="https://www.edpb.europa.eu/about-edpb/about-edpb/members_en">seznam</a>).</li>
    <li>Ve Spojeném království: u úřadu <a href="https://ico.org.uk"><span lang="en">ICO</span></a>.</li>
    <li>V USA: u Federální obchodní komise (FTC) nebo u generálního prokurátora vašeho státu.</li>
    <li>V Turecku: nejdřív se musíte obrátit na nás (čl. 13 KVKK). Pokud vaši žádost odmítneme, pokud považujete naši odpověď za nedostatečnou nebo pokud neodpovíme do 30 dnů, můžete podat stížnost u <a href="https://www.kvkk.gov.tr">Rady pro ochranu osobních údajů</a> do 30 dnů ode dne, kdy se s naší odpovědí seznámíte, a v každém případě do 60 dnů od podání žádosti (čl. 14 KVKK).</li>
  </ul>

  <h2>Zabezpečení</h2>
  <p>Uložené hry jsou v soukromém úložišti hry, které operační systém chrání před ostatními aplikacemi. Platby probíhají přes vlastní zabezpečené systémy Applu a Googlu a naše e-maily putují šifrovaným spojením.</p>

  <h2>Tyto webové stránky</h2>
  <p>moonarcworks.com nepoužívá žádné soubory cookie, analytiku ani sledovací nástroje. Web běží na GitHub Pages (GitHub, Inc., USA) a je doručován přes Cloudflare; stejně jako každý webový server mohou tyto služby uchovávat krátkodobé technické záznamy, například IP adresy, aby web zůstal bezpečný a funkční. Naše stránky si pamatují několik voleb, například zvolený jazyk, ve vašem vlastním prohlížeči; tyto informace nikdy neopustí vaše zařízení.</p>

  <h2>Změny těchto zásad</h2>
  <p>Pokud tyto zásady změníme, aktualizujeme tuto stránku a datum nahoře. Kdybychom někdy chtěli, aby hra shromažďovala jakékoli údaje, změnili bychom tyto zásady a štítky ochrany soukromí v obchodech dřív, než se k vám taková aktualizace dostane, a všude, kde to vyžaduje zákon, bychom požádali o ověřitelný souhlas rodiče.</p>

  <h2>Kontakt</h2>
  <p>Moon Arc Works<br>${h.mail}</p>`,

  terms: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Veverčí výprava</p>
  <h1>Podmínky použití</h1>
  <p class="updated">Poslední aktualizace: <time datetime="${h.iso}">${h.updated}</time></p>
  <p class="lead">Tyto podmínky jsou určeny rodičům a zákonným zástupcům.</p>

  <h2>Kdo hru poskytuje</h2>
  <p><strong>Fluffytail: Veverčí výprava</strong> („hra“) vyvíjí a vydává <strong>Moon Arc Works</strong> („my“). S jakýmkoli dotazem: ${h.mail}.</p>
  <p>Stažením hry nebo tím, že ji dovolíte hrát svému dítěti, souhlasíte s těmito podmínkami. Pokud byla hra stažena z App Storu, platí také <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Standardní licenční smlouva s koncovým uživatelem</a> od Applu a tyto podmínky ji doplňují. <a href="${p.privacy}">Zásady ochrany soukromí</a> vysvětlují, že hra nesbírá žádné osobní údaje.</p>

  <h2>Licence k užívání</h2>
  <p>Poskytujeme vám osobní, nepřevoditelnou a nevýhradní licenci, aby vaše rodina mohla hrát hru na vašich zařízeních k osobním, nekomerčním účelům. Kód hry, postavy, grafika, hudba a texty patří nám. Hru nekopírujte, neupravujte, nezkoumejte zpětným inženýrstvím ani ji dál neprodávejte, pokud to zákon výslovně nedovoluje. Open-source komponenty a písma ve hře se řídí vlastními licencemi, které jsou uvedeny ve hře na stránce Nastavení › Licence.</p>

  <h2>První kapitoly a Celé dobrodružství</h2>
  <ul>
    <li>První dvě kapitoly se hrají bez nákupu. Nejsou tu žádné reklamy ani předplatné.</li>
    <li><strong>Celé dobrodružství</strong> je nepovinný, jednorázový nákup, který odemkne zbývající kapitoly. Jeho cena se před nákupem zobrazí v obchodě ve vaší měně. Platba se strhne z vašeho účtu Apple nebo Google, jakmile nákup potvrdíte.</li>
    <li>Nákup a obnovení chrání otázka určená dospělým. Můžete také zapnout funkci Žádost o koupi od Applu nebo schvalování nákupů v Google Family Link.</li>
    <li>Nákup zůstává u vašeho Apple ID nebo účtu Google a lze ho obnovit v novém zařízení. Na iPhonu a iPadu ho můžete sdílet s rodinou přes Rodinné sdílení od Applu.</li>
    <li>Nákupy probíhají přes Apple nebo Google. <strong>Žádosti o vrácení peněz a odstoupení od smlouvy</strong> se vyřizují u nich, podle jejich pravidel a zákona: <a href="https://reportaproblem.apple.com/">Apple</a>, <a href="https://support.google.com/googleplay/answer/2479637?hl=cs">Google Play</a>. Pokud se něco pokazí, napište nám a pomůžeme.</li>
  </ul>

  <h2>Aktualizace a dostupnost</h2>
  <p>Snažíme se, aby hra fungovala dobře, ale nemůžeme slíbit, že bude bez chyb. Aktualizace mohou obsah přidávat nebo měnit. Obsah zakoupeného Celého dobrodružství vám nevezmeme. Hra funguje offline; připojení k obchodu je potřeba jen k nákupu a obnovení.</p>

  <h2>Odpovědnost</h2>
  <p>V rozsahu povoleném zákonem je hra poskytována „tak, jak je“. V rozsahu povoleném zákonem neodpovídáme za nepřímé ztráty vzniklé používáním hry. Toto omezení se nevztahuje na škodu, kterou způsobíme úmyslně nebo z hrubé nedbalosti, na újmu na životě nebo zdraví ani na jinou odpovědnost, kterou nám zákon nedovoluje omezit. Hlídejte prosím čas strávený u obrazovky a okolí dítěte během hraní.</p>

  <h2>Vaše spotřebitelská práva</h2>
  <p><strong>Nic v těchto podmínkách neodnímá ani neomezuje práva, která vám jako spotřebiteli dává zákon.</strong></p>

  <h2>Rozhodné právo</h2>
  <p>Tyto podmínky se řídí právem Turecké republiky. Pokud jste spotřebitel, stále platí kogentní pravidla na ochranu spotřebitele země, kde žijete, a můžete se obrátit na soudy své vlastní země. V Turecku se můžete obrátit také na spotřebitelské rozhodčí komise a spotřebitelské soudy. Pokud se něco pokazí, napište nejdřív nám; většinu problémů tak vyřešíme rychle.</p>

  <h2>Změny těchto podmínek</h2>
  <p>Tyto podmínky můžeme aktualizovat. Datum nahoře ukazuje nejnovější verzi. Pokud po změně hru dál používáte, přijímáte novou verzi.</p>

  <h2>Kontakt</h2>
  <p>Moon Arc Works<br>${h.mail}</p>`,

  support: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Veverčí výprava</p>
  <h1>Podpora</h1>
  <p class="lead">Potřebujete pomoct? Napište nám; čteme každou zprávu a obvykle odpovídáme do několika dnů.</p>
  <div class="actions"><a class="btn btn-gold" href="mailto:${h.MAIL}?subject=Fluffytail">${h.MAIL}</a></div>
  <p class="muted">Pomůže nám, když uvedete své zařízení (například iPhone 13 nebo Galaxy Tab A8), verzi jeho systému a co se stalo. Neposílejte prosím osobní údaje, které nepotřebujeme. Děti: požádejte dospělého, ať napíše za vás.</p>

  <h2>Otázky rodičů</h2>

  <details>
    <summary>Jak obnovím Celé dobrodružství?</summary>
    <div>
      <p>Hra při spuštění kontroluje obchod, takže na novém zařízení nebo po přeinstalování se Celé dobrodružství obvykle vrátí samo. Pokud ne:</p>
      <ol>
        <li>Zkontrolujte, že je zařízení přihlášené ke stejnému Apple ID nebo účtu Google, ze kterého byl nákup proveden, a že je online.</li>
        <li>Otevřete hru, v hlavní nabídce klepněte na ozubené kolo (Nastavení), pak na kulatou šipku (Obnovit nákup).</li>
        <li>Odpovězte na otázku pro dospělé.</li>
      </ol>
      <p>Pořád zamčeno? Napište nám s datem účtenky z obchodu (prosím bez údajů o kartě).</p>
    </div>
  </details>

  <details>
    <summary>Může jeden nákup používat celá rodina?</summary>
    <div>
      <p><strong>iPhone a iPad:</strong> ano. Celé dobrodružství podporuje Rodinné sdílení od Applu, takže členové vaší skupiny Rodinného sdílení ho mohou obnovit na svých zařízeních s vlastním Apple ID, pokud je zapnuté sdílení nákupů.</p>
      <p><strong>Android:</strong> Google Play nesdílí nákupy v aplikacích přes Rodinnou knihovnu. Nákup funguje na každém zařízení s Androidem, které je přihlášené k účtu Google, ze kterého byl proveden.</p>
    </div>
  </details>

  <details>
    <summary>Co obsahuje Celé dobrodružství? Je tu předplatné?</summary>
    <div>
      <p>První dvě kapitoly se hrají bez nákupu. Jediný jednorázový nákup odemkne Celé dobrodružství: kapitoly 3 až 16 se Zimní říší, ostrovem, městem a Měsícem. Žádné předplatné ani nic dalšího ke koupi. Cena se zobrazí v obchodě ve vaší měně a platba se strhne z vašeho účtu Apple nebo Google.</p>
    </div>
  </details>

  <details>
    <summary>Jak zabránit tomu, aby dítě omylem něco koupilo?</summary>
    <div>
      <p>Před každým nákupem a obnovením se nejdřív objeví otázka pro dospělé (násobení). Můžete také zapnout Žádost o koupi (Rodinné sdílení od Applu) nebo schvalování nákupů v Google Family Link, případně v nastavení App Storu nebo Google Play vyžadovat k nákupům heslo.</p>
    </div>
  </details>

  <details>
    <summary>Jak dostanu peníze zpět?</summary>
    <div>
      <p>Platby jdou Applu nebo Googlu, takže vrácení peněz vyřizují oni: na iPhonu a iPadu na <a href="https://reportaproblem.apple.com/">reportaproblem.apple.com</a>, na Androidu z historie objednávek v Google Play (<a href="https://support.google.com/googleplay/answer/2479637?hl=cs">nápověda Googlu k vrácení peněz</a>). Sami peníze za nákupy vrátit nemůžeme, ale rádi pomůžeme, pokud se něco pokazilo.</p>
    </div>
  </details>

  <details>
    <summary>Jak smažu postup a začnu znovu?</summary>
    <div>
      <p>V hlavní nabídce klepněte na ozubené kolo (Nastavení), pak na koš (Smazat postup) a odpovězte na otázku pro dospělé. Smaže se jen uložená hra dítěte, které právě hraje, a jeho hra začne od začátku. Ostatní uložené hry i Celé dobrodružství zůstanou. Smazáním hry ze zařízení odstraníte vše, co uložila.</p>
    </div>
  </details>

  <details>
    <summary>Může mít každý sourozenec vlastní hru?</summary>
    <div>
      <p>Ano. Jsou tu tři pozice pro uložení, jedna pro každé dítě, zobrazené jako tři obličeje. Klepněte na obličej vlevo nahoře v hlavní nabídce a pak vyberte, kdo hraje. Každé dítě má svůj vlastní postup a hvězdy; Celé dobrodružství, nastavení a fotky sdílí celá rodina.</p>
    </div>
  </details>

  <details>
    <summary>Dá se hrát s herním ovladačem?</summary>
    <div>
      <p>Ano. Připojte herní ovladač a hrajte: levou páčkou se běhá, A je skok, X roztočí ocas, pravou páčkou se otáčí kamera a Start hru pozastaví. Tlačítka na obrazovce se při používání ovladače skryjí a vrátí se, když se dotknete obrazovky. Některé obrazovky, třeba otázka pro dospělé, stále vyžadují klepnutí.</p>
    </div>
  </details>

  <details>
    <summary>Potřebuje hra internet?</summary>
    <div>
      <p>Ne. Hra funguje úplně offline, v letadle i v autě. Připojení k App Storu nebo Google Play je potřeba jen ke koupi nebo obnovení Celého dobrodružství.</p>
    </div>
  </details>

  <details>
    <summary>Jakými jazyky hra mluví?</summary>
    <div>
      <p>Ve 39 jazycích. Hra se spustí v jazyce vašeho zařízení; chcete-li ho změnit, klepněte na ozubené kolo (Nastavení) a pak na zeměkouli.</p>
      <p class="langs">${h.langList}</p>
    </div>
  </details>

  <details>
    <summary>Na jakých zařízeních hra běží?</summary>
    <div>
      <ul>
        <li><strong>iPhone a iPad</strong> s iOS nebo iPadOS 17 či novějším.</li>
        <li>Telefony a tablety s <strong>Androidem</strong> 10 či novějším a 64bitovým procesorem.</li>
      </ul>
      <p>Je to 3D hra, takže na novějších zařízeních běží plynuleji. Hraje se na šířku.</p>
    </div>
  </details>

  <details>
    <summary>Jsou ve hře reklamy? Sbírá hra data?</summary>
    <div>
      <p>Žádné reklamy, žádné sledování, žádné účty a žádný chat a hra nesbírá žádné osobní údaje. Uložené hry zůstávají v zařízení. Přečtěte si celé <a href="${p.privacy}">zásady ochrany soukromí</a>.</p>
    </div>
  </details>

  <details>
    <summary>Moje dítě se zaseklo. Co teď?</summary>
    <div>
      <p>Když hádanka trvá moc dlouho, přiletí malý modrý ptáček a ukáže cestu a šipka na obrazovce vždycky ukazuje k dalšímu cíli. Nevadí ani, když dojdou srdíčka: hra pokračuje od posledního kontrolního bodu.</p>
    </div>
  </details>

  <div class="links">
    <a class="btn btn-ghost" href="${p.game}">O hře</a>
    <a class="btn btn-ghost" href="${p.privacy}">Ochrana soukromí</a>
  </div>`,
};
