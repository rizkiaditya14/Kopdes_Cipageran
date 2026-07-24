/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { BackToTop } from './components/BackToTop';
import { JoinMemberModal } from './components/JoinMemberModal';

import { HomePage } from './pages/HomePage';
import { ProfilePage } from './pages/ProfilePage';
import { PotensiDesaPage } from './pages/PotensiDesaPage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ArticlesPage } from './pages/ArticlesPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { PromosPage } from './pages/PromosPage';
import { GalleryPage } from './pages/GalleryPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { Product } from './types';

function AppContent() {
  const [isJoinModalOpen, setIsJoinModalOpen] = useState(false);
  const navigate = useNavigate();

  const handleSelectProductDetail = (product: Product) => {
    navigate(`/produk/${product.id}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] dark:bg-slate-950 text-slate-800 dark:text-slate-100 flex flex-col font-sans transition-colors duration-200">
      <Navbar onOpenJoinModal={() => setIsJoinModalOpen(true)} />

      <main className="flex-1">
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                onOpenJoinModal={() => setIsJoinModalOpen(true)}
                onSelectProductDetail={handleSelectProductDetail}
              />
            }
          />
          <Route path="/profil" element={<ProfilePage />} />
          <Route path="/potensi-desa" element={<PotensiDesaPage />} />
          <Route
            path="/produk"
            element={<ProductsPage onSelectProductDetail={handleSelectProductDetail} />}
          />
          <Route
            path="/produk/:id"
            element={<ProductDetailPage onSelectProductDetail={handleSelectProductDetail} />}
          />
          <Route path="/artikel" element={<ArticlesPage />} />
          <Route path="/artikel/:slug" element={<ArticleDetailPage />} />
          <Route path="/promo" element={<PromosPage />} />
          <Route path="/galeri" element={<GalleryPage />} />
          <Route path="/kontak" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>

      <Footer />
      <FloatingWhatsApp />
      <BackToTop />

      <JoinMemberModal
        isOpen={isJoinModalOpen}
        onClose={() => setIsJoinModalOpen(false)}
      />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </ThemeProvider>
  );
}
