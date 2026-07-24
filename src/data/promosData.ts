import { Promotion } from '../types';

export const promosData: Promotion[] = [
  {
    id: "promo-1",
    title: "Promo Pangan Gemilang: Diskon Beras Organik & Sembako Murah",
    banner: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800",
    discountPercentage: 15,
    voucherCode: "MERAHPUTIH15",
    expiryDate: "2026-08-17T23:59:59Z",
    minPurchase: 100000,
    status: "active",
    description: "Nikmati potongan harga spesial 15% untuk setiap pembelian Beras Pandan Wangi Organik dan paket Sembako Koperasi Merah Putih.",
    terms: [
      "Berlaku khusus anggota dan masyarakat umum yang bertransaksi via katalog online.",
      "Minimal transaksi Rp 100.000.",
      "Diskon maksimal Rp 25.000 per pesanan.",
      "Voucher terbatas untuk 200 pembeli pertama."
    ]
  },
  {
    id: "promo-2",
    title: "Gebyar UMKM Cipageran: Cashback Pembelian Produk Olahan & Kerajinan",
    banner: "https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?auto=format&fit=crop&q=80&w=800",
    discountPercentage: 20,
    voucherCode: "BANGGAUMKM20",
    expiryDate: "2026-08-31T23:59:59Z",
    minPurchase: 75000,
    status: "active",
    description: "Dukung produk lokal! Dapatkan cashback 20% dalam bentuk poin voucher belanja untuk produk Keripik Tempe, Kopi Arabika, dan Kerajinan Bambu.",
    terms: [
      "Berlaku untuk kategori Produk UMKM, Olahan Pangan, dan Kerajinan.",
      "Minimal belanja Rp 75.000.",
      "Dapat digabungkan dengan pengiriman gratis area Cipageran."
    ]
  },
  {
    id: "promo-3",
    title: "Subsidi Pupuk Kasgot & Bibit Unggul Pertanian Subur",
    banner: "https://images.unsplash.com/photo-1592417817098-8f3d6eb231fc?auto=format&fit=crop&q=80&w=800",
    discountPercentage: 10,
    voucherCode: "TANISEJAHTERA",
    expiryDate: "2026-09-15T23:59:59Z",
    minPurchase: 150000,
    status: "active",
    description: "Subsidi harga spesial 10% dari koperasi bagi para petani anggota untuk pembelian pupuk kompos kasgot dan bibit cabai/sayuran unggul.",
    terms: [
      "Khusus untuk anggota Koperasi terdaftar.",
      "Tunjukkan nomor keanggotaan saat konfirmasi pemesanan WhatsApp.",
      "Berlaku untuk pembelian grosir di atas 5 karung/pack."
    ]
  }
];
