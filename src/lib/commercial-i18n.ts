import type { BlogPost } from "@/lib/blog";

type IdCopy = Pick<
  BlogPost,
  | "title"
  | "description"
  | "excerpt"
  | "answer"
  | "inclusions"
  | "faqs"
  | "sections"
>;

export const commercialIdCopy: Record<string, IdCopy> = {
  "beer-prices-bali": {
    title: "Berapa harga bir di Bali? Harga villa tertera dari Abianbase",
    description:
      "Harga bir Bali dari MadeBrings: Singaraja Rp 22.000, Bintang Rp 35.000, pak isi enam Rp 200.000, dus Rp 595.000. Antar WhatsApp ke Canggu dan villa sekitar. 21+.",
    excerpt:
      "Berapa harga bir di Bali jika bukan menu beach club? Harga Abianbase tertera, plus angka dus Bintang publik dari WowBooze, Boogaloo, dan GoDrinks pada 29 Desember 2026.",
    answer:
      "Wisatawan yang mencari berapa harga bir di Bali, bir murah Bali, atau harga alkohol Bali biasanya melihat menu beach club dan gudang 24 jam. MadeBrings adalah toko keluarga di Abianbase, Badung, milik Made Hendrik. Chat WhatsApp untuk harga rak tetangga dan pengantaran ke Canggu, Seminyak, Kuta, Ubud, dan Tanah Lot. Singaraja pilsner 330ml tertera Rp 22.000. Bintang 330ml Rp 35.000, pak isi enam Rp 200.000, dan dus Bintang Rp 595.000. Es batu 4kg Rp 25.000. Pada 29 Desember 2026, WowBooze menampilkan dus Bintang 24×330ml Rp 595.000, Boogaloo 24-pack botol Rp 600.000, dan GoDrinks pak 12 Bintang 320ml Rp 330.000 plus pak 12 isi 490ml Rp 448.000. Kami tidak mengklaim sebagai toko termurah di seluruh Bali. Stok dikonfirmasi di chat sebelum kurir berangkat. Harus 21 tahun atau lebih. Ongkir tergantung pin villa.",
    inclusions: [
      "Harga bir rak tetangga dari toko Abianbase — bukan menu beach club",
      "Singaraja, Bintang, San Miguel, pak isi enam, dan dus di pesanan WhatsApp yang sama",
      "Tabel harga publik bertanggal yang mengutip halaman WowBooze, Boogaloo, dan GoDrinks 29 Desember 2026",
      "Antar ke Canggu, Seminyak, Kuta, Ubud, dan Tanah Lot jika Made konfirmasi pin",
      "Tunai atau transfer; 21+",
    ],
    faqs: [
      {
        question: "Berapa harga Bintang di Bali dari MadeBrings?",
        answer:
          "Botol 330ml tertera Rp 35.000, pak isi enam Rp 200.000, dus Rp 595.000. Chat untuk stok. Ongkir tambahan tergantung pin villa.",
      },
      {
        question: "Apakah MadeBrings antar bir termurah di Bali?",
        answer:
          "Kami tidak mengklaim itu. Pada 29 Desember 2026 dus Bintang kami Rp 595.000, dus 24×330ml publik WowBooze Rp 595.000, 24-pack botol Boogaloo Rp 600.000, dan GoDrinks pak 12 Bintang 320ml Rp 330.000 plus pak 12 isi 490ml Rp 448.000 — ukuran berbeda, bukan dus 24×330ml. Mini mart dan beach club berbeda-beda. Bandingkan angka tertera, lalu WhatsApp kami.",
      },
      {
        question: "Berapa harga bir lokal yang lebih murah di Bali?",
        answer:
          "Singaraja pilsner 330ml tertera Rp 22.000, dus Singaraja Rp 440.000. Itu botol tetangga yang benar-benar diminum di sekitar Abianbase.",
      },
      {
        question: "Apakah harga bir ini termasuk ongkir?",
        answer:
          "Tidak. Harga rak tertera di toko. Ongkir dikonfirmasi di WhatsApp untuk pin Anda. Kami tidak memasang klaim antar gratis sepulau.",
      },
    ],
    sections: [
      {
        paragraphs: [
          "“Berapa harga bir di Bali” adalah pencarian wisatawan, bukan pencarian nightlife. Orang ingin angka yang bisa dipercaya sebelum chat orang asing. Halaman ini memakai katalog MadeBrings dan halaman kompetitor publik yang dicek 29 Desember 2026. Tidak ada lencana “termurah di Bali”.",
        ],
      },
      {
        heading: "Harga bir MadeBrings yang tertera",
        paragraphs: [
          "Angka ini sama dengan toko. Stok bergerak. Pak isi enam atau dus pesanan villa yang biasa; botol satuan berguna jika hanya butuh satu minuman dingin malam ini.",
        ],
        link: {
          href: "/shop/beer-cider",
          label: "Buka rak bir dan sider",
        },
      },
      {
        heading: "Harga pak Bintang publik, 29 Desember 2026",
        paragraphs: [
          "Kami hanya membaca halaman publik. Kami tidak mystery-shop, dan tidak menyalin harga promo yang login. Perbarui tabel ini jika halaman itu atau katalog kami berubah. SKU GoDrinks pada cek ini adalah pak 12 × 320ml dan pak 12 isi 490ml, bukan dus 24 × 330ml.",
        ],
        table: {
          headers: ["Toko", "Pak tertera", "Harga publik", "Dicek"],
          rows: [
            ["MadeBrings listed catalog", "Bintang Beer Box (330ml bottles)", "Rp 595.000", "29 Desember 2026"],
            ["WowBooze Bali", "Bintang Beer Box (24 × 330ml)", "Rp 595.000", "29 Desember 2026"],
            ["The Boogaloo Bali", "Bintang Beer (24 Pack bottles)", "Rp 600.000", "29 Desember 2026"],
            ["GoDrinks Bali", "Bintang 320ml 12-pack", "Rp 330.000", "29 Desember 2026"],
            ["GoDrinks Bali", "Bintang 490ml 12-pack", "Rp 448.000", "29 Desember 2026"],
          ],
        },
        link: {
          href: "/compare/bali-alcohol-delivery",
          label: "Lihat metodologi toko tetangga vs 24 jam",
        },
      },
      {
        heading: "Cara pesan bir dengan harga ini",
        paragraphs: [
          "Lihat toko, lalu ketuk Pesan sekarang. WhatsApp Made Hendrik dengan pin villa, bir, dan tunai atau transfer. Kami konfirmasi stok dan ongkir. 21+ saja.",
        ],
        link: {
          href: "/",
          label: "Pesan antar bir di halaman booking",
        },
      },
    ],
  },
  "bintang-delivery-bali": {
    title: "Antar Bintang di Bali: dus villa dari Abianbase",
    description:
      "Antar Bintang di Canggu dan Bali dari MadeBrings. Tertera 330ml Rp 35.000, pak isi enam Rp 200.000, dus Rp 595.000. WhatsApp pin villa. Es terpisah. 21+.",
    excerpt:
      "Butuh dus Bintang di villa? Harga Abianbase tertera, checkout WhatsApp, dan es dalam pengantaran yang sama ke Canggu, Seminyak, Kuta, Ubud, atau Tanah Lot.",
    answer:
      "Antar Bintang di Bali dari MadeBrings adalah pesanan WhatsApp dari toko keluarga di Abianbase, Badung, milik Made Hendrik. Wisatawan yang mencari antar Bintang Canggu, dus Bintang, atau pesan Bintang ke villa ingin harga rak tetangga, bukan menu beach club. Botol Bintang 330ml Rp 35.000, pak isi enam Rp 200.000, dus Bintang Rp 595.000. Tambah es 4kg Rp 25.000 agar botol tetap dingin setelah perjalanan. Kami antar ke Canggu, Seminyak, Kuta, Ubud, dan Tanah Lot setelah Made konfirmasi pin villa dan stok pendingin hari ini. Ini bukan gudang 24 jam dan kami tidak menjanjikan sampai dalam 30 menit. Bayar tunai atau transfer bank setelah chat. Harus 21 tahun atau lebih menurut hukum Indonesia. Buka halaman booking, lalu ketuk Pesan sekarang. Kirim nama villa atau pin peta dan jumlah dus di pesan pertama.",
    inclusions: [
      "Botol, pak isi enam, dan dus Bintang dari pendingin Abianbase yang tertera",
      "Radler dan Crystal jika stok ada — dikonfirmasi di WhatsApp",
      "Es 4kg yang bisa ditambah agar botol tetap dingin",
      "Antar ke Canggu, Seminyak, Kuta, Ubud, dan Tanah Lot setelah pin dikonfirmasi",
      "Tunai atau transfer; 21+",
    ],
    faqs: [
      {
        question: "Berapa harga antar Bintang di Bali dari MadeBrings?",
        answer:
          "Tertera: Rp 35.000 per botol 330ml, Rp 200.000 pak isi enam, Rp 595.000 dus. Es Rp 25.000 per kantong 4kg. Ongkir pin dikonfirmasi di WhatsApp. Kami tidak mengklaim antar gratis sepulau.",
      },
      {
        question: "Apakah dus Bintang diantar ke villa Canggu?",
        answer:
          "Ya, jika stok dan pin masuk akal. Kirim nama villa atau pin peta, jumlah dus, dan tunai atau transfer. Made konfirmasi sebelum kurir keluar Abianbase.",
      },
      {
        question: "Bisakah Radler atau Crystal ditambah ke pesanan Bintang?",
        answer:
          "Tanya di chat yang sama. Radler Lemon dan Crystal tertera jika ada. Pak isi enam dan dus ada di rak bir di samping Bintang biasa.",
      },
      {
        question: "Apakah lebih murah daripada antar Bintang 24 jam?",
        answer:
          "Kami memasang harga rak. Pada 29 Desember 2026 WowBooze menampilkan dus 24×330ml yang sama Rp 595.000 dan Boogaloo 24-pack botol Rp 600.000. Kami tidak membuat lencana termurah di Bali. Bandingkan angka, lalu chat kami.",
      },
    ],
    sections: [
      {
        paragraphs: [
          "“Antar Bintang Bali” adalah pencarian setelah grup villa mendarat dan kulkas kosong. Gudang 24 jam menjual kecepatan. MadeBrings menjual dus tetangga dari Abianbase, dengan es di pesanan WhatsApp yang sama.",
        ],
        link: {
          href: "/",
          label: "Pesan antar Bintang di halaman booking",
        },
      },
      {
        heading: "Harga Bintang yang tertera",
        paragraphs: [
          "Angka ini sama dengan toko. Pak isi enam untuk meja kecil. Dus adalah isi ulang villa yang biasa.",
        ],
        link: {
          href: "/shop/beer-cider",
          label: "Buka rak bir dan sider",
        },
      },
      {
        heading: "Cara pesan Bintang ke villa Canggu atau Seminyak",
        paragraphs: [
          "Ketuk Pesan sekarang. Kirim nama villa atau pin, “Bintang” plus botol, pak, atau dus, es jika perlu, dan tunai atau transfer. Made Hendrik konfirmasi stok dan apakah pin itu bisa hari ini.",
        ],
        link: {
          href: "/blog/beer-prices-bali",
          label: "Lihat harga dus Bintang publik yang bertanggal",
        },
      },
    ],
  },
  "alcohol-near-me-bali": {
    title: "Alkohol di dekat saya di Bali: toko keluarga di Abianbase, bukan pin 24 jam",
    description:
      "Cari alkohol di dekat saya di Canggu atau Bali? MadeBrings toko keluarga di Abianbase. WhatsApp untuk bir, Ice, dan es ke villa. Harga tetangga, 21+.",
    excerpt:
      "Wisatawan mengetik alkohol di dekat saya karena belum membedakan Abianbase dari Canggu. Chat pin villa — MadeBrings antar dari toko keluarga sungguhan, bukan gudang 24 jam.",
    answer:
      "Jika Anda mencari alkohol di dekat saya di Bali dan belum membedakan Abianbase dari Canggu, Anda tamu yang toko ini layani. MadeBrings adalah layanan antar alkohol keluarga di Abianbase, Mengwi, Badung, dikelola Made Hendrik. Toko berada di pedalaman Kerobokan, cukup dekat untuk mengisi villa di Canggu, Seminyak, dan Kuta jika WhatsApp mengonfirmasi pin peta. Harga awal tertera: Singaraja dari Rp 22.000, Bintang dari Rp 35.000, pak isi enam Rp 200.000, Smirnoff Ice dari Rp 35.000, dan kantong es 4kg Rp 25.000. Kirim nama villa atau pin Google, minuman yang diinginkan, serta tunai atau transfer bank. Ini bukan pin peta 24 jam yang tampil sebagai gudang selalu buka. Stok dikonfirmasi sebelum kurir meninggalkan Abianbase hari ini. Anda harus berusia 21 tahun atau lebih. Buka halaman booking sekarang, lalu chat untuk konfirmasi.",
    inclusions: [
      "Antar alkohol WhatsApp dari toko Abianbase sungguhan, bukan pin peta gudang 24 jam",
      "Untuk tamu yang mengetik alkohol di dekat saya di Canggu, Kerobokan, Seminyak, atau Kuta",
      "Bir, Smirnoff Ice, mixer, es, dan air yang tertera",
      "Tunai atau transfer setelah stok dikonfirmasi; 21+",
    ],
    faqs: [
      {
        question: "Saya mencari alkohol di dekat saya — bisakah MadeBrings antar?",
        answer:
          "Jika Anda di atau dekat Abianbase, Canggu, Kerobokan, Seminyak, Kuta, Ubud, atau Tanah Lot, WhatsApp pin-nya. Made konfirmasi apakah rute itu bisa hari ini. Kami bukan pin Google 24 jam.",
      },
      {
        question: "Di mana tokonya jika ingin mampir?",
        answer:
          "Abianbase, Mengwi, Badung, Bali. Buka Google Maps dari halaman kontak. Banyak tamu tetap pilih antar karena belum kenal jalan pedalaman.",
      },
      {
        question: "Apakah ini lebih dekat daripada gudang 24 jam Canggu?",
        answer:
          "Untuk villa pedalaman sekitar Mengwi, Abianbase, dan tepi tenang Kerobokan, sering ya. Untuk spirit jam 2 pagi di Canggu tengah, operator 24 jam lebih tepat. Pakai halaman perbandingan.",
      },
      {
        question: "Apa yang dipesan wisatawan yang baru mendarat?",
        answer:
          "Pak isi enam Bintang atau Smirnoff Ice, satu kantong es, dan air minum. Tambah kola jika sudah ada botol di koper.",
      },
    ],
    sections: [
      {
        paragraphs: [
          "Alkohol di dekat saya adalah pencarian orang yang baru mendarat, membuka Maps, dan belum tahu apakah mereka di Canggu, Kerobokan, atau Badung pedalaman. MadeBrings tokonya di Abianbase. Kami antar jika pin dan pendingin keduanya memungkinkan.",
        ],
      },
      {
        heading: "Cara pesan dari pencarian di dekat saya",
        paragraphs: [
          "Buka halaman booking, ketuk Pesan sekarang, dan tempel pin Google. Sebutkan bir, Ice, es, dan air. Made membalas stok, ongkir, dan tunai atau transfer. 21+ saja.",
        ],
        link: {
          href: "/",
          label: "Pesan antar alkohol dari Abianbase",
        },
      },
      {
        heading: "Cek harga sebelum chat",
        paragraphs: [
          "Jika pencarian di dekat saya sebenarnya pencarian harga, buka halaman harga bir. Ada Singaraja, Bintang, dan angka pak kompetitor publik bertanggal 29 Desember 2026.",
        ],
        link: {
          href: "/blog/beer-prices-bali",
          label: "Berapa harga bir di Bali?",
        },
      },
    ],
  },
  "ice-delivery-bali": {
    title: "Antar es di Bali: kantong, sewa esky, dan mixer villa",
    description:
      "Antar es di Canggu dan Bali dari MadeBrings. Kantong 4kg Rp 25.000, esky 3 hari Rp 150.000, plus air, kola, dan bir di pesanan WhatsApp yang sama. 21+.",
    excerpt:
      "Kulkas villa gagal di es lebih dulu. Chat MadeBrings di Abianbase untuk kantong 4kg, esky 3 hari, dan bir atau mixer di sampingnya.",
    answer:
      "Kelompok villa di Canggu dan Seminyak kehabisan es batu lebih cepat daripada bir dingin. MadeBrings mengantar kantong es 4kg seharga Rp 25.000 dan sewa kotak es tiga hari seharga Rp 150.000 dari toko keluarga di Abianbase, Badung, milik Made Hendrik. Tambahkan dus Aqua 24 botol 600ml Rp 65.000, Coca-Cola dari Rp 9.000, air tonik, dan pak isi enam Bintang Rp 200.000 di pesanan WhatsApp yang sama agar satu kurir mengisi kulkas. Antar es Bali dari toko tetangga berarti kantong dikemas terakhir dan pin dikonfirmasi sebelum siapa pun berangkat. Kami tidak memasang janji 30 menit atau antar es gratis sepulau. Chat dulu dengan nama villa atau pin peta. Anda harus berusia 21 tahun atau lebih jika pesanan berisi alkohol. Bayar tunai atau transfer bank setelah stok dikonfirmasi pada hari ini juga.",
    inclusions: [
      "Kantong es 4kg dikemas terakhir agar masih es saat sampai villa",
      "Sewa esky 3 hari jika villa tidak punya esky",
      "Mixer, air, dan bir di rute WhatsApp yang sama",
      "Antar di Canggu, Seminyak, Kuta, Ubud, dan Tanah Lot jika Made konfirmasi pin",
      "Tunai atau transfer; 21+ jika pesanan berisi alkohol",
    ],
    faqs: [
      {
        question: "Bisakah pesan antar es di Canggu tanpa bir?",
        answer:
          "Ya. Kantong es, esky 3 hari, Aqua, dan mixer bisa masuk pesanan WhatsApp sendiri. Jika kantong satu-satunya item, Made tetap konfirmasi apakah pin itu layak rute khusus hari ini.",
      },
      {
        question: "Berapa harga antar es di Bali dari MadeBrings?",
        answer:
          "Kantong 4kg tertera Rp 25.000. Sewa esky 3 hari Rp 150.000, es dijual terpisah. Ongkir dikutip di chat untuk pin Anda.",
      },
      {
        question: "Apakah es masih es saat sampai?",
        answer:
          "Kami kemas es terakhir dan tidak menjanjikan jendela 30 menit yang tidak bisa dipegang. Jika pin jauh — Ubud atau Tanah Lot — bilang lebih awal agar kantong bukan tugas yang meleleh.",
      },
      {
        question: "Bisakah bir dan kola ditambah ke pengantaran es?",
        answer:
          "Ya. Itu pesanan kulkas villa yang biasa. Pak isi enam Bintang tertera Rp 200.000. Harus 21 tahun atau lebih untuk alkohol.",
      },
    ],
    sections: [
      {
        paragraphs: [
          "Antar es Bali adalah pekerjaan villa, bukan pekerjaan bar koktail. Kelompok di Canggu dan Seminyak menghabiskan kantong sebelum pak isi enam. MadeBrings menyimpan kantong 4kg dan esky 3 hari di rak yang sama dengan bir dan kola.",
        ],
      },
      {
        heading: "Cara pesan antar es",
        paragraphs: [
          "Pakai halaman booking, ketuk Pesan sekarang, dan tulis “es” plus nama villa di pesan pertama. Made membalas stok, apakah pin bisa hari ini, dan tunai atau transfer. Tambah bir hanya jika semua yang menerima pesanan berusia 21 tahun atau lebih.",
        ],
        link: {
          href: "/",
          label: "Pesan es dan minuman di halaman booking",
        },
      },
    ],
  },
  "alcohol-delivery-canggu": {
    title: "Antar alkohol di Canggu: harga villa dari toko keluarga",
    description:
      "Antar alkohol WhatsApp di Canggu dari MadeBrings di Abianbase. Bir, Ice, mixer, dan es ke villa. Harga tetangga, tunai atau transfer, 21+.",
    excerpt:
      "Baru tiba di Canggu dan kulkas villa kosong? Chat MadeBrings di Abianbase untuk bir, mixer, dan es dengan harga tetangga — bukan harga beach club.",
    answer:
      "MadeBrings menawarkan antar alkohol di Canggu dari toko keluarga di Abianbase, Badung, milik Made Hendrik. Wisatawan yang mencari alkohol di dekat Berawa atau Pererenan bisa WhatsApp nama villa atau pin peta, minuman yang diinginkan, dan apakah bayar tunai atau transfer. Pendingin tertera untuk isi villa: Singaraja dari Rp 22.000, Bintang dari Rp 35.000 atau pak isi enam Rp 200.000, Smirnoff Ice dari Rp 35.000, mixer, es 4kg Rp 25.000, dan sewa esky 3 hari Rp 150.000. Ini bukan gudang Canggu 24 jam dan kami tidak menjanjikan 30 menit. Stok dikonfirmasi di chat, lalu kurir berangkat jika Made bilang bisa. Harus 21 tahun atau lebih. Ongkir tergantung pin yang Anda kirim. Tokonya di Abianbase, bukan di pantai, jadi harga rak tetap harga tetangga. Lihat toko, lalu pesan di WhatsApp hari ini.",
    inclusions: [
      "Cek stok WhatsApp sebelum kurir meninggalkan Abianbase",
      "Bir, sider, Smirnoff Ice, mixer, es, air, dan cemilan dari toko tertera",
      "Antar ke villa atau homestay Canggu, Berawa, atau Pererenan jika Made konfirmasi",
      "Tunai atau transfer setelah konfirmasi",
      "Es batu dan sewa esky 3 hari di chat yang sama",
    ],
    faqs: [
      {
        question: "Apakah MadeBrings antar alkohol ke villa Canggu?",
        answer:
          "Ya. Kami toko keluarga di Abianbase dan mengatur antar ke Canggu, Berawa, dan Pererenan jika pesanan dan pin masuk akal. Chat dulu dengan nama villa.",
      },
      {
        question: "Berapa harga antar bir di Canggu dari MadeBrings?",
        answer:
          "Singaraja 330ml tertera Rp 22.000, Bintang 330ml Rp 35.000, pak isi enam Bintang Rp 200.000. Es Rp 25.000 per kantong 4kg. Ongkir dikonfirmasi di WhatsApp.",
      },
      {
        question: "Bisakah es dan mixer diantar bersama alkohol di Canggu?",
        answer:
          "Ya. Tambahkan Coca-Cola, Sprite, tonik, Red Bull, Aqua, cemilan, es, atau sewa esky 3 hari di pesanan WhatsApp yang sama.",
      },
      {
        question: "Apakah Anda toko botol Canggu 24 jam?",
        answer:
          "Tidak. MadeBrings toko tetangga, bukan gudang 24 jam. Kami konfirmasi apakah kurir bisa datang hari ini di chat. Jangan anggap stok larut malam tanpa bertanya.",
      },
    ],
    sections: [
      {
        paragraphs: [
          "Sebagian besar hasil “antar alkohol Canggu” adalah gudang 24 jam yang bersaing di kecepatan. MadeBrings adalah opsi lain: toko keluarga di Abianbase, dekat Canggu, menjual bir, Ice, mixer, dan es yang benar-benar dihabiskan kelompok villa.",
          "Jika Anda belum kenal kawasan — malam pertama di Berawa, Pererenan, atau Echo Beach — kirim pin. Made Hendrik konfirmasi yang dingin, lalu kami bicara pengantaran.",
        ],
      },
      {
        heading: "Untuk siapa pengantaran Canggu ini",
        paragraphs: [
          "Halaman ini untuk orang yang mencari alkohol di dekat saya atau antar alkohol Canggu karena villa ada gelas tanpa minuman. Juga untuk kelompok yang ingin dus Singaraja atau Bintang tanpa harga beach club.",
        ],
        link: {
          href: "/shop/beer-cider",
          label: "Lihat bir dan sider di toko",
        },
      },
      {
        heading: "Cara pesan antar alkohol di Canggu",
        paragraphs: [
          "Buka toko MadeBrings, catat botol yang diinginkan, lalu ketuk Pesan sekarang. Di WhatsApp kirim nama villa atau pin, daftar, dan tunai atau transfer. Kami konfirmasi stok, ongkir untuk pin itu, dan waktu yang memang mungkin hari ini.",
        ],
        link: {
          href: "/",
          label: "Buka halaman booking antar alkohol",
        },
      },
      {
        heading: "Butuh toko yang bisa ditemukan?",
        paragraphs: [
          "Jika pencariannya di mana beli bir di Canggu, bukan antar, mulai dari catatan toko botol. Abianbase di pedalaman. WhatsApp tetap lebih cepat daripada keliling Batu Bolong saat senja.",
        ],
        link: {
          href: "/blog/where-to-buy-beer-canggu",
          label: "Di mana beli bir di Canggu",
        },
      },
    ],
  },
  "beer-delivery-seminyak": {
    title: "Antar bir di Seminyak: isi kulkas villa tanpa harga beach club",
    description:
      "Antar bir di Seminyak dan Kerobokan dari MadeBrings. Bintang, Singaraja, mixer, dan es lewat WhatsApp. Harga tetangga, tunai atau transfer, 21+.",
    excerpt:
      "Villa Seminyak kosong jam 6 sore? Pesan Bintang, mixer, dan es dari MadeBrings di Abianbase — toko keluarga, bukan daftar beach club.",
    answer:
      "MadeBrings mengantar bir ke Seminyak dan Kerobokan dari toko keluarga di Abianbase, Badung. Jika Anda mencari antar alkohol Seminyak atau bir di dekat saya, WhatsApp Made Hendrik dengan nama villa, pin peta, bir yang diinginkan, serta tunai atau transfer. Harga tertera: Bintang 330ml Rp 35.000, pak isi enam Rp 200.000, dus Bintang Rp 595.000, pak San Miguel Light Rp 200.000, Coca-Cola 250ml dari Rp 9.000, dan es 4kg Rp 25.000. Singaraja mulai Rp 22.000 jika ingin botol lokal. Kami bukan gudang Seminyak 24 jam dan tidak menyembunyikan mark-up beach club. Stok dicek di chat. Harus 21 tahun atau lebih. Pengantaran diatur jika pin dan pendingin keduanya memungkinkan. Tambahkan es dan air di chat yang sama agar kulkas villa Seminyak atau Kerobokan siap malam itu juga sebelum Anda keluar makan malam.",
    inclusions: [
      "Bir, sider, dan kaleng siap minum dengan harga rak tetangga",
      "Mixer, es, dan air untuk kulkas villa Seminyak atau Kerobokan",
      "Konfirmasi WhatsApp untuk stok dan ongkir ke pin Anda",
      "Tunai atau transfer — tanpa keranjang situs",
    ],
    faqs: [
      {
        question: "Apakah Anda antar bir ke Seminyak dan Kerobokan?",
        answer:
          "Ya. Kirim nama villa atau pin peta di WhatsApp. MadeBrings di Abianbase; kami konfirmasi apakah rute Seminyak atau Kerobokan itu bisa hari ini.",
      },
      {
        question: "Berapa harga antar Bintang di Seminyak?",
        answer:
          "Bintang 330ml tertera Rp 35.000, pak isi enam Rp 200.000, dus Rp 595.000. Es tambahan Rp 25.000 per 4kg. Ongkir dikutip di chat untuk pin Anda.",
      },
      {
        question: "Bisakah mixer dan es dipesan bersama bir?",
        answer:
          "Ya. Kola, Sprite, tonik, Red Bull, Aqua, cemilan, dan es ada di rak yang sama.",
      },
      {
        question: "Mengapa tidak ke mini mart Seminyak saja?",
        answer:
          "Boleh. Mark-up mini mart sering jadi alasan kelompok chat kami. Kami jual harga tetangga dari Abianbase. Chat untuk stok; kami tidak pura-pura dus dingin jika tidak.",
      },
    ],
    sections: [
      {
        paragraphs: [
          "Seminyak mudah untuk minum dan mahal untuk belanja. Pencarian antar bir Seminyak biasanya menampilkan katalog spirit 24 jam. Halaman ini untuk pekerjaan lain: mengisi kulkas villa dengan Bintang, Singaraja, mixer, dan es dengan harga tetangga.",
        ],
      },
      {
        heading: "Cara pesan antar bir di Seminyak",
        paragraphs: [
          "Lihat toko, lalu WhatsApp Made dengan daftar dan pin. Kami konfirmasi stok, ongkir ke alamat Seminyak atau Kerobokan, dan pembayaran — tunai atau transfer.",
        ],
        link: {
          href: "/",
          label: "Pesan antar bir di halaman uang MadeBrings",
        },
      },
    ],
  },
  "alcohol-delivery-kuta": {
    title: "Antar alkohol di Kuta: bir dingin setelah mendarat",
    description:
      "Antar alkohol di Kuta dan Legian dari MadeBrings di Abianbase. WhatsApp untuk Bintang, Smirnoff Ice, mixer, es, dan air. Harga tetangga, 21+.",
    excerpt:
      "Baru mendarat di Kuta dan mini bar terasa menyakitkan? Chat MadeBrings untuk pak isi enam, es, dan air dengan harga tetangga.",
    answer:
      "MadeBrings dapat mengatur antar alkohol di Kuta dan Legian dari toko keluarga di Abianbase, Badung. Pencarian yang berguna bukan gudang Kuta 24 jam — melainkan pak isi enam dingin, es, dan air setelah penerbangan panjang ketika Anda belum tahu mini mart mana yang aman. WhatsApp Made Hendrik dengan nama hotel atau villa, pin peta, Bintang atau Smirnoff Ice, serta tunai atau transfer. Harga tertera: pak Bintang Rp 200.000, pak Smirnoff Ice Rp 200.000, Coca-Cola 250ml dari Rp 9.000, dus Aqua 24×600ml Rp 65.000, dan es 4kg Rp 25.000. Kami konfirmasi stok sebelum kurir berangkat. Kami tidak menjanjikan kecepatan lounge bandara atau jam semalam. Harus 21 tahun atau lebih. Jika besok pindah ke Canggu atau Seminyak, pesan isi villa untuk pin itu. Ongkir dikonfirmasi di chat, bukan ditebak di halaman ini.",
    inclusions: [
      "Pesan WhatsApp setelah mendarat — nama villa atau hotel plus pin",
      "Bir, Smirnoff Ice, mixer, air, dan es dari toko Abianbase tertera",
      "Antar ke Kuta, Legian, dan penginapan selatan Bali jika Made konfirmasi",
      "Tunai atau transfer; 21+ saja",
    ],
    faqs: [
      {
        question: "Bisakah alkohol diantar di Kuta setelah saya mendarat?",
        answer:
          "Sering ya, jika Made konfirmasi stok dan pin. Kirim nama hotel atau villa di WhatsApp. Kami berbasis di Abianbase, bukan di bandara, jadi ini drop-off terencana, bukan jaminan 20 menit.",
      },
      {
        question: "Apa yang dipesan untuk malam pertama di Kuta?",
        answer:
          "Pak Bintang atau Smirnoff Ice, satu kantong es, dan air minum. Tambah kola jika sudah ada botol spirit di koper.",
      },
      {
        question: "Apakah Anda antar ke Legian selain Kuta?",
        answer:
          "Ya, jika chat mengonfirmasi rute. Perlakukan Legian seperti Kuta: kirim pin, tunggu stok, lalu bayar tunai atau transfer.",
      },
      {
        question: "Apakah MadeBrings lebih murah daripada mini bar hotel?",
        answer:
          "Harga tertera kami adalah harga toko tetangga dari Abianbase — Singaraja dari Rp 22.000, Bintang dari Rp 35.000. Mini bar hotel dan banyak rak Kuta lebih tinggi.",
      },
    ],
    sections: [
      {
        paragraphs: [
          "Kuta adalah tempat banyak perjalanan Bali benar-benar dimulai: hotel dekat bandara, malam pertama, kulkas kosong. Antar alkohol Kuta harus berarti pak isi enam, es, dan air — bukan berburu di Jalan Legian dengan koper.",
        ],
      },
      {
        heading: "Cara pesan dari Kuta atau Legian",
        paragraphs: [
          "Ketuk Pesan sekarang di beranda, kirim nama hotel atau villa, dan daftar item. Kami membalas dengan isi pendingin, ongkir untuk pin itu, dan tunai atau transfer. Harus 21+.",
        ],
        link: {
          href: "/",
          label: "Pesan antar alkohol di halaman uang",
        },
      },
    ],
  },
  "alcohol-delivery-ubud-tanah-lot": {
    title: "Antar alkohol di Ubud dan Tanah Lot: isi villa terencana",
    description:
      "Antar alkohol ke Ubud dan Tanah Lot dari MadeBrings di Abianbase. WhatsApp untuk bir, es, dan air. Pin lebih jauh, harga tetangga, 21+. Bukan 24 jam.",
    excerpt:
      "Menginap di Ubud atau dekat Tanah Lot? Chat MadeBrings untuk drop-off bir, es, dan air dari Abianbase — lebih jauh dari Canggu, tetap harga tetangga.",
    answer:
      "MadeBrings dapat mengatur antar alkohol ke Ubud dan Tanah Lot dari toko keluarga di Abianbase, Badung. Pin ini lebih jauh daripada Canggu atau Seminyak, jadi tawarannya jujur: isi villa terencana, bukan skuter 20 menit. WhatsApp Made Hendrik dengan nama villa, pin peta, bir atau Ice, es, dan air, plus tunai atau transfer. Harga tertera tetap berlaku: Singaraja dari Rp 22.000, pak Bintang Rp 200.000, es 4kg Rp 25.000, Aqua 24×600ml Rp 65.000, dan sewa esky 3 hari Rp 150.000. Kami konfirmasi stok dan apakah rute pedalaman atau pantai barat itu bisa hari ini. Kami tidak mengklaim cakupan Ubud 24 jam. Harus 21 tahun atau lebih. Jika Anda sebenarnya di Canggu atau Seminyak, pakai panduan yang lebih dekat. Kirim pin lebih awal jika butuh es masih utuh setelah matahari terbenam di Tanah Lot.",
    inclusions: [
      "Konfirmasi WhatsApp sebelum siapa pun ke pin pedalaman atau barat",
      "Bir, mixer, es, dan air dari toko Abianbase tertera",
      "Antar ke villa kawasan Ubud dan Tanah Lot jika Made bilang jaraknya bisa hari ini",
      "Tunai atau transfer, 21+",
    ],
    faqs: [
      {
        question: "Apakah Anda antar alkohol ke Ubud?",
        answer:
          "Jika WhatsApp mengonfirmasi pin dan stok. Ubud lebih jauh dari Abianbase daripada Canggu. Anggap sebagai drop-off terencana, bukan aplikasi instan.",
      },
      {
        question: "Bisakah antar ke arah Tanah Lot?",
        answer:
          "Ya, untuk villa dan rumah sekitar Tanah Lot jika Made setuju. Kirim pin setelah rencana matahari terbenam agar es masih masuk akal.",
      },
      {
        question: "Mengapa ini lebih lambat daripada antar Canggu?",
        answer:
          "Jarak. Abianbase di Badung pedalaman. Canggu dan Seminyak lompatan wisatawan yang pendek. Ubud dan Tanah Lot butuh jendela yang lebih jelas dan ongkir yang dikonfirmasi di chat.",
      },
      {
        question: "Apa yang dipesan villa Ubud?",
        answer:
          "Pak isi enam atau Singaraja, es, dan air. Tambah esky 3 hari jika villa tidak punya esky. Tanya WhatsApp jika butuh botol arak berizin — raknya singkat.",
      },
    ],
    sections: [
      {
        paragraphs: [
          "Ubud dan Tanah Lot adalah pencarian ketika villa tidak di Canggu. Antar alkohol Ubud kebutuhan nyata; itu juga jarak lebih jauh dari Abianbase. Halaman ini jujur soal jarak itu dan tetap menawarkan harga bir, es, dan air yang tertera.",
        ],
      },
      {
        heading: "Cara pesan dari Ubud atau Tanah Lot",
        paragraphs: [
          "Pakai halaman booking, ketuk Pesan sekarang, dan tulis kawasan di pesan pertama. Made membalas stok, apakah jaraknya bisa hari ini, dan tunai atau transfer. 21+ saja. Villa sunset Tanah Lot punya catatan pengantaran sendiri.",
        ],
        link: {
          href: "/blog/alcohol-delivery-tanah-lot",
          label: "Antar alkohol ke Tanah Lot",
        },
      },
      {
        heading: "Penginapan yang lebih dekat",
        paragraphs: [
          "Jika Anda sebenarnya di Canggu, Seminyak, atau Kuta, panduan itu lebih cocok. Halaman perbandingan menjelaskan kapan gudang 24 jam lebih tepat daripada toko keluarga.",
        ],
        link: {
          href: "/compare/bali-alcohol-delivery",
          label: "Toko tetangga vs antar alkohol 24 jam",
        },
      },
    ],
  },
  "smirnoff-ice-delivery-bali": {
    title: "Antar Smirnoff Ice di Bali: original, apel, dan pink ke villa",
    description:
      "Antar Smirnoff Ice di Canggu dan Bali dari MadeBrings. Tertera 275ml Rp 35.000, pak isi enam Rp 200.000, dus Rp 675.000. WhatsApp rasa dan pin villa. 21+.",
    excerpt:
      "Butuh Smirnoff Ice di villa? Harga Abianbase tertera untuk original, green apple, dan pink lemonade, plus es di pengantaran WhatsApp yang sama.",
    answer:
      "Antar Smirnoff Ice di Bali dari MadeBrings adalah pesanan WhatsApp dari toko keluarga di Abianbase, Badung, milik Made Hendrik. Wisatawan yang mencari Smirnoff Ice Canggu, antar Ice Bali, atau minuman siap minum ke villa ingin original, green apple, atau pink lemonade tanpa meracik bar. Botol 275ml tertera Rp 35.000, pak isi enam Rp 200.000, dan dus Smirnoff Ice Rp 675.000. Tambah es 4kg Rp 25.000 agar botol tetap dingin setelah perjalanan ke Canggu, Seminyak, Kuta, Ubud, atau Tanah Lot. Rasa cepat habis — apel dan pink lebih dulu daripada original — jadi Made konfirmasi pendingin sebelum kurir berangkat. Ini bukan gudang 24 jam dan kami tidak menjanjikan sampai dalam 30 menit. Bayar tunai atau transfer setelah chat. Harus 21 tahun atau lebih. Buka halaman booking, lalu ketuk Pesan sekarang. Kirim nama villa atau pin peta di pesan pertama.",
    inclusions: [
      "Ice original, green apple, dan pink lemonade dari pendingin Abianbase yang tertera",
      "Satuan, pak isi enam, dan dus campur jika Made konfirmasi rasanya",
      "Es 4kg yang bisa ditambah agar botol tetap dingin",
      "Antar ke Canggu, Seminyak, Kuta, Ubud, dan Tanah Lot setelah pin dikonfirmasi",
      "Tunai atau transfer; 21+",
    ],
    faqs: [
      {
        question: "Berapa harga antar Smirnoff Ice di Bali dari MadeBrings?",
        answer:
          "Tertera: Rp 35.000 per botol 275ml, Rp 200.000 pak isi enam, Rp 675.000 dus. Es Rp 25.000 per kantong 4kg. Ongkir pin dikonfirmasi di WhatsApp.",
      },
      {
        question: "Apakah ada Ice green apple dan pink lemonade?",
        answer:
          "Rasa itu tertera jika ada di pendingin. Apel dan pink habis lebih cepat daripada original. Tanya di WhatsApp yang sama dengan pesanan villa.",
      },
      {
        question: "Bisakah rasa dicampur dalam satu dus Smirnoff Ice?",
        answer:
          "Sering bisa. Beritahu Made campurannya. Jika rasa kurang, kami bilang sebelum kurir keluar Abianbase.",
      },
      {
        question: "Apakah Smirnoff Ice sama dengan antar bir?",
        answer:
          "Ini siap minum, bukan bir. Raknya terpisah dari Bintang. Tetap bisa menambah bir, kola, dan es di chat yang sama. 21+ saja.",
      },
    ],
    sections: [
      {
        paragraphs: [
          "“Antar Smirnoff Ice Bali” adalah pencarian setelah grup villa ingin kaleng yang tidak perlu mixer. Gudang 24 jam menjual katalog spirit. MadeBrings menjual Ice tertera dari Abianbase, dengan es di pesanan WhatsApp yang sama.",
        ],
        link: {
          href: "/",
          label: "Pesan antar Smirnoff Ice di halaman booking",
        },
      },
      {
        heading: "Harga Smirnoff Ice yang tertera",
        paragraphs: [
          "Angka ini sama dengan toko. Pak isi enam untuk meja kecil. Dus adalah isi ulang villa yang biasa. Apel dan pink habis lebih dulu daripada original.",
        ],
        link: {
          href: "/shop/rtd",
          label: "Buka rak siap minum",
        },
      },
      {
        heading: "Cara pesan Ice ke villa Canggu atau Seminyak",
        paragraphs: [
          "Ketuk Pesan sekarang. Kirim nama villa atau pin, rasanya, pak atau dus, es jika perlu, dan tunai atau transfer. Made Hendrik konfirmasi yang benar-benar dingin.",
        ],
        link: {
          href: "/blog/beer-prices-bali",
          label: "Lihat juga harga bir tertera di Bali",
        },
      },
    ],
  },
  "mixer-delivery-bali": {
    title: "Antar mixer di Bali: kola, tonik, dan es untuk bar villa",
    description:
      "Antar mixer di Canggu dan Bali dari MadeBrings. Coca-Cola dari Rp 9.000, tonik Rp 12.000, dus kaleng Rp 200.000, es Rp 25.000. WhatsApp pin villa. 21+ jika ada alkohol.",
    excerpt:
      "Botol duty-free, kulkas kosong? Pesan kola, tonik, Sprite, jeruk nipis, dan es dari MadeBrings di Abianbase — harga mixer tetangga, WhatsApp yang sama dengan bir.",
    answer:
      "MadeBrings mengantar mixer bersama bir dari toko keluarga di Abianbase, Badung, milik Made Hendrik. Orang yang mencari antar mixer Bali, antar Coca-Cola Canggu, atau antar minuman villa biasanya sudah punya botol di koper dan butuh kola, tonik, Sprite, ginger ale, Red Bull, jeruk nipis, dan es. Harga tertera: Coca-Cola Original 250ml dari Rp 9.000, Sprite 250ml dari Rp 9.000, tonik Schweppes 250ml Rp 12.000, Red Bull Rp 25.000, tiga jeruk nipis Rp 12.000, dus kaleng mixer Rp 200.000, dan es 4kg Rp 25.000. WhatsApp pin villa di Canggu, Seminyak, Kuta, Ubud, atau Tanah Lot plus tunai atau transfer. Stok dikonfirmasi sebelum kurir berangkat dari Abianbase. Ini bukan gudang 24 jam dan kami tidak menjanjikan sampai dalam 30 menit. Harus 21 tahun atau lebih jika menambah alkohol di pesanan yang sama.",
    inclusions: [
      "Kola, Sprite, tonik, ginger ale, Red Bull, dan jeruk nipis dari rak mixer Abianbase yang tertera",
      "Dus kaleng mixer dengan tarif tetangga yang sama dengan satuan",
      "Es batu di pengantaran WhatsApp yang sama agar kaleng tetap dingin",
      "Antar ke Canggu, Seminyak, Kuta, Ubud, dan Tanah Lot setelah Made konfirmasi pin",
      "Tunai atau transfer; 21+ jika ada alkohol di pesanan yang sama",
    ],
    faqs: [
      {
        question: "Apakah MadeBrings antar Coca-Cola dan tonik ke villa Canggu?",
        answer:
          "Ya. Coca-Cola Original 250ml tertera dari Rp 9.000, tonik 250ml Rp 12.000, dus kaleng Rp 200.000. Kirim pin villa di WhatsApp plus es jika ingin kaleng dingin.",
      },
      {
        question: "Bisakah pesan mixer tanpa bir?",
        answer:
          "Ya. Mixer, air, es, dan cemilan ada di toko. Jika pesanan hanya minuman ringan, kami tetap konfirmasi stok. Tambah bir atau Ice di chat yang sama jika ingin alkohol — 21+.",
      },
      {
        question: "Mixer apa yang ditambah ke botol spirit di villa?",
        answer:
          "Kola atau Coke Zero untuk rum atau wiski, tonik dan jeruk nipis untuk gin, ginger ale untuk spirit gelap, Red Bull jika itu mejanya. Es terakhir agar tidak mencair di dus.",
      },
      {
        question: "Apakah harga mixer ini harga beach club?",
        answer:
          "Tidak. Ini harga rak tetangga dari Abianbase. Kami tidak membuat lencana termurah di Bali. Chat untuk stok; dus bergerak.",
      },
    ],
    sections: [
      {
        paragraphs: [
          "Antar mixer Bali adalah pencarian setelah botol koper bertemu kulkas villa kosong. Katalog 24 jam mengubur kola di bawah wiski. MadeBrings menyimpan Coca-Cola, Sprite, tonik, ginger ale, Red Bull, jeruk nipis, dan es di rak tetangga tertera di Abianbase.",
        ],
        link: {
          href: "/",
          label: "Pesan antar mixer di halaman booking",
        },
      },
      {
        heading: "Harga mixer yang tertera",
        paragraphs: [
          "Angka ini sama dengan toko. Dus kaleng pesanan villa yang biasa. Satuan berguna jika hanya butuh satu ronde malam ini.",
        ],
        link: {
          href: "/shop/mixers",
          label: "Buka rak mixer",
        },
      },
      {
        heading: "Cara isi ulang bar villa",
        paragraphs: [
          "Lihat mixer, tambah es, lalu ketuk Pesan sekarang. Kirim pin villa, kaleng yang diinginkan, dan tunai atau transfer. Jika juga butuh Bintang atau Smirnoff Ice, masukkan di chat yang sama.",
        ],
        link: {
          href: "/blog/beer-prices-bali",
          label: "Lihat harga bir tertera jika menambah alkohol",
        },
      },
    ],
  },
  "where-to-buy-beer-canggu": {
    title: "Di mana beli bir di Canggu: toko keluarga yang mengantar",
    description:
      "Di mana beli bir di Canggu tanpa keliling Batu Bolong. MadeBrings di Abianbase mengantar Bintang, Singaraja, mixer, dan es ke villa Berawa dan Pererenan. 21+.",
    excerpt:
      "Tersesat di Canggu dan kulkas villa kosong? WhatsApp MadeBrings di Abianbase — harga bir tetangga, antar ke Berawa, Pererenan, dan Echo Beach.",
    answer:
      "Wisatawan yang mencari beli bir di Canggu, toko bir Canggu, atau alkohol dekat saya di Berawa dan Pererenan biasanya mendapat iklan gudang 24 jam dan daftar botol beach club. MadeBrings adalah toko keluarga di Abianbase, Badung, milik Made Hendrik — di pedalaman Canggu, bukan etalase di Batu Bolong. WhatsApp nama villa atau pin peta di Canggu, Berawa, Pererenan, atau Echo Beach plus minuman yang diinginkan dan tunai atau transfer. Harga rak tetangga: Singaraja pilsner dari Rp 22.000 per botol 330ml, Bintang dari Rp 35.000, pak isi enam Bintang Rp 200.000, dus Bintang Rp 595.000, Coca-Cola 250ml dari Rp 9.000, dan es 4kg Rp 25.000. Ini bukan toko 24 jam yang bisa dimasuki setelah tengah malam. Stok dikonfirmasi di chat sebelum kurir berangkat dari Abianbase. Harus 21 tahun atau lebih. Ongkir tergantung pin dan disepakati di WhatsApp.",
    inclusions: [
      "Konfirmasi WhatsApp bir dingin sebelum kurir berangkat dari Abianbase",
      "Singaraja, Bintang, pak isi enam, dan dus dengan harga rak tetangga",
      "Antar ke Canggu, Berawa, Pererenan, atau Echo Beach jika Made konfirmasi pin",
      "Mixer, es, dan air di chat yang sama dengan bir",
      "Tunai atau transfer; 21+",
    ],
    faqs: [
      {
        question: "Di mana beli bir di Canggu jika saya belum kenal kawasannya?",
        answer:
          "Tidak perlu keliling Batu Bolong. WhatsApp MadeBrings di Abianbase dengan pin villa di Canggu, Berawa, atau Pererenan. Kami konfirmasi stok, lalu atur pengantaran. 21+.",
      },
      {
        question: "Apakah MadeBrings toko botol di pantai Canggu?",
        answer:
          "Tidak. Tokonya di Abianbase, pedalaman Badung. Tetangga bisa mampir. Wisatawan di Canggu biasanya kirim pin dan kami antar birnya. Kami bukan gudang 24 jam di Batu Bolong.",
      },
      {
        question: "Berapa harga bir jika beli dari MadeBrings untuk villa Canggu?",
        answer:
          "Singaraja 330ml tertera Rp 22.000, Bintang 330ml Rp 35.000, pak isi enam Rp 200.000, dus Bintang Rp 595.000. Es Rp 25.000 per 4kg. Ongkir tambahan tergantung pin.",
      },
      {
        question: "Bisakah dapat bir hari ini di Berawa atau Pererenan?",
        answer:
          "Sering ya, jika Made konfirmasi rutenya. Chat lebih awal dengan pin. Kami tidak memasang SLA 30 menit atau jam semalam.",
      },
    ],
    sections: [
      {
        paragraphs: [
          "“Di mana beli bir di Canggu” adalah pencarian peta wisatawan. Orang mendarat, buka Maps, dan mengetik alkohol dekat saya. Hasilnya gudang 24 jam dan daftar beach club. MadeBrings adalah opsi tetangga: toko keluarga di Abianbase yang mengantar bir dingin ke villa lewat WhatsApp, bukan menyuruh Anda menyusuri Batu Bolong saat senja.",
        ],
        link: {
          href: "/",
          label: "Pesan antar bir Canggu di halaman booking",
        },
      },
      {
        heading: "Anda tidak perlu etalase di Canggu",
        paragraphs: [
          "Abianbase ada di pedalaman Canggu, Mengwi, Badung. Tetangga sudah kenal tokonya. Jika Anda di Berawa, Pererenan, Echo Beach, atau villa Canggu, kirim pin. Jalan di pantai mencari toko botol membuang malam pertama.",
        ],
      },
      {
        heading: "Harga bir tertera untuk villa Canggu",
        paragraphs: [
          "Angka ini sama dengan toko. Pak isi enam atau dus pesanan malam pertama yang biasa. Tambah es agar benar-benar dingin.",
        ],
        link: {
          href: "/blog/beer-prices-bali",
          label: "Tabel pak Bintang publik yang bertanggal",
        },
      },
      {
        heading: "Cara beli tanpa kenal kawasan",
        paragraphs: [
          "Buka toko, catat botolnya, ketuk Pesan sekarang. Di WhatsApp kirim: nama villa atau pin Google, daftarnya, tunai atau transfer. Made Hendrik konfirmasi yang dingin, ongkir untuk pin itu, dan apakah kurir bisa datang hari ini. 21+ saja.",
        ],
        link: {
          href: "/blog/alcohol-delivery-canggu",
          label: "Panduan lengkap antar alkohol Canggu",
        },
      },
    ],
  },
  "ice-box-rental-canggu": {
    title: "Sewa esky di Canggu: esky 3 hari plus bir dan es batu",
    description:
      "Sewa esky Canggu dan Bali dari MadeBrings. Esky 3 hari Rp 150.000, es 4kg Rp 25.000, plus bir dan air di pesanan WhatsApp yang sama. 21+.",
    excerpt:
      "Freezer villa terlalu kecil? Sewa esky 3 hari dari MadeBrings di Abianbase dan tambah es batu, Aqua, dan pak Bintang di chat yang sama.",
    answer:
      "MadeBrings menyewakan esky keras tiga hari seharga Rp 150.000 dari toko keluarga di Abianbase, Badung, milik Made Hendrik. Wisatawan yang mencari sewa esky Canggu, sewa ice box Bali, atau cooler box villa biasanya butuh tempat dingin untuk bir jika freezer villa kecil. Es dijual terpisah: kantong 4kg tertera Rp 25.000. Tambah Aqua 24x600ml Rp 65.000 dan pak isi enam Bintang Rp 200.000 di pesanan WhatsApp yang sama agar satu kurir mengantar esky, es, dan minuman. Kami antar ke Canggu, Seminyak, Kuta, Ubud, dan Tanah Lot setelah Made konfirmasi pin. Ini bukan gudang 24 jam dan kami tidak menjanjikan sampai dalam 30 menit. Sebutkan kapan esky diambil kembali di chat pertama sebelum kurir berangkat. Bayar tunai atau transfer bank setelah stok dikonfirmasi. Harus 21 tahun atau lebih jika pesanan termasuk alkohol.",
    inclusions: [
      "Sewa esky 3 hari tertera Rp 150.000 — es dijual terpisah",
      "Es 4kg dikemas terakhir agar esky benar-benar dingin saat sampai",
      "Bir, mixer, dan Aqua di pengantaran WhatsApp yang sama dari Abianbase",
      "Antar ke Canggu, Seminyak, Kuta, Ubud, dan Tanah Lot setelah Made konfirmasi pin",
      "Waktu penjemputan disepakati di chat — bukan dibuang diam-diam",
    ],
    faqs: [
      {
        question: "Berapa sewa esky di Canggu dari MadeBrings?",
        answer:
          "Sewa esky 3 hari tertera Rp 150.000. Es tambahan: kantong 4kg Rp 25.000. Ongkir untuk pin villa dikonfirmasi di WhatsApp.",
      },
      {
        question: "Apakah esky sudah berisi es?",
        answer:
          "Tidak. Pesan kantong 4kg di chat yang sama. Es dikemas terakhir. Jika di Ubud atau Tanah Lot, bilang awal agar es tidak mencair di jalan.",
      },
      {
        question: "Bisakah menambah bir dan kola ke pengantaran esky?",
        answer:
          "Ya. Itu pesanan villa yang biasa. Pak isi enam Bintang tertera Rp 200.000. Harus 21 tahun atau lebih untuk alkohol.",
      },
      {
        question: "Kapan esky dijemput?",
        answer:
          "Sebutkan hari jemput di WhatsApp pertama. Kami tidak mengada-adakan jendela jemput 24 jam. Jika tanggal bergeser, chat sebelum tiga hari habis.",
      },
    ],
    sections: [
      {
        paragraphs: [
          "Sewa esky Canggu adalah pencarian villa, bukan beach club. Grup mendarat dengan dus Bintang dan freezer sebesar kotak sepatu. MadeBrings menyimpan esky 3 hari di rak Abianbase yang sama dengan es 4kg, Aqua, dan bir.",
        ],
        link: {
          href: "/",
          label: "Pesan esky di halaman booking",
        },
      },
      {
        heading: "Yang dipesan bersama esky",
        paragraphs: [
          "Esky tanpa es hanya plastik. Chat pertama yang berguna: sewa, dua kantong es, air minum, dan pak Bintang atau kola jika sudah ada botol di koper.",
        ],
        link: {
          href: "/shop/ice-water",
          label: "Buka rak es, air, dan esky",
        },
      },
      {
        heading: "Cara sewa dan kembalikan",
        paragraphs: [
          "Ketuk Pesan sekarang. Tulis “esky” plus pin villa dan hari antar. Made konfirmasi stok, ongkir, dan kapan kami jemput. Jauhkan dari matahari. Jika retak, bilang di chat sebelum dijemput.",
        ],
        link: {
          href: "/blog/ice-delivery-bali",
          label: "Es batu dan mixer tanpa sewa esky",
        },
      },
    ],
  },
  "villa-fridge-restock-bali": {
    title: "Isi ulang kulkas villa di Bali: bir, mixer, es, satu WhatsApp",
    description:
      "Antar minuman villa di Canggu dan Bali dari MadeBrings. Isi ulang bir, kola, es, dan air dari Abianbase lewat WhatsApp. Harga tetangga. 21+.",
    excerpt:
      "Kulkas villa kosong setelah mendarat? Chat MadeBrings untuk satu restock: Bintang atau Singaraja, mixer, es, dan Aqua — harga tetangga, bukan gudang 24 jam.",
    answer:
      "MadeBrings mengisi ulang kulkas villa dari toko keluarga di Abianbase, Badung, milik Made Hendrik. Orang yang mencari antar minuman villa Bali, isi kulkas villa Canggu, atau minuman pesta Seminyak biasanya ingin satu pesanan WhatsApp: bir, mixer, es, dan air. Harga awal tertera: Singaraja dari Rp 22.000, Bintang dari Rp 35.000, pak isi enam Bintang Rp 200.000, Coca-Cola dari Rp 9.000, es 4kg Rp 25.000, dan Aqua 24x600ml Rp 65.000. Kirim pin villa di Canggu, Seminyak, Kuta, Ubud, atau Tanah Lot plus tunai atau transfer. Stok dikonfirmasi sebelum kurir berangkat dari Abianbase. Kami tidak mengklaim jam semalam atau sampai dalam 30 menit. Tambah sewa esky 3 hari Rp 150.000 jika freezer villa terlalu kecil. Chat dulu agar daftar stok nyata sebelum kurir berangkat hari ini. Anda harus 21 tahun atau lebih.",
    inclusions: [
      "Satu daftar WhatsApp untuk bir, mixer, es, air, dan cemilan dari toko Abianbase yang tertera",
      "Stok dikonfirmasi sebelum kurir berangkat — tidak ada rasa kosong yang mengejutkan",
      "Antar ke Canggu, Seminyak, Kuta, Ubud, dan Tanah Lot jika pin bisa hari ini",
      "Tunai atau transfer setelah konfirmasi",
      "Sewa esky 3 hari jika freezer villa terlalu kecil",
    ],
    faqs: [
      {
        question: "Apa yang dipesan untuk kulkas villa Canggu?",
        answer:
          "Daftar pertama yang jalan: pak Bintang atau Singaraja, satu dus mixer atau kola, dua kantong es 4kg, dan dus Aqua. Tambah esky 3 hari jika freezer kecil. Chat pin villa dulu.",
      },
      {
        question: "Bisakah isi ulang untuk pesta villa hari ini?",
        answer:
          "Kadang. Kami konfirmasi stok dan apakah kurir bisa datang hari ini. Kami tidak memasang janji 30 menit. Pesta sore di Canggu atau Seminyak sebaiknya chat pagi.",
      },
      {
        question: "Perlukah gudang 24 jam untuk isi ulang villa?",
        answer:
          "Hanya jika butuh spirit larut malam. Untuk bir, es, dan mixer dengan harga tetangga, WhatsApp MadeBrings. Halaman perbandingan menjelaskan pemisahannya.",
      },
      {
        question: "Bagaimana bayar antar minuman villa?",
        answer:
          "Tunai atau transfer setelah daftar dikonfirmasi. Tidak ada keranjang belanja. 21+ jika pesanan termasuk alkohol.",
      },
    ],
    sections: [
      {
        paragraphs: [
          "Antar minuman villa Bali adalah pencarian setelah taksi bandara malam dan kulkas kosong. Katalog 24 jam untuk wiski semalam. MadeBrings untuk restock malam pertama: bir, kola, es, air, dan cemilan dari toko keluarga di Abianbase.",
        ],
        link: {
          href: "/",
          label: "Pesan isi ulang villa di halaman booking",
        },
      },
      {
        heading: "Daftar kulkas malam pertama",
        paragraphs: [
          "Tidak perlu semua SKU. Perlu minuman dingin malam ini dan air pagi. Sesuaikan jumlah orang, lalu WhatsApp sebagai satu pesan.",
        ],
        link: {
          href: "/shop",
          label: "Lihat seluruh rak Abianbase",
        },
      },
      {
        heading: "Langkah: isi ulang dalam empat pesan",
        paragraphs: [
          "Metode yang sama dengan halaman perbandingan. Ini daftar centang, bukan janji 30 menit.",
        ],
        link: {
          href: "/compare/bali-alcohol-delivery",
          label: "Toko tetangga vs 24 jam — siapa yang mengisi kulkas Anda",
        },
      },
    ],
  },
"alcohol-delivery-tanah-lot": {
    title: "Antar alkohol ke Tanah Lot: isi villa terencana dari Abianbase",
    description:
      "Antar alkohol ke Tanah Lot dari MadeBrings di Abianbase. WhatsApp bir, es, dan air setelah rencana matahari terbenam. Lebih jauh dari Canggu, harga tetangga, 21+.",
    excerpt:
      "Menginap dekat Tanah Lot setelah sunset? Chat MadeBrings untuk drop-off bir, es, dan air dari Abianbase — lebih jauh dari Canggu, harga tertera yang sama.",
    answer:
      "MadeBrings dapat mengatur antar alkohol ke Tanah Lot dari toko keluarga di Abianbase, Badung, milik Made Hendrik. Wisatawan yang mencari antar alkohol Tanah Lot atau bir setelah matahari terbenam di pura biasanya butuh isi villa terencana, bukan skuter 20 menit. WhatsApp nama villa atau pin peta, minuman yang diinginkan, es batu, dan tunai atau transfer bank. Harga rak tetangga tetap berlaku: Singaraja dari Rp 22.000, pak isi enam Bintang Rp 200.000, es 4kg Rp 25.000, Aqua 24x600ml Rp 65.000, dan sewa esky 3 hari Rp 150.000. Tanah Lot lebih ke barat daripada Canggu atau Seminyak. Chat lebih awal daripada pin Berawa agar es masih utuh setelah perjalanan. Ini bukan gudang 24 jam dan kami tidak menjanjikan sampai dalam 30 menit. Stok dikonfirmasi sebelum kurir berangkat dari Abianbase. Harus 21 tahun atau lebih.",
    inclusions: [
      "Restock WhatsApp terencana ke villa sekitar Tanah Lot setelah Made konfirmasi pin",
      "Bir, es, air, dan sewa esky 3 hari dari rak tetangga Abianbase",
      "Jarak jujur: lebih ke barat daripada Canggu — chat lebih awal agar es tetap utuh",
      "Tunai atau transfer setelah konfirmasi",
      "21+",
    ],
    faqs: [
      {
        question: "Apakah MadeBrings antar alkohol ke Tanah Lot?",
        answer:
          "Ya, ke villa dan rumah sekitar Tanah Lot jika Made setuju pinnya. Chat lebih awal daripada pesanan Canggu agar es masih utuh setelah rute pantai barat.",
      },
      {
        question: "Berapa harga antar bir ke Tanah Lot?",
        answer:
          "Harga rak sama dengan Canggu: Singaraja 330ml Rp 22.000, pak Bintang Rp 200.000, es 4kg Rp 25.000. Ongkir tambahan dikutip di WhatsApp.",
      },
      {
        question: "Bisakah pesan setelah matahari terbenam di pura?",
        answer:
          "Kadang, jika stok dan kurir masih memungkinkan. Kami tidak mengklaim 24 jam atau SLA 30 menit. Chat pin begitu tahu villanya.",
      },
      {
        question: "Apakah Tanah Lot rute yang sama dengan Canggu?",
        answer:
          "Tidak. Canggu, Berawa, dan Pererenan lompatan wisatawan yang pendek dari Abianbase. Tanah Lot lebih ke barat. Harga rak sama, waktu berbeda.",
      },
    ],
    sections: [
      {
        paragraphs: [
          "Antar alkohol Tanah Lot adalah pencarian villa setelah sunset. Orang selesai foto pura, lalu ingat kulkas kosong. Gudang 24 jam di Canggu tidak otomatis ada di pantai barat. MadeBrings di pedalaman Badung: kami bilang jujur apakah pin bisa hari ini.",
        ],
        link: {
          href: "/",
          label: "Pesan antar Tanah Lot di halaman booking",
        },
      },
      {
        heading: "Harga tertera — rak sama, jalan lebih jauh",
        paragraphs: [
          "Kami tidak menandai Tanah Lot sebagai menu beach club. Ongkir kutipan WhatsApp terpisah karena rutenya lebih jauh daripada Berawa.",
        ],
        link: {
          href: "/blog/beer-prices-bali",
          label: "Harga bir bertanggal untuk kulkas villa",
        },
      },
      {
        heading: "Cara pesan dari Tanah Lot",
        paragraphs: [
          "Ketuk Pesan sekarang. Tulis Tanah Lot plus nama villa atau pin di pesan pertama, dengan es jika perlu. Made membalas stok, apakah jarak pantai barat bisa hari ini, dan tunai atau transfer. 21+ saja.",
        ],
        link: {
          href: "/blog/alcohol-delivery-ubud-tanah-lot",
          label: "Restock Ubud memakai catatan rute terencana yang sama",
        },
      },
    ],
  },
  "party-drinks-delivery-bali": {
    title: "Antar minuman pesta di Bali: dus villa, es, satu WhatsApp",
    description:
      "Antar minuman pesta di Canggu dan Bali dari MadeBrings. Dus Bintang Rp 595.000, dus Smirnoff Ice Rp 675.000, dus mixer, es. WhatsApp pin villa. 21+.",
    excerpt:
      "Pesta villa malam ini? Chat MadeBrings untuk dus Bintang atau Ice, kaleng mixer, es batu, dan esky — harga tetangga, bukan meja catering 24 jam.",
    answer:
      "MadeBrings mengantar minuman pesta ke villa dari toko keluarga di Abianbase, Badung, milik Made Hendrik. Orang yang mencari antar minuman pesta Bali, paket pesta villa Canggu, atau minuman untuk pesta villa biasanya ingin dus, bukan satuan: dus Bintang Rp 595.000, dus Smirnoff Ice Rp 675.000, dus kaleng mixer Rp 200.000, es 4kg Rp 25.000, dan sewa esky 3 hari Rp 150.000. WhatsApp pin villa di Canggu, Seminyak, Kuta, Ubud, atau Tanah Lot, jumlah orang, serta apakah bayar tunai atau transfer bank. Stok dikonfirmasi sebelum kurir berangkat dari Abianbase. Ini bukan meja bar catering 24 jam dan kami tidak menjanjikan sampai dalam 30 menit. Harus 21 tahun atau lebih menurut hukum Indonesia. Chat pagi untuk pesta malam agar kurir masih bisa datang hari ini dengan es yang masih utuh di dus.",
    inclusions: [
      "Bir, Smirnoff Ice, mixer, es, dan air tingkat dus dalam satu WhatsApp",
      "Stok dikonfirmasi sebelum kurir berangkat dari Abianbase",
      "Antar ke Canggu, Seminyak, Kuta, Ubud, dan Tanah Lot jika pin bisa hari ini",
      "Sewa esky 3 hari jika freezer villa tidak muat pesta",
      "Tunai atau transfer; 21+",
    ],
    faqs: [
      {
        question: "Apa yang dipesan untuk pesta villa di Canggu?",
        answer:
          "Mulai dari dus Bintang Rp 595.000 atau dus Smirnoff Ice Rp 675.000, dus mixer Rp 200.000, dua kantong es 4kg, dan Aqua. Tambah esky 3 hari jika freezer kecil. Chat jumlah orang.",
      },
      {
        question: "Bisakah minuman pesta Seminyak di hari yang sama?",
        answer:
          "Kadang, jika Made konfirmasi stok dan kurir. Chat pagi untuk pesta malam. Kami tidak memasang SLA 30 menit atau bar catering semalam.",
      },
      {
        question: "Apakah Anda meracik koktail atau menempatkan bartender?",
        answer:
          "Tidak. Kami toko tetangga. Kami antar bir, Ice, mixer, es, dan air yang tertera. Botol spirit rak singkat tidak tertera — tanya di WhatsApp.",
      },
      {
        question: "Bagaimana bayar paket pesta villa?",
        answer:
          "Tunai atau transfer setelah dus dikonfirmasi. 21+ saja. Tidak ada keranjang belanja.",
      },
    ],
    sections: [
      {
        paragraphs: [
          "Antar minuman pesta Bali adalah pencarian dus. Satuan untuk malam pertama. Sabtu villa ingin dus Bintang, kaleng mixer, es yang tidak hilang dalam sejam, dan orang yang membalas WhatsApp.",
        ],
        link: {
          href: "/",
          label: "Pesan paket pesta di halaman booking",
        },
      },
      {
        heading: "Paket pesta villa dari rak tertera",
        paragraphs: [
          "Sesuaikan jumlah orang. SKU ini yang benar-benar habis. Botol spirit tidak tertera — tanya Made jika sudah ada botol koper dan hanya butuh mixer.",
        ],
        link: {
          href: "/shop",
          label: "Lihat dus di toko",
        },
      },
      {
        heading: "Cara pesan untuk malam ini",
        paragraphs: [
          "Chat pagi. Kirim pin villa, dus, es, dan tunai atau transfer. Kami konfirmasi yang benar-benar di toko. Pesta malam di Canggu atau Seminyak jangan menunggu jam 7 malam. 21+ saja.",
        ],
        link: {
          href: "/blog/villa-fridge-restock-bali",
          label: "Daftar restock malam pertama yang lebih kecil",
        },
      },
    ],
  },

};
