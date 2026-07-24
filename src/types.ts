export type ThemeMode = 'light' | 'dark';

export interface CooperativeProfile {
  name: string;
  tagline: string;
  shortDescription: string;
  history: string;
  vision: string;
  missions: string[];
  goals: string[];
  values: { title: string; description: string; icon: string }[];
  legality: {
    ahuNumber: string;
    nibNumber: string;
    siupNumber: string;
    establishedYear: number;
    address: string;
    subDistrict: string;
    district: string;
    regency: string;
    province: string;
  };
  timeline: { year: string; title: string; description: string }[];
}

export interface BoardMember {
  id: string;
  name: string;
  role: string;
  photo: string;
  bio: string;
  phone?: string;
}

export interface CooperativeStats {
  membersCount: number;
  productsCount: number;
  smePartnersCount: number;
  articlesCount: number;
  activeProgramsCount: number;
  annualTurnover: string;
}

export interface VillagePotential {
  id: string;
  category: 'pertanian' | 'perkebunan' | 'peternakan' | 'perikanan' | 'umkm' | 'perdagangan' | 'wisata' | 'kerajinan';
  title: string;
  iconName: string;
  image: string;
  description: string;
  economicValue: string;
  investmentOpportunity: string;
  location: string;
}

export interface Product {
  id: string;
  name: string;
  category: 'Sembako' | 'Beras' | 'Pupuk' | 'Bibit' | 'Sayuran' | 'Buah' | 'Olahan Pangan' | 'Produk UMKM' | 'Kerajinan' | 'Hasil Peternakan' | 'Hasil Pertanian';
  price: number;
  unit: string;
  stock: number;
  description: string;
  rating: number;
  reviewsCount: number;
  image: string;
  producer: string;
  isFeatured?: boolean;
}

export interface Article {
  id: string;
  slug: string;
  title: string;
  category: 'Berita Desa' | 'Edukasi Koperasi' | 'Tips UMKM' | 'Pertanian Modern' | 'Kegiatan';
  author: string;
  date: string;
  readTime: string;
  summary: string;
  content: string[];
  image: string;
  views: number;
  tags: string[];
  isPopular?: boolean;
}

export interface Promotion {
  id: string;
  title: string;
  banner: string;
  discountPercentage?: number;
  voucherCode: string;
  expiryDate: string;
  minPurchase: number;
  status: 'active' | 'upcoming' | 'expired';
  description: string;
  terms: string[];
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Pelatihan' | 'Rapat' | 'UMKM' | 'Produk' | 'Panen' | 'Kegiatan Sosial';
  date: string;
  image: string;
  description: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: 'Keanggotaan' | 'Pembelian Produk' | 'Simpan Pinjam' | 'Program Desa' | 'Kemitraan';
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  comment: string;
  rating: number;
}
