import React, { useState } from 'react';
import { articlesData } from '../data/articlesData';
import { ArticleCard } from '../components/ArticleCard';
import { SearchBar } from '../components/SearchBar';
import { SEO } from '../components/SEO';
import { Badge } from '../components/Badge';

export const ArticlesPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['Semua', 'Berita Desa', 'Edukasi Koperasi', 'Tips UMKM', 'Pertanian Modern', 'Kegiatan'];

  const filteredArticles = articlesData.filter((art) => {
    const matchCategory = selectedCategory === 'Semua' || art.category === selectedCategory;
    const matchSearch = art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        art.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        art.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchCategory && matchSearch;
  });

  return (
    <div className="space-y-12 pb-16">
      <SEO
        title="Artikel & Edukasi Koperasi Desa Merah Putih Cipageran"
        description="Pusat publikasi berita desa, tips bisnis UMKM, teknik pertanian modern, dan edukasi keanggotaan Koperasi Merah Putih Cipageran."
      />

      {/* Header Banner */}
      <section className="bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto text-center space-y-4 relative z-10">
          <Badge variant="accent">Publikasi & Edukasi Desa</Badge>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            Artikel & Kabar Desa Cipageran
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Wawasan seputar digitalisasi koperasi, agribisnis modern, dan berita kegiatan warga Desa Cipageran.
          </p>
        </div>
      </section>

      {/* Main Container */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Controls */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs mb-8 space-y-4">
          <div className="w-full md:w-96">
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Cari artikel, berita, atau kata kunci..."
            />
          </div>

          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-[#D32F2F] text-white shadow-xs'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Articles Grid */}
        {filteredArticles.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredArticles.map((art) => (
              <ArticleCard key={art.id} article={art} />
            ))}
          </div>
        ) : (
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-12 text-center border border-slate-200 dark:border-slate-800">
            <p className="text-sm font-bold text-slate-700 dark:text-slate-300">
              Tidak ada artikel yang cocok dengan pencarian Anda.
            </p>
          </div>
        )}

      </section>
    </div>
  );
};
