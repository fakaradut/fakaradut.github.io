// Fluffytail legal pages in Romanian: translated from the English in ../fluffytail.mjs.
export default {
  updated: '17 decembrie 2026',
  t: {
    locale: 'ro_RO',
    language: 'Limba',
    game: 'Fluffytail: Aventura Veveriței',
    skip: 'Sari la conținut', home: 'Moon Arc Works – pagina principală',
    nav: { game: 'Joc', privacy: 'Confidențialitate', terms: 'Termeni', support: 'Asistență' },
    foot: { studio: 'Moon Arc Works', contact: 'Contact', label: 'Subsol' },
    pages: {
      privacy: {
        title: 'Politica de confidențialitate – Fluffytail: Aventura Veveriței | Moon Arc Works',
        desc: 'Fluffytail: Aventura Veveriței nu colectează date personale: fără reclame, fără analize, fără urmărire, fără conturi. Salvările rămân pe dispozitiv.',
      },
      terms: {
        title: 'Termeni de utilizare – Fluffytail: Aventura Veveriței | Moon Arc Works',
        desc: 'Termeni de utilizare pentru părinți: licența, achiziția unică Aventura completă, Partajarea familială, rambursările prin Apple sau Google și drepturile tale de consumator.',
      },
      support: {
        title: 'Asistență – Fluffytail: Aventura Veveriței | Moon Arc Works',
        desc: 'Ajutor pentru părinți: restaurarea Aventurii complete, Partajarea familială, ștergerea salvării, limbile și dispozitivele compatibile pentru Fluffytail: Aventura Veveriței.',
      },
    },
  },
  privacy: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Aventura Veveriței</p>
  <h1>Politica de confidențialitate</h1>
  <p class="updated">Ultima actualizare: <time datetime="${h.iso}">${h.updated}</time></p>

  <div class="box">
    <h2>Pe scurt</h2>
    <ul>
      <li>Jocul nu colectează <strong>nicio dată personală</strong> de la nimeni, nici de la copii.</li>
      <li>Fără reclame, fără analize, fără urmărire, fără conturi și fără chat. Jocul merge offline și nu trimite nimic nici nouă, nici altcuiva.</li>
      <li>Progresul și setările sunt salvate doar pe dispozitivul tău (și în propria ta copie de rezervă iCloud sau Google, dacă folosești una) și le poți șterge oricând.</li>
      <li>Singura achiziție opțională este gestionată de Apple sau Google. Doar pentru ea comunică jocul cu App Store sau Google Play pe dispozitiv. Nu vedem niciodată datele de plată.</li>
    </ul>
  </div>

  <h2>Cine suntem și cum ne poți contacta</h2>
  <p><strong>Fluffytail: Aventura Veveriței</strong> (în engleză <span lang="en">Fluffytail: Squirrel Adventure</span>; „jocul”) este dezvoltat și publicat de <strong>Moon Arc Works</strong> („noi”). Singurele date personale care ajung vreodată la noi sunt e-mailurile pe care ni le trimiți, iar Moon Arc Works răspunde de ele (este „operatorul” în sensul RGPD și „<span lang="tr">veri sorumlusu</span>” în sensul KVKK din Turcia). Pentru orice întrebare despre confidențialitate, scrie-ne la ${h.mail}.</p>
  <p>Această politică se aplică jocului pe iPhone, iPad și Android, precum și acestor pagini web.</p>

  <h2>Ce colectează jocul</h2>
  <p><strong>Nimic.</strong> Jocul nu colectează, nu stochează la noi, nu folosește, nu partajează și nu vinde nicio dată personală. Mai exact, jocul:</p>
  <ul>
    <li>nu cere niciodată nume, vârstă, zi de naștere, adresă de e-mail, număr de telefon, fotografie, voce sau locație și nu are niciun loc unde acestea să poată fi scrise;</li>
    <li>nu are conturi, autentificare, chat, listă de prieteni, clasamente și nicio modalitate de a partaja ceva cu alți jucători;</li>
    <li>nu afișează reclame și nu conține software (SDK-uri) de publicitate, analiză, raportare a erorilor, rețele sociale sau urmărire de la nimeni;</li>
    <li>nu citește identificatorul de publicitate (IDFA sau ID-ul de publicitate Android) și niciun alt identificator al dispozitivului;</li>
    <li>nu trimite nimic nici nouă, nici altcuiva și nu are servere de-ale noastre cu care să comunice. Singura sa conexiune este cu App Store sau Google Play pe dispozitiv, pentru achiziția descrisă mai jos: la pornirea jocului, pentru a verifica dacă Aventura completă a fost cumpărată și pentru a-i afișa prețul în moneda ta, și atunci când un adult o cumpără sau o restaurează. Fără conexiune, jocul merge la fel.</li>
  </ul>

  <h2>Ce rămâne pe dispozitivul tău</h2>
  <p>Pentru ca copilul tău să poată continua de unde a rămas, jocul salvează câteva lucruri în spațiul său privat de stocare de pe dispozitiv:</p>
  <ul>
    <li>progresul, pentru cel mult trei copii (câte o salvare pentru fiecare): capitolele la care s-a ajuns, ghindele de aur, stelele, costumele și abțibildurile;</li>
    <li>setările: volumul muzicii și al sunetelor, vibrațiile, comenzile și limba;</li>
    <li>dacă Aventura completă este deblocată;</li>
    <li>pozele făcute cu modul foto al jocului. Ele rămân în joc; nu sunt adăugate în biblioteca ta de fotografii.</li>
  </ul>
  <p>Nimic din toate acestea nu este trimis nici nouă, nici altcuiva și nimic nu îl identifică pe copilul tău.</p>
  <ul>
    <li><strong>iPhone și iPad:</strong> dacă folosești Backup iCloud sau faci backup pe un computer, copia de rezervă Apple poate include salvările jocului <strong>și pozele din modul foto</strong>, în propriul tău cont. Noi nu avem acces la ea.</li>
    <li><strong>Android:</strong> dacă backupul este activat, copia de rezervă Google poate include salvările, setările și informația dacă Aventura completă este deblocată (niciodată pozele), în propriul tău cont Google. Nici la ea nu avem acces.</li>
  </ul>

  <h2>Cât timp sunt păstrate datele și cum le ștergi</h2>
  <p>Salvările rămân pe dispozitiv până le ștergi tu. Nu păstrăm nimic despre tine sau copilul tău, pentru că din joc nu ajunge nimic la noi.</p>
  <ul>
    <li><strong>Începe de la capăt:</strong> în meniul principal, atinge rotița (Setări), apoi coșul (Șterge salvarea) și răspunde la întrebarea pentru adulți. Astfel se șterge progresul copilului care joacă acum; celelalte salvări rămân, iar Aventura completă rămâne deblocată.</li>
    <li><strong>Șterge tot:</strong> șterge jocul de pe dispozitiv. Astfel dispar salvările, setările și pozele din modul foto. O achiziție nu se pierde niciodată: rămâne legată de ID-ul tău Apple sau de contul tău Google și poate fi restaurată (vezi <a href="${p.support}">Asistență</a>).</li>
  </ul>
  <p>Deoarece jocul nu colectează date personale, nu există niciun consimțământ de dat sau de retras. Dacă ne-ai scris vreodată un e-mail, ne poți cere oricând să ștergem acele mesaje (vezi mai jos).</p>

  <h2>Achiziții</h2>
  <p>Primele două capitole se joacă fără cumpărare. O singură achiziție opțională, plătită o singură dată, Aventura completă, deblochează restul. Înainte de cumpărare sau de restaurare apare mai întâi o întrebare pentru adulți.</p>
  <ul>
    <li>Achiziția se face prin App Store de la Apple sau prin Google Play. Apple sau Google gestionează plata conform propriilor politici de confidențialitate (<a href="https://www.apple.com/legal/privacy/">Apple</a>, <a href="https://policies.google.com/privacy?hl=ro">Google</a>).</li>
    <li>Pentru aceasta, jocul conține componentele de achiziție ale Apple și Google, printr-un plugin open-source. Ele comunică doar cu magazinul: la pornirea jocului (pentru a verifica achiziția și a afla prețul) și la cumpărare sau restaurare.</li>
    <li><strong>Android:</strong> biblioteca de achiziții a Google (Google Play Billing) cere ea însăși permisiunea de acces la internet. Google poate primi date tehnice de diagnosticare despre funcționarea acestei biblioteci, conform propriei politici de confidențialitate. Acestea ajung la Google, niciodată la noi.</li>
    <li>Nu vedem niciodată numele tău, contul, cardul sau alte date de plată. Jocul află de la magazinul de pe dispozitiv doar dacă Aventura completă a fost cumpărată și care este prețul ei. Apple și Google ne trimit rapoarte de vânzări care nu te identifică.</li>
  </ul>

  <h2>Terți</h2>
  <p>Nu partajăm, nu vindem și nu închiriem nicio dată și nicio dată despre tine sau copilul tău nu ajunge din joc la noi sau la vreun alt terț. Jocul este construit cu motorul open-source Godot, care nu trimite nimic. Dacă acest lucru s-ar schimba vreodată, orice partener ar trebui să protejeze datele cel puțin la fel de bine cum cer această politică și regulile Apple și Google pentru aplicațiile pentru copii, iar noi am actualiza mai întâi această politică și etichetele de confidențialitate din magazine.</p>
  <p>Dacă ai activat în setările dispozitivului partajarea cu dezvoltatorii de aplicații, Apple sau Google ne pot arăta rapoarte anonime despre blocări și performanță (de exemplu modelul dispozitivului, versiunea sistemului și locul în care s-a oprit jocul). Apple și Google le colectează conform propriilor politici; ele nu te identifică nici pe tine, nici pe copilul tău, iar noi le folosim doar pentru a repara erori. Poți dezactiva oricând această opțiune: pe iPhone și iPad din Configurări › Confidențialitate și securitate › Analiză și îmbunătățiri, iar pe Android din setările de utilizare și diagnosticare ale dispozitivului.</p>

  <h2>Confidențialitatea copiilor</h2>
  <p>Fluffytail este făcut pentru copii între 6 și 8 ani și este destinat categoriei Copii din App Store și programului pentru familii din Google Play. Respectăm Legea SUA privind protecția vieții private online a copiilor (COPPA), regulile RGPD din UE și din Regatul Unit privind datele copiilor și legi similare, cum ar fi KVKK din Turcia. Deoarece jocul nu colectează informații personale, nu trebuie niciodată să ceară unui copil sau unui părinte date personale sau consimțământ.</p>
  <p>Un copil nu poate introduce date personale, nu poate partaja poze, nu poate vorbi cu alți jucători și nu poate ieși din joc atingând un link. Cumpărarea, restaurarea unei achiziții, ștergerea salvării și tot ce duce în afara jocului (inclusiv această politică și pagina de evaluare din magazin) sunt protejate de o întrebare pentru adulți.</p>

  <h2>Dacă ne scrii</h2>
  <p><strong>Ce:</strong> adresa ta de e-mail și ce ne scrii.<br><strong>De ce și temeiul juridic:</strong> ca să-ți răspundem (art. 6 alin. (1) lit. (b) și (f) din RGPD, art. 5 alin. (2) lit. (c) și (f) din KVKK).</p>
  <p>Le folosim doar ca să-ți răspundem; nu te adăugăm niciodată pe o listă de e-mail și nu partajăm mesajul tău. E-mailurile ajung la noi prin furnizorii noștri: Cloudflare, Inc. (SUA), care redirecționează mesajele trimise la adresa noastră, și Google (SUA, Irlanda), care găzduiește căsuța poștală, fiecare conform propriei politici de confidențialitate. Asta înseamnă că e-mailul tău este transferat în afara Turciei și a SEE, în SUA. Din Turcia, transferul este necesar pentru a răspunde cererii tale (art. 9 alin. (6) lit. (b) din KVKK). Din SEE și din Regatul Unit, transferul se bazează pe decizia privind caracterul adecvat pentru Cadrul UE-SUA privind confidențialitatea datelor sau pe clauzele contractuale standard ale UE.</p>
  <p>Ștergem conversațiile de asistență atunci când nu mai sunt necesare, cel târziu la 12 luni după ultimul mesaj, și mai devreme dacă ne ceri. <strong>Pentru copii: roagă un adult să ne scrie în locul tău.</strong></p>

  <h2>Drepturile tale</h2>
  <p>În funcție de locul în care trăiești (de exemplu în temeiul RGPD, al RGPD din Regatul Unit, al KVKK, al COPPA sau al legilor statelor din SUA), tu sau părintele ori tutorele copilului tău puteți întreba dacă prelucrăm date personale despre voi, de ce și cine le primește; puteți cere rectificarea sau ștergerea lor ori restricționarea prelucrării; vă puteți opune utilizării lor; puteți cere o copie; și puteți cere despăgubiri dacă o prelucrare ilegală v-a produs un prejudiciu.</p>
  <p>Pentru joc, răspunsul e simplu: nu deținem nicio dată. Pentru e-mailurile pe care ni le-ai trimis, scrie-ne la ${h.mail} și îți vom răspunde <strong>în cel mult 30 de zile</strong>, gratuit.</p>
  <p><strong>Plângeri:</strong></p>
  <ul>
    <li>În SEE: la autoritatea de protecție a datelor din țara în care locuiești sau lucrezi (<a href="https://www.edpb.europa.eu/about-edpb/about-edpb/members_en">listă</a>).</li>
    <li>În Regatul Unit: la <a href="https://ico.org.uk"><span lang="en">ICO</span></a>.</li>
    <li>În SUA: la Comisia Federală pentru Comerț (FTC) sau la procurorul general al statului tău.</li>
    <li>În Turcia: trebuie mai întâi să te adresezi nouă (art. 13 din KVKK). Dacă refuzăm, dacă găsești răspunsul nostru insuficient sau dacă nu răspundem în 30 de zile, poți depune o plângere la <a href="https://www.kvkk.gov.tr">Consiliul pentru Protecția Datelor cu Caracter Personal</a> în termen de 30 de zile de la data la care ai aflat răspunsul nostru și, în orice caz, în termen de 60 de zile de la cererea ta (art. 14 din KVKK).</li>
  </ul>

  <h2>Securitate</h2>
  <p>Salvările sunt păstrate în spațiul privat de stocare al jocului, pe care sistemul de operare îl protejează de alte aplicații. Plățile trec prin sistemele securizate proprii ale Apple și Google, iar e-mailurile noastre circulă prin conexiuni criptate.</p>

  <h2>Aceste pagini web</h2>
  <p>moonarcworks.com nu folosește cookie-uri, analize sau instrumente de urmărire. Site-ul este găzduit pe GitHub Pages (GitHub, Inc., SUA) și livrat prin Cloudflare; ca orice server web, acestea pot păstra pentru scurt timp jurnale tehnice, de exemplu adrese IP, pentru ca site-ul să rămână sigur și funcțional. Paginile noastre rețin câteva alegeri, cum ar fi limba aleasă, în propriul tău browser; aceste informații nu părăsesc niciodată dispozitivul tău.</p>

  <h2>Modificări ale acestei politici</h2>
  <p>Dacă modificăm această politică, vom actualiza această pagină și data din partea de sus. Dacă am vrea vreodată ca jocul să colecteze date, am modifica această politică și etichetele de confidențialitate din magazine înainte ca acea actualizare să ajungă la tine și am cere consimțământul verificabil al unui părinte oriunde legea o impune.</p>

  <h2>Contact</h2>
  <p>Moon Arc Works<br>${h.mail}</p>`,
  terms: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Aventura Veveriței</p>
  <h1>Termeni de utilizare</h1>
  <p class="updated">Ultima actualizare: <time datetime="${h.iso}">${h.updated}</time></p>
  <p class="lead">Acești termeni se adresează părinților și tutorilor.</p>

  <h2>Cine oferă jocul</h2>
  <p><strong>Fluffytail: Aventura Veveriței</strong> („jocul”) este dezvoltat și publicat de <strong>Moon Arc Works</strong> („noi”). Pentru orice întrebare: ${h.mail}.</p>
  <p>Descărcând jocul sau lăsându-ți copilul să-l joace, accepți acești termeni. Dacă ai descărcat jocul din App Store, se aplică și <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Acordul de licență standard pentru utilizatorul final</a> al Apple, pe care acești termeni îl completează. <a href="${p.privacy}">Politica de confidențialitate</a> explică faptul că jocul nu colectează date personale.</p>

  <h2>Licența de utilizare</h2>
  <p>Îți acordăm o licență personală, netransferabilă și neexclusivă, pentru ca familia ta să joace jocul pe dispozitivele tale, în scopuri personale și necomerciale. Codul, personajele, grafica, muzica și textele jocului ne aparțin. Nu copia jocul, nu-l modifica, nu-l supune ingineriei inverse și nu-l revinde, cu excepția cazurilor în care legea permite expres acest lucru. Componentele open-source și fonturile din joc sunt supuse propriilor licențe, enumerate în joc pe pagina Setări › Licențe.</p>

  <h2>Primele capitole și Aventura completă</h2>
  <ul>
    <li>Primele două capitole se joacă fără cumpărare. Nu există reclame și nici abonament.</li>
    <li><strong>Aventura completă</strong> este o achiziție opțională, plătită o singură dată, care deblochează restul capitolelor. Prețul ei este afișat în magazin, în moneda ta, înainte de cumpărare. Plata se debitează din contul tău Apple sau Google când confirmi achiziția.</li>
    <li>Cumpărarea și restaurarea sunt protejate de o întrebare pentru adulți. Poți activa și funcția Cere să cumperi de la Apple sau aprobările din Google Family Link.</li>
    <li>Achiziția rămâne legată de ID-ul tău Apple sau de contul tău Google și poate fi restaurată pe un dispozitiv nou. Pe iPhone și iPad poate fi partajată cu familia ta prin Partajarea familială Apple.</li>
    <li>Achizițiile se fac prin Apple sau Google. <strong>Cererile de rambursare și de retragere</strong> se depun prin intermediul acestora, conform regulilor lor și legii: <a href="https://reportaproblem.apple.com/">Apple</a>, <a href="https://support.google.com/googleplay/answer/2479637?hl=ro">Google Play</a>. Dacă ceva nu merge bine, scrie-ne și te ajutăm.</li>
  </ul>

  <h2>Actualizări și disponibilitate</h2>
  <p>Ne străduim ca jocul să funcționeze bine, dar nu putem promite că va fi lipsit de erori. Actualizările pot adăuga sau modifica conținut. Nu vom retrage conținutul unei Aventuri complete pe care ai cumpărat-o. Jocul merge offline; doar cumpărarea și restaurarea au nevoie de o conexiune la magazin.</p>

  <h2>Răspundere</h2>
  <p>În măsura permisă de lege, jocul este oferit „ca atare”. În măsura permisă de lege, nu răspundem pentru pierderile indirecte rezultate din utilizarea jocului. Această limitare nu se aplică daunelor pe care le provocăm intenționat sau din culpă gravă, vătămărilor aduse vieții sau sănătății și nici oricărei alte răspunderi pe care legea nu ne permite să o limităm. Te rugăm să urmărești timpul petrecut în fața ecranului și ce se află în jurul copilului tău cât timp se joacă.</p>

  <h2>Drepturile tale de consumator</h2>
  <p><strong>Nimic din acești termeni nu elimină și nu limitează drepturile pe care le ai prin lege în calitate de consumator.</strong></p>

  <h2>Legea aplicabilă</h2>
  <p>Acești termeni sunt guvernați de legile Republicii Turcia. Dacă ești consumator, regulile obligatorii de protecție a consumatorilor din țara în care locuiești se aplică în continuare și te poți adresa instanțelor din propria țară. În Turcia te poți adresa și comisiilor de arbitraj pentru consumatori și instanțelor pentru consumatori. Dacă ceva nu merge bine, te rugăm să ne scrii mai întâi; majoritatea problemelor se rezolvă repede așa.</p>

  <h2>Modificări ale acestor termeni</h2>
  <p>Putem actualiza acești termeni. Data din partea de sus arată cea mai recentă versiune. Dacă folosești în continuare jocul după o modificare, accepți noua versiune.</p>

  <h2>Contact</h2>
  <p>Moon Arc Works<br>${h.mail}</p>`,
  support: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Aventura Veveriței</p>
  <h1>Asistență</h1>
  <p class="lead">Ai nevoie de ajutor? Scrie-ne; citim fiecare mesaj și de obicei răspundem în câteva zile.</p>
  <div class="actions"><a class="btn btn-gold" href="mailto:${h.MAIL}?subject=Fluffytail">${h.MAIL}</a></div>
  <p class="muted">Ne ajută să ne spui ce dispozitiv ai (de exemplu iPhone 13 sau Galaxy Tab A8), versiunea sistemului și ce s-a întâmplat. Te rugăm să nu trimiți date personale de care nu avem nevoie. Pentru copii: roagă un adult să scrie în locul tău.</p>

  <h2>Întrebările părinților</h2>

  <details>
    <summary>Cum restaurez Aventura completă?</summary>
    <div>
      <p>Jocul verifică magazinul la pornire, așa că pe un dispozitiv nou sau după reinstalare Aventura completă revine de obicei de la sine. Dacă nu revine:</p>
      <ol>
        <li>Asigură-te că dispozitivul este conectat cu același ID Apple sau cont Google cu care a fost cumpărată și că are internet.</li>
        <li>Deschide jocul, atinge rotița din meniul principal (Setări), apoi săgeata rotundă (Restaurează achiziția).</li>
        <li>Răspunde la întrebarea pentru adulți.</li>
      </ol>
      <p>Tot blocată? Scrie-ne și spune-ne data de pe chitanța din magazin (fără datele cardului, te rugăm).</p>
    </div>
  </details>

  <details>
    <summary>Poate folosi toată familia o singură achiziție?</summary>
    <div>
      <p><strong>iPhone și iPad:</strong> da. Aventura completă acceptă Partajarea familială Apple, așa că membrii grupului tău de Partajare familială o pot restaura pe propriile dispozitive, cu propriul ID Apple, atâta timp cât partajarea achizițiilor este activată.</p>
      <p><strong>Android:</strong> Google Play nu partajează achizițiile în aplicație prin Biblioteca familiei. Achiziția funcționează pe orice dispozitiv Android conectat cu contul Google cu care a fost cumpărată.</p>
    </div>
  </details>

  <details>
    <summary>Ce include Aventura completă? Există abonament?</summary>
    <div>
      <p>Primele două capitole se joacă fără cumpărare. O singură achiziție, plătită o singură dată, deblochează Aventura completă: capitolele 3–16, cu Țara Iernii, insula, orașul și Luna. Nu există abonament și nimic altceva de cumpărat. Prețul apare în magazin în moneda ta, iar plata se debitează din contul tău Apple sau Google.</p>
    </div>
  </details>

  <details>
    <summary>Cum împiedic copilul să cumpere din greșeală?</summary>
    <div>
      <p>Orice cumpărare și orice restaurare cer mai întâi răspunsul la o întrebare pentru adulți (o înmulțire). Poți activa și Cere să cumperi (Partajare familială Apple) sau aprobările pentru achiziții din Google Family Link ori poți cere o parolă pentru achiziții în setările App Store sau Google Play.</p>
    </div>
  </details>

  <details>
    <summary>Cum primesc banii înapoi?</summary>
    <div>
      <p>Plățile se fac către Apple sau Google, așa că rambursările sunt gestionate de acestea: pe iPhone și iPad la <a href="https://reportaproblem.apple.com/">reportaproblem.apple.com</a>, pe Android din istoricul comenzilor din Google Play (<a href="https://support.google.com/googleplay/answer/2479637?hl=ro">ajutorul Google pentru rambursări</a>). Nu putem rambursa noi achizițiile, dar te ajutăm cu plăcere dacă ceva nu a mers bine.</p>
    </div>
  </details>

  <details>
    <summary>Cum șterg salvarea și o iau de la capăt?</summary>
    <div>
      <p>În meniul principal, atinge rotița (Setări), apoi coșul (Șterge salvarea) și răspunde la întrebarea pentru adulți. Se șterge doar salvarea copilului care joacă acum, iar jocul lui începe de la început. Celelalte salvări și Aventura completă rămân. Dacă ștergi jocul de pe dispozitiv, dispare tot ce a salvat.</p>
    </div>
  </details>

  <details>
    <summary>Pot frații și surorile să aibă fiecare jocul lui?</summary>
    <div>
      <p>Da. Există trei salvări, câte una pentru fiecare copil, afișate ca trei fețe. Atinge fața din stânga sus a meniului principal, apoi alege cine joacă. Fiecare copil își păstrează propriul progres și propriile stele; Aventura completă, setările și pozele sunt comune pentru toată familia.</p>
    </div>
  </details>

  <details>
    <summary>Putem juca cu un controller?</summary>
    <div>
      <p>Da. Conectează un controller și joacă: stick-ul stâng e pentru alergat, A pentru sărit, X învârte coada, stick-ul drept rotește camera, iar Start pune pauză. Butoanele de pe ecran se ascund cât timp folosești controllerul și revin când atingi ecranul. Unele ecrane, cum ar fi întrebarea pentru adulți, au nevoie în continuare de o atingere.</p>
    </div>
  </details>

  <details>
    <summary>Are nevoie de internet?</summary>
    <div>
      <p>Nu. Jocul merge complet offline, în avion sau în mașină. Doar cumpărarea sau restaurarea Aventurii complete are nevoie de conexiune la App Store sau Google Play.</p>
    </div>
  </details>

  <details>
    <summary>Ce limbi vorbește?</summary>
    <div>
      <p>39 de limbi. Jocul pornește în limba dispozitivului tău; ca s-o schimbi, atinge rotița (Setări) și apoi globul.</p>
      <p class="langs">${h.langList}</p>
    </div>
  </details>

  <details>
    <summary>Pe ce dispozitive merge?</summary>
    <div>
      <ul>
        <li><strong>iPhone și iPad</strong> cu iOS sau iPadOS 17 sau mai nou.</li>
        <li>Telefoane și tablete <strong>Android</strong> cu Android 10 sau mai nou și procesor pe 64 de biți.</li>
      </ul>
      <p>Este un joc 3D, așa că pe dispozitivele mai noi rulează mai fluid. Se joacă în modul peisaj.</p>
    </div>
  </details>

  <details>
    <summary>Are reclame? Colectează jocul date?</summary>
    <div>
      <p>Fără reclame, fără urmărire, fără conturi și fără chat, iar jocul nu colectează date personale. Salvările rămân pe dispozitiv. Citește întreaga <a href="${p.privacy}">politică de confidențialitate</a>.</p>
    </div>
  </details>

  <details>
    <summary>Copilul meu s-a blocat. Ce facem acum?</summary>
    <div>
      <p>Dacă un puzzle durează prea mult, o mică pasăre albastră vine în zbor să arate drumul, iar o săgeată de pe ecran indică mereu următorul obiectiv. Nici dacă se termină inimile nu e nicio problemă: jocul continuă de la ultimul punct de control.</p>
    </div>
  </details>

  <div class="links">
    <a class="btn btn-ghost" href="${p.game}">Despre joc</a>
    <a class="btn btn-ghost" href="${p.privacy}">Politica de confidențialitate</a>
  </div>`,
};
