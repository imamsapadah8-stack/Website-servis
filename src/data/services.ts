export type ApplianceCategory = 'pendingin' | 'cuci' | 'hiburan' | 'dapur' | 'harian';

export type ApplianceIconKey =
  | 'ac'
  | 'kulkas'
  | 'mesin-cuci'
  | 'tv'
  | 'kipas'
  | 'dispenser'
  | 'magic-com'
  | 'setrika'
  | 'water-heater';

export interface ApplianceIssue {
  id: string;
  label: string;
  minPrice: number;
  maxPrice: number;
  duration: string;
  note: string;
}

export interface ApplianceService {
  id: string;
  name: string;
  category: ApplianceCategory;
  categoryLabel: string;
  icon: ApplianceIconKey;
  shortDesc: string;
  commonIssues: string[];
  startingPrice: number;
  homeServiceSupported: boolean;
  issues: ApplianceIssue[];
}

export type TicketStepStatus = 'done' | 'current' | 'pending';

export interface TicketStep {
  title: string;
  time: string;
  detail: string;
  status: TicketStepStatus;
}

export interface ServiceTicket {
  code: string;
  customerName: string;
  applianceName: string;
  brandModel: string;
  issueSummary: string;
  serviceMode: 'home' | 'workshop';
  technicianName: string;
  estimatedCost: string;
  currentStageLabel: string;
  updatedAt: string;
  steps: TicketStep[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  area: string;
  appliance: string;
  rating: number;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface TechnicianProfile {
  id: string;
  name: string;
  specialty: string;
  experience: string;
  bio: string;
}

// GANTI: Sesuaikan daftar layanan, kerusakan umum, dan kisaran harga di bawah ini sesuai tarif bengkel Anda.
export const APPLIANCE_SERVICES: ApplianceService[] = [
  {
    id: 'ac',
    name: 'AC (Pendingin Ruangan)',
    category: 'pendingin',
    categoryLabel: 'Pendingin & Cuci',
    icon: 'ac',
    shortDesc: 'Cuci rutin, kurang dingin, bocor air, hingga perbaikan mesin luar.',
    commonIssues: [
      'AC hanya keluar angin, tidak dingin',
      'Menetes air dari unit dalam kamar',
      'Suara berisik atau bau apek saat dinyalakan',
      'Listrik sering turun saat AC menyala',
    ],
    startingPrice: 75000,
    homeServiceSupported: true,
    issues: [
      {
        id: 'ac-cuci',
        label: 'Cuci bersih rutin (indoor & outdoor)',
        minPrice: 75000,
        maxPrice: 95000,
        duration: '45 – 60 menit',
        note: 'Termasuk pembersihan filter, saluran pembuangan, dan cek tekanan angin.',
      },
      {
        id: 'ac-bocor',
        label: 'Unit dalam menetes air / mampet',
        minPrice: 90000,
        maxPrice: 150000,
        duration: '1 jam',
        note: 'Pembersihan jalur pembuangan dan perapian selang agar tidak merembes ke dinding.',
      },
      {
        id: 'ac-freon',
        label: 'Kurang dingin & cek kebocoran / tambah isi pendingin',
        minPrice: 175000,
        maxPrice: 325000,
        duration: '1 – 2 jam',
        note: 'Dicek terlebih dahulu titik bocornya sebelum pengisian agar awet.',
      },
      {
        id: 'ac-modul',
        label: 'Mati total / lampu berkedip / komponen luar bermasalah',
        minPrice: 180000,
        maxPrice: 450000,
        duration: '1 – 3 jam',
        note: 'Mengganti kapasitor, sensor suhu, atau perbaikan papan kendali.',
      },
    ],
  },
  {
    id: 'kulkas',
    name: 'Kulkas & Showcase',
    category: 'pendingin',
    categoryLabel: 'Pendingin & Cuci',
    icon: 'kulkas',
    shortDesc: 'Kulkas 1 pintu, 2 pintu, freezer box, hingga kulkas minuman warung/kafe.',
    commonIssues: [
      'Bagian bawah tidak dingin tapi freezer beku',
      'Mesin bergetar keras atau mati total',
      'Bunga es menumpuk terlalu tebal',
      'Karet pintu renggang sehingga boros listrik',
    ],
    startingPrice: 95000,
    homeServiceSupported: true,
    issues: [
      {
        id: 'kulkas-bawah-hangat',
        label: 'Freezer beku tapi bagian bawah tidak dingin',
        minPrice: 120000,
        maxPrice: 240000,
        duration: '1 – 2 jam',
        note: 'Umumnya pada kulkas 2 pintu akibat kipas atau pemanas pencair es macet.',
      },
      {
        id: 'kulkas-tidak-dingin',
        label: 'Sama sekali tidak dingin / mesin tidak menyala',
        minPrice: 150000,
        maxPrice: 380000,
        duration: '1 – 3 jam',
        note: 'Pengecekan relay penggerak, pengatur suhu, atau jalur pipa pendingin.',
      },
      {
        id: 'kulkas-karet',
        label: 'Ganti karet pintu kulkas renggang',
        minPrice: 95000,
        maxPrice: 190000,
        duration: '45 – 60 menit',
        note: 'Harga menyesuaikan ukuran pintu kulkas 1 atau 2 pintu.',
      },
    ],
  },
  {
    id: 'mesin-cuci',
    name: 'Mesin Cuci',
    category: 'cuci',
    categoryLabel: 'Pendingin & Cuci',
    icon: 'mesin-cuci',
    shortDesc: '1 tabung bukaan atas/depan maupun 2 tabung untuk rumah tangga dan laundry.',
    commonIssues: [
      'Air tidak mau keluar atau terus mengalir',
      'Tabung pengering tidak berputar',
      'Muncul kode error di layar',
      'Suara berisik dan goyang keras saat memeras',
    ],
    startingPrice: 85000,
    homeServiceSupported: true,
    issues: [
      {
        id: 'mc-air-mampet',
        label: 'Air tidak mau keluar / masuk terlalu pelan',
        minPrice: 85000,
        maxPrice: 175000,
        duration: '1 jam',
        note: 'Pembersihan saringan kotoran, katup air, atau ganti motor pembuangan.',
      },
      {
        id: 'mc-tidak-putar',
        label: 'Tabung cuci atau pengering tidak mau berputar',
        minPrice: 110000,
        maxPrice: 260000,
        duration: '1 – 2 jam',
        note: 'Cek tali penggerak, kapasitor, atau dinamo mesin.',
      },
      {
        id: 'mc-error',
        label: 'Mati total / tombol error tidak merespons',
        minPrice: 165000,
        maxPrice: 390000,
        duration: '1 – 3 jam',
        note: 'Perbaikan jalur kabel (sering digigit tikus) atau papan kontrol mesin.',
      },
    ],
  },
  {
    id: 'tv',
    name: 'TV LED & Smart TV',
    category: 'hiburan',
    categoryLabel: 'TV & Dapur',
    icon: 'tv',
    shortDesc: 'Perbaikan TV LED, LCD, dan Smart TV berbagai ukuran tanpa harus repot bawa sendiri.',
    commonIssues: [
      'Ada suara tapi layar gelap/hitam',
      'Layar berkedip, bergaris, atau gambar ganda',
      'TV mati total dan lampu indikator padam',
      'Port HDMI atau Wi-Fi Smart TV bermasalah',
    ],
    startingPrice: 110000,
    homeServiceSupported: true,
    issues: [
      {
        id: 'tv-suara-tanpa-gambar',
        label: 'Ada suara tapi layar gelap / redup',
        minPrice: 175000,
        maxPrice: 380000,
        duration: '1 – 2 hari',
        note: 'Penggantian lampu latar (backlight) satu set agar merata dan awet.',
      },
      {
        id: 'tv-mati-total',
        label: 'Mati total / lampu indikator tidak menyala',
        minPrice: 140000,
        maxPrice: 320000,
        duration: '1 – 2 hari',
        note: 'Perbaikan bagian catu daya akibat lonjakan listrik.',
      },
      {
        id: 'tv-ringan',
        label: 'Tombol macet, port rusak, atau reset sistem Smart TV',
        minPrice: 110000,
        maxPrice: 220000,
        duration: '1 – 2 jam',
        note: 'Bisa dikerjakan di rumah atau antar-jemput bila perlu alat bengkel.',
      },
    ],
  },
  {
    id: 'kipas',
    name: 'Kipas Angin',
    category: 'harian',
    categoryLabel: 'Kipas & Pemanas',
    icon: 'kipas',
    shortDesc: 'Kipas berdiri, kipas dinding, kipas meja, hingga kipas uap untuk ruang usaha.',
    commonIssues: [
      'Baling-baling seret atau putaran sangat pelan',
      'Mesin berdengung tapi tidak berputar',
      'Tombol kecepatan macet atau patah',
      'Leher kipas tidak mau menoleh kanan-kiri',
    ],
    startingPrice: 35000,
    homeServiceSupported: false,
    issues: [
      {
        id: 'kipas-seret',
        label: 'Putaran pelan / macet / perlu pelumasan & ganti bos',
        minPrice: 35000,
        maxPrice: 65000,
        duration: '30 – 60 menit',
        note: 'Pembersihan debu menumpuk, pelumasan as, dan ganti penggerak kapasitor.',
      },
      {
        id: 'kipas-mati',
        label: 'Mati total / mesin panas berlebih',
        minPrice: 45000,
        maxPrice: 95000,
        duration: '1 – 2 jam',
        note: 'Cek sekring pengaman panas dan gulungan kawat motor.',
      },
    ],
  },
  {
    id: 'dispenser',
    name: 'Dispenser Air',
    category: 'dapur',
    categoryLabel: 'TV & Dapur',
    icon: 'dispenser',
    shortDesc: 'Dispenser galon atas maupun galon bawah untuk rumah, kos, dan kantor.',
    commonIssues: [
      'Air panas tidak panas atau air dingin tidak dingin',
      'Air merembes bocor di bagian bawah atau keran',
      'Pompa galon bawah tidak mau menyedot air',
      'Lampu indikator menyala tapi air tetap biasa',
    ],
    startingPrice: 55000,
    homeServiceSupported: true,
    issues: [
      {
        id: 'dispenser-tidak-panas',
        label: 'Air tidak panas / tidak dingin',
        minPrice: 65000,
        maxPrice: 165000,
        duration: '1 jam',
        note: 'Ganti elemen pemanas, sensor suhu, atau pendingin.',
      },
      {
        id: 'dispenser-bocor',
        label: 'Bocor di selang, keran, atau tangki dalam',
        minPrice: 55000,
        maxPrice: 130000,
        duration: '45 – 90 menit',
        note: 'Sekaligus pembersihan kerak air agar higienis kembali.',
      },
      {
        id: 'dispenser-pompa',
        label: 'Pompa galon bawah mati / bunyi keras',
        minPrice: 95000,
        maxPrice: 195000,
        duration: '1 jam',
        note: 'Perbaikan atau penggantian pompa penyedot air galon bawah.',
      },
    ],
  },
  {
    id: 'magic-com',
    name: 'Magic Com / Rice Cooker',
    category: 'dapur',
    categoryLabel: 'TV & Dapur',
    icon: 'magic-com',
    shortDesc: 'Penanak nasi rumahan hingga kapasitas besar untuk warung makan dan katering.',
    commonIssues: [
      'Nasi cepat basi atau kering kerak di bawah',
      'Tombol masak langsung jepret ke hangat sebelum matang',
      'Mati total tidak ada aliran listrik',
      'Uap bocor atau kabel gulung putus di dalam',
    ],
    startingPrice: 40000,
    homeServiceSupported: false,
    issues: [
      {
        id: 'mcook-basi',
        label: 'Nasi cepat basi / tidak hangat / bagian tutup dingin',
        minPrice: 45000,
        maxPrice: 85000,
        duration: '1 jam',
        note: 'Penggantian elemen pemanas tutup atau kabel penghubung engsel.',
      },
      {
        id: 'mcook-mentah',
        label: 'Tombol cepat jepret / nasi masih mentah',
        minPrice: 40000,
        maxPrice: 75000,
        duration: '45 menit',
        note: 'Ganti magnet pengatur matang dan saklar pegas tengah.',
      },
      {
        id: 'mcook-mati',
        label: 'Mati total tidak menyala',
        minPrice: 40000,
        maxPrice: 90000,
        duration: '45 menit',
        note: 'Penggantian sekring pengaman suhu atau perbaikan kabel daya.',
      },
    ],
  },
  {
    id: 'setrika',
    name: 'Setrika Listrik & Uap',
    category: 'harian',
    categoryLabel: 'Kipas & Pemanas',
    icon: 'setrika',
    shortDesc: 'Setrika rumah tangga biasa hingga setrika uap boiler untuk usaha laundry.',
    commonIssues: [
      'Setrika dingin atau panas tidak merata',
      'Kabel pangkal putus nyambung / bau gosong',
      'Pengatur suhu macet terlalu panas',
      'Uap setrika laundry tidak mau keluar',
    ],
    startingPrice: 35000,
    homeServiceSupported: false,
    issues: [
      {
        id: 'setrika-kabel',
        label: 'Mati / nyala putus-putus saat kabel digerakkan',
        minPrice: 35000,
        maxPrice: 65000,
        duration: '30 – 45 menit',
        note: 'Ganti kabel tahan panas standar SNI dan kencangkan sambungan.',
      },
      {
        id: 'setrika-panas',
        label: 'Tidak panas atau panas berlebih merusak kain',
        minPrice: 45000,
        maxPrice: 95000,
        duration: '45 menit',
        note: 'Kalibrasi atau ganti saklar pengatur suhu otomatis.',
      },
    ],
  },
  {
    id: 'water-heater',
    name: 'Water Heater (Pemanas Air)',
    category: 'harian',
    categoryLabel: 'Kipas & Pemanas',
    icon: 'water-heater',
    shortDesc: 'Pemanas air kamar mandi listrik maupun gas untuk rumah tinggal dan kamar kos.',
    commonIssues: [
      'Air tidak mau hangat meski lampu menyala',
      'Listrik rumah turun setiap pemanas dihidupkan',
      'Pipa atau tabung menetes air',
      'Pemantik water heater gas tidak menyala',
    ],
    startingPrice: 110000,
    homeServiceSupported: true,
    issues: [
      {
        id: 'wh-tidak-hangat',
        label: 'Air tetap dingin / pemantik tidak menyala',
        minPrice: 110000,
        maxPrice: 240000,
        duration: '1 – 2 jam',
        note: 'Cek sensor aliran air, elemen pemanas, atau kotak pemantik.',
      },
      {
        id: 'wh-listrik-turun',
        label: 'Listrik jeglek / pengaman ELCB memutus aliran',
        minPrice: 150000,
        maxPrice: 350000,
        duration: '1 – 2 jam',
        note: 'Pemeriksaan keamanan kelistrikan agar bebas risiko setrum.',
      },
      {
        id: 'wh-kuras',
        label: 'Kuras kerak tabung & ganti anoda pelindung',
        minPrice: 125000,
        maxPrice: 220000,
        duration: '1 – 1,5 jam',
        note: 'Disarankan tiap 1 tahun agar air bersih dan tabung tidak keropos.',
      },
    ],
  },
];

export const ORDER_STEPS = [
  {
    number: '01',
    title: 'Kirim Pesanan',
    desc: 'Isi formulir di halaman ini atau kirim pesan lewat WhatsApp. Ceritakan keluhan barang Anda dengan bahasa sehari-hari.',
  },
  {
    number: '02',
    title: 'Teknisi Datang atau Jemput',
    desc: 'Pilih teknisi datang ke rumah sesuai jam yang Anda tentukan, atau kurir bengkel kami menjemput unit ke lokasi Anda.',
  },
  {
    number: '03',
    title: 'Pengecekan Menyeluruh',
    desc: 'Teknisi memeriksa kondisi barang secara teliti dan menjelaskan bagian apa saja yang bermasalah dengan bahasa yang mudah dipahami.',
  },
  {
    number: '04',
    title: 'Persetujuan Harga di Awal',
    desc: 'Anda mendapat rincian biaya jasa dan suku cadang sebelum perbaikan dimulai. Tidak setuju? Cukup bayar biaya cek saja.',
  },
  {
    number: '05',
    title: 'Perbaikan Rapi & Diuji',
    desc: 'Setelah Anda setuju, perbaikan langsung dikerjakan dengan rapi. Barang diuji menyala normal di hadapan Anda.',
  },
  {
    number: '06',
    title: 'Nota Resmi & Garansi 30 Hari',
    desc: 'Anda menerima nota pembayaran sekaligus kartu/kode garansi servis 30 hari untuk keluhan dan komponen yang sama.',
  },
];

// GANTI: Data dummy tiket untuk demo fitur "Cek Status Servis"
export const INITIAL_TICKETS: ServiceTicket[] = [
  {
    code: 'KWL-2601',
    customerName: 'Ibu Sari Rahayu',
    applianceName: 'Mesin Cuci',
    brandModel: 'LG Front Loading 7 kg',
    issueSummary: 'Air tidak mau terbuang saat membilas',
    serviceMode: 'home',
    technicianName: 'Mas Bagus Pratama',
    estimatedCost: 'Rp 145.000 (Sudah disetujui)',
    currentStageLabel: 'Sedang Dikerjakan',
    updatedAt: 'Hari ini, 14.20 WIB',
    steps: [
      {
        title: 'Pesanan Diterima',
        time: '09.15 WIB',
        detail: 'Jadwal kunjungan dikonfirmasi untuk area Lowokwaru.',
        status: 'done',
      },
      {
        title: 'Teknisi Tiba di Lokasi',
        time: '13.30 WIB',
        detail: 'Mas Bagus sudah sampai di rumah pelanggan tepat waktu.',
        status: 'done',
      },
      {
        title: 'Diagnosa & Persetujuan Harga',
        time: '13.55 WIB',
        detail: 'Motor pembuangan tersumbat koin & perlu ganti karet seal. Harga Rp 145.000 disetujui.',
        status: 'done',
      },
      {
        title: 'Proses Perbaikan & Uji Coba',
        time: '14.20 WIB',
        detail: 'Pemasangan komponen selesai, sedang uji coba satu siklus cuci penuh.',
        status: 'current',
      },
      {
        title: 'Selesai & Garansi Aktif',
        time: 'Menunggu uji coba',
        detail: 'Nota dan garansi 30 hari akan diberikan setelah uji coba tuntas.',
        status: 'pending',
      },
    ],
  },
  {
    code: 'KWL-2602',
    customerName: 'Mas Rendra (Laundry Bersih)',
    applianceName: 'Kulkas & Showcase',
    brandModel: 'Sharp 2 Pintu SJ-236',
    issueSummary: 'Freezer dingin, bagian bawah tidak dingin',
    serviceMode: 'home',
    technicianName: 'Pak Hendro Wijaya',
    estimatedCost: 'Rp 195.000 (Lunas)',
    currentStageLabel: 'Selesai & Bergaransi',
    updatedAt: 'Kemarin, 16.45 WIB',
    steps: [
      {
        title: 'Pesanan Diterima',
        time: 'Kemarin, 10.00 WIB',
        detail: 'Pemesanan home service area Sukun diterima admin.',
        status: 'done',
      },
      {
        title: 'Teknisi Tiba di Lokasi',
        time: 'Kemarin, 14.10 WIB',
        detail: 'Pak Hendro memeriksa unit di lokasi pelanggan.',
        status: 'done',
      },
      {
        title: 'Diagnosa & Persetujuan Harga',
        time: 'Kemarin, 14.30 WIB',
        detail: 'Sensor pencair es dan kipas sirkulasi perlu diganti. Disetujui Rp 195.000.',
        status: 'done',
      },
      {
        title: 'Proses Perbaikan & Uji Coba',
        time: 'Kemarin, 16.15 WIB',
        detail: 'Komponen baru terpasang, udara dingin kembali mengalir ke rak bawah.',
        status: 'done',
      },
      {
        title: 'Selesai & Garansi Aktif',
        time: 'Kemarin, 16.45 WIB',
        detail: 'Servis selesai. Garansi aktif 30 hari hingga bulan depan.',
        status: 'done',
      },
    ],
  },
  {
    code: 'KWL-2603',
    customerName: 'Pak Budi Santoso',
    applianceName: 'TV LED & Smart TV',
    brandModel: 'Samsung 43 Inch Smart TV',
    issueSummary: 'Suara ada tapi layar gelap',
    serviceMode: 'workshop',
    technicianName: 'Mas Fajar Hidayat',
    estimatedCost: 'Rp 280.000 (Sudah disetujui)',
    currentStageLabel: 'Menunggu Uji Nyala di Bengkel',
    updatedAt: 'Hari ini, 11.10 WIB',
    steps: [
      {
        title: 'Unit Dijemput ke Bengkel',
        time: 'Kemarin, 15.00 WIB',
        detail: 'Unit diambil kurir Kawula dari area Klojen dalam kondisi terbungkus aman.',
        status: 'done',
      },
      {
        title: 'Pengecekan di Meja Bengkel',
        time: 'Kemarin, 17.20 WIB',
        detail: 'Ditemukan lampu latar layar redup sebagian.',
        status: 'done',
      },
      {
        title: 'Persetujuan Harga',
        time: 'Hari ini, 08.45 WIB',
        detail: 'Pelanggan menyetujui penggantian satu set lampu latar Rp 280.000 via WhatsApp.',
        status: 'done',
      },
      {
        title: 'Perbaikan & Uji Nyala 3 Jam',
        time: 'Hari ini, 11.10 WIB',
        detail: 'Layar sudah terang kembali, sedang tahap uji nyala untuk memastikan stabil.',
        status: 'current',
      },
      {
        title: 'Siap Diantar Kembali',
        time: 'Estimasi sore ini',
        detail: 'Kurir akan menghubungi sebelum mengantar kembali ke rumah.',
        status: 'pending',
      },
    ],
  },
];

// GANTI: Testimoni pelanggan contoh — ganti dengan ulasan asli pelanggan Anda
export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'testi-1',
    name: 'Ibu Sari Rahayu',
    role: 'Ibu Rumah Tangga',
    area: 'Lowokwaru, Malang',
    appliance: 'Mesin Cuci LG',
    rating: 5,
    quote:
      'Pagi pesan lewat WhatsApp, siang teknisi sudah datang tepat waktu. Penjelasannya sabar dan tidak pakai istilah aneh-aneh. Harga juga dikasih tahu sebelum dibongkar, jadi tenang.',
  },
  {
    id: 'testi-2',
    name: 'Mas Rendra Kusuma',
    role: 'Pemilik Usaha Laundry',
    area: 'Sukun, Malang',
    appliance: 'Mesin Cuci & Setrika Uap',
    rating: 5,
    quote:
      'Buat usaha laundry, mesin macet sehari saja sudah bikin pusing. Kawula gerak cepat, kerjaannya rapi, dan dikasih garansi 30 hari beneran. Sudah tiga kali langganan di sini.',
  },
  {
    id: 'testi-3',
    name: 'Pak Budi Santoso',
    role: 'Pemilik Rumah Kos',
    area: 'Klojen, Malang',
    appliance: 'AC & Water Heater Kos',
    rating: 5,
    quote:
      'Saya kelola 14 kamar kos, paling repot kalau AC anak kos bocor malam-malam. Tim Kawula responsif, notanya jelas per kamar, jadi pembukuan saya juga gampang.',
  },
  {
    id: 'testi-4',
    name: 'Mbak Dina Lestari',
    role: 'Pemilik Kedai Kopi',
    area: 'Blimbing, Malang',
    appliance: 'Kulkas Showcase Minuman',
    rating: 5,
    quote:
      'Showcase kedai sempat tidak dingin pas akhir pekan. Untung Kawula tetap buka hari Minggu. Teknisi datang sore, dicek langsung ketemu masalahnya, malam sudah dingin lagi.',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Apakah ada biaya pengecekan kalau ternyata tidak jadi servis?',
    answer:
      'Untuk layanan datang ke rumah (home service), biaya cek dan transportasi teknisi adalah Rp 35.000. Namun, jika Anda setuju melanjutkan perbaikan, biaya cek tersebut GRATIS dan langsung dilebur ke biaya servis. Jika Anda membawa barang langsung ke bengkel kami, pengecekan awal gratis tanpa biaya.',
  },
  {
    id: 'faq-2',
    question: 'Bagaimana sistem garansi servis di Kawula?',
    answer:
      'Setiap perbaikan mendapatkan garansi 30 hari untuk kerusakan dan komponen yang sama sejak tanggal barang selesai dikerjakan. Jika dalam masa garansi keluhan yang sama muncul kembali, teknisi kami akan mengecek dan memperbaikinya tanpa biaya jasa tambahan.',
  },
  {
    id: 'faq-3',
    question: 'Apakah harga pasti diberitahu sebelum barang dibongkar atau diperbaiki?',
    answer:
      'Ya, itu aturan utama kami. Setelah mengecek kerusakan, teknisi akan menyebutkan rincian biaya jasa dan suku cadang terlebih dahulu. Perbaikan baru dimulai setelah Anda menyetujui harganya.',
  },
  {
    id: 'faq-4',
    question: 'Area mana saja yang bisa didatangi teknisi Kawula?',
    answer:
      'Saat ini tim kami melayani seluruh wilayah Kota Malang (Lowokwaru, Klojen, Blimbing, Sukun, Kedungkandang) serta area sekitar seperti Dau, Landungsari, Karangploso, Singosari, Pakis, dan sebagian Kota Batu.',
  },
  {
    id: 'faq-5',
    question: 'Barang apa saja yang lebih baik dikerjakan di rumah vs dibawa ke bengkel?',
    answer:
      'AC, kulkas, mesin cuci, dan water heater hampir selalu bisa selesai di rumah Anda (home service). Untuk barang kecil seperti kipas angin, magic com, atau setrika lebih hemat jika diantar ke bengkel atau dijadwalkan antar-jemput. Sedangkan TV dengan kerusakan layar biasanya dijemput agar bisa diuji nyala beberapa jam di meja bengkel.',
  },
  {
    id: 'faq-6',
    question: 'Berapa lama waktu pengerjaannya? Bisa hari yang sama?',
    answer:
      'Sebagian besar servis ringan hingga sedang seperti cuci AC, perbaikan mesin cuci, kulkas, dispenser, dan alat dapur bisa selesai di hari yang sama dalam 1–2 jam. Untuk perbaikan yang butuh penggantian komponen khusus atau uji nyala lama, estimasi waktunya 1–2 hari kerja.',
  },
  {
    id: 'faq-7',
    question: 'Bagaimana cara pembayarannya setelah servis selesai?',
    answer:
      'Pembayaran dilakukan setelah barang selesai diperbaiki dan sudah Anda uji menyala normal. Anda bisa membayar tunai langsung ke teknisi atau melalui transfer bank / QRIS resmi Kawula dengan bukti nota yang jelas.',
  },
];

// GANTI: Profil tim teknisi bengkel Anda
export const TEAM_TECHNICIANS: TechnicianProfile[] = [
  {
    id: 'tech-1',
    name: 'Pak Hendro Wijaya',
    specialty: 'Spesialis AC, Kulkas & Mesin Pendingin',
    experience: '11 tahun pengalaman',
    bio: 'Menangani ratusan unit AC rumah, kos, hingga showcase kafe di Malang dengan teliti dan bersih.',
  },
  {
    id: 'tech-2',
    name: 'Mas Bagus Pratama',
    specialty: 'Spesialis Mesin Cuci & Water Heater',
    experience: '8 tahun pengalaman',
    bio: 'Ahli mesin cuci front loading, top loading, dan instalasi pemanas air kamar mandi yang aman.',
  },
  {
    id: 'tech-3',
    name: 'Mas Fajar Hidayat',
    specialty: 'Spesialis TV LED, Smart TV & Alat Dapur',
    experience: '7 tahun pengalaman',
    bio: 'Tekun memeriksa modul elektronik TV, magic com, dispenser, dan kipas angin hingga tuntas.',
  },
];
