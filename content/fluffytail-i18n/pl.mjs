// Fluffytail legal pages in Polish: translated from the English in ../fluffytail.mjs.
export default {
  updated: '17 grudnia 2026',
  t: {
    locale: 'pl_PL',
    language: 'Język',
    game: 'Fluffytail: Dzielna wiewiórka',
    skip: 'Przejdź do treści', home: 'Strona główna Moon Arc Works',
    nav: { game: 'Gra', privacy: 'Prywatność', terms: 'Warunki', support: 'Pomoc' },
    foot: { studio: 'Moon Arc Works', contact: 'Kontakt', label: 'Stopka' },
    pages: {
      privacy: {
        title: 'Polityka prywatności – Fluffytail: Dzielna wiewiórka | Moon Arc Works',
        desc: 'Fluffytail: Dzielna wiewiórka nie zbiera żadnych danych osobowych: bez reklam, bez analityki, bez śledzenia, bez kont. Zapisy zostają na urządzeniu.',
      },
      terms: {
        title: 'Warunki korzystania – Fluffytail: Dzielna wiewiórka | Moon Arc Works',
        desc: 'Warunki korzystania dla rodziców: licencja, jednorazowy zakup Całej przygody, Chmura rodzinna, zwroty przez Apple lub Google oraz Twoje prawa konsumenta.',
      },
      support: {
        title: 'Pomoc – Fluffytail: Dzielna wiewiórka | Moon Arc Works',
        desc: 'Pomoc dla rodziców: przywracanie Całej przygody, Chmura rodzinna, usuwanie zapisu, języki i wymagania sprzętowe gry Fluffytail: Dzielna wiewiórka.',
      },
    },
  },

  privacy: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Dzielna wiewiórka</p>
  <h1>Polityka prywatności</h1>
  <p class="updated">Ostatnia aktualizacja: <time datetime="${h.iso}">${h.updated}</time></p>

  <div class="box">
    <h2>W skrócie</h2>
    <ul>
      <li>Gra nie zbiera od nikogo, także od dzieci, <strong>żadnych danych osobowych</strong>.</li>
      <li>Bez reklam, analityki, śledzenia, kont i czatu. Gra działa offline i niczego nie wysyła ani nam, ani nikomu innemu.</li>
      <li>Postępy i ustawienia są zapisywane tylko na Twoim urządzeniu (oraz w Twojej własnej kopii zapasowej iCloud lub Google, jeśli z niej korzystasz) i możesz je usunąć w każdej chwili.</li>
      <li>Jedyny, opcjonalny zakup obsługuje Apple lub Google. Tylko w tym celu gra łączy się z App Store lub Google Play na urządzeniu. Nigdy nie widzimy żadnych danych płatniczych.</li>
    </ul>
  </div>

  <h2>Kim jesteśmy i jak się z nami skontaktować</h2>
  <p><strong>Fluffytail: Dzielna wiewiórka</strong> (po angielsku <span lang="en">Fluffytail: Squirrel Adventure</span>; „gra”) jest tworzona i wydawana przez <strong>Moon Arc Works</strong> („my”). Jedyne dane osobowe, jakie kiedykolwiek do nas trafiają, to e-maile, które do nas wysyłasz, a odpowiada za nie Moon Arc Works („administrator” w rozumieniu RODO, „<span lang="tr">veri sorumlusu</span>” w rozumieniu tureckiej ustawy KVKK). We wszystkich sprawach dotyczących prywatności napisz na adres ${h.mail}.</p>
  <p>Niniejsza polityka obejmuje grę na iPhonie, iPadzie i Androidzie oraz te strony internetowe.</p>

  <h2>Co zbiera gra</h2>
  <p><strong>Nic.</strong> Gra nie zbiera, nie przechowuje po naszej stronie, nie wykorzystuje, nie udostępnia ani nie sprzedaje żadnych danych osobowych. W szczególności:</p>
  <ul>
    <li>nigdy nie pyta o imię, wiek, datę urodzenia, adres e-mail, numer telefonu, zdjęcie, głos ani lokalizację i nie ma miejsca, w którym można by je wpisać;</li>
    <li>nie ma kont, logowania, czatu, listy znajomych, rankingów ani możliwości udostępniania czegokolwiek innym graczom;</li>
    <li>nie wyświetla reklam i nie zawiera żadnego oprogramowania (SDK) do reklam, analityki, raportowania awarii, mediów społecznościowych ani śledzenia, niezależnie od dostawcy;</li>
    <li>nie odczytuje identyfikatora reklamowego (IDFA ani identyfikatora reklamowego Androida) ani żadnego innego identyfikatora urządzenia;</li>
    <li>niczego nie wysyła ani nam, ani nikomu innemu i nie ma żadnych naszych serwerów, z którymi mogłaby się łączyć. Jej jedyne połączenie to połączenie z App Store lub Google Play na urządzeniu w związku z opisanym niżej zakupem: przy uruchomieniu gry, aby sprawdzić, czy Cała przygoda została kupiona, i pokazać jej cenę w Twojej walucie, oraz gdy osoba dorosła ją kupuje lub przywraca. Bez połączenia gra działa tak samo.</li>
  </ul>

  <h2>Co zostaje na Twoim urządzeniu</h2>
  <p>Aby Twoje dziecko mogło grać dalej od miejsca, w którym skończyło, gra zapisuje kilka rzeczy we własnej, prywatnej pamięci na urządzeniu:</p>
  <ul>
    <li>postępy maksymalnie trojga dzieci (każde ma jeden slot zapisu): osiągnięte rozdziały, złote żołędzie, gwiazdki, kostiumy i naklejki;</li>
    <li>ustawienia: głośność muzyki i dźwięków, wibracje, sterowanie i język;</li>
    <li>informację, czy Cała przygoda jest odblokowana;</li>
    <li>zdjęcia zrobione w trybie fotograficznym gry. Zostają w grze; nie są dodawane do Twojej biblioteki zdjęć.</li>
  </ul>
  <p>Nic z tego nie jest wysyłane ani do nas, ani do nikogo innego i nic z tego nie pozwala zidentyfikować Twojego dziecka.</p>
  <ul>
    <li><strong>iPhone i iPad:</strong> jeśli korzystasz z funkcji Kopia w iCloud lub robisz kopię zapasową na komputerze, kopia zapasowa Apple może zawierać zapisy gry <strong>i zdjęcia z trybu fotograficznego</strong> na Twoim własnym koncie. Nie mamy do niej dostępu.</li>
    <li><strong>Android:</strong> jeśli kopia zapasowa jest włączona, kopia zapasowa Google może zawierać zapisy, ustawienia i informację, czy Cała przygoda jest odblokowana (nigdy zdjęcia), na Twoim własnym koncie Google. Do niej również nie mamy dostępu.</li>
  </ul>

  <h2>Jak długo przechowywane są dane i jak je usunąć</h2>
  <p>Zapisy zostają na urządzeniu, dopóki ich nie usuniesz. Nie przechowujemy niczego o Tobie ani o Twoim dziecku, bo z gry nic do nas nie trafia.</p>
  <ul>
    <li><strong>Zacznij od nowa:</strong> w menu głównym dotknij koła zębatego (Ustawienia), a potem kosza (Usuń zapis) i odpowiedz na pytanie dla dorosłych. Usuwa to postępy dziecka, które właśnie gra; pozostałe zapisy zostają, a Cała przygoda pozostaje odblokowana.</li>
    <li><strong>Usuń wszystko:</strong> usuń grę z urządzenia. Usuwa to zapisy, ustawienia i wszystkie zdjęcia z trybu fotograficznego. Zakup nigdy nie przepada: pozostaje przypisany do Twojego Apple ID lub konta Google i można go przywrócić (zobacz <a href="${p.support}">Pomoc</a>).</li>
  </ul>
  <p>Ponieważ gra nie zbiera danych osobowych, nie ma zgody, którą trzeba by wyrazić lub wycofać. Jeśli kiedykolwiek korespondowaliśmy e-mailowo, możesz w każdej chwili poprosić nas o usunięcie tych wiadomości (patrz niżej).</p>

  <h2>Zakupy</h2>
  <p>W pierwsze dwa rozdziały można zagrać bez zakupu. Jeden opcjonalny, jednorazowy zakup, Cała przygoda, odblokowuje resztę. Przed zakupem lub przywróceniem najpierw pojawia się pytanie dla dorosłych.</p>
  <ul>
    <li>Zakup odbywa się przez App Store firmy Apple lub Google Play. Płatność obsługuje Apple lub Google zgodnie z własnymi zasadami ochrony prywatności (<a href="https://www.apple.com/legal/privacy/">Apple</a>, <a href="https://policies.google.com/privacy?hl=pl">Google</a>).</li>
    <li>W tym celu gra zawiera komponenty zakupowe Apple i Google, dołączone za pomocą wtyczki open source. Łączą się one tylko ze sklepem: przy uruchomieniu gry (aby sprawdzić zakup i pobrać jego cenę) oraz przy zakupie lub przywracaniu.</li>
    <li><strong>Android:</strong> biblioteka zakupów Google (Google Play Billing) sama wymaga uprawnienia do internetu. Google może otrzymywać techniczne dane diagnostyczne o działaniu tej biblioteki, zgodnie z własną polityką prywatności Google. Trafiają one do Google, nigdy do nas.</li>
    <li>Nigdy nie widzimy Twojego imienia i nazwiska, konta, karty ani żadnych innych danych płatniczych. Gra dowiaduje się od sklepu na urządzeniu tylko tego, czy Cała przygoda została kupiona, oraz jaka jest jej cena. Apple i Google przesyłają nam raporty sprzedaży, które nie pozwalają Cię zidentyfikować.</li>
  </ul>

  <h2>Podmioty zewnętrzne</h2>
  <p>Nie udostępniamy, nie sprzedajemy ani nie wynajmujemy żadnych danych i żadne dane o Tobie ani o Twoim dziecku nie trafiają z gry do nas ani do żadnych innych podmiotów zewnętrznych. Gra powstała na otwartoźródłowym silniku Godot, który niczego nie wysyła. Gdyby to się kiedyś zmieniło, każdy partner musiałby chronić dane co najmniej tak dobrze, jak wymaga tego niniejsza polityka oraz zasady Apple i Google dotyczące aplikacji dla dzieci, a my najpierw zaktualizowalibyśmy tę politykę i etykiety prywatności w sklepach.</p>
  <p>Jeśli masz włączone w ustawieniach urządzenia udostępnianie danych twórcom aplikacji, Apple lub Google mogą pokazywać nam anonimowe raporty o awariach i wydajności (na przykład model urządzenia, wersję systemu i miejsce, w którym gra przestała działać). Apple i Google zbierają je zgodnie z własnymi zasadami; nie pozwalają one zidentyfikować Ciebie ani Twojego dziecka, a my używamy ich wyłącznie do naprawiania błędów. Możesz to w każdej chwili wyłączyć: na iPhonie i iPadzie w Ustawienia › Prywatność i ochrona › Analityka i ulepszenia, a na Androidzie w ustawieniach użytkowania i diagnostyki urządzenia.</p>

  <h2>Prywatność dzieci</h2>
  <p>Fluffytail powstał dla dzieci w wieku od 6 do 8 lat i jest przeznaczony do kategorii „Dla dzieci” w App Store oraz programu Google Play dla rodzin. Przestrzegamy amerykańskiej ustawy o ochronie prywatności dzieci w internecie (COPPA), przepisów unijnego i brytyjskiego RODO dotyczących danych dzieci oraz podobnych przepisów, takich jak turecka ustawa KVKK. Ponieważ gra nie zbiera danych osobowych, nigdy nie musi prosić dziecka ani rodzica o dane osobowe ani o zgodę.</p>
  <p>Dziecko nie może wpisać danych osobowych, udostępniać zdjęć, rozmawiać z innymi graczami ani opuścić gry, dotykając linku. Zakup, przywrócenie zakupu, usunięcie zapisu i wszystko, co prowadzi poza grę (w tym ta polityka i strona oceny w sklepie), są chronione pytaniem przeznaczonym dla dorosłych.</p>

  <h2>Jeśli do nas napiszesz</h2>
  <p><strong>Co:</strong> Twój adres e-mail i treść wiadomości.<br><strong>Cel i podstawa prawna:</strong> udzielenie Ci odpowiedzi (art. 6 ust. 1 lit. b) i f) RODO, art. 5 ust. 2 lit. c) i f) KVKK).</p>
  <p>Używamy ich wyłącznie po to, by Ci odpowiedzieć; nigdy nie dodajemy Cię do listy mailingowej ani nie udostępniamy Twojej wiadomości. Poczta trafia do nas za pośrednictwem naszych dostawców: Cloudflare, Inc. (USA), który przekazuje dalej wiadomości wysłane na nasz adres, oraz Google (USA, Irlandia), który utrzymuje skrzynkę pocztową, każdy zgodnie z własną polityką prywatności. Oznacza to, że Twój e-mail jest przekazywany poza Turcję i EOG, do USA. Przekazanie z Turcji jest niezbędne, aby odpowiedzieć na Twoją prośbę (art. 9 ust. 6 lit. b) KVKK). Przekazanie z EOG i Wielkiej Brytanii opiera się na decyzji stwierdzającej odpowiedni stopień ochrony dotyczącej Ram ochrony danych UE–USA lub na standardowych klauzulach umownych UE.</p>
  <p>Korespondencję z pomocą usuwamy, gdy nie jest już potrzebna, najpóźniej 12 miesięcy po ostatniej wiadomości, a wcześniej, jeśli o to poprosisz. <strong>Dzieci: poproście kogoś dorosłego, żeby napisał do nas za was.</strong></p>

  <h2>Twoje prawa</h2>
  <p>W zależności od miejsca zamieszkania (na przykład na podstawie RODO, brytyjskiego RODO, KVKK, COPPA lub przepisów stanowych w USA) Ty albo rodzic lub opiekun prawny Twojego dziecka możecie zapytać, czy przetwarzamy dotyczące Was dane osobowe, w jakim celu i kto je otrzymuje; zażądać ich sprostowania, usunięcia lub ograniczenia przetwarzania; sprzeciwić się ich wykorzystywaniu; poprosić o kopię; a także dochodzić odszkodowania, jeśli niezgodne z prawem przetwarzanie wyrządziło Wam szkodę.</p>
  <p>W przypadku gry odpowiedź jest prosta: nie przechowujemy żadnych danych. W sprawie e-maili, które od Ciebie otrzymaliśmy, napisz na adres ${h.mail}, a odpowiemy <strong>w ciągu 30 dni</strong>, bezpłatnie.</p>
  <p><strong>Skargi:</strong></p>
  <ul>
    <li>W EOG: do organu ochrony danych w kraju, w którym mieszkasz lub pracujesz (<a href="https://www.edpb.europa.eu/about-edpb/about-edpb/members_en">lista</a>).</li>
    <li>W Wielkiej Brytanii: do <a href="https://ico.org.uk"><span lang="en">ICO</span></a>.</li>
    <li>W USA: do Federalnej Komisji Handlu (FTC) lub prokuratora generalnego Twojego stanu.</li>
    <li>W Turcji: najpierw musisz zwrócić się do nas (art. 13 KVKK). Jeśli odmówimy, uznasz naszą odpowiedź za niewystarczającą lub nie odpowiemy w ciągu 30 dni, możesz złożyć skargę do <a href="https://www.kvkk.gov.tr">Rady Ochrony Danych Osobowych</a> w ciągu 30 dni od zapoznania się z naszą odpowiedzią, a w każdym razie w ciągu 60 dni od złożenia wniosku (art. 14 KVKK).</li>
  </ul>

  <h2>Bezpieczeństwo</h2>
  <p>Zapisy są przechowywane w prywatnej pamięci gry, którą system operacyjny chroni przed innymi aplikacjami. Płatności przechodzą przez własne, bezpieczne systemy Apple i Google, a nasza poczta jest przesyłana szyfrowanymi połączeniami.</p>

  <h2>Te strony internetowe</h2>
  <p>moonarcworks.com nie używa plików cookie, analityki ani narzędzi śledzących. Strona jest hostowana w GitHub Pages (GitHub, Inc., USA) i udostępniana przez Cloudflare; jak każdy serwer WWW mogą one przechowywać krótkotrwałe logi techniczne, na przykład adresy IP, aby strona działała i była bezpieczna. Nasze strony zapamiętują kilka wyborów, na przykład wybrany język, w Twojej własnej przeglądarce; te informacje nigdy nie opuszczają Twojego urządzenia.</p>

  <h2>Zmiany tej polityki</h2>
  <p>Jeśli zmienimy tę politykę, zaktualizujemy tę stronę i datę na górze. Gdybyśmy kiedykolwiek chcieli, by gra zbierała jakiekolwiek dane, zmienilibyśmy tę politykę i etykiety prywatności w sklepach, zanim taka aktualizacja do Ciebie dotrze, i tam, gdzie wymaga tego prawo, poprosilibyśmy o możliwą do zweryfikowania zgodę rodzica.</p>

  <h2>Kontakt</h2>
  <p>Moon Arc Works<br>${h.mail}</p>`,

  terms: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Dzielna wiewiórka</p>
  <h1>Warunki korzystania</h1>
  <p class="updated">Ostatnia aktualizacja: <time datetime="${h.iso}">${h.updated}</time></p>
  <p class="lead">Te warunki są skierowane do rodziców i opiekunów prawnych.</p>

  <h2>Kto udostępnia grę</h2>
  <p><strong>Fluffytail: Dzielna wiewiórka</strong> („gra”) jest tworzona i wydawana przez <strong>Moon Arc Works</strong> („my”). W razie pytań: ${h.mail}.</p>
  <p>Pobierając grę lub pozwalając dziecku w nią grać, akceptujesz te warunki. Jeśli gra została pobrana z App Store, obowiązuje również <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Standardowa umowa licencyjna użytkownika końcowego</a> Apple, a niniejsze warunki ją uzupełniają. <a href="${p.privacy}">Polityka prywatności</a> wyjaśnia, że gra nie zbiera żadnych danych osobowych.</p>

  <h2>Licencja</h2>
  <p>Udzielamy Ci osobistej, niezbywalnej i niewyłącznej licencji, dzięki której Twoja rodzina może grać w grę na Twoich urządzeniach w celach osobistych i niekomercyjnych. Kod gry, postacie, grafika, muzyka i teksty należą do nas. Nie kopiuj ich, nie modyfikuj, nie poddawaj inżynierii wstecznej ani nie odsprzedawaj, chyba że prawo wyraźnie na to zezwala. Komponenty open source i czcionki użyte w grze podlegają własnym licencjom, wymienionym w grze na stronie Ustawienia › Licencje.</p>

  <h2>Pierwsze rozdziały i Cała przygoda</h2>
  <ul>
    <li>W pierwsze dwa rozdziały można zagrać bez zakupu. Nie ma reklam ani subskrypcji.</li>
    <li><strong>Cała przygoda</strong> to opcjonalny, jednorazowy zakup, który odblokowuje pozostałe rozdziały. Przed zakupem jej cena jest widoczna w sklepie w Twojej walucie. Płatność jest pobierana z Twojego konta Apple lub Google w chwili potwierdzenia zakupu.</li>
    <li>Zakup i przywracanie są chronione pytaniem przeznaczonym dla dorosłych. Możesz też włączyć funkcję Apple „Proś o kupno” lub zatwierdzanie zakupów w Google Family Link.</li>
    <li>Zakup pozostaje przypisany do Twojego Apple ID lub konta Google i można go przywrócić na nowym urządzeniu. Na iPhonie i iPadzie można go udostępnić rodzinie za pomocą Chmury rodzinnej Apple.</li>
    <li>Zakupy są dokonywane za pośrednictwem Apple lub Google. <strong>Wnioski o zwrot pieniędzy i odstąpienie od umowy</strong> rozpatrują Apple i Google, zgodnie ze swoimi zasadami i przepisami prawa: <a href="https://reportaproblem.apple.com/">Apple</a>, <a href="https://support.google.com/googleplay/answer/2479637?hl=pl">Google Play</a>. Jeśli coś pójdzie nie tak, napisz do nas, a pomożemy.</li>
  </ul>

  <h2>Aktualizacje i dostępność</h2>
  <p>Dbamy o to, by gra działała dobrze, ale nie możemy obiecać, że będzie wolna od błędów. Aktualizacje mogą dodawać lub zmieniać zawartość. Nie odbierzemy zawartości zakupionej Całej przygody. Gra działa offline; tylko zakup i przywracanie wymagają połączenia ze sklepem.</p>

  <h2>Odpowiedzialność</h2>
  <p>W zakresie dozwolonym przez prawo gra jest udostępniana „w stanie, w jakim jest”. W zakresie dozwolonym przez prawo nie ponosimy odpowiedzialności za szkody pośrednie wynikające z korzystania z gry. Ograniczenie to nie dotyczy szkód wyrządzonych przez nas umyślnie lub wskutek rażącego niedbalstwa, uszczerbku na życiu lub zdrowiu ani żadnej innej odpowiedzialności, której prawo nie pozwala nam ograniczyć. Zwracaj uwagę na czas spędzany przed ekranem i na otoczenie dziecka podczas gry.</p>

  <h2>Twoje prawa konsumenta</h2>
  <p><strong>Żadne postanowienie tych warunków nie wyłącza ani nie ogranicza praw, które przysługują Ci jako konsumentowi na mocy przepisów prawa.</strong></p>

  <h2>Prawo właściwe</h2>
  <p>Niniejsze warunki podlegają prawu Republiki Turcji. Jeśli jesteś konsumentem, nadal mają zastosowanie bezwzględnie obowiązujące przepisy o ochronie konsumentów kraju, w którym mieszkasz, i możesz zwrócić się do sądów własnego kraju. W Turcji możesz też zwrócić się do konsumenckich komisji arbitrażowych i sądów konsumenckich. Jeśli coś pójdzie nie tak, najpierw do nas napisz; w ten sposób większość problemów rozwiązujemy szybko.</p>

  <h2>Zmiany warunków</h2>
  <p>Możemy aktualizować te warunki. Data na górze wskazuje najnowszą wersję. Jeśli po zmianie nadal korzystasz z gry, akceptujesz nową wersję.</p>

  <h2>Kontakt</h2>
  <p>Moon Arc Works<br>${h.mail}</p>`,

  support: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Dzielna wiewiórka</p>
  <h1>Pomoc</h1>
  <p class="lead">Potrzebujesz pomocy? Napisz do nas; czytamy każdą wiadomość i zwykle odpowiadamy w ciągu kilku dni.</p>
  <div class="actions"><a class="btn btn-gold" href="mailto:${h.MAIL}?subject=Fluffytail">${h.MAIL}</a></div>
  <p class="muted">Pomoże nam, jeśli podasz swoje urządzenie (na przykład iPhone 13 lub Galaxy Tab A8), wersję jego systemu i opiszesz, co się stało. Prosimy nie wysyłać danych osobowych, których nie potrzebujemy. Dzieci: poproście kogoś dorosłego, żeby napisał za was.</p>

  <h2>Pytania od rodziców</h2>

  <details>
    <summary>Jak przywrócić Całą przygodę?</summary>
    <div>
      <p>Gra sprawdza sklep przy uruchomieniu, więc na nowym urządzeniu lub po ponownej instalacji Cała przygoda zwykle wraca sama. Jeśli tak się nie stanie:</p>
      <ol>
        <li>Upewnij się, że na urządzeniu jest zalogowane to samo Apple ID lub konto Google, z którego dokonano zakupu, i że urządzenie ma połączenie z internetem.</li>
        <li>Otwórz grę, w menu głównym dotknij koła zębatego (Ustawienia), a potem okrągłej strzałki (Przywróć zakup).</li>
        <li>Odpowiedz na pytanie dla dorosłych.</li>
      </ol>
      <p>Nadal zablokowana? Napisz do nas i podaj datę z potwierdzenia zakupu ze sklepu (prosimy bez danych karty).</p>
    </div>
  </details>

  <details>
    <summary>Czy cała rodzina może korzystać z jednego zakupu?</summary>
    <div>
      <p><strong>iPhone i iPad:</strong> tak. Cała przygoda obsługuje Chmurę rodzinną Apple, więc członkowie Twojej grupy Chmury rodzinnej mogą przywrócić ją na swoich urządzeniach, korzystając z własnego Apple ID, o ile udostępnianie zakupów jest włączone.</p>
      <p><strong>Android:</strong> Google Play nie udostępnia zakupów w aplikacji przez Bibliotekę rodzinną. Zakup działa na każdym urządzeniu z Androidem, na którym zalogowane jest konto Google użyte do zakupu.</p>
    </div>
  </details>

  <details>
    <summary>Co zawiera Cała przygoda? Czy jest subskrypcja?</summary>
    <div>
      <p>W pierwsze dwa rozdziały można zagrać bez zakupu. Jeden jednorazowy zakup odblokowuje Całą przygodę: rozdziały od 3 do 16, z Krainą Zimy, wyspą, miastem i Księżycem. Nie ma subskrypcji ani niczego więcej do kupienia. Cena jest widoczna w sklepie w Twojej walucie, a płatność jest pobierana z Twojego konta Apple lub Google.</p>
    </div>
  </details>

  <details>
    <summary>Jak sprawić, żeby moje dziecko nie kupiło czegoś przez przypadek?</summary>
    <div>
      <p>Przed każdym zakupem i przywróceniem najpierw pojawia się pytanie dla dorosłych (mnożenie). Możesz też włączyć funkcję „Proś o kupno” (Chmura rodzinna Apple) lub zatwierdzanie zakupów w Google Family Link albo wymagać hasła przy zakupach w ustawieniach App Store lub Google Play.</p>
    </div>
  </details>

  <details>
    <summary>Jak uzyskać zwrot pieniędzy?</summary>
    <div>
      <p>Płatności trafiają do Apple lub Google, więc to oni zajmują się zwrotami: na iPhonie i iPadzie na stronie <a href="https://reportaproblem.apple.com/">reportaproblem.apple.com</a>, na Androidzie z historii zamówień w Google Play (<a href="https://support.google.com/googleplay/answer/2479637?hl=pl">pomoc Google dotycząca zwrotów</a>). Sami nie możemy zwrócić pieniędzy za zakupy, ale chętnie pomożemy, jeśli coś poszło nie tak.</p>
    </div>
  </details>

  <details>
    <summary>Jak usunąć zapis i zacząć od nowa?</summary>
    <div>
      <p>W menu głównym dotknij koła zębatego (Ustawienia), a potem kosza (Usuń zapis) i odpowiedz na pytanie dla dorosłych. Usuwany jest tylko zapis dziecka, które właśnie gra, a jego gra zaczyna się od początku. Pozostałe zapisy i Cała przygoda zostają. Usunięcie gry z urządzenia usuwa wszystko, co zapisała.</p>
    </div>
  </details>

  <details>
    <summary>Czy każde z rodzeństwa może mieć własną grę?</summary>
    <div>
      <p>Tak. Są trzy sloty zapisu, po jednym dla każdego dziecka, widoczne jako trzy buźki. Dotknij buźki w lewym górnym rogu menu głównego, a potem wybierz, kto gra. Każde dziecko ma własne postępy i gwiazdki; Cała przygoda, ustawienia i zdjęcia są wspólne dla całej rodziny.</p>
    </div>
  </details>

  <details>
    <summary>Czy można grać na padzie?</summary>
    <div>
      <p>Tak. Podłącz pad i graj: lewa gałka służy do biegania, A to skok, X kręci ogonem, prawa gałka obraca kamerę, a Start włącza pauzę. Przyciski na ekranie znikają, gdy używasz pada, i wracają, gdy dotkniesz ekranu. Niektóre ekrany, na przykład pytanie dla dorosłych, nadal wymagają dotknięcia.</p>
    </div>
  </details>

  <details>
    <summary>Czy potrzebny jest internet?</summary>
    <div>
      <p>Nie. W grę można grać całkowicie offline, w samolocie czy w samochodzie. Połączenie z App Store lub Google Play jest potrzebne tylko do zakupu lub przywrócenia Całej przygody.</p>
    </div>
  </details>

  <details>
    <summary>W jakich językach mówi gra?</summary>
    <div>
      <p>W 39 językach. Gra uruchamia się w języku Twojego urządzenia; aby go zmienić, dotknij koła zębatego (Ustawienia), a potem globusa.</p>
      <p class="langs">${h.langList}</p>
    </div>
  </details>

  <details>
    <summary>Na jakich urządzeniach działa gra?</summary>
    <div>
      <ul>
        <li><strong>iPhone i iPad</strong> z iOS lub iPadOS 17 albo nowszym.</li>
        <li>Telefony i tablety z <strong>Androidem</strong> 10 albo nowszym i 64-bitowym procesorem.</li>
      </ul>
      <p>To gra 3D, więc na nowszych urządzeniach działa płynniej. Gra się w orientacji poziomej.</p>
    </div>
  </details>

  <details>
    <summary>Czy są reklamy? Czy gra zbiera dane?</summary>
    <div>
      <p>Bez reklam, bez śledzenia, bez kont i bez czatu, a gra nie zbiera danych osobowych. Zapisy zostają na urządzeniu. Przeczytaj całą <a href="${p.privacy}">politykę prywatności</a>.</p>
    </div>
  </details>

  <details>
    <summary>Moje dziecko utknęło. Co teraz?</summary>
    <div>
      <p>Jeśli zagadka trwa zbyt długo, przylatuje mały niebieski ptaszek i pokazuje drogę, a strzałka na ekranie zawsze wskazuje następny cel. Utrata wszystkich serduszek też nie jest problemem: gra toczy się dalej od ostatniego punktu kontrolnego.</p>
    </div>
  </details>

  <div class="links">
    <a class="btn btn-ghost" href="${p.game}">O grze</a>
    <a class="btn btn-ghost" href="${p.privacy}">Polityka prywatności</a>
  </div>`,
};
