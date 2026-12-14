// Fluffytail legal pages in Italian: translated from the English in ../fluffytail.mjs.
export default {
  updated: '17 dicembre 2026',
  t: {
    locale: 'it_IT',
    language: 'Lingua',
    game: 'Fluffytail: Piccolo scoiattolo',
    skip: 'Vai al contenuto', home: 'Home di Moon Arc Works',
    nav: { game: 'Gioco', privacy: 'Privacy', terms: 'Condizioni', support: 'Assistenza' },
    foot: { studio: 'Moon Arc Works', contact: 'Contatti', label: 'Piè di pagina' },
    pages: {
      privacy: {
        title: 'Informativa sulla privacy – Fluffytail: Piccolo scoiattolo | Moon Arc Works',
        desc: 'Fluffytail: Piccolo scoiattolo non raccoglie dati personali: niente pubblicità, niente analisi, niente tracciamento, niente account. I salvataggi restano sul dispositivo.',
      },
      terms: {
        title: 'Condizioni d’uso – Fluffytail: Piccolo scoiattolo | Moon Arc Works',
        desc: 'Condizioni d’uso per i genitori: la licenza, l’acquisto unico dell’Avventura completa, In famiglia, i rimborsi tramite Apple o Google e i tuoi diritti di consumatore.',
      },
      support: {
        title: 'Assistenza – Fluffytail: Piccolo scoiattolo | Moon Arc Works',
        desc: 'Aiuto per i genitori: ripristinare l’Avventura completa, In famiglia, cancellare il salvataggio, lingue e dispositivi supportati da Fluffytail: Piccolo scoiattolo.',
      },
    },
  },
  privacy: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Piccolo scoiattolo</p>
  <h1>Informativa sulla privacy</h1>
  <p class="updated">Ultimo aggiornamento: <time datetime="${h.iso}">${h.updated}</time></p>

  <div class="box">
    <h2>In breve</h2>
    <ul>
      <li>Il gioco <strong>non raccoglie alcun dato personale</strong> da nessuno, bambini compresi.</li>
      <li>Niente pubblicità, niente analisi, niente tracciamento, niente account e niente chat. Il gioco funziona offline e non invia nulla né a noi né a nessun altro.</li>
      <li>I progressi e le impostazioni vengono salvati solo sul tuo dispositivo (e nel tuo backup iCloud o Google, se lo usi), e puoi cancellarli in qualsiasi momento.</li>
      <li>L'unico acquisto facoltativo è gestito da Apple o Google. Solo per questo il gioco comunica con l'App Store o con Google Play sul dispositivo. Non vediamo mai alcun dato di pagamento.</li>
    </ul>
  </div>

  <h2>Chi siamo e come contattarci</h2>
  <p><strong>Fluffytail: Piccolo scoiattolo</strong> (in inglese <span lang="en">Fluffytail: Squirrel Adventure</span>; «il gioco») è sviluppato e pubblicato da <strong>Moon Arc Works</strong> («noi»). Gli unici dati personali che ci arrivano sono le e-mail che ci invii, e Moon Arc Works ne è responsabile (il «titolare del trattamento» ai sensi del GDPR, il «<span lang="tr">veri sorumlusu</span>» ai sensi della KVKK turca). Per qualsiasi domanda sulla privacy, scrivi a ${h.mail}.</p>
  <p>Questa informativa riguarda il gioco su iPhone, iPad e Android e queste pagine web.</p>

  <h2>Che cosa raccoglie il gioco</h2>
  <p><strong>Niente.</strong> Il gioco non raccoglie, non conserva presso di noi, non usa, non condivide e non vende alcun dato personale. In particolare:</p>
  <ul>
    <li>non chiede mai nome, età, data di nascita, indirizzo e-mail, numero di telefono, foto, voce o posizione, e non ha nessun campo in cui scriverli;</li>
    <li>non ha account, accesso, chat, lista di amici o classifiche, né alcun modo di condividere qualcosa con altri giocatori;</li>
    <li>non mostra pubblicità e non contiene software (SDK) di pubblicità, analisi, segnalazione degli arresti anomali, social media o tracciamento, di nessun fornitore;</li>
    <li>non legge l'identificatore pubblicitario (IDFA o ID pubblicità Android) né alcun altro identificatore del dispositivo;</li>
    <li>non invia nulla né a noi né a nessun altro, e non ci sono server nostri con cui comunicare. La sua unica connessione è con l'App Store o Google Play sul dispositivo, per l'acquisto descritto più sotto: all'avvio del gioco, per verificare se l'Avventura completa è stata acquistata e mostrarne il prezzo nella tua valuta, e quando un adulto la acquista o la ripristina. Senza connessione il gioco funziona esattamente allo stesso modo.</li>
  </ul>

  <h2>Che cosa resta sul tuo dispositivo</h2>
  <p>Per permettere a tuo figlio di riprendere da dove si era fermato, il gioco salva alcune cose nel proprio spazio privato sul dispositivo:</p>
  <ul>
    <li>i progressi di un massimo di tre bambini (un salvataggio ciascuno): capitoli raggiunti, ghiande d'oro, stelle, costumi e adesivi;</li>
    <li>le impostazioni: volume di musica e suoni, vibrazione, comandi e lingua;</li>
    <li>se l'Avventura completa è sbloccata;</li>
    <li>le immagini scattate con la modalità foto del gioco. Restano all'interno del gioco; non vengono aggiunte alla tua libreria foto.</li>
  </ul>
  <p>Niente di tutto questo viene inviato né a noi né a nessun altro, e niente di tutto questo identifica tuo figlio.</p>
  <ul>
    <li><strong>iPhone e iPad:</strong> se usi il Backup iCloud o fai il backup su un computer, il backup di Apple può includere i salvataggi del gioco <strong>e le immagini della modalità foto</strong>, nel tuo account. Noi non vi abbiamo accesso.</li>
    <li><strong>Android:</strong> se il backup è attivo, il backup di Google può includere i salvataggi, le impostazioni e l'informazione se l'Avventura completa è sbloccata (mai le foto), nel tuo account Google. Neanche a questo abbiamo accesso.</li>
  </ul>

  <h2>Per quanto tempo restano i dati e come cancellarli</h2>
  <p>I salvataggi restano sul dispositivo finché non li cancelli. Non conserviamo nulla su di te o su tuo figlio, perché dal gioco non ci arriva nulla.</p>
  <ul>
    <li><strong>Ricominciare da capo:</strong> nel menu principale tocca l'ingranaggio (Impostazioni), poi il cestino (Cancella salvataggio), e rispondi alla domanda per i grandi. Così si cancellano i progressi del bambino che sta giocando in quel momento; gli altri salvataggi restano e l'Avventura completa rimane sbloccata.</li>
    <li><strong>Cancellare tutto:</strong> elimina il gioco dal dispositivo. In questo modo vengono rimossi i salvataggi, le impostazioni e le eventuali immagini della modalità foto. Un acquisto non va mai perso: resta legato al tuo ID Apple o al tuo account Google e può essere ripristinato (vedi <a href="${p.support}">Assistenza</a>).</li>
  </ul>
  <p>Poiché il gioco non raccoglie dati personali, non c'è alcun consenso da dare o da revocare. Se ci hai scritto un'e-mail, puoi chiederci in qualsiasi momento di cancellare quei messaggi (vedi sotto).</p>

  <h2>Acquisti</h2>
  <p>I primi due capitoli si giocano senza acquisti. Un unico acquisto facoltativo, l'Avventura completa, sblocca il resto. Prima di acquistarla o ripristinarla compare una domanda per i grandi.</p>
  <ul>
    <li>L'acquisto avviene tramite l'App Store di Apple o Google Play. Apple o Google gestiscono il pagamento secondo le proprie informative sulla privacy (<a href="https://www.apple.com/legal/privacy/">Apple</a>, <a href="https://policies.google.com/privacy?hl=it">Google</a>).</li>
    <li>Per questo il gioco contiene i componenti di acquisto di Apple e di Google, tramite un plugin open source. Comunicano solo con lo store: all'avvio del gioco (per verificare l'acquisto e ottenerne il prezzo) e durante l'acquisto o il ripristino.</li>
    <li><strong>Android:</strong> la libreria di acquisto di Google (Google Play Billing) richiede da sé l'autorizzazione di accesso a internet. Google può ricevere dati diagnostici tecnici sul funzionamento di quella libreria, secondo la propria informativa sulla privacy. Questi dati vanno a Google, mai a noi.</li>
    <li>Non vediamo mai il tuo nome, il tuo account, la tua carta né alcun altro dato di pagamento. Dallo store sul dispositivo il gioco viene a sapere solo se l'Avventura completa è stata acquistata e il suo prezzo. Apple e Google ci inviano report di vendita che non ti identificano.</li>
  </ul>

  <h2>Terze parti</h2>
  <p>Non condividiamo, vendiamo né affittiamo alcun dato, e nessun dato su di te o su tuo figlio passa dal gioco a noi o a qualsiasi altra terza parte. Il gioco è realizzato con il motore open source Godot, che non invia nulla. Se questo dovesse mai cambiare, ogni partner dovrebbe proteggere i dati almeno quanto richiedono questa informativa e le regole di Apple e Google per le app per bambini, e prima aggiorneremmo questa informativa e le etichette sulla privacy negli store.</p>
  <p>Se nelle impostazioni del dispositivo hai attivato la condivisione con gli sviluppatori di app, Apple o Google possono mostrarci report anonimi su arresti anomali e prestazioni (per esempio il modello del dispositivo, la versione del sistema e il punto in cui il gioco si è interrotto). Apple e Google li raccolgono secondo le proprie informative; non identificano né te né tuo figlio, e li usiamo solo per correggere i bug. Puoi disattivarla in qualsiasi momento: su iPhone e iPad in Impostazioni › Privacy e sicurezza › Analisi e miglioramenti, e su Android nelle impostazioni di utilizzo e diagnostica del dispositivo.</p>

  <h2>La privacy dei bambini</h2>
  <p>Fluffytail è pensato per bambini dai 6 agli 8 anni ed è destinato alla categoria Bambini dell'App Store e al programma Famiglie di Google Play. Rispettiamo la legge statunitense sulla tutela della privacy online dei minori (COPPA), le norme del GDPR dell'UE e del Regno Unito sui dati dei minori e leggi simili come la KVKK turca. Poiché il gioco non raccoglie informazioni personali, non ha mai bisogno di chiedere dati personali o il consenso a un bambino o a un genitore.</p>
  <p>Un bambino non può inserire dati personali, condividere immagini, parlare con altri giocatori o uscire dal gioco toccando un link. L'acquisto, il ripristino di un acquisto, la cancellazione del salvataggio e tutto ciò che porta fuori dal gioco (compresa questa informativa e la pagina per valutare il gioco nello store) sono protetti da una domanda pensata per gli adulti.</p>

  <h2>Se ci scrivi</h2>
  <p><strong>Che cosa:</strong> il tuo indirizzo e-mail e ciò che scrivi.<br><strong>Perché e base giuridica:</strong> per risponderti (GDPR art. 6(1)(b) e (f), KVKK art. 5(2)(c) e (f)).</p>
  <p>Li usiamo solo per risponderti; non ti aggiungiamo mai a una mailing list e non condividiamo il tuo messaggio. La nostra posta ci arriva tramite i nostri fornitori: Cloudflare, Inc. (USA), che inoltra la posta inviata al nostro indirizzo, e Google (USA, Irlanda), che ospita la casella di posta, ciascuno secondo la propria informativa sulla privacy. Ciò significa che la tua e-mail viene trasferita fuori dalla Turchia e dal SEE, negli Stati Uniti. Dalla Turchia, il trasferimento è necessario per rispondere alla tua richiesta (KVKK art. 9(6)(b)). Dal SEE e dal Regno Unito, si basa sulla decisione di adeguatezza relativa al quadro UE-USA per la protezione dei dati personali (Data Privacy Framework) o sulle clausole contrattuali tipo dell'UE.</p>
  <p>Cancelliamo le conversazioni con l'assistenza quando non servono più, al più tardi 12 mesi dopo l'ultimo messaggio, e prima se ce lo chiedi. <strong>Se sei un bambino o una bambina, per favore chiedi a un grande di scriverci per te.</strong></p>

  <h2>I tuoi diritti</h2>
  <p>A seconda di dove vivi (per esempio ai sensi del GDPR, del GDPR del Regno Unito, della KVKK, della COPPA o delle leggi degli stati USA), tu (o, per tuo figlio, il suo genitore o tutore) puoi chiederci se trattiamo dati personali che ti riguardano, perché e chi li riceve; ottenerne la rettifica, la cancellazione o la limitazione del trattamento; opporti al loro utilizzo; chiederne una copia; e chiedere il risarcimento se un trattamento illecito ti ha causato un danno.</p>
  <p>Per il gioco la risposta è semplice: non ne conserviamo nessuno. Per le e-mail che ci hai inviato, scrivi a ${h.mail} e ti risponderemo <strong>entro 30 giorni</strong>, gratuitamente.</p>
  <p><strong>Reclami:</strong></p>
  <ul>
    <li>Nel SEE: all'autorità per la protezione dei dati del paese in cui vivi o lavori (<a href="https://www.edpb.europa.eu/about-edpb/about-edpb/members_en">elenco</a>).</li>
    <li>Nel Regno Unito: all'<a href="https://ico.org.uk">ICO</a>.</li>
    <li>Negli Stati Uniti: alla Federal Trade Commission (FTC) o al procuratore generale del tuo stato.</li>
    <li>In Turchia: devi prima rivolgerti a noi (KVKK art. 13). Se rifiutiamo, se ritieni insufficiente la nostra risposta o se non rispondiamo entro 30 giorni, puoi presentare reclamo al <a href="https://www.kvkk.gov.tr">Consiglio per la protezione dei dati personali</a> entro 30 giorni da quando sei venuto a conoscenza della nostra risposta e, in ogni caso, entro 60 giorni dalla tua richiesta (KVKK art. 14).</li>
  </ul>

  <h2>Sicurezza</h2>
  <p>I salvataggi sono conservati nello spazio privato del gioco, che il sistema operativo protegge dalle altre app. I pagamenti passano attraverso i sistemi sicuri di Apple e di Google, e la nostra posta viaggia su connessioni cifrate.</p>

  <h2>Queste pagine web</h2>
  <p>moonarcworks.com non usa cookie, strumenti di analisi né tracker. Il sito è ospitato su GitHub Pages (GitHub, Inc., USA) e distribuito tramite Cloudflare; come qualsiasi server web, questi servizi possono conservare log tecnici di breve durata, come gli indirizzi IP, per mantenere il sito sicuro e funzionante. Le nostre pagine ricordano alcune preferenze, come la lingua che hai scelto, nel tuo browser; queste informazioni non lasciano mai il tuo dispositivo.</p>

  <h2>Modifiche a questa informativa</h2>
  <p>Se modifichiamo questa informativa, aggiorneremo questa pagina e la data in alto. Se un giorno volessimo che il gioco raccogliesse dei dati, modificheremmo questa informativa e le etichette sulla privacy negli store prima che quell'aggiornamento ti arrivasse, e chiederemmo il consenso verificabile di un genitore ovunque la legge lo richieda.</p>

  <h2>Contatti</h2>
  <p>Moon Arc Works<br>${h.mail}</p>`,
  terms: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Piccolo scoiattolo</p>
  <h1>Condizioni d'uso</h1>
  <p class="updated">Ultimo aggiornamento: <time datetime="${h.iso}">${h.updated}</time></p>
  <p class="lead">Queste condizioni sono rivolte a genitori e tutori.</p>

  <h2>Chi fornisce il gioco</h2>
  <p><strong>Fluffytail: Piccolo scoiattolo</strong> («il gioco») è sviluppato e pubblicato da <strong>Moon Arc Works</strong> («noi»). Per qualsiasi domanda: ${h.mail}.</p>
  <p>Scaricando il gioco o lasciando che tuo figlio ci giochi, accetti queste condizioni. Se hai scaricato il gioco dall'App Store, si applica anche il <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Contratto di licenza standard per l'utente finale</a> di Apple, che queste condizioni integrano. L'<a href="${p.privacy}">Informativa sulla privacy</a> spiega che il gioco non raccoglie dati personali.</p>

  <h2>Licenza d'uso</h2>
  <p>Ti concediamo una licenza personale, non trasferibile e non esclusiva perché la tua famiglia possa giocare sui tuoi dispositivi, per scopi personali e non commerciali. Il codice, i personaggi, le illustrazioni, la musica e i testi del gioco appartengono a noi. Non copiare, modificare, decompilare (reverse engineering) o rivendere il gioco, salvo nei casi espressamente consentiti dalla legge. I componenti open source e i font presenti nel gioco sono soggetti alle rispettive licenze, elencate nella pagina Impostazioni › Licenze del gioco.</p>

  <h2>I primi capitoli e l'Avventura completa</h2>
  <ul>
    <li>I primi due capitoli si giocano senza acquisti. Non ci sono pubblicità né abbonamenti.</li>
    <li>L'<strong>Avventura completa</strong> è un acquisto facoltativo e unico che sblocca i capitoli rimanenti. Il prezzo è indicato nello store nella tua valuta prima dell'acquisto. Il pagamento viene addebitato sul tuo account Apple o Google quando confermi l'acquisto.</li>
    <li>Acquisto e ripristino sono protetti da una domanda pensata per gli adulti. Puoi anche attivare la funzione Chiedi di acquistare di Apple o le approvazioni di Google Family Link.</li>
    <li>L'acquisto resta legato al tuo ID Apple o al tuo account Google e può essere ripristinato su un nuovo dispositivo. Su iPhone e iPad può essere condiviso con la tua famiglia tramite In famiglia di Apple.</li>
    <li>Gli acquisti avvengono tramite Apple o Google. Le <strong>richieste di rimborso e di recesso</strong> passano da loro, secondo le loro regole e la legge: <a href="https://reportaproblem.apple.com/">Apple</a>, <a href="https://support.google.com/googleplay/answer/2479637?hl=it">Google Play</a>. Se qualcosa va storto, scrivici e ti aiuteremo.</li>
  </ul>

  <h2>Aggiornamenti e disponibilità</h2>
  <p>Ci impegniamo perché il gioco funzioni bene, ma non possiamo promettere che sia privo di errori. Gli aggiornamenti possono aggiungere o modificare contenuti. Non toglieremo contenuti di un'Avventura completa che hai acquistato. Il gioco funziona offline; solo l'acquisto e il ripristino richiedono una connessione allo store.</p>

  <h2>Responsabilità</h2>
  <p>Nei limiti consentiti dalla legge, il gioco è fornito «così com'è». Nei limiti consentiti dalla legge, non siamo responsabili delle perdite indirette derivanti dall'uso del gioco. Questa limitazione non si applica ai danni che causiamo intenzionalmente o per colpa grave, ai danni alla vita o alla salute, né a qualsiasi altra responsabilità che la legge non ci consente di limitare. Tieni d'occhio il tempo davanti allo schermo e l'ambiente intorno a tuo figlio mentre gioca.</p>

  <h2>I tuoi diritti di consumatore</h2>
  <p><strong>Nulla in queste condizioni elimina o limita i diritti che la legge ti riconosce in quanto consumatore.</strong></p>

  <h2>Legge applicabile</h2>
  <p>Queste condizioni sono regolate dalla legge della Repubblica di Turchia. Se sei un consumatore, continuano ad applicarsi le norme inderogabili a tutela dei consumatori del paese in cui vivi, e puoi rivolgerti ai tribunali del tuo paese. In Turchia puoi anche rivolgerti alle commissioni arbitrali per i consumatori e ai tribunali dei consumatori. Se qualcosa va storto, scrivi prima a noi; in questo modo la maggior parte dei problemi si risolve in fretta.</p>

  <h2>Modifiche a queste condizioni</h2>
  <p>Possiamo aggiornare queste condizioni. La data in alto indica l'ultima versione. Se continui a usare il gioco dopo una modifica, accetti la nuova versione.</p>

  <h2>Contatti</h2>
  <p>Moon Arc Works<br>${h.mail}</p>`,
  support: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Piccolo scoiattolo</p>
  <h1>Assistenza</h1>
  <p class="lead">Ti serve una mano? Scrivici: leggiamo ogni messaggio e di solito rispondiamo entro pochi giorni.</p>
  <div class="actions"><a class="btn btn-gold" href="mailto:${h.MAIL}?subject=Fluffytail">${h.MAIL}</a></div>
  <p class="muted">Ci aiuta se ci indichi il tuo dispositivo (per esempio iPhone 13 o Galaxy Tab A8), la versione del sistema e che cosa è successo. Per favore non inviarci dati personali che non ci servono. Se sei un bambino o una bambina, chiedi a un grande di scriverci per te.</p>

  <h2>Le domande dei genitori</h2>

  <details>
    <summary>Come ripristino l'Avventura completa?</summary>
    <div>
      <p>Il gioco controlla lo store all'avvio, quindi su un nuovo dispositivo o dopo una reinstallazione l'Avventura completa di solito torna da sola. Se non succede:</p>
      <ol>
        <li>Assicurati che sul dispositivo sia stato effettuato l'accesso con lo stesso ID Apple o account Google con cui è stato fatto l'acquisto, e che sia connesso a internet.</li>
        <li>Apri il gioco, tocca l'ingranaggio nel menu principale (Impostazioni), poi la freccia circolare (Ripristina acquisto).</li>
        <li>Rispondi alla domanda per i grandi.</li>
      </ol>
      <p>Ancora bloccata? Scrivici indicando la data della ricevuta dello store (niente dati della carta, per favore).</p>
    </div>
  </details>

  <details>
    <summary>Tutta la famiglia può usare un solo acquisto?</summary>
    <div>
      <p><strong>iPhone e iPad:</strong> sì. L'Avventura completa supporta In famiglia di Apple, quindi i membri del tuo gruppo In famiglia possono ripristinarla sui propri dispositivi con il proprio ID Apple, purché la condivisione degli acquisti sia attiva.</p>
      <p><strong>Android:</strong> Google Play non condivide gli acquisti in-app tramite la Raccolta di famiglia. L'acquisto funziona su tutti i dispositivi Android su cui è stato effettuato l'accesso con l'account Google con cui è stato fatto.</p>
    </div>
  </details>

  <details>
    <summary>Che cosa comprende l'Avventura completa? C'è un abbonamento?</summary>
    <div>
      <p>I primi due capitoli si giocano senza acquisti. Un unico acquisto, da pagare una sola volta, sblocca l'Avventura completa: i capitoli dal 3 al 16, con la Terra d'Inverno, l'isola, la città e la Luna. Non c'è nessun abbonamento e nient'altro da comprare. Il prezzo è indicato nello store nella tua valuta e il pagamento viene addebitato sul tuo account Apple o Google.</p>
    </div>
  </details>

  <details>
    <summary>Come evito che mio figlio compri qualcosa per sbaglio?</summary>
    <div>
      <p>Prima di ogni acquisto e di ogni ripristino compare una domanda per i grandi (una moltiplicazione). Puoi anche attivare Chiedi di acquistare (In famiglia di Apple) o le approvazioni degli acquisti in Google Family Link, oppure richiedere una password per gli acquisti nelle impostazioni dell'App Store o di Google Play.</p>
    </div>
  </details>

  <details>
    <summary>Come ottengo un rimborso?</summary>
    <div>
      <p>I pagamenti vanno ad Apple o a Google, quindi sono loro a gestire i rimborsi: su iPhone e iPad su <a href="https://reportaproblem.apple.com/">reportaproblem.apple.com</a>, su Android dalla cronologia degli ordini di Google Play (<a href="https://support.google.com/googleplay/answer/2479637?hl=it">guida di Google sui rimborsi</a>). Non possiamo rimborsare direttamente gli acquisti, ma ti aiutiamo volentieri se qualcosa è andato storto.</p>
    </div>
  </details>

  <details>
    <summary>Come cancello il salvataggio e ricomincio da capo?</summary>
    <div>
      <p>Nel menu principale tocca l'ingranaggio (Impostazioni), poi il cestino (Cancella salvataggio), e rispondi alla domanda per i grandi. Viene cancellato solo il salvataggio del bambino che sta giocando in quel momento, e la sua partita ricomincia dall'inizio. Gli altri salvataggi e l'Avventura completa restano. Eliminando il gioco dal dispositivo si rimuove tutto ciò che ha salvato.</p>
    </div>
  </details>

  <details>
    <summary>Fratelli e sorelle possono avere ciascuno la propria partita?</summary>
    <div>
      <p>Sì. Ci sono tre salvataggi, uno per bambino, rappresentati da tre facce. Tocca la faccia in alto a sinistra nel menu principale, poi scegli chi gioca. Ogni bambino mantiene i propri progressi e le proprie stelle; l'Avventura completa, le impostazioni e le foto sono condivise da tutta la famiglia.</p>
    </div>
  </details>

  <details>
    <summary>Si può giocare con un controller?</summary>
    <div>
      <p>Sì. Collega un controller e gioca: con la levetta sinistra si corre, A fa saltare, X fa girare la coda, la levetta destra ruota la visuale e Start mette in pausa. I pulsanti sullo schermo si nascondono mentre usi il controller e ricompaiono quando tocchi lo schermo. Alcune schermate, come la domanda per i grandi, richiedono comunque un tocco.</p>
    </div>
  </details>

  <details>
    <summary>Serve internet?</summary>
    <div>
      <p>No. Il gioco funziona completamente offline, in aereo o in macchina. Serve una connessione all'App Store o a Google Play solo per acquistare o ripristinare l'Avventura completa.</p>
    </div>
  </details>

  <details>
    <summary>In quali lingue è disponibile?</summary>
    <div>
      <p>In 39 lingue. Il gioco si avvia nella lingua del dispositivo; per cambiarla, tocca l'ingranaggio (Impostazioni) e poi il mappamondo.</p>
      <p class="langs">${h.langList}</p>
    </div>
  </details>

  <details>
    <summary>Su quali dispositivi funziona?</summary>
    <div>
      <ul>
        <li><strong>iPhone e iPad</strong> con iOS o iPadOS 17 o successivi.</li>
        <li>Telefoni e tablet <strong>Android</strong> con Android 10 o successivi e processore a 64 bit.</li>
      </ul>
      <p>È un gioco in 3D, quindi sui dispositivi più recenti gira in modo più fluido. Si gioca in orizzontale.</p>
    </div>
  </details>

  <details>
    <summary>Ci sono pubblicità? Il gioco raccoglie dati?</summary>
    <div>
      <p>Niente pubblicità, niente tracciamento, niente account e niente chat, e il gioco non raccoglie dati personali. I salvataggi restano sul dispositivo. Leggi l'<a href="${p.privacy}">informativa sulla privacy</a> completa.</p>
    </div>
  </details>

  <details>
    <summary>Mio figlio è bloccato. E adesso?</summary>
    <div>
      <p>Se un enigma richiede troppo tempo, arriva in volo un uccellino azzurro a indicare la strada, e una freccia sullo schermo indica sempre il prossimo obiettivo. Anche finire i cuori non è un problema: il gioco riprende dall'ultimo checkpoint.</p>
    </div>
  </details>

  <div class="links">
    <a class="btn btn-ghost" href="${p.game}">Informazioni sul gioco</a>
    <a class="btn btn-ghost" href="${p.privacy}">Privacy</a>
  </div>`,
};
