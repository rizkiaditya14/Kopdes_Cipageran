import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, ArrowRight, ShoppingBag, Users, Award, Sprout, TrendingUp, Sparkles, CheckCircle2 } from 'lucide-react';
import { cooperativeProfile, cooperativeStats } from '../data/cooperativeData';
import { villagePotentialsData } from '../data/villagePotentialsData';
import { productsData } from '../data/productsData';
import { articlesData } from '../data/articlesData';
import { promosData } from '../data/promosData';
import { galleryData } from '../data/galleryData';
import { Button } from '../components/Button';
import { ProductCard } from '../components/ProductCard';
import { ArticleCard } from '../components/ArticleCard';
import { PromotionCard } from '../components/PromotionCard';
import { VillagePotentialCard } from '../components/VillagePotentialCard';
import { TestimonialsCarousel } from '../components/TestimonialsCarousel';
import { FAQAccordion } from '../components/FAQAccordion';
import { SEO } from '../components/SEO';
import { Product } from '../types';

interface HomePageProps {
  onOpenJoinModal: () => void;
  onSelectProductDetail: (product: Product) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onOpenJoinModal, onSelectProductDetail }) => {
  const featuredProducts = productsData.filter(p => p.isFeatured).slice(0, 4);
  const latestArticles = articlesData.slice(0, 3);
  const activePromos = promosData.filter(p => p.status === 'active').slice(0, 2);
  const topPotentials = villagePotentialsData.slice(0, 3);

  return (
    <div className="space-y-16 sm:space-y-24 pb-12">
      <SEO title="Koperasi Desa Merah Putih Desa Cipageran | Website Resmi" />

      {/* ========================================================= */}
      {/* HERO SECTION                                              */}
      {/* ========================================================= */}
      <section className="relative pt-8 sm:pt-16 pb-16 sm:pb-24 overflow-hidden">
        {/* Background Decorative Mesh & Glows */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-red-500/10 via-amber-500/5 to-transparent rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-1/3 h-2/3 bg-gradient-to-r from-red-600/10 to-transparent rounded-full blur-2xl pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            {/* Left Content Column */}
            <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 text-[#D32F2F] dark:text-red-400 text-xs font-bold shadow-xs">
                <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                <span>Portal Resmi Koperasi & Digitalisasi Desa Cipageran</span>
              </div>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-900 dark:text-white tracking-tight leading-[1.15]">
                Koperasi Desa <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#D32F2F] via-red-600 to-amber-500">
                  Merah Putih
                </span>{" "}
                Desa Cipageran
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl mx-auto lg:mx-0 font-normal">
                "{cooperativeProfile.tagline}"
              </p>

              <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-3">
                <Button
                  variant="primary"
                  size="lg"
                  icon={<Users className="w-5 h-5" />}
                  onClick={onOpenJoinModal}
                >
                  Gabung Sekarang
                </Button>
                <Link to="/produk">
                  <Button
                    variant="outline"
                    size="lg"
                    icon={<ShoppingBag className="w-5 h-5" />}
                  >
                    Lihat Katalog Produk
                  </Button>
                </Link>
              </div>

              {/* Trust Badges */}
              <div className="pt-6 grid grid-cols-3 gap-4 border-t border-slate-200/80 dark:border-slate-800 max-w-lg mx-auto lg:mx-0 text-left">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-400">Legalitas AHU Resmi</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-400">Pemberdayaan UMKM</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span className="text-xs font-medium text-slate-600 dark:text-slate-400">Beras Organik Sehat</span>
                </div>
              </div>
            </div>

            {/* Right Hero Visual Column */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                {/* Main Card Graphic */}
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-800 aspect-4/3 sm:aspect-square">
                  <img
                    src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=1000"
                    alt="Pemandangan Sawah Cipageran"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 text-white">
                    <span className="px-2.5 py-1 bg-[#FFC107] text-slate-950 font-bold rounded-lg text-xs uppercase mb-2 inline-block">
                      Potensi Unggulan
                    </span>
                    <h3 className="text-lg font-bold">Agribisnis Padi & Sayur Organik Cipageran</h3>
                    <p className="text-xs text-slate-300 mt-1">Cimahi Utara • Kabupaten Bandung</p>
                  </div>
                </div>

                {/* Floating Badge 1 */}
                <div className="absolute -top-6 -left-6 bg-white dark:bg-slate-900 rounded-2xl p-4 shadow-xl border border-slate-200 dark:border-slate-800 flex items-center gap-3 hidden sm:flex">
                  <div className="p-3 bg-red-50 dark:bg-red-950/50 rounded-xl text-[#D32F2F]">
                    <Shield className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 font-medium block">Berdiri Sejak</span>
                    <span className="text-base font-extrabold text-slate-900 dark:text-white">Tahun 2018</span>
                  </div>
                </div>

                {/* Floating Badge 2 */}
                <div className="absolute -bottom-6 -right-6 bg-white dark:bg-slate-900 rounded-2xl p-4 shadow-xl border border-slate-200 dark:border-slate-800 flex items-center gap-3 hidden sm:flex">
                  <div className="p-3 bg-amber-50 dark:bg-amber-950/50 rounded-xl text-amber-500">
                    <Award className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-xs text-slate-400 font-medium block">Anggota Aktif</span>
                    <span className="text-base font-extrabold text-[#D32F2F]">485+ Warga</span>
                  </div>
                </div>

              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* STATISTIK KOPERASI                                       */}
      {/* ========================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 rounded-3xl p-8 sm:p-12 text-white shadow-xl relative overflow-hidden">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 text-center relative z-10">
            <div>
              <div className="text-3xl sm:text-4xl font-black text-amber-400 mb-1">{cooperativeStats.membersCount}+</div>
              <div className="text-xs font-medium text-slate-300">Jumlah Anggota</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-black text-red-400 mb-1">{cooperativeStats.productsCount}+</div>
              <div className="text-xs font-medium text-slate-300">Produk Katalog</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-black text-emerald-400 mb-1">{cooperativeStats.smePartnersCount}+</div>
              <div className="text-xs font-medium text-slate-300">UMKM Mitra</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-black text-sky-400 mb-1">{cooperativeStats.articlesCount}+</div>
              <div className="text-xs font-medium text-slate-300">Artikel Publikasi</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-black text-purple-400 mb-1">{cooperativeStats.activeProgramsCount}+</div>
              <div className="text-xs font-medium text-slate-300">Program Berjalan</div>
            </div>
            <div>
              <div className="text-3xl sm:text-4xl font-black text-amber-300 mb-1">{cooperativeStats.annualTurnover}</div>
              <div className="text-xs font-medium text-slate-300">Omset Tahunan</div>
            </div>
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* RINGKASAN PROFIL                                          */}
      {/* ========================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center bg-white dark:bg-slate-900 rounded-3xl p-8 sm:p-12 border border-slate-200 dark:border-slate-800 shadow-md">
          <div className="space-y-4">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#D32F2F] dark:text-red-400">
              Profil Koperasi Desa
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white leading-tight">
              Mengabdi untuk Kemandirian Ekonomi Desa Cipageran
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {cooperativeProfile.history}
            </p>
            <div className="pt-2">
              <Link to="/profil">
                <Button variant="primary" size="md" icon={<ArrowRight className="w-4 h-4" />}>
                  Baca Selengkapnya Profil & Organisasi
                </Button>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {cooperativeProfile.values.map((val, idx) => (
              <div key={idx} className="bg-slate-50 dark:bg-slate-800/60 p-5 rounded-2xl border border-slate-100 dark:border-slate-700">
                <h4 className="text-sm font-extrabold text-slate-900 dark:text-white mb-1">
                  {val.title}
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {val.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* POTENSI DESA SHOWCASE                                     */}
      {/* ========================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#D32F2F] dark:text-red-400 block mb-1">
              Kekayaan Komoditas & Wisata
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              Potensi Unggulan Desa Cipageran
            </h2>
          </div>
          <Link to="/potensi-desa">
            <Button variant="outline" size="sm" icon={<Sprout className="w-4 h-4" />}>
              Lihat Semua Potensi Desa
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {topPotentials.map((item) => (
            <VillagePotentialCard key={item.id} potential={item} />
          ))}
        </div>
      </section>

      {/* ========================================================= */}
      {/* FEATURED PRODUCTS                                         */}
      {/* ========================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#D32F2F] dark:text-red-400 block mb-1">
              E-Katalog Pilihan
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              Produk Unggulan Koperasi & UMKM
            </h2>
          </div>
          <Link to="/produk">
            <Button variant="outline" size="sm" icon={<ShoppingBag className="w-4 h-4" />}>
              Buka Semua Katalog Produk
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((prod) => (
            <ProductCard
              key={prod.id}
              product={prod}
              onSelectDetail={onSelectProductDetail}
            />
          ))}
        </div>
      </section>

      {/* ========================================================= */}
      {/* ACTIVE PROMOS HIGHLIGHT                                   */}
      {/* ========================================================= */}
      {activePromos.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#D32F2F] dark:text-red-400 block mb-1">
              Hemat & Menguntungkan
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              Promo & Diskon Spesial
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {activePromos.map((promo) => (
              <PromotionCard key={promo.id} promo={promo} />
            ))}
          </div>
        </section>
      )}

      {/* ========================================================= */}
      {/* LATEST ARTICLES                                           */}
      {/* ========================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#D32F2F] dark:text-red-400 block mb-1">
              Publikasi & Informasi
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              Artikel & Edukasi Desa
            </h2>
          </div>
          <Link to="/artikel">
            <Button variant="outline" size="sm" icon={<ArrowRight className="w-4 h-4" />}>
              Lihat Semua Artikel
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {latestArticles.map((art) => (
            <ArticleCard key={art.id} article={art} />
          ))}
        </div>
      </section>

      {/* ========================================================= */}
      {/* GALLERY SNIPPET                                           */}
      {/* ========================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#D32F2F] dark:text-red-400 block mb-1">
              Dokumentasi Kegiatan
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
              Galeri Koperasi & Warga
            </h2>
          </div>
          <Link to="/galeri">
            <Button variant="outline" size="sm">
              Lihat Galeri Lengkap
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryData.slice(0, 6).map((item) => (
            <div key={item.id} className="relative aspect-4/3 rounded-2xl overflow-hidden group">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-4 flex flex-col justify-end">
                <span className="text-[10px] text-amber-400 font-bold uppercase">{item.category}</span>
                <h4 className="text-xs font-bold text-white line-clamp-1">{item.title}</h4>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ========================================================= */}
      {/* TESTIMONIALS & FAQ                                        */}
      {/* ========================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#D32F2F] dark:text-red-400 block mb-1">
            Kata Mereka & Pertanyaan
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            Suara Anggota & Pertanyaan Umum
          </h2>
        </div>

        <div className="space-y-12">
          <TestimonialsCarousel />
          <div>
            <h3 className="text-lg font-extrabold text-slate-900 dark:text-white mb-6">Pertanyaan Sering Diajukan (FAQ)</h3>
            <FAQAccordion />
          </div>
        </div>
      </section>

      {/* ========================================================= */}
      {/* JOIN CALL TO ACTION BANNER                                */}
      {/* ========================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-r from-[#D32F2F] via-red-700 to-amber-600 rounded-3xl p-8 sm:p-12 text-white shadow-2xl relative overflow-hidden flex flex-col lg:flex-row items-center justify-between gap-8">
          <div className="space-y-3 text-center lg:text-left max-w-xl">
            <span className="px-3 py-1 bg-white/20 text-white rounded-full text-xs font-extrabold uppercase">
              Gabung Sekarang
            </span>
            <h2 className="text-2xl sm:text-4xl font-black tracking-tight leading-tight">
              Mari Menjadi Bagian dari Kemandirian Desa Cipageran!
            </h2>
            <p className="text-xs sm:text-sm text-red-100 leading-relaxed">
              Dapatkan manfaat pinjaman permodalan, akses pupuk murah, kemudahan memasarkan produk UMKM, serta pembagian SHU tahunan.
            </p>
          </div>

          <div className="shrink-0 flex flex-col sm:flex-row gap-3">
            <Button
              variant="accent"
              size="lg"
              icon={<Users className="w-5 h-5" />}
              onClick={onOpenJoinModal}
            >
              Daftar Anggota Koperasi
            </Button>
            <Link to="/kontak">
              <Button
                variant="outline"
                size="lg"
                className="bg-white/10 hover:bg-white/20 text-white border-white/30"
              >
                Hubungi Sekretariat
              </Button>
            </Link>
          </div>
        </div>
      </section>

    </div>
  );
};
