import React, { useState } from 'react';
import { galleryData } from '../data/galleryData';
import { GalleryItem } from '../types';
import { Modal } from '../components/Modal';
import { SEO } from '../components/SEO';
import { Badge } from '../components/Badge';

export const GalleryPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [activeImage, setActiveImage] = useState<GalleryItem | null>(null);

  const categories = ['Semua', 'Pelatihan', 'Rapat', 'UMKM', 'Produk', 'Panen', 'Kegiatan Sosial'];

  const filteredItems = selectedCategory === 'Semua'
    ? galleryData
    : galleryData.filter(g => g.category === selectedCategory);

  return (
    <div className="space-y-12 pb-16">
      <SEO
        title="Galeri Dokumentasi Kegiatan Koperasi & Warga Cipageran"
        description="Dokumentasi foto Rapat Anggota Tahunan, panen raya padi organik, pelatihan UMKM, dan bakti sosial Koperasi Merah Putih Cipageran."
      />

      {/* Header Banner */}
      <section className="bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto text-center space-y-4 relative z-10">
          <Badge variant="accent">Dokumentasi Warga</Badge>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            Galeri Kegiatan Koperasi & Desa
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Merekam momen kebersamaan, panen raya, hingga pelatihan kewirausahaan di Desa Cipageran.
          </p>
        </div>
      </section>

      {/* Filter Tabs */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#D32F2F] text-white shadow-md'
                  : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 border border-slate-200 dark:border-slate-800'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setActiveImage(item)}
              className="group bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 shadow-xs hover:shadow-xl transition-all cursor-pointer"
            >
              <div className="relative aspect-4/3 overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-3 left-3 z-10">
                  <Badge variant="accent">{item.category}</Badge>
                </div>
              </div>

              <div className="p-4">
                <span className="text-[11px] text-slate-400 font-medium block mb-1">{item.date}</span>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-[#D32F2F] dark:group-hover:text-red-400 transition-colors line-clamp-1">
                  {item.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      <Modal
        isOpen={!!activeImage}
        onClose={() => setActiveImage(null)}
        title={activeImage?.title}
        maxWidth="xl"
      >
        {activeImage && (
          <div className="space-y-4">
            <div className="aspect-16/10 rounded-2xl overflow-hidden">
              <img src={activeImage.image} alt={activeImage.title} className="w-full h-full object-cover" />
            </div>
            <div className="flex items-center justify-between gap-2 text-xs text-slate-400">
              <Badge variant="primary">{activeImage.category}</Badge>
              <span>{activeImage.date}</span>
            </div>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              {activeImage.description}
            </p>
          </div>
        )}
      </Modal>

    </div>
  );
};
