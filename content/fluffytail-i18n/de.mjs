// Fluffytail legal pages in German: translated from the English in ../fluffytail.mjs.
export default {
  updated: '17. Dezember 2026',
  t: {
    locale: 'de_DE',
    language: 'Sprache',
    game: 'Fluffytail: Eichhörnchen-Reise',
    skip: 'Zum Inhalt springen', home: 'Moon Arc Works – Startseite',
    nav: { game: 'Spiel', privacy: 'Datenschutz', terms: 'Nutzungsbedingungen', support: 'Hilfe' },
    foot: { studio: 'Moon Arc Works', contact: 'Kontakt', label: 'Fußzeile' },
    pages: {
      privacy: {
        title: 'Datenschutzerklärung – Fluffytail: Eichhörnchen-Reise | Moon Arc Works',
        desc: 'Fluffytail: Eichhörnchen-Reise sammelt keine personenbezogenen Daten: keine Werbung, keine Analyse, kein Tracking, keine Konten. Spielstände bleiben auf dem Gerät.',
      },
      terms: {
        title: 'Nutzungsbedingungen – Fluffytail: Eichhörnchen-Reise | Moon Arc Works',
        desc: 'Nutzungsbedingungen für Eltern: die Lizenz, der einmalige Kauf „Ganzes Abenteuer“, Familienfreigabe, Erstattungen über Apple oder Google und deine Rechte als Verbraucher.',
      },
      support: {
        title: 'Hilfe – Fluffytail: Eichhörnchen-Reise | Moon Arc Works',
        desc: 'Hilfe für Eltern: „Ganzes Abenteuer“ wiederherstellen, Familienfreigabe, Spielstand löschen, Sprachen und Geräteanforderungen für Fluffytail: Eichhörnchen-Reise.',
      },
    },
  },

  privacy: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Eichhörnchen-Reise</p>
  <h1>Datenschutzerklärung</h1>
  <p class="updated">Zuletzt aktualisiert: <time datetime="${h.iso}">${h.updated}</time></p>

  <div class="box">
    <h2>Kurz gesagt</h2>
    <ul>
      <li>Das Spiel sammelt <strong>keine personenbezogenen Daten</strong>, von niemandem, auch nicht von Kindern.</li>
      <li>Keine Werbung, keine Analyse, kein Tracking, keine Konten und kein Chat. Das Spiel läuft offline und sendet nichts an uns oder an andere.</li>
      <li>Fortschritt und Einstellungen werden nur auf deinem Gerät gespeichert (und in deinem eigenen iCloud- oder Google-Backup, falls du eines nutzt), und du kannst sie jederzeit löschen.</li>
      <li>Den einzigen, freiwilligen Kauf wickeln Apple oder Google ab. Nur dafür spricht das Spiel mit dem App Store oder Google Play auf dem Gerät. Zahlungsdaten sehen wir nie.</li>
    </ul>
  </div>

  <h2>Wer wir sind und wie du uns erreichst</h2>
  <p><strong>Fluffytail: Eichhörnchen-Reise</strong> (auf Englisch <span lang="en">Fluffytail: Squirrel Adventure</span>; „das Spiel“) wird von <strong>Moon Arc Works</strong> („wir“, „uns“) entwickelt und veröffentlicht. Die einzigen personenbezogenen Daten, die uns je erreichen, sind E-Mails, die du uns schickst, und dafür ist Moon Arc Works verantwortlich („Verantwortlicher“ im Sinne der DSGVO, „<span lang="tr">veri sorumlusu</span>“ nach dem türkischen KVKK). Bei allen Fragen zum Datenschutz schreib an ${h.mail}.</p>
  <p>Diese Erklärung gilt für das Spiel auf iPhone, iPad und Android sowie für diese Webseiten.</p>

  <h2>Was das Spiel sammelt</h2>
  <p><strong>Nichts.</strong> Das Spiel sammelt keine personenbezogenen Daten, speichert keine bei uns und nutzt, teilt oder verkauft keine. Insbesondere:</p>
  <ul>
    <li>fragt es nie nach Name, Alter, Geburtstag, E-Mail-Adresse, Telefonnummer, Foto, Stimme oder Standort und hat auch kein Feld, um so etwas einzugeben;</li>
    <li>hat es keine Konten, keine Anmeldung, keinen Chat, keine Freundesliste, keine Bestenlisten und keine Möglichkeit, etwas mit anderen Spielern zu teilen;</li>
    <li>zeigt es keine Werbung und enthält keine Werbe-, Analyse-, Absturzbericht-, Social-Media- oder Tracking-Software (SDKs), von niemandem;</li>
    <li>liest es weder die Werbe-ID (IDFA oder Android-Werbe-ID) noch eine andere Gerätekennung aus;</li>
    <li>sendet es nichts an uns oder an andere, und es gibt keine Server von uns, mit denen es sprechen könnte. Seine einzige Verbindung ist die zum App Store oder zu Google Play auf dem Gerät, für den unten beschriebenen Kauf: beim Start, um zu prüfen, ob „Ganzes Abenteuer“ gekauft wurde, und um den Preis in deiner Währung anzuzeigen, und wenn ein Erwachsener den Kauf tätigt oder wiederherstellt. Ohne Verbindung läuft das Spiel genauso.</li>
  </ul>

  <h2>Was auf deinem Gerät bleibt</h2>
  <p>Damit dein Kind dort weiterspielen kann, wo es aufgehört hat, speichert das Spiel ein paar Dinge in seinem eigenen, geschützten Speicherbereich auf dem Gerät:</p>
  <ul>
    <li>den Fortschritt von bis zu drei Kindern (ein Spielstand pro Kind): erreichte Kapitel, goldene Eicheln, Sterne, Kostüme und Sticker;</li>
    <li>Einstellungen: Musik- und Tonlautstärke, Vibration, Steuerung und Sprache;</li>
    <li>ob „Ganzes Abenteuer“ freigeschaltet ist;</li>
    <li>Bilder, die mit dem Fotomodus des Spiels aufgenommen wurden. Sie bleiben im Spiel und werden nicht zu deiner Fotomediathek hinzugefügt.</li>
  </ul>
  <p>Nichts davon wird an uns oder an andere gesendet, und nichts davon verrät, wer dein Kind ist.</p>
  <ul>
    <li><strong>iPhone und iPad:</strong> Wenn du das iCloud-Backup nutzt oder ein Backup auf einem Computer anlegst, kann Apples Backup die Spielstände <strong>und die Bilder aus dem Fotomodus</strong> unter deinem eigenen Konto enthalten. Wir haben keinen Zugriff darauf.</li>
    <li><strong>Android:</strong> Wenn die Sicherung aktiviert ist, kann Googles Backup die Spielstände, die Einstellungen und die Angabe, ob „Ganzes Abenteuer“ freigeschaltet ist (nie die Fotos), unter deinem eigenen Google-Konto enthalten. Auch darauf haben wir keinen Zugriff.</li>
  </ul>

  <h2>Wie lange Daten bleiben und wie du sie löschst</h2>
  <p>Spielstände bleiben auf dem Gerät, bis du sie löschst. Wir speichern nichts über dich oder dein Kind, denn aus dem Spiel erreicht uns nichts.</p>
  <ul>
    <li><strong>Neu anfangen:</strong> Tippe im Hauptmenü auf das Zahnrad (Einstellungen), dann auf den Mülleimer (Spielstand löschen), und beantworte die Elternfrage. Damit wird der Fortschritt des Kindes gelöscht, das gerade spielt; die anderen Spielstände bleiben, und „Ganzes Abenteuer“ bleibt freigeschaltet.</li>
    <li><strong>Alles löschen:</strong> Lösche das Spiel vom Gerät. Damit verschwinden die Spielstände, die Einstellungen und alle Bilder aus dem Fotomodus. Ein Kauf geht nie verloren: Er bleibt mit deiner Apple-ID oder deinem Google-Konto verbunden und kann wiederhergestellt werden (siehe <a href="${p.support}">Hilfe</a>).</li>
  </ul>
  <p>Da das Spiel keine personenbezogenen Daten sammelt, gibt es keine Einwilligung, die du erteilen oder widerrufen müsstest. Wenn du uns einmal eine E-Mail geschrieben hast, kannst du jederzeit verlangen, dass wir diese Nachrichten löschen (siehe unten).</p>

  <h2>Käufe</h2>
  <p>Die ersten zwei Kapitel kannst du ohne Kauf spielen. Ein freiwilliger, einmaliger Kauf, „Ganzes Abenteuer“, schaltet den Rest frei. Vor dem Kaufen oder Wiederherstellen kommt zuerst eine Elternfrage.</p>
  <ul>
    <li>Der Kauf läuft über Apples App Store oder Google Play. Apple bzw. Google wickeln die Zahlung nach ihren eigenen Datenschutzerklärungen ab (<a href="https://www.apple.com/legal/privacy/">Apple</a>, <a href="https://policies.google.com/privacy?hl=de">Google</a>).</li>
    <li>Dafür enthält das Spiel über ein Open-Source-Plugin die Kaufkomponenten von Apple und Google. Sie sprechen nur mit dem Store: beim Start des Spiels (um den Kauf zu prüfen und den Preis abzurufen) und beim Kaufen oder Wiederherstellen.</li>
    <li><strong>Android:</strong> Googles Kaufbibliothek (Google Play Billing) fordert selbst die Internet-Berechtigung an. Google kann technische Diagnosedaten darüber erhalten, wie diese Bibliothek läuft, und zwar nach Googles eigener Datenschutzerklärung. Diese Daten gehen an Google, nie an uns.</li>
    <li>Wir sehen nie deinen Namen, dein Konto, deine Karte oder andere Zahlungsdaten. Das Spiel erfährt vom Store auf dem Gerät nur, ob „Ganzes Abenteuer“ gekauft wurde, und den Preis. Apple und Google schicken uns Verkaufsberichte, die dich nicht identifizieren.</li>
  </ul>

  <h2>Dritte</h2>
  <p>Wir geben keine Daten weiter und verkaufen oder vermieten keine, und aus dem Spiel gelangen keine Daten über dich oder dein Kind zu uns oder zu anderen Dritten. Das Spiel ist mit der Open-Source-Engine Godot gebaut, die nichts sendet. Sollte sich das jemals ändern, müsste jeder Partner Daten mindestens so gut schützen, wie es diese Erklärung und die Regeln von Apple und Google für Kinder-Apps verlangen, und wir würden vorher diese Erklärung und die Datenschutzangaben in den Stores aktualisieren.</p>
  <p>Wenn du in den Einstellungen deines Geräts das Teilen mit App-Entwicklern aktiviert hast, können Apple oder Google uns anonyme Absturz- und Leistungsberichte zeigen (zum Beispiel Gerätemodell, Systemversion und wo das Spiel stehen geblieben ist). Apple und Google erheben diese nach ihren eigenen Richtlinien; sie identifizieren weder dich noch dein Kind, und wir nutzen sie nur, um Fehler zu beheben. Du kannst das jederzeit ausschalten: auf iPhone und iPad unter Einstellungen › Datenschutz &amp; Sicherheit › Analyse &amp; Verbesserungen, auf Android in den Nutzungs- und Diagnoseeinstellungen deines Geräts.</p>

  <h2>Datenschutz für Kinder</h2>
  <p>Fluffytail ist für Kinder von 6 bis 8 Jahren gemacht und für die Kategorie „Kinder“ im App Store und das Familienprogramm von Google Play vorgesehen. Wir halten uns an das US-Gesetz zum Schutz der Privatsphäre von Kindern im Internet (<span lang="en">Children’s Online Privacy Protection Act</span>, COPPA), an die Regeln der DSGVO und der UK-DSGVO für Daten von Kindern und an ähnliche Gesetze wie das türkische KVKK. Weil das Spiel keine personenbezogenen Daten sammelt, muss es nie ein Kind oder einen Elternteil nach persönlichen Angaben oder einer Einwilligung fragen.</p>
  <p>Ein Kind kann keine persönlichen Angaben eintippen, keine Bilder teilen, nicht mit anderen Spielern sprechen und das Spiel nicht durch Tippen auf einen Link verlassen. Kaufen, einen Kauf wiederherstellen, den Spielstand löschen und alles, was aus dem Spiel hinausführt (auch diese Erklärung und die Bewertungsseite im Store), liegen hinter einer Frage für Erwachsene.</p>

  <h2>Wenn du uns schreibst</h2>
  <p><strong>Was:</strong> deine E-Mail-Adresse und was du schreibst.<br><strong>Warum und Rechtsgrundlage:</strong> um dir zu antworten (Art. 6 Abs. 1 lit. b und f DSGVO, Art. 5 Abs. 2 lit. c und f KVKK).</p>
  <p>Wir nutzen sie nur, um dir zu antworten; wir setzen dich nie auf eine Mailingliste und geben deine Nachricht nicht weiter. Unsere E-Mails erreichen uns über unsere Dienstleister: Cloudflare, Inc. (USA), das die an unsere Adresse gesendeten Mails weiterleitet, und Google (USA, Irland), das das Postfach bereitstellt, jeweils nach eigener Datenschutzerklärung. Deine E-Mail wird also aus der Türkei und dem EWR heraus in die USA übermittelt. Aus der Türkei ist die Übermittlung erforderlich, um deine Anfrage zu beantworten (Art. 9 Abs. 6 lit. b KVKK). Aus dem EWR und dem Vereinigten Königreich stützt sie sich auf den Angemessenheitsbeschluss zum EU-US-Datenschutzrahmen (<span lang="en">Data Privacy Framework</span>) oder auf die Standardvertragsklauseln der EU.</p>
  <p>Support-Unterhaltungen löschen wir, sobald sie nicht mehr gebraucht werden, spätestens 12 Monate nach der letzten Nachricht, und früher, wenn du es möchtest. <strong>Kinder: Frag bitte einen Erwachsenen, ob er uns für dich schreibt.</strong></p>

  <h2>Deine Rechte</h2>
  <p>Je nachdem, wo du lebst (zum Beispiel nach der DSGVO, der UK-DSGVO, dem KVKK, COPPA oder Gesetzen von US-Bundesstaaten), kannst du (oder, für ein Kind, sein Elternteil oder Vormund) erfragen, ob wir personenbezogene Daten über dich verarbeiten, warum und wer sie erhält; ihre Berichtigung, Löschung oder die Einschränkung ihrer Verarbeitung verlangen; ihrer Nutzung widersprechen; eine Kopie verlangen; und Schadensersatz fordern, wenn dir durch unrechtmäßige Verarbeitung ein Schaden entstanden ist.</p>
  <p>Für das Spiel ist die Antwort einfach: Wir haben keine. Für E-Mails, die du uns geschickt hast, schreib an ${h.mail}; wir antworten <strong>innerhalb von 30 Tagen</strong> und kostenlos.</p>
  <p><strong>Beschwerden:</strong></p>
  <ul>
    <li>Im EWR: bei der Datenschutzaufsichtsbehörde dort, wo du lebst oder arbeitest (<a href="https://www.edpb.europa.eu/about-edpb/about-edpb/members_en">Liste</a>).</li>
    <li>Im Vereinigten Königreich: beim <a href="https://ico.org.uk">ICO</a>.</li>
    <li>In den USA: bei der Federal Trade Commission (FTC) oder beim Generalstaatsanwalt (Attorney General) deines Bundesstaats.</li>
    <li>In der Türkei: Zuerst musst du dich an uns wenden (Art. 13 KVKK). Lehnen wir ab, findest du unsere Antwort unzureichend oder antworten wir nicht innerhalb von 30 Tagen, kannst du dich innerhalb von 30 Tagen, nachdem du unsere Antwort erfahren hast, und in jedem Fall innerhalb von 60 Tagen nach deinem Antrag beim <a href="https://www.kvkk.gov.tr">Ausschuss für den Schutz personenbezogener Daten</a> beschweren (Art. 14 KVKK).</li>
  </ul>

  <h2>Sicherheit</h2>
  <p>Spielstände liegen im privaten Speicherbereich des Spiels, den das Betriebssystem vor anderen Apps abschirmt. Zahlungen laufen über die eigenen sicheren Systeme von Apple und Google, und unsere E-Mails werden über verschlüsselte Verbindungen übertragen.</p>

  <h2>Diese Webseiten</h2>
  <p>moonarcworks.com verwendet keine Cookies, keine Analysetools und keine Tracker. Die Seite wird bei GitHub Pages (GitHub, Inc., USA) gehostet und über Cloudflare ausgeliefert; wie jeder Webserver können diese kurzlebige technische Protokolle wie IP-Adressen speichern, um die Seite sicher und am Laufen zu halten. Unsere Seiten merken sich ein paar Einstellungen, etwa die gewählte Sprache, in deinem eigenen Browser; das verlässt dein Gerät nie.</p>

  <h2>Änderungen dieser Erklärung</h2>
  <p>Wenn wir diese Erklärung ändern, aktualisieren wir diese Seite und das Datum oben. Sollte das Spiel jemals irgendwelche Daten erheben sollen, würden wir diese Erklärung und die Datenschutzangaben in den Stores ändern, bevor dich dieses Update erreicht, und überall dort, wo das Gesetz es verlangt, die nachprüfbare Einwilligung eines Elternteils einholen.</p>

  <h2>Kontakt</h2>
  <p>Moon Arc Works<br>${h.mail}</p>`,

  terms: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Eichhörnchen-Reise</p>
  <h1>Nutzungsbedingungen</h1>
  <p class="updated">Zuletzt aktualisiert: <time datetime="${h.iso}">${h.updated}</time></p>
  <p class="lead">Diese Bedingungen richten sich an Eltern und Erziehungsberechtigte.</p>

  <h2>Wer das Spiel anbietet</h2>
  <p><strong>Fluffytail: Eichhörnchen-Reise</strong> („das Spiel“) wird von <strong>Moon Arc Works</strong> („wir“, „uns“) entwickelt und veröffentlicht. Bei allen Fragen: ${h.mail}.</p>
  <p>Indem du das Spiel herunterlädst oder dein Kind es spielen lässt, stimmst du diesen Bedingungen zu. Wenn du das Spiel aus dem App Store geladen hast, gilt außerdem Apples <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Standard-Endbenutzer-Lizenzvertrag</a>, und diese Bedingungen ergänzen ihn. In der <a href="${p.privacy}">Datenschutzerklärung</a> steht, dass das Spiel keine personenbezogenen Daten sammelt.</p>

  <h2>Nutzungslizenz</h2>
  <p>Wir gewähren dir eine persönliche, nicht übertragbare, nicht exklusive Lizenz, damit deine Familie das Spiel auf deinen Geräten zu privaten, nicht kommerziellen Zwecken spielen kann. Code, Figuren, Grafiken, Musik und Texte des Spiels gehören uns. Du darfst es nicht kopieren, verändern, zurückentwickeln (Reverse Engineering) oder weiterverkaufen, außer wo das Gesetz es ausdrücklich erlaubt. Open-Source-Komponenten und Schriften im Spiel stehen unter ihren eigenen Lizenzen; sie sind im Spiel unter Einstellungen › Lizenzen aufgeführt.</p>

  <h2>Die ersten Kapitel und „Ganzes Abenteuer“</h2>
  <ul>
    <li>Die ersten zwei Kapitel kannst du ohne Kauf spielen. Es gibt keine Werbung und kein Abo.</li>
    <li><strong>„Ganzes Abenteuer“</strong> ist ein freiwilliger, einmaliger Kauf, der die restlichen Kapitel freischaltet. Der Preis wird vor dem Kauf im Store in deiner Währung angezeigt. Die Zahlung wird deinem Apple- oder Google-Konto belastet, sobald du den Kauf bestätigst.</li>
    <li>Kaufen und Wiederherstellen liegen hinter einer Frage für Erwachsene. Du kannst außerdem Apples Kaufanfrage oder die Genehmigungen in Google Family Link aktivieren.</li>
    <li>Der Kauf bleibt mit deiner Apple-ID oder deinem Google-Konto verbunden und kann auf einem neuen Gerät wiederhergestellt werden. Auf iPhone und iPad kannst du ihn über Apples Familienfreigabe mit deiner Familie teilen.</li>
    <li>Käufe werden über Apple oder Google getätigt. <strong>Erstattungen und Widerrufe</strong> laufen über sie, nach ihren Regeln und dem Gesetz: <a href="https://reportaproblem.apple.com/">Apple</a>, <a href="https://support.google.com/googleplay/answer/2479637?hl=de">Google Play</a>. Wenn etwas schiefgeht, schreib uns, und wir helfen dir.</li>
  </ul>

  <h2>Updates und Verfügbarkeit</h2>
  <p>Wir arbeiten daran, dass das Spiel gut läuft, können aber nicht versprechen, dass es fehlerfrei ist. Updates können Inhalte hinzufügen oder ändern. Inhalte von „Ganzes Abenteuer“, das du gekauft hast, nehmen wir nicht zurück. Das Spiel läuft offline; nur Kaufen und Wiederherstellen brauchen eine Verbindung zum Store.</p>

  <h2>Haftung</h2>
  <p>Soweit gesetzlich zulässig, wird das Spiel „wie besehen“ bereitgestellt. Soweit gesetzlich zulässig, haften wir nicht für mittelbare Schäden, die aus der Nutzung des Spiels entstehen. Diese Beschränkung gilt nicht für Schäden, die wir vorsätzlich oder grob fahrlässig verursachen, nicht für Schäden an Leben oder Gesundheit und nicht für sonstige Haftung, die wir nach dem Gesetz nicht beschränken dürfen. Bitte achte auf die Bildschirmzeit und auf die Umgebung deines Kindes, während es spielt.</p>

  <h2>Deine Rechte als Verbraucher</h2>
  <p><strong>Nichts in diesen Bedingungen hebt die Rechte auf, die du als Verbraucher nach dem Gesetz hast, oder schränkt sie ein.</strong></p>

  <h2>Anwendbares Recht</h2>
  <p>Für diese Bedingungen gilt das Recht der Republik Türkei. Wenn du Verbraucher bist, gelten weiterhin die zwingenden Verbraucherschutzvorschriften des Landes, in dem du lebst, und du kannst dich an die Gerichte deines eigenen Landes wenden. In der Türkei kannst du dich außerdem an die Verbraucherschiedskommissionen und die Verbrauchergerichte wenden. Wenn etwas schiefgeht, schreib uns bitte zuerst; die meisten Probleme lassen sich so schnell lösen.</p>

  <h2>Änderungen dieser Bedingungen</h2>
  <p>Wir können diese Bedingungen aktualisieren. Das Datum oben zeigt die neueste Fassung. Wenn du das Spiel nach einer Änderung weiter nutzt, akzeptierst du die neue Fassung.</p>

  <h2>Kontakt</h2>
  <p>Moon Arc Works<br>${h.mail}</p>`,

  support: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Eichhörnchen-Reise</p>
  <h1>Hilfe</h1>
  <p class="lead">Brauchst du Hilfe? Schreib uns; wir lesen jede Nachricht und antworten meist innerhalb weniger Tage.</p>
  <div class="actions"><a class="btn btn-gold" href="mailto:${h.MAIL}?subject=Fluffytail">${h.MAIL}</a></div>
  <p class="muted">Es hilft, wenn du uns dein Gerät (zum Beispiel iPhone 13 oder Galaxy Tab A8), seine Systemversion und das, was passiert ist, nennst. Bitte schick keine persönlichen Angaben, die wir nicht brauchen. Kinder: Frag einen Erwachsenen, ob er für dich schreibt.</p>

  <h2>Fragen von Eltern</h2>

  <details>
    <summary>Wie stelle ich „Ganzes Abenteuer“ wieder her?</summary>
    <div>
      <p>Das Spiel fragt beim Start im Store nach. Auf einem neuen Gerät oder nach einer Neuinstallation kommt „Ganzes Abenteuer“ deshalb meist von selbst zurück. Falls nicht:</p>
      <ol>
        <li>Stell sicher, dass das Gerät mit derselben Apple-ID oder demselben Google-Konto angemeldet ist, mit dem gekauft wurde, und online ist.</li>
        <li>Öffne das Spiel, tippe im Hauptmenü auf das Zahnrad (Einstellungen) und dann auf den runden Pfeil (Kauf wiederherstellen).</li>
        <li>Beantworte die Elternfrage.</li>
      </ol>
      <p>Immer noch gesperrt? Schreib uns mit dem Datum des Store-Belegs (bitte keine Kartendaten).</p>
    </div>
  </details>

  <details>
    <summary>Kann die ganze Familie einen Kauf nutzen?</summary>
    <div>
      <p><strong>iPhone und iPad:</strong> Ja. „Ganzes Abenteuer“ unterstützt Apples Familienfreigabe: Familienmitglieder in deiner Familienfreigabe-Gruppe können es auf ihren eigenen Geräten mit ihrer eigenen Apple-ID wiederherstellen, sofern die Kauffreigabe aktiviert ist.</p>
      <p><strong>Android:</strong> Google Play teilt In-App-Käufe nicht über die Familienmediathek. Der Kauf funktioniert auf jedem Android-Gerät, das mit dem Google-Konto angemeldet ist, mit dem gekauft wurde.</p>
    </div>
  </details>

  <details>
    <summary>Was enthält „Ganzes Abenteuer“? Gibt es ein Abo?</summary>
    <div>
      <p>Die ersten zwei Kapitel kannst du ohne Kauf spielen. Ein einziger, einmaliger Kauf schaltet „Ganzes Abenteuer“ frei: die Kapitel 3 bis 16 mit dem Winterland, der Insel, der Stadt und dem Mond. Es gibt kein Abo und sonst nichts zu kaufen. Der Preis wird im Store in deiner Währung angezeigt, und die Zahlung wird deinem Apple- oder Google-Konto belastet.</p>
    </div>
  </details>

  <details>
    <summary>Wie verhindere ich, dass mein Kind aus Versehen etwas kauft?</summary>
    <div>
      <p>Vor jedem Kauf und jeder Wiederherstellung kommt zuerst eine Elternfrage (eine Malaufgabe). Du kannst außerdem die Kaufanfrage (Apple-Familienfreigabe) oder Kaufgenehmigungen in Google Family Link aktivieren oder in den Einstellungen von App Store oder Google Play für Käufe ein Passwort verlangen.</p>
    </div>
  </details>

  <details>
    <summary>Wie bekomme ich eine Erstattung?</summary>
    <div>
      <p>Bezahlt wird an Apple oder Google, deshalb kümmern sie sich um Erstattungen: auf iPhone und iPad unter <a href="https://reportaproblem.apple.com/">reportaproblem.apple.com</a>, auf Android über deinen Bestellverlauf in Google Play (<a href="https://support.google.com/googleplay/answer/2479637?hl=de">Googles Hilfe zu Erstattungen</a>). Wir können Käufe nicht selbst erstatten, helfen dir aber gern, wenn etwas schiefgegangen ist.</p>
    </div>
  </details>

  <details>
    <summary>Wie lösche ich den Spielstand und fange neu an?</summary>
    <div>
      <p>Tippe im Hauptmenü auf das Zahnrad (Einstellungen), dann auf den Mülleimer (Spielstand löschen), und beantworte die Elternfrage. Nur der Spielstand des Kindes, das gerade spielt, wird gelöscht, und sein Spiel beginnt von vorn. Die anderen Spielstände und „Ganzes Abenteuer“ bleiben. Wenn du das Spiel vom Gerät löschst, wird alles entfernt, was es gespeichert hat.</p>
    </div>
  </details>

  <details>
    <summary>Können Geschwister jeweils ihr eigenes Spiel haben?</summary>
    <div>
      <p>Ja. Es gibt drei Spielstände, einen pro Kind, dargestellt als drei Gesichter. Tippe oben links im Hauptmenü auf das Gesicht und wähle dann, wer spielt. Jedes Kind behält seinen eigenen Fortschritt und seine Sterne; „Ganzes Abenteuer“, Einstellungen und Fotos teilt sich die Familie.</p>
    </div>
  </details>

  <details>
    <summary>Können wir mit einem Controller spielen?</summary>
    <div>
      <p>Ja. Schließ einen Controller an und spiel los: Mit dem linken Stick läuft man, A springt, X wirbelt den Schwanz herum, der rechte Stick dreht die Kamera, und Start pausiert. Die Tasten auf dem Bildschirm verschwinden, solange der Controller benutzt wird, und kommen zurück, wenn du den Bildschirm berührst. Einige Bildschirme, etwa die Elternfrage, brauchen trotzdem ein Tippen.</p>
    </div>
  </details>

  <details>
    <summary>Braucht das Spiel Internet?</summary>
    <div>
      <p>Nein. Das Spiel läuft komplett offline, im Flugzeug oder im Auto. Nur zum Kaufen oder Wiederherstellen von „Ganzes Abenteuer“ braucht es eine Verbindung zum App Store oder zu Google Play.</p>
    </div>
  </details>

  <details>
    <summary>Welche Sprachen spricht das Spiel?</summary>
    <div>
      <p>39 Sprachen. Das Spiel startet in der Sprache deines Geräts; zum Ändern tippe auf das Zahnrad (Einstellungen) und dann auf den Globus.</p>
      <p class="langs">${h.langList}</p>
    </div>
  </details>

  <details>
    <summary>Auf welchen Geräten läuft es?</summary>
    <div>
      <ul>
        <li><strong>iPhone und iPad</strong> mit iOS bzw. iPadOS 17 oder neuer.</li>
        <li><strong>Android</strong>-Smartphones und -Tablets mit Android 10 oder neuer und einem 64-Bit-Prozessor.</li>
      </ul>
      <p>Es ist ein 3D-Spiel, deshalb läuft es auf neueren Geräten flüssiger. Gespielt wird im Querformat.</p>
    </div>
  </details>

  <details>
    <summary>Gibt es Werbung? Sammelt das Spiel Daten?</summary>
    <div>
      <p>Keine Werbung, kein Tracking, keine Konten und kein Chat, und das Spiel sammelt keine persönlichen Daten. Spielstände bleiben auf dem Gerät. Lies die vollständige <a href="${p.privacy}">Datenschutzerklärung</a>.</p>
    </div>
  </details>

  <details>
    <summary>Mein Kind kommt nicht weiter. Was jetzt?</summary>
    <div>
      <p>Wenn ein Rätsel zu lange dauert, fliegt ein kleiner blauer Vogel herbei und zeigt den Weg, und ein Pfeil auf dem Bildschirm zeigt immer zum nächsten Ziel. Auch wenn die Herzen ausgehen, ist das kein Problem: Das Spiel geht am letzten Kontrollpunkt weiter.</p>
    </div>
  </details>

  <div class="links">
    <a class="btn btn-ghost" href="${p.game}">Über das Spiel</a>
    <a class="btn btn-ghost" href="${p.privacy}">Datenschutz</a>
  </div>`,
};
