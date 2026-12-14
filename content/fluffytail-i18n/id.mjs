// Fluffytail legal pages in Indonesian: translated from the English in ../fluffytail.mjs.
export default {
  updated: '17 Desember 2026',
  t: {
    locale: 'id_ID',
    language: 'Bahasa',
    game: 'Fluffytail: Petualangan Tupai',
    skip: 'Langsung ke isi', home: 'Beranda Moon Arc Works',
    nav: { game: 'Game', privacy: 'Privasi', terms: 'Ketentuan', support: 'Dukungan' },
    foot: { studio: 'Moon Arc Works', contact: 'Kontak', label: 'Kaki halaman' },
    pages: {
      privacy: {
        title: 'Kebijakan Privasi – Fluffytail: Petualangan Tupai | Moon Arc Works',
        desc: 'Fluffytail: Petualangan Tupai tidak mengumpulkan data pribadi: tanpa iklan, tanpa analitik, tanpa pelacakan, tanpa akun. Data simpanan tetap di perangkat.',
      },
      terms: {
        title: 'Ketentuan Penggunaan – Fluffytail: Petualangan Tupai | Moon Arc Works',
        desc: 'Ketentuan penggunaan untuk orang tua: lisensi, pembelian Petualangan Penuh sekali bayar, Berbagi Keluarga, pengembalian dana melalui Apple atau Google, dan hak Anda sebagai konsumen.',
      },
      support: {
        title: 'Dukungan – Fluffytail: Petualangan Tupai | Moon Arc Works',
        desc: 'Bantuan untuk orang tua: memulihkan Petualangan Penuh, Berbagi Keluarga, menghapus data simpanan, bahasa, dan persyaratan perangkat untuk Fluffytail: Petualangan Tupai.',
      },
    },
  },
  privacy: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Petualangan Tupai</p>
  <h1>Kebijakan Privasi</h1>
  <p class="updated">Terakhir diperbarui: <time datetime="${h.iso}">${h.updated}</time></p>

  <div class="box">
    <h2>Singkatnya</h2>
    <ul>
      <li>Game ini <strong>tidak mengumpulkan data pribadi apa pun</strong> dari siapa pun, termasuk anak-anak.</li>
      <li>Tanpa iklan, tanpa analitik, tanpa pelacakan, tanpa akun, dan tanpa obrolan. Game ini bisa dimainkan tanpa internet dan tidak mengirim apa pun kepada kami atau kepada siapa pun.</li>
      <li>Progres dan pengaturan hanya disimpan di perangkat Anda (dan di cadangan iCloud atau Google milik Anda sendiri, jika Anda memakainya), dan Anda bisa menghapusnya kapan saja.</li>
      <li>Satu-satunya pembelian opsional ditangani oleh Apple atau Google. Hanya untuk itulah game ini berkomunikasi dengan App Store atau Google Play di perangkat. Kami tidak pernah melihat detail pembayaran apa pun.</li>
    </ul>
  </div>

  <h2>Siapa kami dan cara menghubungi kami</h2>
  <p><strong>Fluffytail: Petualangan Tupai</strong> (dalam bahasa Inggris <span lang="en">Fluffytail: Squirrel Adventure</span>; “game ini”) dikembangkan dan diterbitkan oleh <strong>Moon Arc Works</strong> (“kami”). Satu-satunya data pribadi yang pernah sampai kepada kami adalah e-mail yang Anda kirimkan kepada kami, dan Moon Arc Works bertanggung jawab atasnya (sebagai “pengendali” menurut GDPR, dan “<span lang="tr">veri sorumlusu</span>” menurut KVKK Turki). Untuk apa pun yang menyangkut privasi, tulis ke ${h.mail}.</p>
  <p>Kebijakan ini mencakup game ini di iPhone, iPad, dan Android, serta halaman-halaman web ini.</p>

  <h2>Apa yang dikumpulkan game ini</h2>
  <p><strong>Tidak ada.</strong> Game ini tidak mengumpulkan, tidak menyimpan di pihak kami, tidak menggunakan, tidak membagikan, dan tidak menjual data pribadi apa pun. Secara khusus, game ini:</p>
  <ul>
    <li>tidak pernah menanyakan nama, usia, tanggal lahir, alamat e-mail, nomor telepon, foto, suara, atau lokasi, dan tidak punya tempat untuk mengetiknya;</li>
    <li>tidak punya akun, login, obrolan, daftar teman, papan peringkat, ataupun cara untuk membagikan sesuatu dengan pemain lain;</li>
    <li>tidak menampilkan iklan dan tidak berisi perangkat lunak (SDK) iklan, analitik, pelaporan error, media sosial, atau pelacakan dari pihak mana pun;</li>
    <li>tidak membaca ID iklan (IDFA atau ID iklan Android) ataupun pengenal perangkat lainnya;</li>
    <li>tidak mengirim apa pun kepada kami atau kepada siapa pun, dan tidak ada server milik kami yang dihubunginya. Satu-satunya koneksinya adalah ke App Store atau Google Play di perangkat, untuk pembelian yang dijelaskan di bawah: saat game dimulai, untuk memeriksa apakah Petualangan Penuh sudah dibeli dan menampilkan harganya dalam mata uang Anda, serta saat orang dewasa membeli atau memulihkannya. Tanpa koneksi, game tetap bisa dimainkan seperti biasa.</li>
  </ul>

  <h2>Apa yang tetap di perangkat Anda</h2>
  <p>Agar anak Anda bisa melanjutkan dari tempat terakhirnya, game ini menyimpan beberapa hal di penyimpanan pribadinya sendiri di perangkat:</p>
  <ul>
    <li>progres, untuk maksimal tiga anak (satu slot simpan untuk masing-masing): bab yang sudah dicapai, biji ek emas, bintang, kostum, dan stiker;</li>
    <li>pengaturan: volume musik dan suara, getaran, kontrol, dan bahasa;</li>
    <li>apakah Petualangan Penuh sudah terbuka;</li>
    <li>gambar yang diambil dengan mode foto game. Gambar ini tetap di dalam game; gambar ini tidak ditambahkan ke galeri foto Anda.</li>
  </ul>
  <p>Semua ini tidak dikirim kepada kami atau kepada siapa pun, dan tidak ada satu pun yang mengidentifikasi anak Anda.</p>
  <ul>
    <li><strong>iPhone dan iPad:</strong> jika Anda memakai Cadangan iCloud atau mencadangkan ke komputer, cadangan Apple dapat menyertakan data simpanan game <strong>dan gambar mode foto</strong> di bawah akun Anda sendiri. Kami tidak punya akses ke sana.</li>
    <li><strong>Android:</strong> jika pencadangan aktif, cadangan Google dapat menyertakan data simpanan, pengaturan, dan status terbukanya Petualangan Penuh (fotonya tidak pernah disertakan) di bawah akun Google Anda sendiri. Kami juga tidak punya akses ke sana.</li>
  </ul>

  <h2>Berapa lama data disimpan dan cara menghapusnya</h2>
  <p>Data simpanan tetap di perangkat sampai Anda menghapusnya. Kami tidak menyimpan apa pun tentang Anda atau anak Anda, karena tidak ada apa pun dari game yang sampai kepada kami.</p>
  <ul>
    <li><strong>Mulai dari awal:</strong> di menu utama, ketuk roda gigi (Pengaturan), lalu tempat sampah (Hapus simpanan), dan jawab pertanyaan untuk orang dewasa. Ini menghapus progres anak yang sedang bermain; data simpanan lainnya tetap ada, dan Petualangan Penuh tetap terbuka.</li>
    <li><strong>Menghapus semuanya:</strong> hapus game dari perangkat. Ini menghapus data simpanan, pengaturan, dan semua gambar mode foto. Pembelian tidak pernah hilang: pembelian tetap terkait dengan ID Apple atau akun Google Anda dan bisa dipulihkan (lihat <a href="${p.support}">Dukungan</a>).</li>
  </ul>
  <p>Karena game ini tidak mengumpulkan data pribadi, tidak ada persetujuan yang perlu diberikan atau ditarik kembali. Jika Anda pernah mengirim e-mail kepada kami, Anda bisa meminta kami menghapus pesan-pesan itu kapan saja (lihat di bawah).</p>

  <h2>Pembelian</h2>
  <p>Dua bab pertama bisa dimainkan tanpa membeli. Satu pembelian opsional sekali bayar, Petualangan Penuh, membuka sisanya. Sebelum membeli atau memulihkannya, game lebih dulu menampilkan pertanyaan untuk orang dewasa.</p>
  <ul>
    <li>Pembelian dilakukan melalui App Store milik Apple atau Google Play. Apple atau Google menangani pembayaran berdasarkan kebijakan privasi mereka sendiri (<a href="https://www.apple.com/legal/privacy/">Apple</a>, <a href="https://policies.google.com/privacy?hl=id">Google</a>).</li>
    <li>Untuk itu, game ini berisi komponen pembelian dari Apple dan Google, melalui sebuah plugin sumber terbuka. Komponen ini hanya berkomunikasi dengan toko: saat game dimulai (untuk memeriksa pembelian dan mengambil harganya) dan saat membeli atau memulihkan.</li>
    <li><strong>Android:</strong> pustaka pembelian Google (Google Play Billing) sendirilah yang meminta izin internet. Google dapat menerima data diagnostik teknis tentang cara kerja pustaka itu, berdasarkan kebijakan privasi Google sendiri. Data ini dikirim ke Google, tidak pernah kepada kami.</li>
    <li>Kami tidak pernah melihat nama, akun, kartu, atau detail pembayaran Anda lainnya. Dari toko di perangkat, game hanya mengetahui apakah Petualangan Penuh sudah dibeli, dan berapa harganya. Apple dan Google mengirimi kami laporan penjualan yang tidak mengidentifikasi Anda.</li>
  </ul>

  <h2>Pihak ketiga</h2>
  <p>Kami tidak membagikan, menjual, atau menyewakan data apa pun, dan tidak ada data tentang Anda atau anak Anda yang dikirim dari game kepada kami atau kepada pihak ketiga lainnya. Game ini dibuat dengan mesin sumber terbuka Godot, yang tidak mengirim apa pun. Jika suatu saat hal ini berubah, setiap mitra wajib melindungi data setidaknya sebaik yang dituntut kebijakan ini serta aturan Apple dan Google untuk aplikasi anak-anak, dan kami akan lebih dulu memperbarui kebijakan ini dan label privasi di toko.</p>
  <p>Jika Anda mengaktifkan berbagi dengan pengembang aplikasi di pengaturan perangkat Anda, Apple atau Google dapat menunjukkan kepada kami laporan error dan performa yang anonim (misalnya model perangkat, versi sistem, dan di mana game berhenti). Apple dan Google mengumpulkannya berdasarkan kebijakan mereka sendiri; laporan ini tidak mengidentifikasi Anda atau anak Anda, dan kami hanya menggunakannya untuk memperbaiki bug. Anda bisa mematikannya kapan saja: di iPhone dan iPad di Pengaturan › Privasi &amp; Keamanan › Analitik &amp; Peningkatan, dan di Android di pengaturan penggunaan dan diagnostik perangkat Anda.</p>

  <h2>Privasi anak-anak</h2>
  <p>Fluffytail dibuat untuk anak usia 6 sampai 8 tahun dan ditujukan untuk kategori Anak-Anak di App Store serta program Keluarga di Google Play. Kami mematuhi Undang-Undang Perlindungan Privasi Daring Anak-Anak Amerika Serikat (COPPA), aturan GDPR Uni Eropa dan GDPR Inggris tentang data anak, serta undang-undang serupa seperti KVKK di Turki. Karena game ini tidak mengumpulkan informasi pribadi, game ini tidak pernah perlu meminta detail pribadi atau persetujuan dari anak maupun orang tua.</p>
  <p>Anak tidak bisa mengetik detail pribadi, membagikan gambar, berbicara dengan pemain lain, atau keluar dari game dengan mengetuk tautan. Membeli, memulihkan pembelian, menghapus data simpanan, dan apa pun yang mengarah ke luar game (termasuk kebijakan ini dan halaman penilaian di toko) berada di balik pertanyaan yang ditujukan untuk orang dewasa.</p>

  <h2>Jika Anda menulis kepada kami</h2>
  <p><strong>Apa:</strong> alamat e-mail Anda dan apa yang Anda tulis.<br><strong>Untuk apa dan dasar hukumnya:</strong> untuk membalas Anda (GDPR Pasal 6(1)(b) dan (f), KVKK Pasal 5(2)(c) dan (f)).</p>
  <p>Kami hanya menggunakannya untuk membalas Anda; kami tidak pernah memasukkan Anda ke milis atau membagikan pesan Anda. E-mail sampai kepada kami melalui penyedia layanan kami: Cloudflare, Inc. (AS), yang meneruskan e-mail yang dikirim ke alamat kami, dan Google (AS, Irlandia), yang menyediakan kotak suratnya, masing-masing berdasarkan kebijakan privasinya sendiri. Artinya, e-mail Anda ditransfer ke luar Turki dan Wilayah Ekonomi Eropa (EEA), ke AS. Dari Turki, transfer ini diperlukan untuk menjawab permintaan Anda (KVKK Pasal 9(6)(b)). Dari EEA dan Inggris, transfer ini didasarkan pada keputusan kecukupan untuk Kerangka Privasi Data UE-AS atau pada klausul kontrak standar UE.</p>
  <p>Kami menghapus percakapan dukungan saat tidak lagi diperlukan, paling lambat 12 bulan setelah pesan terakhir, dan lebih cepat jika Anda memintanya. <strong>Anak-anak: tolong minta orang dewasa untuk menulis kepada kami untukmu.</strong></p>

  <h2>Hak-hak Anda</h2>
  <p>Tergantung tempat tinggal Anda (misalnya berdasarkan GDPR, GDPR Inggris, KVKK, COPPA, atau undang-undang negara bagian AS), Anda atau orang tua atau wali anak Anda dapat menanyakan apakah kami memproses data pribadi tentang Anda, untuk apa, dan siapa yang menerimanya; meminta data itu diperbaiki atau dihapus, atau pemrosesannya dibatasi; menolak penggunaannya; meminta salinannya; dan menuntut ganti rugi jika pemrosesan yang melanggar hukum menimbulkan kerugian bagi Anda.</p>
  <p>Untuk game ini jawabannya sederhana: kami tidak menyimpan data apa pun. Untuk e-mail yang Anda kirimkan kepada kami, tulis ke ${h.mail} dan kami akan membalas <strong>dalam 30 hari</strong>, tanpa biaya.</p>
  <p><strong>Pengaduan:</strong></p>
  <ul>
    <li>Di EEA: ke otoritas perlindungan data di tempat Anda tinggal atau bekerja (<a href="https://www.edpb.europa.eu/about-edpb/about-edpb/members_en">daftar</a>).</li>
    <li>Di Inggris: ke <a href="https://ico.org.uk">ICO</a>.</li>
    <li>Di AS: ke Federal Trade Commission (FTC) atau jaksa agung negara bagian Anda.</li>
    <li>Di Turki: Anda harus lebih dulu mengajukan permohonan kepada kami (KVKK Pasal 13). Jika kami menolak, jika Anda menilai jawaban kami tidak memadai, atau jika kami tidak menjawab dalam 30 hari, Anda dapat mengadu ke <a href="https://www.kvkk.gov.tr">Dewan Perlindungan Data Pribadi</a> dalam 30 hari sejak mengetahui jawaban kami, dan dalam hal apa pun paling lambat 60 hari sejak permohonan Anda (KVKK Pasal 14).</li>
  </ul>

  <h2>Keamanan</h2>
  <p>Data simpanan disimpan di penyimpanan pribadi game, yang dilindungi sistem operasi dari aplikasi lain. Pembayaran diproses melalui sistem aman milik Apple dan Google sendiri, dan e-mail kami dikirim melalui koneksi terenkripsi.</p>

  <h2>Halaman-halaman web ini</h2>
  <p>moonarcworks.com tidak menggunakan cookie, analitik, atau pelacak. Situs ini di-hosting di GitHub Pages (GitHub, Inc., AS) dan dikirimkan melalui Cloudflare; seperti server web mana pun, keduanya dapat menyimpan log teknis berumur pendek, seperti alamat IP, untuk menjaga situs tetap aman dan berjalan. Halaman kami mengingat beberapa pilihan, seperti bahasa yang Anda pilih, di browser Anda sendiri; informasi itu tidak pernah keluar dari perangkat Anda.</p>

  <h2>Perubahan kebijakan ini</h2>
  <p>Jika kami mengubah kebijakan ini, kami akan memperbarui halaman ini dan tanggal di bagian atas. Jika suatu saat kami ingin game ini mengumpulkan data apa pun, kami akan mengubah kebijakan ini dan label privasi di toko sebelum pembaruan itu sampai kepada Anda, dan meminta persetujuan orang tua yang dapat diverifikasi di mana pun hukum mewajibkannya.</p>

  <h2>Kontak</h2>
  <p>Moon Arc Works<br>${h.mail}</p>`,
  terms: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Petualangan Tupai</p>
  <h1>Ketentuan Penggunaan</h1>
  <p class="updated">Terakhir diperbarui: <time datetime="${h.iso}">${h.updated}</time></p>
  <p class="lead">Ketentuan ini ditujukan untuk orang tua dan wali.</p>

  <h2>Siapa penyedia game ini</h2>
  <p><strong>Fluffytail: Petualangan Tupai</strong> (“game ini”) dikembangkan dan diterbitkan oleh <strong>Moon Arc Works</strong> (“kami”). Untuk pertanyaan apa pun: ${h.mail}.</p>
  <p>Dengan mengunduh game ini atau mengizinkan anak Anda memainkannya, Anda menyetujui ketentuan ini. Jika Anda mengunduh game ini dari App Store, <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">Perjanjian Lisensi Pengguna Akhir Standar</a> Apple juga berlaku, dan ketentuan ini melengkapinya. <a href="${p.privacy}">Kebijakan Privasi</a> menjelaskan bahwa game ini tidak mengumpulkan data pribadi.</p>

  <h2>Lisensi penggunaan</h2>
  <p>Kami memberi Anda lisensi pribadi, tidak dapat dialihkan, dan noneksklusif agar keluarga Anda dapat memainkan game ini di perangkat Anda untuk tujuan pribadi dan nonkomersial. Kode, karakter, karya seni, musik, dan teks game ini adalah milik kami. Jangan menyalin, mengubah, merekayasa balik, atau menjual kembali game ini, kecuali jika hukum secara tegas mengizinkannya. Komponen sumber terbuka dan font dalam game ini tunduk pada lisensinya masing-masing, yang tercantum di halaman Pengaturan › Lisensi di dalam game.</p>

  <h2>Bab-bab pertama dan Petualangan Penuh</h2>
  <ul>
    <li>Dua bab pertama bisa dimainkan tanpa membeli. Tidak ada iklan dan tidak ada langganan.</li>
    <li><strong>Petualangan Penuh</strong> adalah pembelian opsional sekali bayar yang membuka bab-bab selanjutnya. Harganya ditampilkan di toko dalam mata uang Anda sebelum Anda membeli. Pembayaran ditagihkan ke akun Apple atau Google Anda saat Anda mengonfirmasi pembelian.</li>
    <li>Pembelian dan pemulihan berada di balik pertanyaan yang ditujukan untuk orang dewasa. Anda juga bisa mengaktifkan Minta untuk Membeli dari Apple atau persetujuan di Google Family Link.</li>
    <li>Pembelian tetap terkait dengan ID Apple atau akun Google Anda dan bisa dipulihkan di perangkat baru. Di iPhone dan iPad, pembelian ini bisa dibagikan dengan keluarga Anda melalui Berbagi Keluarga Apple.</li>
    <li>Pembelian dilakukan melalui Apple atau Google. <strong>Permintaan pengembalian dana dan pembatalan pembelian</strong> diajukan melalui mereka, sesuai aturan mereka dan hukum yang berlaku: <a href="https://reportaproblem.apple.com/">Apple</a>, <a href="https://support.google.com/googleplay/answer/2479637?hl=id">Google Play</a>. Jika ada masalah, tulis kepada kami dan kami akan membantu.</li>
  </ul>

  <h2>Pembaruan dan ketersediaan</h2>
  <p>Kami berusaha agar game ini tetap berjalan dengan baik, tetapi kami tidak bisa menjanjikan bahwa game ini bebas dari kesalahan. Pembaruan dapat menambah atau mengubah konten. Kami tidak akan menarik kembali konten Petualangan Penuh yang sudah Anda beli. Game ini bisa dimainkan tanpa internet; hanya pembelian dan pemulihan yang memerlukan koneksi ke toko.</p>

  <h2>Tanggung jawab</h2>
  <p>Sejauh diizinkan oleh hukum, game ini disediakan “sebagaimana adanya”. Sejauh diizinkan oleh hukum, kami tidak bertanggung jawab atas kerugian tidak langsung yang timbul dari penggunaan game ini. Batasan ini tidak berlaku untuk kerugian yang kami timbulkan dengan sengaja atau karena kelalaian berat, untuk kerugian terhadap jiwa atau kesehatan, atau untuk tanggung jawab lain yang menurut hukum tidak boleh kami batasi. Harap perhatikan waktu layar dan lingkungan sekitar anak Anda saat ia bermain.</p>

  <h2>Hak Anda sebagai konsumen</h2>
  <p><strong>Tidak ada satu pun dalam ketentuan ini yang menghapus atau membatasi hak yang Anda miliki sebagai konsumen menurut hukum.</strong></p>

  <h2>Hukum yang berlaku</h2>
  <p>Ketentuan ini diatur oleh hukum Republik Turki. Jika Anda adalah konsumen, aturan wajib perlindungan konsumen di negara tempat Anda tinggal tetap berlaku, dan Anda dapat mengajukan perkara ke pengadilan di negara Anda sendiri. Di Turki, Anda juga dapat mengajukan permohonan ke komite arbitrase konsumen dan pengadilan konsumen. Jika ada masalah, harap tulis kepada kami terlebih dahulu; sebagian besar masalah dapat diselesaikan dengan cepat dengan cara itu.</p>

  <h2>Perubahan ketentuan ini</h2>
  <p>Kami dapat memperbarui ketentuan ini. Tanggal di bagian atas menunjukkan versi terbaru. Jika Anda terus menggunakan game ini setelah ada perubahan, berarti Anda menerima versi yang baru.</p>

  <h2>Kontak</h2>
  <p>Moon Arc Works<br>${h.mail}</p>`,
  support: (p, h) => `
  <p class="kicker">${h.icon}<span lang="en">Fluffytail</span>: Petualangan Tupai</p>
  <h1>Dukungan</h1>
  <p class="lead">Butuh bantuan? Tulis kepada kami; kami membaca setiap pesan dan biasanya membalas dalam beberapa hari.</p>
  <div class="actions"><a class="btn btn-gold" href="mailto:${h.MAIL}?subject=Fluffytail">${h.MAIL}</a></div>
  <p class="muted">Akan sangat membantu jika Anda menyebutkan perangkat Anda (misalnya iPhone 13 atau Galaxy Tab A8), versi sistemnya, dan apa yang terjadi. Mohon jangan mengirim data pribadi yang tidak kami perlukan. Anak-anak: minta orang dewasa untuk menulis untukmu.</p>

  <h2>Pertanyaan dari orang tua</h2>

  <details>
    <summary>Bagaimana cara memulihkan Petualangan Penuh?</summary>
    <div>
      <p>Game memeriksa toko saat dimulai, jadi di perangkat baru atau setelah menginstal ulang, Petualangan Penuh biasanya kembali dengan sendirinya. Jika tidak:</p>
      <ol>
        <li>Pastikan perangkat masuk dengan ID Apple atau akun Google yang sama yang dipakai untuk membelinya, dan terhubung ke internet.</li>
        <li>Buka game, ketuk roda gigi di menu utama (Pengaturan), lalu panah melingkar (Pulihkan pembelian).</li>
        <li>Jawab pertanyaan untuk orang dewasa.</li>
      </ol>
      <p>Masih terkunci? Tulis kepada kami dengan menyebutkan tanggal tanda terima dari toko (mohon jangan kirim detail kartu).</p>
    </div>
  </details>

  <details>
    <summary>Bisakah satu pembelian dipakai seluruh keluarga?</summary>
    <div>
      <p><strong>iPhone dan iPad:</strong> bisa. Petualangan Penuh mendukung Berbagi Keluarga Apple, jadi anggota keluarga dalam grup Berbagi Keluarga Anda dapat memulihkannya di perangkat mereka sendiri dengan ID Apple mereka sendiri, selama berbagi pembelian diaktifkan.</p>
      <p><strong>Android:</strong> Google Play tidak membagikan pembelian dalam aplikasi melalui Koleksi Keluarga. Pembelian berlaku di setiap perangkat Android yang masuk dengan akun Google yang dipakai untuk membelinya.</p>
    </div>
  </details>

  <details>
    <summary>Apa saja isi Petualangan Penuh? Apakah ada langganan?</summary>
    <div>
      <p>Dua bab pertama bisa dimainkan tanpa membeli. Cukup satu kali pembelian, sekali bayar, untuk membuka Petualangan Penuh: bab 3 sampai 16, dengan Negeri Musim Dingin, pulau, kota, dan Bulan. Tidak ada langganan dan tidak ada lagi yang perlu dibeli. Harga ditampilkan di toko dalam mata uang Anda, dan pembayaran ditagihkan ke akun Apple atau Google Anda.</p>
    </div>
  </details>

  <details>
    <summary>Bagaimana mencegah anak saya membeli tanpa sengaja?</summary>
    <div>
      <p>Setiap pembelian dan pemulihan selalu didahului pertanyaan untuk orang dewasa (sebuah soal perkalian). Anda juga bisa mengaktifkan Minta untuk Membeli (Berbagi Keluarga Apple) atau persetujuan pembelian di Google Family Link, atau mewajibkan kata sandi untuk pembelian di pengaturan App Store atau Google Play.</p>
    </div>
  </details>

  <details>
    <summary>Bagaimana cara mendapatkan pengembalian dana?</summary>
    <div>
      <p>Pembayaran dilakukan kepada Apple atau Google, jadi pengembalian dana ditangani oleh mereka: di iPhone dan iPad melalui <a href="https://reportaproblem.apple.com/">reportaproblem.apple.com</a>, di Android dari histori pesanan di Google Play (<a href="https://support.google.com/googleplay/answer/2479637?hl=id">bantuan pengembalian dana Google</a>). Kami sendiri tidak bisa mengembalikan dana pembelian, tetapi kami senang membantu jika ada yang tidak beres.</p>
    </div>
  </details>

  <details>
    <summary>Bagaimana cara menghapus data simpanan dan mulai dari awal?</summary>
    <div>
      <p>Di menu utama, ketuk roda gigi (Pengaturan), lalu tempat sampah (Hapus simpanan), dan jawab pertanyaan untuk orang dewasa. Hanya data simpanan anak yang sedang bermain yang dihapus, dan permainannya dimulai lagi dari awal. Data simpanan lainnya dan Petualangan Penuh tetap ada. Menghapus game dari perangkat akan menghapus semua yang disimpannya.</p>
    </div>
  </details>

  <details>
    <summary>Bisakah kakak-adik masing-masing punya permainan sendiri?</summary>
    <div>
      <p>Bisa. Ada tiga slot simpan, satu untuk setiap anak, yang ditampilkan sebagai tiga wajah. Ketuk wajah di kiri atas menu utama, lalu pilih siapa yang bermain. Setiap anak menyimpan progres dan bintangnya sendiri; Petualangan Penuh, pengaturan, dan foto dipakai bersama oleh keluarga.</p>
    </div>
  </details>

  <details>
    <summary>Bisakah dimainkan dengan kontroler game?</summary>
    <div>
      <p>Bisa. Hubungkan kontroler game dan langsung main: stik kiri untuk berlari, A untuk melompat, X untuk memutar ekor, stik kanan untuk memutar kamera, dan Start untuk menjeda. Tombol di layar disembunyikan selama kontroler digunakan dan muncul kembali saat Anda menyentuh layar. Beberapa layar, seperti pertanyaan untuk orang dewasa, tetap perlu diketuk.</p>
    </div>
  </details>

  <details>
    <summary>Apakah perlu internet?</summary>
    <div>
      <p>Tidak. Game ini bisa dimainkan sepenuhnya tanpa internet, di pesawat atau di mobil. Hanya membeli atau memulihkan Petualangan Penuh yang memerlukan koneksi ke App Store atau Google Play.</p>
    </div>
  </details>

  <details>
    <summary>Bahasa apa saja yang tersedia?</summary>
    <div>
      <p>39 bahasa. Game dimulai dalam bahasa perangkat Anda; untuk menggantinya, ketuk roda gigi (Pengaturan), lalu bola dunia.</p>
      <p class="langs">${h.langList}</p>
    </div>
  </details>

  <details>
    <summary>Bisa dimainkan di perangkat apa saja?</summary>
    <div>
      <ul>
        <li><strong>iPhone dan iPad</strong> dengan iOS atau iPadOS 17 atau yang lebih baru.</li>
        <li>Ponsel dan tablet <strong>Android</strong> dengan Android 10 atau yang lebih baru dan prosesor 64-bit.</li>
      </ul>
      <p>Ini adalah game 3D, jadi perangkat yang lebih baru menjalankannya dengan lebih lancar. Game ini dimainkan dalam posisi lanskap.</p>
    </div>
  </details>

  <details>
    <summary>Ada iklan? Apakah game ini mengumpulkan data?</summary>
    <div>
      <p>Tanpa iklan, tanpa pelacakan, tanpa akun, dan tanpa obrolan, dan game ini tidak mengumpulkan data pribadi. Data simpanan tetap di perangkat. Baca <a href="${p.privacy}">kebijakan privasi</a> selengkapnya.</p>
    </div>
  </details>

  <details>
    <summary>Anak saya macet di satu bagian. Lalu bagaimana?</summary>
    <div>
      <p>Jika sebuah teka-teki terlalu lama, seekor burung biru kecil akan terbang datang untuk menunjukkan jalan, dan sebuah panah di layar selalu menunjuk ke tujuan berikutnya. Kehabisan nyawa pun tidak apa-apa: game berlanjut dari titik pemeriksaan terakhir.</p>
    </div>
  </details>

  <div class="links">
    <a class="btn btn-ghost" href="${p.game}">Tentang game ini</a>
    <a class="btn btn-ghost" href="${p.privacy}">Kebijakan privasi</a>
  </div>`,
};
