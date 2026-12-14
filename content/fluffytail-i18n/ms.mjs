// Fluffytail legal pages in Malay: translated from the English in ../fluffytail.mjs.
export default {
  updated: '17 Disember 2026',
  t: {
    locale: 'ms_MY',
    language: 'Bahasa',
    game: 'Fluffytail: Pengembaraan Tupai',
    skip: 'Langkau ke kandungan', home: 'Laman utama Moon Arc Works',
    nav: { game: 'Permainan', privacy: 'Privasi', terms: 'Terma', support: 'Sokongan' },
    foot: { studio: 'Moon Arc Works', contact: 'Hubungi', label: 'Pengaki' },
    pages: {
      privacy: {
        title: 'Dasar Privasi – Fluffytail: Pengembaraan Tupai | Moon Arc Works',
        desc: 'Fluffytail: Pengembaraan Tupai tidak mengumpul data peribadi: tiada iklan, tiada analitis, tiada penjejakan, tiada akaun. Simpanan kekal dalam peranti.',
      },
      terms: {
        title: 'Terma Penggunaan – Fluffytail: Pengembaraan Tupai | Moon Arc Works',
        desc: 'Terma penggunaan untuk ibu bapa: lesen, pembelian sekali sahaja Pengembaraan Penuh, Perkongsian Keluarga, bayaran balik melalui Apple atau Google, dan hak anda sebagai pengguna.',
      },
      support: {
        title: 'Sokongan – Fluffytail: Pengembaraan Tupai | Moon Arc Works',
        desc: 'Bantuan untuk ibu bapa: memulihkan Pengembaraan Penuh, Perkongsian Keluarga, memadam simpanan, bahasa dan keperluan peranti untuk Fluffytail: Pengembaraan Tupai.',
      },
    },
  },
  privacy: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Pengembaraan Tupai</p>
  <h1>Dasar Privasi</h1>
  <p class="updated">Kali terakhir dikemas kini: <time datetime="${h.iso}">${h.updated}</time></p>

  <div class="box">
    <h2>Ringkasnya</h2>
    <ul>
      <li>Permainan ini <strong>tidak mengumpul sebarang data peribadi</strong> daripada sesiapa pun, termasuk kanak-kanak.</li>
      <li>Tiada iklan, tiada analitis, tiada penjejakan, tiada akaun dan tiada sembang. Permainan ini boleh dimainkan di luar talian dan tidak menghantar apa-apa kepada kami atau kepada sesiapa pun.</li>
      <li>Kemajuan dan tetapan disimpan hanya dalam peranti anda (dan dalam sandaran iCloud atau Google anda sendiri, jika anda menggunakannya), dan anda boleh memadamkannya pada bila-bila masa.</li>
      <li>Satu-satunya pembelian pilihan dikendalikan oleh Apple atau Google. Hanya untuk itu permainan ini berhubung dengan App Store atau Google Play dalam peranti. Kami tidak pernah melihat sebarang butiran pembayaran.</li>
    </ul>
  </div>

  <h2>Siapa kami dan cara menghubungi kami</h2>
  <p><strong>Fluffytail: Pengembaraan Tupai</strong> (dalam bahasa Inggeris <span lang="en">Fluffytail: Squirrel Adventure</span>; “permainan ini”) dibangunkan dan diterbitkan oleh <strong>Moon Arc Works</strong> (“kami”). Satu-satunya data peribadi yang pernah sampai kepada kami ialah e-mel yang anda hantar kepada kami, dan Moon Arc Works bertanggungjawab ke atasnya (sebagai “pengawal” di bawah GDPR, dan “<span lang="tr">veri sorumlusu</span>” di bawah KVKK Turki). Untuk apa-apa sahaja tentang privasi, tulis kepada ${h.mail}.</p>
  <p>Dasar ini meliputi permainan ini pada iPhone, iPad dan Android, serta halaman web ini.</p>

  <h2>Apa yang dikumpul oleh permainan ini</h2>
  <p><strong>Tiada apa-apa.</strong> Permainan ini tidak mengumpul, tidak menyimpan di pihak kami, tidak menggunakan, tidak berkongsi dan tidak menjual sebarang data peribadi. Khususnya, permainan ini:</p>
  <ul>
    <li>tidak pernah meminta nama, umur, tarikh lahir, alamat e-mel, nombor telefon, foto, suara atau lokasi, dan tiada tempat untuk menaipnya;</li>
    <li>tiada akaun, tiada log masuk, tiada sembang, tiada senarai rakan, tiada papan pendahulu dan tiada cara untuk berkongsi apa-apa dengan pemain lain;</li>
    <li>tidak memaparkan iklan dan tidak mengandungi perisian (SDK) pengiklanan, analitis, laporan ranap, media sosial atau penjejakan daripada mana-mana pihak;</li>
    <li>tidak membaca pengecam pengiklanan (IDFA atau ID pengiklanan Android) atau sebarang pengecam peranti lain;</li>
    <li>tidak menghantar apa-apa kepada kami atau kepada sesiapa pun, dan tiada pelayan kami yang perlu dihubunginya. Satu-satunya sambungannya ialah ke App Store atau Google Play dalam peranti, untuk pembelian yang diterangkan di bawah: semasa permainan bermula, untuk menyemak sama ada Pengembaraan Penuh telah dibeli dan memaparkan harganya dalam mata wang anda, dan apabila orang dewasa membeli atau memulihkannya. Tanpa sambungan, permainan ini tetap boleh dimainkan seperti biasa.</li>
  </ul>

  <h2>Apa yang kekal dalam peranti anda</h2>
  <p>Supaya anak anda boleh menyambung dari tempat terakhirnya, permainan ini menyimpan beberapa perkara dalam storan peribadinya sendiri dalam peranti:</p>
  <ul>
    <li>kemajuan, untuk sehingga tiga orang kanak-kanak (satu slot simpanan setiap seorang): bab yang telah dicapai, buah ek emas, bintang, kostum dan pelekat;</li>
    <li>tetapan: kelantangan muzik dan bunyi, getaran, kawalan dan bahasa;</li>
    <li>sama ada Pengembaraan Penuh telah dibuka;</li>
    <li>gambar yang diambil dengan mod foto permainan. Gambar ini kekal di dalam permainan; ia tidak ditambah ke pustaka foto anda.</li>
  </ul>
  <p>Semua ini tidak dihantar kepada kami atau kepada sesiapa pun, dan tiada satu pun yang mengenal pasti anak anda.</p>
  <ul>
    <li><strong>iPhone dan iPad:</strong> jika anda menggunakan Sandaran iCloud atau membuat sandaran ke komputer, sandaran Apple mungkin termasuk simpanan permainan <strong>dan gambar mod foto</strong> di bawah akaun anda sendiri. Kami tiada akses kepadanya.</li>
    <li><strong>Android:</strong> jika sandaran dihidupkan, sandaran Google mungkin termasuk simpanan, tetapan dan sama ada Pengembaraan Penuh telah dibuka (foto tidak sekali-kali disertakan) di bawah akaun Google anda sendiri. Kami juga tiada akses kepadanya.</li>
  </ul>

  <h2>Berapa lama data disimpan dan cara memadamkannya</h2>
  <p>Simpanan kekal dalam peranti sehingga anda memadamkannya. Kami tidak menyimpan apa-apa tentang anda atau anak anda, kerana tiada apa-apa daripada permainan ini yang sampai kepada kami.</p>
  <ul>
    <li><strong>Mula semula:</strong> di menu utama, ketik gear (Tetapan), kemudian tong sampah (Padam simpanan), dan jawab soalan untuk orang dewasa. Ini memadam kemajuan kanak-kanak yang sedang bermain; simpanan lain kekal, dan Pengembaraan Penuh kekal terbuka.</li>
    <li><strong>Padam semuanya:</strong> padam permainan ini daripada peranti. Ini membuang simpanan, tetapan dan semua gambar mod foto. Pembelian tidak akan hilang: ia kekal bersama ID Apple atau akaun Google anda dan boleh dipulihkan (lihat <a href="${p.support}">Sokongan</a>).</li>
  </ul>
  <p>Oleh sebab permainan ini tidak mengumpul data peribadi, tiada persetujuan yang perlu diberikan atau ditarik balik. Jika anda pernah menghantar e-mel kepada kami, anda boleh meminta kami memadamkan mesej tersebut pada bila-bila masa (lihat di bawah).</p>

  <h2>Pembelian</h2>
  <p>Dua bab pertama boleh dimainkan tanpa membeli. Satu pembelian pilihan sekali sahaja, Pengembaraan Penuh, membuka selebihnya. Sebelum membeli atau memulihkannya, permainan ini terlebih dahulu bertanya soalan untuk orang dewasa.</p>
  <ul>
    <li>Pembelian dibuat melalui App Store Apple atau Google Play. Apple atau Google mengendalikan pembayaran di bawah dasar privasi mereka sendiri (<a href="https://www.apple.com/legal/privacy/">Apple</a>, <a href="https://policies.google.com/privacy?hl=ms">Google</a>).</li>
    <li>Untuk tujuan ini, permainan ini mengandungi komponen pembelian Apple dan Google, melalui pemalam sumber terbuka. Komponen ini hanya berhubung dengan kedai: semasa permainan bermula (untuk menyemak pembelian dan mendapatkan harganya) dan semasa membeli atau memulihkan.</li>
    <li><strong>Android:</strong> pustaka pembelian Google (Google Play Billing) sendiri yang meminta kebenaran internet. Google mungkin menerima data diagnostik teknikal tentang cara pustaka itu berjalan, di bawah dasar privasi Google sendiri. Data ini pergi kepada Google, tidak sekali-kali kepada kami.</li>
    <li>Kami tidak pernah melihat nama, akaun, kad atau sebarang butiran pembayaran anda yang lain. Daripada kedai dalam peranti, permainan ini hanya mengetahui sama ada Pengembaraan Penuh telah dibeli, dan harganya. Apple dan Google menghantar kepada kami laporan jualan yang tidak mengenal pasti anda.</li>
  </ul>

  <h2>Pihak ketiga</h2>
  <p>Kami tidak berkongsi, menjual atau menyewakan sebarang data, dan tiada data tentang anda atau anak anda yang pergi daripada permainan ini kepada kami atau kepada mana-mana pihak ketiga lain. Permainan ini dibina dengan enjin sumber terbuka Godot, yang tidak menghantar apa-apa. Jika perkara ini berubah suatu hari nanti, setiap rakan kongsi perlu melindungi data sekurang-kurangnya sebaik yang dikehendaki oleh dasar ini serta peraturan Apple dan Google untuk aplikasi kanak-kanak, dan kami akan mengemas kini dasar ini dan label privasi di kedai terlebih dahulu.</p>
  <p>Jika anda telah menghidupkan perkongsian dengan pembangun aplikasi dalam tetapan peranti anda, Apple atau Google mungkin menunjukkan kepada kami laporan ranap dan prestasi tanpa nama (contohnya model peranti, versi sistem dan di mana permainan berhenti). Apple dan Google mengumpulnya di bawah dasar mereka sendiri; laporan ini tidak mengenal pasti anda atau anak anda, dan kami menggunakannya hanya untuk membaiki pepijat. Anda boleh mematikannya pada bila-bila masa: pada iPhone dan iPad di Seting › Privasi &amp; Keselamatan › Analitis &amp; Penambahbaikan, dan pada Android dalam tetapan penggunaan dan diagnostik peranti anda.</p>

  <h2>Privasi kanak-kanak</h2>
  <p>Fluffytail dibuat untuk kanak-kanak berumur 6 hingga 8 tahun dan ditujukan untuk kategori Kanak-kanak di App Store serta program Keluarga di Google Play. Kami mematuhi Akta Perlindungan Privasi Dalam Talian Kanak-kanak Amerika Syarikat (COPPA), peraturan GDPR EU dan GDPR UK tentang data kanak-kanak, serta undang-undang yang serupa seperti KVKK di Turki. Oleh sebab permainan ini tidak mengumpul maklumat peribadi, ia tidak pernah perlu meminta butiran peribadi atau persetujuan daripada kanak-kanak atau ibu bapa.</p>
  <p>Kanak-kanak tidak boleh menaip butiran peribadi, berkongsi gambar, bercakap dengan pemain lain atau keluar daripada permainan dengan mengetik pautan. Membeli, memulihkan pembelian, memadam simpanan dan apa-apa sahaja yang membawa ke luar permainan (termasuk dasar ini dan halaman penilaian di kedai) berada di sebalik soalan yang ditujukan untuk orang dewasa.</p>

  <h2>Jika anda menulis kepada kami</h2>
  <p><strong>Apa:</strong> alamat e-mel anda dan apa yang anda tulis.<br><strong>Mengapa dan asas undang-undang:</strong> untuk membalas anda (GDPR Perkara 6(1)(b) dan (f), KVKK Perkara 5(2)(c) dan (f)).</p>
  <p>Kami menggunakannya hanya untuk membalas anda; kami tidak pernah memasukkan anda ke dalam senarai mel atau berkongsi mesej anda. E-mel sampai kepada kami melalui penyedia perkhidmatan kami: Cloudflare, Inc. (AS), yang memajukan mel yang dihantar ke alamat kami, dan Google (AS, Ireland), yang mengehos peti mel, masing-masing di bawah dasar privasinya sendiri. Ini bermakna e-mel anda dipindahkan ke luar Turki dan Kawasan Ekonomi Eropah (EEA), ke AS. Dari Turki, pemindahan ini perlu untuk menjawab permintaan anda (KVKK Perkara 9(6)(b)). Dari EEA dan UK, pemindahan ini bergantung pada keputusan kecukupan bagi Rangka Kerja Privasi Data EU-AS atau pada klausa kontrak standard EU.</p>
  <p>Kami memadamkan perbualan sokongan apabila ia tidak lagi diperlukan, selewat-lewatnya 12 bulan selepas mesej terakhir, dan lebih awal jika anda meminta. <strong>Kanak-kanak: sila minta orang dewasa menulis kepada kami bagi pihak kamu.</strong></p>

  <h2>Hak anda</h2>
  <p>Bergantung pada tempat anda tinggal (contohnya di bawah GDPR, GDPR UK, KVKK, COPPA atau undang-undang negeri AS), anda atau ibu bapa atau penjaga anak anda boleh bertanya sama ada kami memproses data peribadi tentang anda, mengapa, dan siapa yang menerimanya; meminta data itu dibetulkan atau dipadamkan atau pemprosesannya dihadkan; membantah penggunaannya; meminta salinannya; dan menuntut pampasan jika pemprosesan yang menyalahi undang-undang menyebabkan kerugian kepada anda.</p>
  <p>Bagi permainan ini jawapannya mudah: kami tidak menyimpan apa-apa data. Bagi e-mel yang anda hantar kepada kami, tulis kepada ${h.mail} dan kami akan membalas <strong>dalam tempoh 30 hari</strong>, tanpa sebarang bayaran.</p>
  <p><strong>Aduan:</strong></p>
  <ul>
    <li>Di EEA: kepada pihak berkuasa perlindungan data di tempat anda tinggal atau bekerja (<a href="https://www.edpb.europa.eu/about-edpb/about-edpb/members_en">senarai</a>).</li>
    <li>Di UK: kepada <a href="https://ico.org.uk">ICO</a>.</li>
    <li>Di AS: kepada Federal Trade Commission (FTC) atau peguam negara negeri anda.</li>
    <li>Di Turki: anda mesti memohon kepada kami terlebih dahulu (KVKK Perkara 13). Jika kami menolak, jika anda mendapati jawapan kami tidak mencukupi, atau jika kami tidak menjawab dalam tempoh 30 hari, anda boleh membuat aduan kepada <a href="https://www.kvkk.gov.tr">Lembaga Perlindungan Data Peribadi</a> dalam tempoh 30 hari selepas mengetahui jawapan kami, dan walau apa pun dalam tempoh 60 hari selepas permohonan anda (KVKK Perkara 14).</li>
  </ul>

  <h2>Keselamatan</h2>
  <p>Simpanan disimpan dalam storan peribadi permainan, yang dilindungi oleh sistem pengendalian daripada aplikasi lain. Pembayaran diproses melalui sistem selamat Apple dan Google sendiri, dan e-mel kami dihantar melalui sambungan yang disulitkan.</p>

  <h2>Halaman web ini</h2>
  <p>moonarcworks.com tidak menggunakan kuki, analitis atau penjejak. Laman ini dihos di GitHub Pages (GitHub, Inc., AS) dan disampaikan melalui Cloudflare; seperti mana-mana pelayan web, kedua-duanya mungkin menyimpan log teknikal jangka pendek, seperti alamat IP, untuk memastikan laman ini selamat dan terus berjalan. Halaman kami mengingati beberapa pilihan, seperti bahasa yang anda pilih, dalam pelayar anda sendiri; maklumat itu tidak pernah meninggalkan peranti anda.</p>

  <h2>Perubahan pada dasar ini</h2>
  <p>Jika kami mengubah dasar ini, kami akan mengemas kini halaman ini dan tarikh di bahagian atas. Jika suatu hari kami mahu permainan ini mengumpul sebarang data, kami akan mengubah dasar ini dan label privasi di kedai sebelum kemas kini itu sampai kepada anda, dan meminta persetujuan ibu bapa yang boleh disahkan di mana-mana sahaja undang-undang memerlukannya.</p>

  <h2>Hubungi</h2>
  <p>Moon Arc Works<br>${h.mail}</p>`,
  terms: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Pengembaraan Tupai</p>
  <h1>Terma Penggunaan</h1>
  <p class="updated">Kali terakhir dikemas kini: <time datetime="${h.iso}">${h.updated}</time></p>
  <p class="lead">Terma ini adalah untuk ibu bapa dan penjaga.</p>

  <h2>Siapa yang menyediakan permainan ini</h2>
  <p><strong>Fluffytail: Pengembaraan Tupai</strong> (“permainan ini”) dibangunkan dan diterbitkan oleh <strong>Moon Arc Works</strong> (“kami”). Untuk sebarang soalan: ${h.mail}.</p>
  <p>Dengan memuat turun permainan ini atau membenarkan anak anda memainkannya, anda bersetuju dengan terma ini. Jika anda memuat turun permainan ini dari App Store, <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Perjanjian Lesen Pengguna Akhir Standard</a> Apple juga terpakai, dan terma ini merupakan tambahan kepadanya. <a href="${p.privacy}">Dasar Privasi</a> menerangkan bahawa permainan ini tidak mengumpul data peribadi.</p>

  <h2>Lesen penggunaan</h2>
  <p>Kami memberi anda lesen peribadi, tidak boleh dipindah milik dan tidak eksklusif untuk keluarga anda bermain permainan ini pada peranti anda bagi tujuan peribadi dan bukan komersial. Kod, watak, karya seni, muzik dan teks permainan ini adalah milik kami. Jangan menyalin, mengubah suai, membuat kejuruteraan balikan atau menjual semula permainan ini, kecuali jika undang-undang membenarkannya secara nyata. Komponen sumber terbuka dan fon dalam permainan ini tertakluk pada lesen masing-masing, yang disenaraikan di halaman Tetapan › Lesen dalam permainan.</p>

  <h2>Bab-bab pertama dan Pengembaraan Penuh</h2>
  <ul>
    <li>Dua bab pertama boleh dimainkan tanpa membeli. Tiada iklan dan tiada langganan.</li>
    <li><strong>Pengembaraan Penuh</strong> ialah pembelian pilihan sekali sahaja yang membuka bab-bab selebihnya. Harganya dipaparkan di kedai dalam mata wang anda sebelum anda membeli. Bayaran dicaj ke akaun Apple atau Google anda apabila anda mengesahkan pembelian.</li>
    <li>Pembelian dan pemulihan berada di sebalik soalan yang ditujukan untuk orang dewasa. Anda juga boleh menghidupkan Minta untuk Beli daripada Apple atau kelulusan dalam Google Family Link.</li>
    <li>Pembelian kekal bersama ID Apple atau akaun Google anda dan boleh dipulihkan pada peranti baharu. Pada iPhone dan iPad, pembelian ini boleh dikongsi dengan keluarga anda melalui Perkongsian Keluarga Apple.</li>
    <li>Pembelian dibuat melalui Apple atau Google. <strong>Permintaan bayaran balik dan penarikan diri</strong> dibuat melalui mereka, di bawah peraturan mereka dan undang-undang: <a href="https://reportaproblem.apple.com/">Apple</a>, <a href="https://support.google.com/googleplay/answer/2479637?hl=ms">Google Play</a>. Jika berlaku masalah, tulis kepada kami dan kami akan membantu.</li>
  </ul>

  <h2>Kemas kini dan ketersediaan</h2>
  <p>Kami berusaha memastikan permainan ini berjalan dengan baik, tetapi kami tidak dapat menjanjikan bahawa ia bebas daripada ralat. Kemas kini mungkin menambah atau mengubah kandungan. Kami tidak akan menarik balik kandungan Pengembaraan Penuh yang telah anda beli. Permainan ini boleh dimainkan di luar talian; hanya pembelian dan pemulihan yang memerlukan sambungan ke kedai.</p>

  <h2>Liabiliti</h2>
  <p>Setakat yang dibenarkan oleh undang-undang, permainan ini disediakan “seadanya”. Setakat yang dibenarkan oleh undang-undang, kami tidak bertanggungjawab atas kerugian tidak langsung yang timbul daripada penggunaan permainan ini. Had ini tidak terpakai pada kerosakan yang kami sebabkan dengan sengaja atau melalui kecuaian yang melampau, pada kemudaratan terhadap nyawa atau kesihatan, atau pada sebarang liabiliti lain yang tidak dibenarkan oleh undang-undang untuk kami hadkan. Sila awasi masa skrin dan persekitaran anak anda semasa dia bermain.</p>

  <h2>Hak anda sebagai pengguna</h2>
  <p><strong>Tiada apa-apa dalam terma ini yang menghapuskan atau mengehadkan hak yang anda miliki sebagai pengguna di bawah undang-undang.</strong></p>

  <h2>Undang-undang yang mentadbir</h2>
  <p>Terma ini ditadbir oleh undang-undang Republik Turki. Jika anda seorang pengguna, peraturan wajib perlindungan pengguna di negara tempat anda tinggal tetap terpakai, dan anda boleh membawa perkara ini ke mahkamah di negara anda sendiri. Di Turki, anda juga boleh memohon kepada jawatankuasa timbang tara pengguna dan mahkamah pengguna. Jika berlaku masalah, sila tulis kepada kami dahulu; kebanyakan masalah dapat diselesaikan dengan cepat dengan cara itu.</p>

  <h2>Perubahan pada terma ini</h2>
  <p>Kami mungkin mengemas kini terma ini. Tarikh di bahagian atas menunjukkan versi terkini. Jika anda terus menggunakan permainan ini selepas sesuatu perubahan, anda menerima versi baharu itu.</p>

  <h2>Hubungi</h2>
  <p>Moon Arc Works<br>${h.mail}</p>`,
  support: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Pengembaraan Tupai</p>
  <h1>Sokongan</h1>
  <p class="lead">Perlukan bantuan? Tulis kepada kami; kami membaca setiap mesej dan biasanya membalas dalam beberapa hari.</p>
  <div class="actions"><a class="btn btn-gold" href="mailto:${h.MAIL}?subject=Fluffytail">${h.MAIL}</a></div>
  <p class="muted">Amat membantu jika anda memberitahu kami peranti anda (contohnya iPhone 13 atau Galaxy Tab A8), versi sistemnya dan apa yang berlaku. Sila jangan hantar butiran peribadi yang tidak kami perlukan. Kanak-kanak: minta orang dewasa menulis bagi pihak kamu.</p>

  <h2>Soalan daripada ibu bapa</h2>

  <details>
    <summary>Bagaimanakah cara memulihkan Pengembaraan Penuh?</summary>
    <div>
      <p>Permainan ini menyemak kedai semasa bermula, jadi pada peranti baharu atau selepas memasang semula, Pengembaraan Penuh biasanya kembali dengan sendirinya. Jika tidak:</p>
      <ol>
        <li>Pastikan peranti dilog masuk dengan ID Apple atau akaun Google yang sama yang membelinya, dan disambungkan ke internet.</li>
        <li>Buka permainan, ketik gear di menu utama (Tetapan), kemudian anak panah bulat (Pulihkan pembelian).</li>
        <li>Jawab soalan untuk orang dewasa.</li>
      </ol>
      <p>Masih berkunci? Tulis kepada kami dengan tarikh resit kedai (tolong jangan hantar butiran kad).</p>
    </div>
  </details>

  <details>
    <summary>Bolehkah seisi keluarga menggunakan satu pembelian?</summary>
    <div>
      <p><strong>iPhone dan iPad:</strong> boleh. Pengembaraan Penuh menyokong Perkongsian Keluarga Apple, jadi ahli keluarga dalam kumpulan Perkongsian Keluarga anda boleh memulihkannya pada peranti mereka sendiri dengan ID Apple mereka sendiri, selagi perkongsian pembelian dihidupkan.</p>
      <p><strong>Android:</strong> Google Play tidak berkongsi pembelian dalam apl melalui Pustaka Keluarga. Pembelian berfungsi pada setiap peranti Android yang dilog masuk dengan akaun Google yang membelinya.</p>
    </div>
  </details>

  <details>
    <summary>Apakah kandungan Pengembaraan Penuh? Adakah langganan?</summary>
    <div>
      <p>Dua bab pertama boleh dimainkan tanpa membeli. Satu pembelian tunggal sekali sahaja membuka Pengembaraan Penuh: bab 3 hingga 16, dengan Negeri Musim Sejuk, pulau, bandar dan Bulan. Tiada langganan dan tiada apa-apa lagi untuk dibeli. Harga dipaparkan di kedai dalam mata wang anda, dan bayaran dicaj ke akaun Apple atau Google anda.</p>
    </div>
  </details>

  <details>
    <summary>Bagaimanakah saya menghalang anak saya daripada terbeli secara tidak sengaja?</summary>
    <div>
      <p>Setiap pembelian dan pemulihan akan bertanya soalan untuk orang dewasa dahulu (satu soalan darab). Anda juga boleh menghidupkan Minta untuk Beli (Perkongsian Keluarga Apple) atau kelulusan pembelian dalam Google Family Link, atau mewajibkan kata laluan untuk pembelian dalam tetapan App Store atau Google Play.</p>
    </div>
  </details>

  <details>
    <summary>Bagaimanakah cara mendapatkan bayaran balik?</summary>
    <div>
      <p>Bayaran dibuat kepada Apple atau Google, jadi bayaran balik dikendalikan oleh mereka: pada iPhone dan iPad di <a href="https://reportaproblem.apple.com/">reportaproblem.apple.com</a>, pada Android daripada sejarah pesanan anda dalam Google Play (<a href="https://support.google.com/googleplay/answer/2479637?hl=ms">bantuan bayaran balik Google</a>). Kami sendiri tidak dapat membuat bayaran balik pembelian, tetapi kami sedia membantu jika ada yang tidak kena.</p>
    </div>
  </details>

  <details>
    <summary>Bagaimanakah cara memadam simpanan dan mula semula?</summary>
    <div>
      <p>Di menu utama, ketik gear (Tetapan), kemudian tong sampah (Padam simpanan), dan jawab soalan untuk orang dewasa. Hanya simpanan kanak-kanak yang sedang bermain dipadamkan, dan permainannya bermula semula dari awal. Simpanan lain dan Pengembaraan Penuh kekal. Memadam permainan ini daripada peranti akan membuang semua yang disimpannya.</p>
    </div>
  </details>

  <details>
    <summary>Bolehkah adik-beradik masing-masing ada permainan sendiri?</summary>
    <div>
      <p>Boleh. Terdapat tiga slot simpanan, satu untuk setiap kanak-kanak, yang dipaparkan sebagai tiga wajah. Ketik wajah di bahagian kiri atas menu utama, kemudian pilih siapa yang bermain. Setiap kanak-kanak menyimpan kemajuan dan bintangnya sendiri; Pengembaraan Penuh, tetapan dan foto dikongsi oleh seisi keluarga.</p>
    </div>
  </details>

  <details>
    <summary>Bolehkah kami bermain dengan alat kawalan permainan?</summary>
    <div>
      <p>Boleh. Sambungkan alat kawalan permainan dan terus bermain: kayu kiri untuk berlari, A untuk melompat, X untuk memusingkan ekor, kayu kanan untuk memusingkan kamera dan Start untuk menjeda. Butang pada skrin disembunyikan semasa alat kawalan digunakan dan muncul semula apabila anda menyentuh skrin. Sesetengah skrin, seperti soalan untuk orang dewasa, masih perlu diketik.</p>
    </div>
  </details>

  <details>
    <summary>Perlukah internet?</summary>
    <div>
      <p>Tidak. Permainan ini boleh dimainkan sepenuhnya di luar talian, di dalam kapal terbang atau kereta. Hanya membeli atau memulihkan Pengembaraan Penuh yang memerlukan sambungan ke App Store atau Google Play.</p>
    </div>
  </details>

  <details>
    <summary>Bahasa apakah yang tersedia?</summary>
    <div>
      <p>39 bahasa. Permainan ini bermula dalam bahasa peranti anda; untuk menukarnya, ketik gear (Tetapan) dan kemudian glob.</p>
      <p class="langs">${h.langList}</p>
    </div>
  </details>

  <details>
    <summary>Peranti apakah yang disokong?</summary>
    <div>
      <ul>
        <li><strong>iPhone dan iPad</strong> dengan iOS atau iPadOS 17 atau lebih baharu.</li>
        <li>Telefon dan tablet <strong>Android</strong> dengan Android 10 atau lebih baharu dan pemproses 64-bit.</li>
      </ul>
      <p>Ini permainan 3D, jadi peranti yang lebih baharu menjalankannya dengan lebih lancar. Ia dimainkan dalam mod landskap.</p>
    </div>
  </details>

  <details>
    <summary>Ada iklan? Adakah permainan ini mengumpul data?</summary>
    <div>
      <p>Tiada iklan, tiada penjejakan, tiada akaun dan tiada sembang, dan permainan ini tidak mengumpul data peribadi. Simpanan kekal dalam peranti. Baca <a href="${p.privacy}">dasar privasi</a> sepenuhnya.</p>
    </div>
  </details>

  <details>
    <summary>Anak saya tersekat. Apa yang perlu dibuat?</summary>
    <div>
      <p>Jika sesuatu teka-teki mengambil masa terlalu lama, seekor burung biru kecil akan terbang datang untuk menunjukkan jalan, dan anak panah pada skrin sentiasa menunjuk ke matlamat seterusnya. Kehabisan nyawa pun tidak mengapa: permainan diteruskan dari titik semak terakhir.</p>
    </div>
  </details>

  <div class="links">
    <a class="btn btn-ghost" href="${p.game}">Tentang permainan ini</a>
    <a class="btn btn-ghost" href="${p.privacy}">Dasar privasi</a>
  </div>`,
};
