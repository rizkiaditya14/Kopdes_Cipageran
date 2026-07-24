import React from 'react';
import { promosData } from '../data/promosData';
import { PromotionCard } from '../components/PromotionCard';
import { SEO } from '../components/SEO';
import { Badge } from '../components/Badge';

export const PromosPage: React.FC = () => {
  return (
    <div className="space-y-12 pb-16">
      <SEO
        title="Promo & Voucher Diskon Koperasi Merah Putih Cipageran"
        description="Dapatkan penawaran diskon sembako murah, potongan harga beras organik, dan promo produk UMKM spesial Koperasi Desa Cipageran."
      />

      {/* Header Banner */}
      <section className="bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto text-center space-y-4 relative z-10">
          <Badge variant="accent">Hemat & Menguntungkan</Badge>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            Promo & Diskon Belanja Desa
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Gunakan kode voucher saat memesan via WhatsApp untuk mendapatkan potongan harga spesial untuk anggota dan warga.
          </p>
        </div>
      </section>

      {/* Promos List */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        {promosData.map((promo) => (
          <PromotionCard key={promo.id} promo={promo} />
        ))}
      </section>
    </div>
  );
};
