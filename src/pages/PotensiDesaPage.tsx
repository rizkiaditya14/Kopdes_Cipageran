import React, { useState } from 'react';
import { villagePotentialsData } from '../data/villagePotentialsData';
import { VillagePotentialCard } from '../components/VillagePotentialCard';
import { SEO } from '../components/SEO';
import { Badge } from '../components/Badge';

export const PotensiDesaPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('semua');

  const categories = [
    { key: 'semua', label: 'Semua Potensi' },
    { key: 'pertanian', label: 'Pertanian' },
    { key: 'perkebunan', label: 'Perkebunan' },
    { key: 'peternakan', label: 'Peternakan' },
    { key: 'perikanan', label: 'Perikanan' },
    { key: 'umkm', label: 'UMKM & Pangan' },
    { key: 'wisata', label: 'Agrowisata' },
    { key: 'kerajinan', label: 'Kerajinan Bambu' },
  ];

  const filteredPotentials = selectedCategory === 'semua'
    ? villagePotentialsData
    : villagePotentialsData.filter(p => p.category === selectedCategory);

  return (
    <div className="space-y-12 pb-16">
      <SEO
        title="Potensi Desa Cipageran Cimahi Utara | Pertanian, Peternakan & Wisata"
        description="Jelajahi potensi unggulan Desa Cipageran Cimahi Utara Kab. Bandung: beras organik, kopi Arabika, ternak sapi perah, kolam bioflok, UMKM dan agrowisata."
      />

      {/* Header Banner */}
      <section className="bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto text-center space-y-4 relative z-10">
          <Badge variant="accent">Komoditas & Peluang Investasi Desa</Badge>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            Potensi Ekonomi Desa Cipageran
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Kecamatan Ciparay / Cimahi Utara, Kabupaten Bandung, Provinsi Jawa Barat
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setSelectedCategory(cat.key)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat.key
                  ? 'bg-[#D32F2F] text-white shadow-md'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 border border-slate-200 dark:border-slate-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </section>

      {/* Grid of Village Potentials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPotentials.map((potential) => (
            <VillagePotentialCard key={potential.id} potential={potential} />
          ))}
        </div>
      </section>

      {/* Investment Information CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 text-white rounded-3xl p-8 sm:p-12 border border-slate-800 shadow-xl text-center space-y-4 max-w-4xl mx-auto">
          <span className="text-amber-400 text-xs font-bold uppercase tracking-wider">
            Kemitraan & Penanaman Modal
          </span>
          <h2 className="text-2xl sm:text-3xl font-black">
            Buka Peluang Usaha & Investasi di Desa Cipageran
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Koperasi Desa Merah Putih siap memfasilitasi izin lokal, ketersediaan lahan, pasokan bahan baku, serta kemitraan kelompok tani secara legal dan terpercaya.
          </p>
        </div>
      </section>
    </div>
  );
};
