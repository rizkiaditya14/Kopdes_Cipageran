import { FAQItem, Testimonial } from '../types';

export const faqData: FAQItem[] = [
  {
    id: "faq-1",
    question: "Bagaimana cara mendaftar menjadi anggota Koperasi Desa Merah Putih?",
    answer: "Syarat menjadi anggota sangat mudah: Anda merupakan warga berdomisili atau pemilik usaha/petani di Desa Cipageran, melampirkan fotokopi KTP/KK, mengisi formulir pendaftaran (online via website ini atau datang ke kantor), serta membayar simpanan pokok Rp 100.000 (sekali) dan simpanan wajib Rp 20.000 per bulan.",
    category: "Keanggotaan"
  },
  {
    id: "faq-2",
    question: "Apakah masyarakat umum non-anggota bisa membeli produk di e-katalog koperasi?",
    answer: "Tentu saja! Katalog produk kami terbuka untuk umum. Siapa saja dapat membeli beras organik, kopi, susu murni, dan produk UMKM Cipageran. Anggota terdaftar akan mendapatkan potongan harga khusus dan poin belanja tambahan.",
    category: "Pembelian Produk"
  },
  {
    id: "faq-3",
    question: "Bagaimana mekanisme pemesanan dan pengiriman produk?",
    answer: "Pemesanan dilakukan dengan memilih produk di menu 'Produk' lalu menekan tombol 'Pesan via WhatsApp'. Tim admin kami akan mengonfirmasi ketersediaan stok, perincian harga, dan opsi pengiriman (diantar langsung untuk area Cipageran/Cimahi/Bandung atau via ekspedisi).",
    category: "Pembelian Produk"
  },
  {
    id: "faq-4",
    question: "Apa saja fasilitas simpan pinjam dan modal kerja yang disediakan?",
    answer: "Koperasi menyediakan fasilitas Pinjaman Usaha Mikro, Pinjaman Musim Tanam Petani, serta Tabungan Qurban dan Tabungan Pendidikan dengan jasa simpanan yang adil dan transparan tanpa biaya tersembunyi.",
    category: "Simpan Pinjam"
  },
  {
    id: "faq-5",
    question: "Bagaimana cara pelaku UMKM Cipageran mendaftarkan produknya ke koperasi?",
    answer: "Pelaku UMKM dapat menghubungi tim Seksi Perdagangan Koperasi atau mengisi formulir Kemitraan UMKM di halaman Kontak. Tim kami akan melakukan verifikasi standar rasa, kebersihan kemasan, serta membantu pengurusan izin P-IRT & Halal.",
    category: "Kemitraan"
  },
  {
    id: "faq-6",
    question: "Kapan jam operasional kantor pelayanan Koperasi Desa Merah Putih?",
    answer: "Kantor operasional kami buka setiap hari Senin – Sabtu pukul 08.00 WIB s/d 16.30 WIB. Pemesanan online via website dan WhatsApp melayani respons cepat dari pukul 07.00 s/d 20.00 WIB.",
    category: "Program Desa"
  }
];

export const testimonialsData: Testimonial[] = [
  {
    id: "test-1",
    name: "H. Sukarna",
    role: "Petani Padi Organik - Anggota sejak 2019",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200",
    comment: "Sejak bergabung dengan Koperasi Merah Putih Cipageran, saya tidak bingung lagi memasarkan hasil panen beras. Harga dibeli adil oleh koperasi dan pupuk organik selalu tersedia tepat waktu.",
    rating: 5
  },
  {
    id: "test-2",
    name: "Ibu Sumarni",
    role: "Pemilik UMKM Keripik Tempe Mendoan",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200",
    comment: "Bantuan kemasan pouch zipper dan promosi lewat website koperasi membuat usaha keripik tempe saya kebanjiran pesanan dari luar kota. Terima kasih Koperasi Desa Merah Putih!",
    rating: 5
  },
  {
    id: "test-3",
    name: "Dr. Hendra Wijaya",
    role: "Konsumen Setia dari Cimahi Kota",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200",
    comment: "Kualitas susu murni dan kopi Arabika Cipageran luar biasa segar. Pengiriman cepat dan komunikatif via WhatsApp. Sangat bangga ada koperasi desa semodern ini di Kabupaten Bandung.",
    rating: 5
  }
];
