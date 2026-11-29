
/**
 * KONFIGURASI TERPUSAT - TITIP JUAL IZAH
 * 
 * Semua data penting (nomor WhatsApp, sistem layanan, alur daftar,
 * syarat & ketentuan, FAQ, dan media sosial) dikelola dari satu file ini.
 */

export interface ServiceSystem {
  id: 'terima-beres' | 'titip-biasa';
  nama: string;
  badge: string;
  isPopular?: boolean;
  tagline: string;
  keunggulan: string;
  cocokUntuk: string;
  biaya: string;
  biayaDetail: string;
  checklistTitle: string;
  checklist: string[];
  mediaPromosi: string;
  catatanPenitip: string;
  buttonText: string;
  waMessage: string;
}

export interface ComparisonRow {
  fitur: string;
  terimaBeres: string;
  titipBiasa: string;
}

export interface StepItem {
  number: string;
  title: string;
  desc: string;
}

export interface TermItem {
  systemTitle: string;
  systemSubtitle: string;
  terms: string[];
  closingNote: string;
}

export interface CategoryItem {
  slug: string;
  nama: string;
  foto: string;
  alt: string;
  sub: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  priceSold: string;
  durationSold: string;
  condition: string;
  imagePath: string;
  alt: string;
  caption: string;
  isPlaceholder: boolean;
}

export interface TestimonialItem {
  id: string;
  category: 'buyer' | 'seller';
  senderName: string;
  itemSold: string;
  message: string;
  date: string;
  imagePath: string;
  alt: string;
  isPlaceholder: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ClosingSectionConfig {
  greetingBubble: string;
  title: string;
  description: string;
  buttonText: string;
  photoAlt: string;
}

export const siteConfig = {
  // ==========================================
  // 1. BRAND & IDENTITAS
  // ==========================================
  brandName: 'Titip Jual Izah',
  ownerName: 'Kak Izah',
  tagline: 'Lemari Penuh Jadi Uang? Biar Izah yang Urus Sampai Laku!',
  description: 'Jasa titip jual baju & fashion preloved wanita terpercaya oleh Kak Izah. Tersedia Sistem Terima Beres dan Titip Jual Biasa.',
  siteUrl: 'https://titipjualizah.vercel.app',

  // ==========================================
  // 2. KONTAK & WHATSAPP RESMI
  // ==========================================
  whatsappNumber: '6282139956462',
  whatsappDisplay: '+62 821-3995-6462',
  defaultWaMessage: 'Halo Kak Izah, saya mau titip jual barang',
  terimaBeresWaMessage: 'Halo Kak Izah, saya tertarik sistem Terima Beres',
  titipBiasaWaMessage: 'Halo Kak Izah, saya tertarik sistem Titip Jual Biasa',
  paymentNote: 'Metode pembayaran: transfer bank, e-wallet, dan QRIS (info lengkap lewat chat WhatsApp)',
  
  // ==========================================
  // 3. MEDIA SOSIAL RESMI
  // ==========================================
  socialHandle: '@titipjual_izah',
  instagramHandle: '@titipjual_izah',
  instagramUrl: 'https://instagram.com/titipjual_izah',
  tiktokHandle: '@titipjual.izah',
  tiktokUrl: 'https://tiktok.com/@titipjual.izah',
  tiktok2Handle: '@titipjualizah2',
  tiktok2Url: 'https://tiktok.com/@titipjualizah2',
  threadsHandle: '@titipjual_izah',
  threadsUrl: 'https://threads.net/@titipjual_izah',

  // ==========================================
  // 3B. BAGIAN PENUTUP PERSONAL (FOTO IZAH + WA)
  // ==========================================
  closingSection: {
    greetingBubble: 'Halo, aku Izah!',
    title: 'Yuk ngobrol dulu, barangnya biar aku yang urus.',
    description: 'Punya baju atau koleksi fashion yang menumpuk di lemari? Kirimkan saja fotonya lewat WhatsApp, santai tanya-tanya dulu tanpa komitmen.',
    buttonText: 'Chat Izah di WhatsApp',
    photoAlt: 'Izah, pemilik Titip Jual Izah',
  } as ClosingSectionConfig,

  // ==========================================
  // 4. DUA SISTEM LAYANAN (PILIH SISTEMMU)
  // ==========================================
  serviceSystems: [
    {
      id: 'terima-beres',
      nama: 'Sistem Terima Beres',
      badge: 'Paling Praktis',
      isPopular: true,
      tagline: 'Kirim barang ke admin, kamu tinggal santai menunggu laporan penjualan.',
      keunggulan: 'Praktis, hemat waktu, tanpa repot teknis penjualan sama sekali.',
      cocokUntuk: 'Cocok untuk penitip yang sibuk atau ingin layanan menyeluruh.',
      biaya: 'Rp9.000 / baju',
      biayaDetail: 'DP Rp5.000/baju di awal setelah paket diterima admin, sisa Rp4.000/baju saat barang sudah ada yang checkout.',
      checklistTitle: 'Yang Kak Izah kerjakan:',
      checklist: [
        'Foto aesthetic produk yang memikat pembeli',
        'Ukur lengkap pakaian (LD, PJ, dan detail bahan)',
        'Posting di 4 media sosial secara konsisten',
        'Packing rapi + diberi parfum biar wangi & premium',
        'Kirim langsung paket ke kantor ekspedisi',
      ],
      mediaPromosi: 'Grup WA + Story WA (900–1.000 penonton & anggota aktif), Instagram Feed & Story, 2 Akun TikTok (@titipjual.izah & @titipjualizah2), serta Threads.',
      catatanPenitip: 'Penitip cukup kirim barang ke alamat admin (ongkir ditanggung penitip) lalu tunggu laporan cuan!',
      buttonText: 'Daftar Terima Beres',
      waMessage: 'Halo Kak Izah, saya tertarik sistem Terima Beres',
    },
    {
      id: 'titip-biasa',
      nama: 'Sistem Titip Jual Biasa',
      badge: 'Lebih Ekonomis',
      isPopular: false,
      tagline: 'Barang tetap di rumahmu. Admin bantu postingkan promosi ke ribuan calon pembeli.',
      keunggulan: 'Biaya jasa sangat ekonomis, barang tidak perlu dikirim ke admin.',
      cocokUntuk: 'Cocok untuk penitip yang punya waktu luang dan ingin hemat biaya jasa.',
      biaya: 'Mulai Rp5.000 / foto',
      biayaDetail: 'Paket Hemat Rp25.000 untuk 10 foto (hanya Rp2.500/foto) atau Satuan Rp5.000/foto. Dihitung PER FOTO (kolase 4–6 baju dalam 1 frame tetap dihitung 1 foto!).',
      checklistTitle: 'Benefit tiap foto yang diposting:',
      checklist: [
        '1x Posting Instagram Feed + Story (@titipjual_izah)',
        '1x Posting Threads (@titipjual_izah)',
        'Posting di 2 Akun TikTok (@titipjual.izah & @titipjualizah2)',
        '1x Share ke Grup WhatsApp 200+ member aktif',
      ],
      mediaPromosi: 'Instagram, 2 Akun TikTok (@titipjual.izah & @titipjualizah2), Threads, dan Grup WhatsApp 200+ anggota aktif.',
      catatanPenitip: 'Penitip yang foto, ukur, packing, dan kirim sendiri ke pembeli. Customer akan langsung chat ke WhatsApp kamu.',
      buttonText: 'Daftar Titip Jual Biasa',
      waMessage: 'Halo Kak Izah, saya tertarik sistem Titip Jual Biasa',
    },
  ] as ServiceSystem[],

  // ==========================================
  // 4B. TABEL PERBANDINGAN SINGKAT SISTEM
  // ==========================================
  comparisonRows: [
    {
      fitur: 'Pengambilan & Edit Foto',
      terimaBeres: 'Admin yang foto (aesthetic & rapi)',
      titipBiasa: 'Penitip foto sendiri dari rumah',
    },
    {
      fitur: 'Pengukuran Baju (LD / PJ)',
      terimaBeres: 'Admin ukur lengkap & detail',
      titipBiasa: 'Penitip ukur mandiri',
    },
    {
      fitur: 'Keberadaan Barang Fisik',
      terimaBeres: 'Dikirim ke alamat admin (ongkir dari penitip)',
      titipBiasa: 'Barang tetap disimpan di rumah penitip',
    },
    {
      fitur: 'Packing & Kirim ke Pembeli',
      terimaBeres: 'Admin packing rapi + disemprot parfum wangi',
      titipBiasa: 'Penitip packing dan kirim mandiri',
    },
    {
      fitur: 'Komunikasi Calon Pembeli',
      terimaBeres: 'Ditangani penuh oleh admin sampai deal',
      titipBiasa: 'Customer langsung chat ke WhatsApp penitip',
    },
    {
      fitur: 'Biaya Jasa',
      terimaBeres: 'Rp9.000 / baju (DP Rp5.000 + Pelunasan Rp4.000)',
      titipBiasa: 'Rp5.000 / foto (Paket Hemat 10 foto Rp25.000)',
    },
    {
      fitur: 'Media Jangkauan Promosi',
      terimaBeres: '4 Sosmed (Instagram, 2 Akun TikTok, Threads) + Story/Grup WA (900–1.000 viewers & members)',
      titipBiasa: '4 Sosmed (Instagram, 2 Akun TikTok, Threads) + Grup WA (200+ members aktif)',
    },
  ] as ComparisonRow[],

  // ==========================================
  // 5. ALUR DAFTAR (TITIP JUAL BIASA)
  // ==========================================
  registrationSteps: [
    {
      number: '01',
      title: 'Transfer Biaya Sesuai Foto',
      desc: 'Pilih paket satuan atau paket hemat, lalu transfer biaya jasa dan kirimkan bukti transfer ke WhatsApp Kak Izah.',
    },
    {
      number: '02',
      title: 'Isi Format Data & Kirim Foto',
      desc: 'Isi format data penitip serta kirimkan foto-foto baju yang ingin diposting (bisa foto satuan atau kolase 4–6 baju per frame).',
    },
    {
      number: '03',
      title: 'Quality Control (QC) Admin',
      desc: 'Admin akan mengecek kelayakan foto, kelengkapan caption, dan memastikan baju memenuhi kriteria (maksimal 1x24 jam).',
    },
    {
      number: '04',
      title: 'Lolos QC & Siap Tayang',
      desc: 'Foto yang lolos langsung dijadwalkan posting di Instagram, 2 Akun TikTok, Threads, dan Grup WhatsApp. Tunggu chat dari pembeli!',
    },
  ] as StepItem[],

  captionFormatRule: 'Tiap foto wajib dilengkapi caption rapi: detail bahan, LD (Lebar Dada), PJ (Panjang Baju), harga jual, dan kondisi/minus secara jujur tanpa typo harga agar tidak membingungkan pembeli.',

  // ==========================================
  // 6. SYARAT & KETENTUAN (REVISI 7)
  // ==========================================
  termsAndConditions: [
    {
      systemTitle: 'Syarat & Ketentuan Sistem Terima Beres',
      systemSubtitle: 'Wajib dibaca sebelum mengirimkan paket baju ke alamat admin Kak Izah.',
      terms: [
        'Wajib follow akun TikTok (@titipjual.izah & @titipjualizah2) dan Instagram @titipjual_izah sebelum mendaftar.',
        'Sebelum kirim barang, wajib kirim foto satu per satu via WhatsApp untuk dicek model oleh admin (ada beberapa kriteria model yang tidak diterima).',
        'Pakaian wajib dalam kondisi bersih, sudah dicuci, dan tidak berdebu.',
        'Layak pakai dan layak jual. Minus minor (noda samar, sedikit transfer warna) masih bisa diterima. Kerusakan mayor (bolong, noda besar, luntur parah) tidak bisa diproses.',
        'Status barang branded (tas, jam tangan, dll): status barang (original atau non-original) wajib dijelaskan jujur di caption. Dilarang menyebut barang non-original sebagai original. Detail dan kualitas dibahas lewat WhatsApp sebelum diterima.',
        'Skincare & makeup: diterima walau segel/plastik sudah dibuka atau tanpa box, selama belum kedaluwarsa dan sisa isi dijelaskan jujur di caption. Tanggal kedaluwarsa / nomor batch wajib terlihat di foto. [KONFIRMASI IZAH: apakah produk sangat personal seperti lipstik/maskara bekas pakai diterima atau tidak].',
        'Jumlah barang: minimal 10 pcs, maksimal 30 pcs per sekali pengiriman.',
        'Ongkos kirim paket ke alamat admin ditanggung oleh penitip.',
        'Biaya jasa Rp9.000/pcs: DP Rp5.000/pcs dibayar setelah paket diterima admin, dan sisa Rp4.000/pcs dilunasi saat ada barang yang terjual.',
        'Harga jual ditentukan oleh penitip sendiri atau bisa mengikuti rekomendasi realistis dari admin.',
      ],
      closingNote: 'Dengan menitipkan barang ke sistem Terima Beres, penitip dianggap telah membaca dan menyetujui seluruh ketentuan di atas.',
    },
    {
      systemTitle: 'Syarat & Ketentuan Sistem Titip Jual Biasa',
      systemSubtitle: 'Wajib dipahami oleh penitip yang memilih memegang barang sendiri.',
      terms: [
        'Wajib follow akun TikTok (@titipjual.izah & @titipjualizah2) dan Instagram @titipjual_izah sebelum mendaftar.',
        'Foto wajib lengkap dengan caption detail (bahan, LD, PJ, harga, kondisi, serta minus secara jujur).',
        'Status barang (original / non-original) wajib dijelaskan jujur di caption. Dilarang menyebut barang non-original sebagai original.',
        'Barang harus layak pakai dan layak jual (tanpa sobek, bolong, atau luntur parah). Jika terbukti menipu customer, penitip langsung di-blacklist permanen.',
        'Posting foto dilakukan setelah: lunas pembayaran biaya jasa, mengisi format data lengkap, dan foto dinyatakan lolos QC admin.',
        'Biaya dihitung per foto mulai Rp5.000/foto (foto kolase 4–6 baju dalam 1 frame tetap dihitung sebagai 1 foto).',
      ],
      closingNote: 'Catatan penting: Admin tidak bertanggung jawab atas transaksi pembayaran dan pengiriman antara penitip dan customer; tugas admin hanya di bagian promosi. Penitip wajib fast respon saat ada pembeli yang menghubungi.',
    },
  ] as TermItem[],

  // ==========================================
  // 7. DAFTAR 7 KATEGORI BARANG YANG DITERIMA
  // ==========================================
  categories: [
    {
      slug: 'baju',
      nama: 'Baju',
      foto: 'baju.webp',
      alt: 'Kategori baju wanita preloved berkualitas di Titip Jual Izah',
      sub: 'Dress, blazer, tunik, kemeja, blouse, knitwear',
    },
    {
      slug: 'celana',
      nama: 'Celana',
      foto: 'celana.webp',
      alt: 'Kategori celana wanita di Titip Jual Izah',
      sub: 'Celana bahan, kulot, denim/jeans, rok panjang',
    },
    {
      slug: 'tas',
      nama: 'Tas',
      foto: 'tas.webp',
      alt: 'Kategori tas wanita preloved di Titip Jual Izah',
      sub: 'Handbag, shoulder bag, tote bag, sling bag, dompet',
    },
    {
      slug: 'jam-tangan',
      nama: 'Jam tangan',
      foto: 'jam-tangan.webp',
      alt: 'Kategori jam tangan wanita di Titip Jual Izah',
      sub: 'Jam tangan wanita (status original / non-ori jujur)',
    },
    {
      slug: 'sepatu-sandal',
      nama: 'Sepatu & sandal',
      foto: 'sepatu-sandal.webp',
      alt: 'Kategori sepatu dan sandal wanita di Titip Jual Izah',
      sub: 'Pointed heels, flat shoes, sneakers cewek, mules',
    },
    {
      slug: 'hijab',
      nama: 'Hijab',
      foto: 'hijab.webp',
      alt: 'Kategori hijab dan scarf wanita di Titip Jual Izah',
      sub: 'Pashmina silk, scarf motif, square hijab premium',
    },
    {
      slug: 'skincare-makeup',
      nama: 'Skincare & makeup',
      foto: 'skincare-makeup.webp',
      alt: 'Kategori skincare dan makeup di Titip Jual Izah',
      sub: 'Diterima baru / sisa isi jujur & ber-expired jelas',
    },
  ] as CategoryItem[],

  // ==========================================
  // 8. CONTOH BARANG TERJUAL (GALERI)
  // ==========================================
  soldGallery: [
    {
      id: 'barang-1',
      title: 'Coach Sierra Satchel Crossbody',
      category: 'Tas',
      priceSold: 'Rp 1.450.000',
      durationSold: 'Terjual dalam 2 hari',
      condition: 'Kondisi 95% mulus lengkap dustbag',
      imagePath: 'barang-1.svg',
      alt: 'Foto tas Coach preloved cokelat terawat',
      caption: 'Titipan Kak N dari Jakarta Selatan',
      isPlaceholder: false,
    },
    {
      id: 'barang-2',
      title: 'Zara Oversized Structured Blazer',
      category: 'Baju',
      priceSold: 'Rp 480.000',
      durationSold: 'Terjual dalam 24 jam',
      condition: 'Size S, Like New (1x pakai)',
      imagePath: 'barang-2.svg',
      alt: 'Foto blazer Zara warna beige kondisi prima',
      caption: 'Titipan Kak R dari Bandung',
      isPlaceholder: false,
    },
    {
      id: 'barang-3',
      title: 'Charles & Keith Pointed Pumps',
      category: 'Sepatu & sandal',
      priceSold: 'Rp 390.000',
      durationSold: 'Terjual dalam 3 hari',
      condition: 'Size 38, lengkap kotak original',
      imagePath: 'barang-3.svg',
      alt: 'Foto sepatu Charles and Keith heels hitam',
      caption: 'Titipan Kak D dari Surabaya',
      isPlaceholder: false,
    },
    {
      id: 'barang-4',
      title: 'Miss Dior Blooming Bouquet 100ml',
      category: 'Skincare & makeup',
      priceSold: 'Rp 1.850.000',
      durationSold: 'Terjual dalam 4 hari',
      condition: 'Baru 100% masih segel plastik resmi',
      imagePath: 'barang-4.svg',
      alt: 'Foto parfum Dior baru bersegel',
      caption: 'Titipan Kak M dari Tangerang',
      isPlaceholder: false,
    },
    {
      id: 'barang-5',
      title: 'Gentle Woman Canvas Tote Bag',
      category: 'Tas',
      priceSold: 'Rp 260.000',
      durationSold: 'Terjual dalam 1 hari',
      condition: 'Original Bangkok, mulus bersih',
      imagePath: 'barang-5.svg',
      alt: 'Foto tas Gentle Woman canvas tote',
      caption: 'Titipan Kak A dari Bekasi',
      isPlaceholder: false,
    },
    {
      id: 'barang-6',
      title: 'Nnorth Star Gold Mesh Watch',
      category: 'Jam tangan',
      priceSold: 'Rp 450.000',
      durationSold: 'Terjual dalam 3 hari',
      condition: 'Mulus terawat lengkap bantalan jam',
      imagePath: 'jam-tangan.jpg',
      alt: 'Foto jam tangan wanita tali mesh hitam casing gold',
      caption: 'Titipan Kak T dari Depok',
      isPlaceholder: false,
    },
  ] as GalleryItem[],

  // ==========================================
  // 9. TESTIMONI ASLI (CHAT WHATSAPP PEMBELI & PENITIP)
  // ==========================================
  testimonials: [
    {
      id: 'testi-buyer-1',
      category: 'buyer',
      senderName: 'Kak Cika (Pembeli)',
      itemSold: 'Cardigan Rajut Navy',
      message: 'Bagus bngtt sukakk 😻🫶🏻 makasii kak paketnya udah nyampe!',
      date: 'Testimoni Pembeli @titipjual_izah',
      imagePath: 'testi-buyer-1.webp',
      alt: 'Screenshot chat WhatsApp testimoni pembeli puas cardigan rajut navy di Titip Jual Izah',
      isPlaceholder: false,
    },
    {
      id: 'testi-buyer-2',
      category: 'buyer',
      senderName: 'Kak Nabila (Pembeli)',
      itemSold: 'Kemeja Salur Biru',
      message: 'Kak uda aku terimaa yaa kemejanya... wangii bangettt sukaaa 💖💖🫶🏻 sangat sesuai ekspektasi...',
      date: 'Testimoni Pembeli @titipjual_izah',
      imagePath: 'testi-buyer-2.webp',
      alt: 'Screenshot chat WhatsApp testimoni pembeli kemeja wangi dan sesuai ekspektasi di Titip Jual Izah',
      isPlaceholder: false,
    },
    {
      id: 'testi-buyer-3',
      category: 'buyer',
      senderName: 'Kak Dani (Pembeli)',
      itemSold: 'Dress Tartan Merah',
      message: 'Ka makasih baju nya udah dateng, CANTIKK 🩵',
      date: 'Testimoni Pembeli @titipjual_izah',
      imagePath: 'testi-buyer-3.webp',
      alt: 'Screenshot chat WhatsApp testimoni pembeli dress tartan cantik di Titip Jual Izah',
      isPlaceholder: false,
    },
    {
      id: 'testi-1',
      category: 'seller',
      senderName: 'Penitip Baju (Repeat Order)',
      itemSold: '3 Pcs Baju Sold di TikTok',
      message: 'Kemaren itu pas tipjul pertamaa gacor bgt di tiktok ada 3 baju yg sold, trs pas tipjul keduaa banyak bgt yg wa aku uda ada 2 baju yg soldd, skrng uda mau tipjul yg ke 3 kalinya 😭😭❤️❤️',
      date: 'Testimoni Penitip @titipjual_izah',
      imagePath: 'testi-1.webp',
      alt: 'Screenshot chat WhatsApp bukti kepuasan penitip baju di Titip Jual Izah',
      isPlaceholder: false,
    },
    {
      id: 'testi-2',
      category: 'seller',
      senderName: 'Penitip Baju',
      itemSold: 'Jasa Titip Jual Baju',
      message: 'Trima kasih banyak kak. Sangat bermanfaat sekalii 🙏🏼... Oke terima kasih banyak kk puas bngt pakek jatipnya kk 🥰❤️',
      date: 'Testimoni Penitip @titipjual_izah',
      imagePath: 'testi-2.webp',
      alt: 'Screenshot testimoni puas penitip di Titip Jual Izah',
      isPlaceholder: false,
    },
  ] as TestimonialItem[],

  // ==========================================
  // 10. FAQ (PERTANYAAN UMUM LENGKAP REVISI 7)
  // ==========================================
  faqs: [
    {
      question: 'Mengapa terdapat biaya di awal, dan tidak dibayarkan setelah barang terjual?',
      answer: `Kami bekerja sebagai penyedia jasa titip jual. Biaya tersebut merupakan biaya jasa untuk proses pemotretan produk, pengemasan, hingga promosi produk dengan jangkauan yang luas.

Kami tidak menetapkan margin keuntungan dari penjualan barang Anda. Seluruh biaya yang dikenakan adalah murni untuk layanan jasa yang kami berikan sesuai dengan kemampuan dan fasilitas kami.`,
    },
    {
      question: 'Bagaimana jika barang tidak terjual dalam masa penitipan 3 bulan?',
      answer: `Kami melakukan promosi secara berulang melalui grup WhatsApp dan story WhatsApp dengan jangkauan lebih dari 900 kontak, yang merupakan target pasar yang tepat di bidang fashion sejak tahun 2024.

Sistem promosi yang kami terapkan adalah:
1. Tahap 1: Promosi dengan harga yang telah ditentukan.
2. Tahap 2: Promosi dengan harga sale.
3. Tahap 3: Promosi dengan harga super sale.

Apabila setelah seluruh tahapan tersebut barang masih belum terjual, penitip akan tetap mendapatkan hasil foto produk yang telah dilengkapi dengan keterangan ukuran dan harga. Dengan demikian, penitip tetap dapat mempromosikan barangnya secara mandiri dan tidak pulang dengan tangan kosong.`,
    },
    {
      question: 'Mengapa pada sistem terima beres diwajibkan mengirimkan foto terlebih dahulu, padahal barang dapat dipilih langsung di homestore?',
      answer: `Ketentuan ini berlaku dengan alasan sebagai berikut:
1. Admin tidak dapat selalu berada di homestore selama 24 jam, sehingga diperlukan seleksi awal melalui foto.
2. Berdasarkan pengalaman sejak tahun 2024, banyak penitip yang memberikan barang dengan model lama, yang kurang diminati oleh target pasar kami yang menyasar model kekinian dan sering kali menimbulkan keluhan karena barang tidak laku.
3. Terdapat kasus di mana penitip mengirimkan 10 pcs barang, namun sebagian di antaranya tidak memenuhi syarat untuk dititipjualkan. Oleh karena itu, untuk kenyamanan bersama, kami menetapkan kewajiban untuk mengirimkan foto terlebih dahulu sebelum barang dikirimkan ke homestore.`,
    },
    {
      question: 'Bedanya sistem Terima Beres dan Titip Jual Biasa apa, Kak?',
      answer: 'Di sistem Terima Beres, kamu tinggal kirim baju ke alamat admin. Kak Izah yang urus foto aesthetic, ukur LD/PJ, posting, packing wangi, sampai kirim ke pembeli (biaya Rp9.000/baju: DP Rp5.000 di awal + sisa Rp4.000 saat terjual). Sedangkan di sistem Titip Jual Biasa, baju tetap di rumahmu; kamu yang foto, ukur, dan kirim sendiri, admin hanya bantu promosikan fotomu ke 4 sosmed (biaya mulai Rp5.000/foto atau paket hemat Rp25.000/10 foto).',
    },
    {
      question: 'Barang apa saja yang bisa dititip di Titip Jual Izah?',
      answer: 'Fokus utama kami adalah pakaian/baju wanita (dress, blazer, tunik, kemeja, blouse, knitwear, celana, kulot, rok, dan hijab). Kami juga menerima tas preloved, jam tangan, sepatu & sandal wanita, serta skincare/makeup selama kondisinya dijelaskan secara jujur dan belum melewati tanggal kedaluwarsa.',
    },
    {
      question: 'Apakah barang branded non-original bisa dititipkan?',
      answer: 'Bisa, asalkan status barang (apakah original atau non-original) dijelaskan secara jujur di caption. Dilarang keras menyebut barang non-original sebagai original. Detail dan kualitas barang wajib dikonsultasikan dulu lewat chat WhatsApp sebelum barang diterima.',
    },
    {
      question: 'Bagaimana cara bayar biaya jasanya?',
      answer: 'Metode pembayaran kami mendukung transfer bank, e-wallet, dan QRIS. Detail info pembayaran resmi akan dikirimkan langsung oleh Kak Izah melalui chat WhatsApp saat kamu mendaftar.',
    },
  ] as FaqItem[],
};

/**
 * Helper untuk membuat URL WhatsApp dinamis
 */
export function getWhatsAppUrl(customText?: string): string {
  const text = customText || siteConfig.defaultWaMessage;
  const encoded = encodeURIComponent(text);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encoded}`;
}

/**
 * Helper WhatsApp spesifik untuk kategori barang
 */
export function getCategoryWhatsAppUrl(categoryName: string): string {
  const text = `Halo Kak Izah, saya mau titip jual ${categoryName}`;
  const encoded = encodeURIComponent(text);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encoded}`;
}
