// Fluffytail legal pages in Hungarian: translated from the English in ../fluffytail.mjs.
export default {
  updated: '2026. december 17.',
  t: {
    locale: 'hu_HU',
    language: 'Nyelv',
    game: 'Fluffytail: Mókuskaland',
    skip: 'Ugrás a tartalomhoz', home: 'Moon Arc Works – kezdőlap',
    nav: { game: 'Játék', privacy: 'Adatvédelem', terms: 'Feltételek', support: 'Támogatás' },
    foot: { studio: 'Moon Arc Works', contact: 'Kapcsolat', label: 'Lábléc' },
    pages: {
      privacy: {
        title: 'Adatvédelmi tájékoztató – Fluffytail: Mókuskaland | Moon Arc Works',
        desc: 'A Fluffytail: Mókuskaland nem gyűjt személyes adatokat: nincs reklám, nincs elemzés, nincs követés, nincs fiók. A mentések az eszközön maradnak.',
      },
      terms: {
        title: 'Felhasználási feltételek – Fluffytail: Mókuskaland | Moon Arc Works',
        desc: 'Felhasználási feltételek szülőknek: a licenc, a Teljes kaland egyszeri megvásárlása, Családi megosztás, visszatérítés az Apple-en vagy a Google-on keresztül és a fogyasztói jogaid.',
      },
      support: {
        title: 'Támogatás – Fluffytail: Mókuskaland | Moon Arc Works',
        desc: 'Segítség szülőknek: a Teljes kaland visszaállítása, Családi megosztás, a mentés törlése, nyelvek és eszközkövetelmények a Fluffytail: Mókuskaland játékhoz.',
      },
    },
  },

  privacy: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Mókuskaland</p>
  <h1>Adatvédelmi tájékoztató</h1>
  <p class="updated">Utolsó frissítés: <time datetime="${h.iso}">${h.updated}</time></p>

  <div class="box">
    <h2>Röviden</h2>
    <ul>
      <li>A játék senkitől, így a gyerekektől sem gyűjt <strong>semmilyen személyes adatot</strong>.</li>
      <li>Nincs reklám, elemzés, követés, fiók és csevegés. A játék internet nélkül működik, és semmit nem küld sem nekünk, sem másnak.</li>
      <li>Az előrehaladás és a beállítások csak az eszközödön (és a saját iCloud- vagy Google-biztonsági mentésedben, ha használsz ilyet) tárolódnak, és bármikor törölheted őket.</li>
      <li>Az egyetlen, nem kötelező vásárlást az Apple vagy a Google kezeli. A játék csak emiatt kapcsolódik az eszközön lévő App Store-hoz vagy a Google Play áruházhoz. Fizetési adatokat soha nem látunk.</li>
    </ul>
  </div>

  <h2>Kik vagyunk, és hogyan érhetsz el minket</h2>
  <p>A <strong>Fluffytail: Mókuskaland</strong> című játékot (angolul <span lang="en">Fluffytail: Squirrel Adventure</span>; „a játék”) a <strong>Moon Arc Works</strong> („mi”) fejleszti és adja ki. Az egyetlen személyes adat, amely valaha hozzánk jut, az általad küldött e-mail, és ezért az adatért a Moon Arc Works felel (a GDPR szerinti „adatkezelő”, a török KVKK szerinti „<span lang="tr">veri sorumlusu</span>”). Bármilyen adatvédelmi kérdéssel írj a ${h.mail} címre.</p>
  <p>Ez a tájékoztató a játék iPhone-, iPad- és Android-változatára, valamint ezekre a weboldalakra vonatkozik.</p>

  <h2>Mit gyűjt a játék</h2>
  <p><strong>Semmit.</strong> A játék semmilyen személyes adatot nem gyűjt, nem tárol a mi oldalunkon, nem használ fel, nem oszt meg és nem ad el. Különösen:</p>
  <ul>
    <li>soha nem kér nevet, életkort, születésnapot, e-mail-címet, telefonszámot, fényképet, hangot vagy helyadatot, és nincs is hová ilyesmit beírni;</li>
    <li>nincs benne fiók, bejelentkezés, csevegés, ismerőslista, ranglista, és semmit sem lehet megosztani más játékosokkal;</li>
    <li>nem jelenít meg reklámot, és semmilyen gyártótól származó reklám-, elemző, hibajelentő, közösségimédia- vagy követőszoftvert (SDK-t) sem tartalmaz;</li>
    <li>nem olvassa ki a hirdetésazonosítót (IDFA vagy androidos hirdetésazonosító), sem más eszközazonosítót;</li>
    <li>semmit nem küld sem nekünk, sem másnak, és nincsenek szervereink, amelyekkel kommunikálnia kellene. Egyetlen kapcsolata az eszközön lévő App Store-ral vagy a Google Play áruházzal van, az alább leírt vásárlás miatt: amikor a játék elindul, hogy megnézze, megvették-e a Teljes kalandot, és hogy a te pénznemedben mutassa az árát, valamint amikor egy felnőtt megvásárolja vagy visszaállítja. Kapcsolat nélkül is ugyanúgy játszható.</li>
  </ul>

  <h2>Mi marad az eszközödön</h2>
  <p>Hogy a gyereked ott folytathassa, ahol abbahagyta, a játék néhány dolgot a saját, privát tárhelyére ment az eszközön:</p>
  <ul>
    <li>legfeljebb három gyerek előrehaladását (mindegyiküknek egy mentési hely): az elért fejezeteket, az aranymakkokat, a csillagokat, a jelmezeket és a matricákat;</li>
    <li>a beállításokat: a zene és a hangok hangereje, rezgés, irányítás és nyelv;</li>
    <li>azt, hogy a Teljes kaland fel van-e oldva;</li>
    <li>a játék fotómódjában készült képeket. Ezek a játékon belül maradnak, nem kerülnek be a fotókönyvtáradba.</li>
  </ul>
  <p>Ezekből semmi nem jut el sem hozzánk, sem máshoz, és egyik sem azonosítja a gyerekedet.</p>
  <ul>
    <li><strong>iPhone és iPad:</strong> ha iCloud-mentést használsz, vagy számítógépre mentesz, az Apple biztonsági mentése a saját fiókodban tartalmazhatja a játék mentéseit <strong>és a fotómódban készült képeket</strong>. Ehhez nincs hozzáférésünk.</li>
    <li><strong>Android:</strong> ha be van kapcsolva a biztonsági mentés, a Google biztonsági mentése a saját Google-fiókodban tartalmazhatja a mentéseket, a beállításokat és azt, hogy a Teljes kaland fel van-e oldva (a fotókat soha). Ehhez sincs hozzáférésünk.</li>
  </ul>

  <h2>Meddig maradnak meg az adatok, és hogyan törölheted őket</h2>
  <p>A mentések addig maradnak az eszközön, amíg nem törlöd őket. Rólad és a gyerekedről semmit nem őrzünk meg, mert a játékból semmi sem jut el hozzánk.</p>
  <ul>
    <li><strong>Újrakezdés:</strong> a főmenüben koppints a fogaskerékre (Beállítások), majd a kukára (Mentés törlése), és válaszolj a felnőtteknek szóló kérdésre. Ez az éppen játszó gyerek előrehaladását törli; a többi mentés megmarad, és a Teljes kaland feloldva marad.</li>
    <li><strong>Minden törlése:</strong> töröld a játékot az eszközről. Ez eltávolítja a mentéseket, a beállításokat és a fotómódban készült képeket. A vásárlás soha nem vész el: az Apple ID-dhoz vagy Google-fiókodhoz kötve marad, és visszaállítható (lásd: <a href="${p.support}">Támogatás</a>).</li>
  </ul>
  <p>Mivel a játék nem gyűjt személyes adatot, nincs olyan hozzájárulás, amelyet meg kellene adni vagy vissza kellene vonni. Ha valaha írtál nekünk e-mailt, bármikor kérheted ezeknek az üzeneteknek a törlését (lásd lent).</p>

  <h2>Vásárlások</h2>
  <p>Az első két fejezet vásárlás nélkül játszható. A többit egyetlen nem kötelező, egyszeri vásárlás, a Teljes kaland nyitja meg. Vásárlás vagy visszaállítás előtt először egy felnőtteknek szóló kérdés jön.</p>
  <ul>
    <li>A vásárlás az Apple App Store-ján vagy a Google Play áruházon keresztül történik. A fizetést az Apple vagy a Google kezeli, a saját adatvédelmi irányelvei szerint (<a href="https://www.apple.com/legal/privacy/">Apple</a>, <a href="https://policies.google.com/privacy?hl=hu">Google</a>).</li>
    <li>Ehhez a játék egy nyílt forráskódú bővítményen keresztül tartalmazza az Apple és a Google vásárlási összetevőit. Ezek csak az áruházzal kommunikálnak: a játék indulásakor (hogy ellenőrizzék a vásárlást és lekérjék az árat), valamint vásárláskor és visszaállításkor.</li>
    <li><strong>Android:</strong> a Google vásárlási könyvtára (Google Play Billing) maga kéri az internet-hozzáférési engedélyt. A Google a saját adatvédelmi irányelvei szerint technikai diagnosztikai adatokat kaphat a könyvtár működéséről. Ezek a Google-hoz kerülnek, hozzánk soha.</li>
    <li>Soha nem látjuk a nevedet, a fiókodat, a kártyádat vagy más fizetési adatodat. A játék az eszközön lévő áruháztól csak azt tudja meg, hogy megvették-e a Teljes kalandot, és mennyibe kerül. Az Apple és a Google olyan értékesítési jelentéseket küld nekünk, amelyekből téged nem lehet azonosítani.</li>
  </ul>

  <h2>Harmadik felek</h2>
  <p>Semmilyen adatot nem osztunk meg, nem adunk el és nem adunk bérbe, és rólad vagy a gyerekedről semmilyen adat nem jut el a játékból sem hozzánk, sem más harmadik félhez. A játék a nyílt forráskódú Godot motorral készült, amely semmit nem küld. Ha ez valaha megváltozna, minden partnernek legalább olyan szinten kellene védenie az adatokat, ahogy ez a tájékoztató, valamint az Apple és a Google gyerekeknek szóló alkalmazásokra vonatkozó szabályai előírják, és előbb frissítenénk ezt a tájékoztatót és az áruházi adatvédelmi címkéket.</p>
  <p>Ha az eszközöd beállításaiban bekapcsoltad a megosztást az alkalmazásfejlesztőkkel, az Apple vagy a Google névtelen összeomlási és teljesítményjelentéseket mutathat nekünk (például a készülék típusát, a rendszer verzióját és azt, hol állt le a játék). Ezeket az Apple és a Google a saját szabályai szerint gyűjti; nem azonosítanak sem téged, sem a gyerekedet, és mi csak hibajavításra használjuk őket. Ezt bármikor kikapcsolhatod: iPhone-on és iPaden a Beállítások › Adatvédelem és biztonság › Elemzés és fejlesztések menüben, Androidon pedig az eszköz használati és diagnosztikai beállításaiban.</p>

  <h2>Gyerekek adatvédelme</h2>
  <p>A Fluffytail 6–8 éves gyerekeknek készült, és az App Store Gyerekek kategóriájába, illetve a Google Play családoknak szóló programjába szánjuk. Betartjuk az Egyesült Államok gyermekek online adatvédelméről szóló törvényét (COPPA), az uniós és a brit GDPR gyermekek adataira vonatkozó szabályait, valamint a hasonló törvényeket, például a török KVKK-t. Mivel a játék nem gyűjt személyes adatot, soha nem kell sem a gyerektől, sem a szülőtől személyes adatot vagy hozzájárulást kérnie.</p>
  <p>A gyerek nem tud személyes adatot beírni, képet megosztani, más játékosokkal beszélgetni, és egy linkre koppintva sem tudja elhagyni a játékot. A vásárlás, a vásárlás visszaállítása, a mentés törlése és minden, ami kivezet a játékból (ez a tájékoztató és az áruházi értékelőoldal is), egy felnőtteknek szóló kérdés mögött van.</p>

  <h2>Ha írsz nekünk</h2>
  <p><strong>Mit:</strong> az e-mail-címedet és azt, amit írsz.<br><strong>Miért és milyen jogalapon:</strong> hogy válaszolhassunk neked (GDPR 6. cikk (1) bekezdés b) és f) pont, KVKK 5. cikk (2) bekezdés c) és f) pont).</p>
  <p>Csak arra használjuk, hogy válaszoljunk neked; soha nem veszünk fel levelezőlistára, és nem osztjuk meg az üzenetedet. Az e-mailek a szolgáltatóinkon keresztül érnek el hozzánk: a Cloudflare, Inc. (USA) továbbítja a címünkre küldött leveleket, a Google (USA, Írország) pedig a postafiókot tárolja, mindegyik a saját adatvédelmi irányelvei szerint. Ez azt jelenti, hogy az e-mailed Törökországon és az EGT-n kívülre, az USA-ba kerül. Törökországból a továbbítás a kérésed megválaszolásához szükséges (KVKK 9. cikk (6) bekezdés b) pont). Az EGT-ből és az Egyesült Királyságból az EU–USA adatvédelmi keretrendszerről szóló megfelelőségi határozaton vagy az uniós általános adatvédelmi kikötéseken (standard szerződési feltételeken) alapul.</p>
  <p>Az ügyfélszolgálati levelezést töröljük, amikor már nincs rá szükség, legkésőbb 12 hónappal az utolsó üzenet után, kérésedre pedig hamarabb. <strong>Gyerekek: kérjetek meg egy felnőttet, hogy írjon nekünk helyettetek.</strong></p>

  <h2>Jogaid</h2>
  <p>Attól függően, hol élsz (például a GDPR, a brit GDPR, a KVKK, a COPPA vagy az egyes amerikai államok törvényei alapján), te, illetve gyerek esetén a szülője vagy gyámja megkérdezheti, hogy kezelünk-e rólad személyes adatot, milyen célból és ki kapja meg; kérheti a helyesbítését, a törlését vagy a kezelés korlátozását; tiltakozhat a felhasználása ellen; másolatot kérhet róla; és kártérítést követelhet, ha a jogellenes adatkezelés kárt okozott neked.</p>
  <p>A játék esetében egyszerű a válasz: nem tárolunk semmit. Az általad küldött e-mailekkel kapcsolatban írj a ${h.mail} címre, és <strong>30 napon belül</strong> díjmentesen válaszolunk.</p>
  <p><strong>Panasz:</strong></p>
  <ul>
    <li>Az EGT-ben: annak az országnak az adatvédelmi hatóságánál, ahol élsz vagy dolgozol (<a href="https://www.edpb.europa.eu/about-edpb/about-edpb/members_en">lista</a>).</li>
    <li>Az Egyesült Királyságban: az <a href="https://ico.org.uk"><span lang="en">ICO</span></a>-nál.</li>
    <li>Az USA-ban: a Szövetségi Kereskedelmi Bizottságnál (FTC) vagy az államod főügyészénél.</li>
    <li>Törökországban: először hozzánk kell fordulnod (KVKK 13. cikk). Ha elutasítjuk a kérésedet, ha a válaszunkat elégtelennek tartod, vagy ha 30 napon belül nem válaszolunk, a válaszunk megismerésétől számított 30 napon belül, de legkésőbb a kérelmed benyújtásától számított 60 napon belül panaszt tehetsz a török <a href="https://www.kvkk.gov.tr">Személyesadat-védelmi Testületnél</a> (KVKK 14. cikk).</li>
  </ul>

  <h2>Biztonság</h2>
  <p>A mentések a játék privát tárhelyén vannak, amelyet az operációs rendszer megvéd a többi alkalmazástól. A fizetések az Apple és a Google saját biztonságos rendszerein keresztül zajlanak, az e-mailjeink pedig titkosított kapcsolaton keresztül közlekednek.</p>

  <h2>Ezek a weboldalak</h2>
  <p>A moonarcworks.com nem használ sütiket, elemzőeszközöket vagy követőket. Az oldal a GitHub Pages szolgáltatáson fut (GitHub, Inc., USA), és a Cloudflare-en keresztül érhető el; mint minden webszerver, ezek is rövid ideig megőrzött technikai naplókat vezethetnek, például IP-címekről, hogy az oldal biztonságos és működőképes maradjon. Oldalaink néhány választásodat, például a kiválasztott nyelvet, a saját böngésződben jegyzik meg; ez soha nem hagyja el az eszközödet.</p>

  <h2>A tájékoztató módosítása</h2>
  <p>Ha módosítjuk ezt a tájékoztatót, frissítjük ezt az oldalt és a fenti dátumot. Ha valaha azt szeretnénk, hogy a játék bármilyen adatot gyűjtsön, még azelőtt módosítanánk ezt a tájékoztatót és az áruházi adatvédelmi címkéket, hogy a frissítés eljutna hozzád, és ahol a jogszabály előírja, a szülő ellenőrizhető hozzájárulását kérnénk.</p>

  <h2>Kapcsolat</h2>
  <p>Moon Arc Works<br>${h.mail}</p>`,

  terms: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Mókuskaland</p>
  <h1>Felhasználási feltételek</h1>
  <p class="updated">Utolsó frissítés: <time datetime="${h.iso}">${h.updated}</time></p>
  <p class="lead">Ezek a feltételek szülőknek és gondviselőknek szólnak.</p>

  <h2>Ki biztosítja a játékot</h2>
  <p>A <strong>Fluffytail: Mókuskaland</strong> című játékot („a játék”) a <strong>Moon Arc Works</strong> („mi”) fejleszti és adja ki. Bármilyen kérdéssel: ${h.mail}.</p>
  <p>A játék letöltésével, vagy azzal, hogy megengeded a gyerekednek, hogy játsszon vele, elfogadod ezeket a feltételeket. Ha az App Store-ból töltötted le a játékot, az Apple <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">szabványos végfelhasználói licencszerződése</a> is érvényes, és ezek a feltételek kiegészítik azt. Az <a href="${p.privacy}">adatvédelmi tájékoztató</a> elmagyarázza, hogy a játék nem gyűjt személyes adatot.</p>

  <h2>Felhasználási licenc</h2>
  <p>Személyes, át nem ruházható, nem kizárólagos licencet adunk neked arra, hogy a családod a te eszközeiden, személyes és nem kereskedelmi célra játsszon a játékkal. A játék kódja, szereplői, grafikája, zenéje és szövegei a mi tulajdonunkat képezik. Ne másold, ne módosítsd, ne fejtsd vissza és ne add el újra, kivéve, ha a jogszabály ezt kifejezetten megengedi. A játékban lévő nyílt forráskódú összetevőkre és betűtípusokra saját licencük vonatkozik; ezek a játék Beállítások › Licencek oldalán vannak felsorolva.</p>

  <h2>Az első fejezetek és a Teljes kaland</h2>
  <ul>
    <li>Az első két fejezet vásárlás nélkül játszható. Nincs reklám és nincs előfizetés.</li>
    <li>A <strong>Teljes kaland</strong> egy nem kötelező, egyszeri vásárlás, amely megnyitja a többi fejezetet. Az árát vásárlás előtt a te pénznemedben mutatja az áruház. A fizetést az Apple- vagy Google-fiókodra terhelik, amikor megerősíted a vásárlást.</li>
    <li>A vásárlás és a visszaállítás egy felnőtteknek szóló kérdés mögött van. Bekapcsolhatod az Apple Vásárlási engedélykérés funkcióját vagy a Google Family Link jóváhagyásait is.</li>
    <li>A vásárlás az Apple ID-dhoz vagy Google-fiókodhoz kötve marad, és új eszközön is visszaállítható. iPhone-on és iPaden az Apple Családi megosztás funkciójával megoszthatod a családoddal.</li>
    <li>A vásárlás az Apple-nél vagy a Google-nál történik. A <strong>visszatérítési és elállási kérelmeket</strong> is ők intézik, a saját szabályaik és a jogszabályok szerint: <a href="https://reportaproblem.apple.com/">Apple</a>, <a href="https://support.google.com/googleplay/answer/2479637?hl=hu">Google Play</a>. Ha valami gond van, írj nekünk, és segítünk.</li>
  </ul>

  <h2>Frissítések és elérhetőség</h2>
  <p>Azon dolgozunk, hogy a játék jól működjön, de nem ígérhetjük, hogy hibamentes lesz. A frissítések tartalmat adhatnak hozzá vagy módosíthatnak. A megvásárolt Teljes kaland tartalmát nem vesszük vissza. A játék internet nélkül működik; csak a vásárláshoz és a visszaállításhoz kell kapcsolat az áruházzal.</p>

  <h2>Felelősség</h2>
  <p>A jogszabályok által megengedett mértékben a játékot „ahogy van” állapotban biztosítjuk. A jogszabályok által megengedett mértékben nem felelünk a játék használatából eredő közvetett károkért. Ez a korlátozás nem vonatkozik a szándékosan vagy súlyos gondatlansággal okozott kárra, az életet vagy egészséget ért sérelemre, sem más olyan felelősségre, amelynek korlátozását a jogszabály nem engedi. Kérjük, figyelj a képernyőidőre és arra, mi van a gyereked körül játék közben.</p>

  <h2>Fogyasztói jogaid</h2>
  <p><strong>Ezekben a feltételekben semmi sem szünteti meg vagy korlátozza azokat a jogokat, amelyek fogyasztóként a jogszabályok alapján megilletnek.</strong></p>

  <h2>Irányadó jog</h2>
  <p>Ezekre a feltételekre a Török Köztársaság joga az irányadó. Ha fogyasztó vagy, a lakóhelyed szerinti ország kötelező fogyasztóvédelmi szabályai továbbra is érvényesek, és a saját országod bíróságaihoz fordulhatsz. Törökországban a fogyasztói döntőbizottságokhoz és a fogyasztói bíróságokhoz is fordulhatsz. Ha valami gond van, kérjük, először írj nekünk; a legtöbb problémát így gyorsan megoldjuk.</p>

  <h2>A feltételek módosítása</h2>
  <p>Ezeket a feltételeket frissíthetjük. A fenti dátum mutatja a legújabb változatot. Ha a módosítás után tovább használod a játékot, elfogadod az új változatot.</p>

  <h2>Kapcsolat</h2>
  <p>Moon Arc Works<br>${h.mail}</p>`,

  support: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Mókuskaland</p>
  <h1>Támogatás</h1>
  <p class="lead">Segítség kell? Írj nekünk; minden üzenetet elolvasunk, és általában néhány napon belül válaszolunk.</p>
  <div class="actions"><a class="btn btn-gold" href="mailto:${h.MAIL}?subject=Fluffytail">${h.MAIL}</a></div>
  <p class="muted">Sokat segít, ha megírod, milyen eszközöd van (például iPhone 13 vagy Galaxy Tab A8), milyen rendszerverzió fut rajta, és mi történt. Kérjük, ne küldj olyan személyes adatot, amelyre nincs szükségünk. Gyerekek: kérjetek meg egy felnőttet, hogy írjon helyettetek.</p>

  <h2>Kérdések a szülőktől</h2>

  <details>
    <summary>Hogyan állíthatom vissza a Teljes kalandot?</summary>
    <div>
      <p>A játék induláskor ellenőrzi az áruházat, így új eszközön vagy újratelepítés után a Teljes kaland általában magától visszajön. Ha mégsem:</p>
      <ol>
        <li>Ellenőrizd, hogy az eszközön ugyanazzal az Apple ID-val vagy Google-fiókkal vagy-e bejelentkezve, amellyel a vásárlás történt, és hogy van-e internetkapcsolat.</li>
        <li>Nyisd meg a játékot, a főmenüben koppints a fogaskerékre (Beállítások), majd a kerek nyílra (Vásárlás visszaállítása).</li>
        <li>Válaszolj a felnőtteknek szóló kérdésre.</li>
      </ol>
      <p>Még mindig zárolva van? Írj nekünk, és add meg az áruházi nyugta dátumát (kártyaadatokat kérjük, ne küldj).</p>
    </div>
  </details>

  <details>
    <summary>Használhatja az egész család ugyanazt a vásárlást?</summary>
    <div>
      <p><strong>iPhone és iPad:</strong> igen. A Teljes kaland támogatja az Apple Családi megosztás funkcióját, így a Családi megosztás csoportodban lévő családtagok a saját eszközükön, a saját Apple ID-jukkal is visszaállíthatják, ha a vásárlások megosztása be van kapcsolva.</p>
      <p><strong>Android:</strong> a Google Play a Családi könyvtáron keresztül nem osztja meg az alkalmazáson belüli vásárlásokat. A vásárlás minden olyan androidos eszközön működik, amelyen be vannak jelentkezve azzal a Google-fiókkal, amellyel megvették.</p>
    </div>
  </details>

  <details>
    <summary>Mit tartalmaz a Teljes kaland? Van előfizetés?</summary>
    <div>
      <p>Az első két fejezet vásárlás nélkül játszható. Egyetlen, egyszeri vásárlással megnyílik a Teljes kaland: a 3–16. fejezet Télországgal, a szigettel, a várossal és a Holddal. Nincs előfizetés, és nincs más megvásárolnivaló. Az árat az áruház a te pénznemedben mutatja, a fizetést pedig az Apple- vagy Google-fiókodra terhelik.</p>
    </div>
  </details>

  <details>
    <summary>Hogyan előzhetem meg, hogy a gyerekem véletlenül vásároljon?</summary>
    <div>
      <p>Minden vásárlás és visszaállítás előtt először egy felnőtteknek szóló kérdés jön (egy szorzás). Bekapcsolhatod a Vásárlási engedélykérést (Apple Családi megosztás) vagy a vásárlások jóváhagyását a Google Family Linkben, illetve az App Store vagy a Google Play beállításaiban jelszót is kérhetsz a vásárlásokhoz.</p>
    </div>
  </details>

  <details>
    <summary>Hogyan kaphatom vissza a pénzemet?</summary>
    <div>
      <p>A fizetés az Apple-nek vagy a Google-nak történik, ezért a visszatérítést is ők intézik: iPhone-on és iPaden a <a href="https://reportaproblem.apple.com/">reportaproblem.apple.com</a> oldalon, Androidon a Google Play rendelési előzményeiből (<a href="https://support.google.com/googleplay/answer/2479637?hl=hu">a Google visszatérítési súgója</a>). Mi magunk nem tudunk visszatérítést adni, de szívesen segítünk, ha valami gond volt.</p>
    </div>
  </details>

  <details>
    <summary>Hogyan törölhetem a mentést, és kezdhetem újra?</summary>
    <div>
      <p>A főmenüben koppints a fogaskerékre (Beállítások), majd a kukára (Mentés törlése), és válaszolj a felnőtteknek szóló kérdésre. Csak az éppen játszó gyerek mentése törlődik, és az ő játéka elölről kezdődik. A többi mentés és a Teljes kaland megmarad. Ha törlöd a játékot az eszközről, minden eltűnik, amit mentett.</p>
    </div>
  </details>

  <details>
    <summary>Lehet minden testvérnek saját játéka?</summary>
    <div>
      <p>Igen. Három mentési hely van, gyerekenként egy, ezek három arcként jelennek meg. Koppints a főmenü bal felső sarkában lévő arcra, majd válaszd ki, ki játszik. Minden gyereknek megvan a saját előrehaladása és csillagai; a Teljes kaland, a beállítások és a fotók az egész családé.</p>
    </div>
  </details>

  <details>
    <summary>Játszhatunk kontrollerrel?</summary>
    <div>
      <p>Igen. Csatlakoztass egy kontrollert, és már játszhatsz is: a bal karral futsz, az A gombbal ugrasz, az X-szel megpörgeted a farkat, a jobb karral forgatod a kamerát, a Start pedig szünetelteti a játékot. A képernyőn lévő gombok elrejtőznek, amíg a kontrollert használod, és visszajönnek, ha megérinted a képernyőt. Néhány képernyőn, például a felnőtteknek szóló kérdésnél, továbbra is koppintani kell.</p>
    </div>
  </details>

  <details>
    <summary>Kell hozzá internet?</summary>
    <div>
      <p>Nem. A játék teljesen internet nélkül működik, repülőn vagy autóban is. Csak a Teljes kaland megvásárlásához vagy visszaállításához kell kapcsolat az App Store-ral vagy a Google Play áruházzal.</p>
    </div>
  </details>

  <details>
    <summary>Milyen nyelveken beszél?</summary>
    <div>
      <p>39 nyelven. A játék az eszközöd nyelvén indul; a módosításához koppints a fogaskerékre (Beállítások), majd a földgömbre.</p>
      <p class="langs">${h.langList}</p>
    </div>
  </details>

  <details>
    <summary>Milyen eszközökön fut?</summary>
    <div>
      <ul>
        <li><strong>iPhone és iPad</strong> iOS vagy iPadOS 17 vagy újabb rendszerrel.</li>
        <li><strong>Androidos</strong> telefonok és táblagépek Android 10 vagy újabb rendszerrel és 64 bites processzorral.</li>
      </ul>
      <p>3D-s játék, ezért az újabb eszközökön gördülékenyebben fut. Fekvő tájolásban kell játszani.</p>
    </div>
  </details>

  <details>
    <summary>Van benne reklám? Gyűjt adatokat a játék?</summary>
    <div>
      <p>Nincs reklám, követés, fiók és csevegés, és a játék nem gyűjt személyes adatot. A mentések az eszközön maradnak. Olvasd el a teljes <a href="${p.privacy}">adatvédelmi tájékoztatót</a>.</p>
    </div>
  </details>

  <details>
    <summary>Elakadt a gyerekem. Most mi legyen?</summary>
    <div>
      <p>Ha egy feladvány túl sokáig tart, odarepül egy kis kék madárka, és megmutatja az utat, a képernyőn pedig egy nyíl mindig a következő célra mutat. Az sem baj, ha elfogynak a szívek: a játék az utolsó ellenőrzőponttól folytatódik.</p>
    </div>
  </details>

  <div class="links">
    <a class="btn btn-ghost" href="${p.game}">A játékról</a>
    <a class="btn btn-ghost" href="${p.privacy}">Adatvédelem</a>
  </div>`,
};
