import React, { useState, useMemo } from 'react';
import { ShoppingBag } from 'lucide-react';
import { productsData } from '../data/productsData';
import { ProductCard } from '../components/ProductCard';
import { ProductFilter } from '../components/ProductFilter';
import { Pagination } from '../components/Pagination';
import { SEO } from '../components/SEO';
import { Badge } from '../components/Badge';
import { Product } from '../types';

interface ProductsPageProps {
  onSelectProductDetail: (product: Product) => void;
}

export const ProductsPage: React.FC<ProductsPageProps> = ({ onSelectProductDetail }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('Semua');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('featured');
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 8;

  const categories = [
    'Semua',
    'Beras',
    'Sembako',
    'Sayuran',
    'Buah',
    'Hasil Peternakan',
    'Olahan Pangan',
    'Produk UMKM',
    'Pupuk',
    'Bibit',
    'Kerajinan'
  ];

  // Filtering & Sorting
  const filteredProducts = useMemo(() => {
    return productsData.filter((product) => {
      const matchCategory = selectedCategory === 'Semua' || product.category === selectedCategory;
      const matchSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.producer.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCategory && matchSearch;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });
  }, [selectedCategory, searchQuery, sortBy]);

  // Pagination logic
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredProducts.slice(start, start + itemsPerPage);
  }, [filteredProducts, currentPage]);

  const handleCategoryChange = (cat: string) => {
    setSelectedCategory(cat);
    setCurrentPage(1);
  };

  const handleSearchChange = (q: string) => {
    setSearchQuery(q);
    setCurrentPage(1);
  };

  return (
    <div className="space-y-10 pb-16">
      <SEO
        title="Katalog Produk Koperasi & UMKM Desa Cipageran | Beras, Sayur & Sembako"
        description="Pesan langsung Beras Pandan Wangi Organik, Kopi Arabika, Susu Murni, Sayur Hidroponik, dan Sembako murah buatan warga Desa Cipageran."
      />

      {/* Header Banner */}
      <section className="bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto text-center space-y-4 relative z-10">
          <Badge variant="accent">E-Katalog Resmi Pasar Desa</Badge>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            Produk Koperasi & UMKM Cipageran
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Produk olahan pangan lokal, beras panen segar, sayuran hidroponik, dan kebutuhan sembako harian berkualitas tinggi.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ProductFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={handleCategoryChange}
          searchQuery={searchQuery}
          onSearchChange={handleSearchChange}
          sortBy={sortBy}
          onSortChange={setSortBy}
        />

        {/* Results Info */}
        <div className="flex items-center justify-between mb-6 text-xs text-slate-500 font-medium">
          <span>
            Menampilkan <strong className="text-slate-900 dark:text-white">{filteredProducts.length}</strong> produk
          </span>
          {searchQuery && (
            <span>Kata kunci: "{searchQuery}"</span>
          )}
        </div>

        {/* Product Cards Grid */}
        {paginatedProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {paginatedProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onSelectDetail={onSelectProductDetail}
              />
            ))}
          </div>
        ) : (
          <div className="bg-white dark:bg-slate-900 rounded-2xl p-12 text-center border border-slate-200 dark:border-slate-800 space-y-3">
            <ShoppingBag className="w-12 h-12 text-slate-300 mx-auto" />
            <h3 className="text-base font-bold text-slate-800 dark:text-slate-200">
              Tidak ada produk ditemukan
            </h3>
            <p className="text-xs text-slate-500">
              Coba ganti kata kunci pencarian atau pilih kategori produk yang lain.
            </p>
          </div>
        )}

        {/* Pagination */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={setCurrentPage}
        />
      </section>
    </div>
  );
};
