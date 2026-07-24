import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Home } from 'lucide-react';
import { Button } from '../components/Button';
import { SEO } from '../components/SEO';

export const NotFoundPage: React.FC = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16">
      <SEO title="Halaman Tidak Ditemukan | Koperasi Merah Putih Cipageran" />

      <div className="text-center space-y-6 max-w-md">
        <div className="w-20 h-20 bg-red-50 dark:bg-red-950/50 text-[#D32F2F] rounded-3xl flex items-center justify-center mx-auto shadow-lg">
          <Shield className="w-10 h-10" />
        </div>

        <h1 className="text-4xl font-black text-slate-900 dark:text-white">
          404 - Halaman Tidak Ditemukan
        </h1>

        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
          Maaf, halaman yang Anda cari mungkin telah dipindahkan atau tautan tidak valid. Silakan kembali ke Beranda Koperasi.
        </p>

        <div>
          <Link to="/">
            <Button variant="primary" size="lg" icon={<Home className="w-5 h-5" />}>
              Kembali ke Beranda
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};
