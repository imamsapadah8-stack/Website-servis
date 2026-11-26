/**
 * Konfigurasi Bisnis Kawula
 * ============================================================
 * File ini sengaja dipisahkan agar Anda mudah mengubah informasi
 * kontak, nomor WhatsApp, alamat bengkel, harga cek, dan foto asli.
 * Cari komentar "// GANTI:" untuk menyesuaikan data bisnis Anda.
 */

export const TAGLINE_OPTIONS = [
  {
    id: 'utama',
    text: 'Elektronik Beres, Urusan Rumah Tenang.',
    reason: 'Hangat, membumi, langsung menyentuh manfaat utama bagi keluarga dan pemilik usaha.',
    selected: true,
  },
  {
    id: 'opsi-2',
    text: 'Servis Jujur, Dekat dengan Keluarga Malang.',
    reason: 'Menonjolkan kedekatan lokal dan kejujuran harga tanpa biaya tersembunyi.',
    selected: false,
  },
  {
    id: 'opsi-3',
    text: 'Rawat Barang Rumah, Hemat Tanpa Repot.',
    reason: 'Menekankan kepraktisan home service serta penghematan dibanding beli baru.',
    selected: false,
  },
] as const;

export const BUSINESS_CONFIG = {
  name: 'Kawula',
  fullName: 'Kawula – Servis Elektronik Rumah Tangga',

  // Tagline terbaik yang dipilih dari 3 opsi di atas
  tagline: 'Elektronik Beres, Urusan Rumah Tenang.',

  // GANTI: Ganti dengan nomor WhatsApp aktif Anda (format internasional tanpa +, awalan 62)
  whatsappNumber: '6281234567890',

  // GANTI: Tampilan nomor telepon/WA yang dibaca pelanggan
  whatsappDisplay: '0812-3456-7890',

  // GANTI: Pesan otomatis ketika pelanggan menekan tombol Chat WhatsApp mengambang
  defaultWhatsappGreeting:
    'Halo Kawula, saya mau tanya atau pesan servis elektronik rumah tangga di area Malang.',

  // GANTI: Lokasi utama dan cakupan wilayah layanan
  city: 'Malang dan sekitarnya',
  coverageAreas: [
    'Lowokwaru',
    'Klojen',
    'Blimbing',
    'Sukun',
    'Kedungkandang',
    'Dau & Landungsari',
    'Karangploso',
    'Singosari & Pakis',
  ],

  // GANTI: Alamat bengkel fisik Anda
  address: 'Jl. Soekarno-Hatta No. 48, Kel. Mojolangu, Kec. Lowokwaru, Kota Malang 65141',
  addressNote: 'Masuk gang sebelah apotek, halaman luas bisa parkir motor & mobil.',

  // GANTI: Jam operasional bengkel dan kunjungan teknisi
  operatingHours: [
    { day: 'Senin – Sabtu', hours: '08.00 – 20.00 WIB' },
    { day: 'Minggu & Hari Libur', hours: '09.00 – 17.00 WIB' },
  ],

  // GANTI: Kebijakan biaya pengecekan & garansi
  pricingPolicy: {
    inspectionFeeHome: 35000, // Biaya kunjungan & cek di rumah (gratis jika jadi servis)
    inspectionFeeWorkshop: 0, // Cek di bengkel gratis
    pickupDeliveryFee: 25000, // Antar-jemput unit besar area Kota Malang
    warrantyDays: 30, // Masa garansi standar
  },

  // GANTI: Akun media sosial dan email Anda
  socials: {
    instagram: 'https://instagram.com/kawulaservis.mlg',
    instagramHandle: '@kawulaservis.mlg',
    facebook: 'https://facebook.com/kawulaservis.malang',
    facebookName: 'Kawula Servis Malang',
    email: 'halo@kawulaservis.id',
  },

  // GANTI: Ganti path foto di bawah ini jika Anda sudah menyiapkan foto asli tim atau bengkel
  media: {
    heroPhoto: '/src/assets/images/hero_technician_malang_1795670494773.jpg',
    heroPhotoAlt:
      'Teknisi Kawula berseragam rapi sedang memeriksa unit AC di ruang keluarga rumah pelanggan di Malang',
    workshopPhoto: '/src/assets/images/workshop_kawula_team_1795670496383.jpg',
    workshopPhotoAlt:
      'Meja kerja bengkel Kawula dengan alat ukur multimeter, solder, dan komponen elektronik rumah tangga yang tertata rapi',
  },
} as const;
