import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Shield, Phone, Mail, MapPin, Send, CheckCircle2, Instagram, Facebook } from 'lucide-react';
import { cooperativeProfile } from '../data/cooperativeData';

export const Footer: React.FC = () => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setIsSubscribed(true);
      setNewsletterEmail('');
      setTimeout(() => setIsSubscribed(false), 4000);
    }
  };

  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-12 border-t border-slate-800 relative overflow-hidden">
      {/* Decorative Light Glows */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-900/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber-900/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          
          {/* Brand & Address Column (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="flex items-center justify-center w-10 h-10 bg-gradient-to-br from-[#D32F2F] to-[#b71c1c] text-white rounded-xl shadow-md">
                <Shield className="w-5 h-5 text-amber-300" />
              </div>
              <span className="text-lg font-bold text-white tracking-tight">
                Koperasi Desa <span className="text-[#D32F2F]">Merah Putih</span>
              </span>
            </Link>

            <p className="text-xs text-slate-400 leading-relaxed max-w-md">
              {cooperativeProfile.shortDescription}
            </p>

            <div className="space-y-2.5 pt-2 text-xs text-slate-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#D32F2F] shrink-0 mt-0.5" />
                <span>
                  {cooperativeProfile.legality.address}, {cooperativeProfile.legality.subDistrict}, {cooperativeProfile.legality.district}, {cooperativeProfile.legality.regency}, {cooperativeProfile.legality.province} 40381
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#FFC107] shrink-0" />
                <span>+62 812-3456-7890 / +62 813-9876-5432</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>info@koperasi-cipageran.desa.id</span>
              </div>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-l-2 border-[#D32F2F] pl-2.5">
              Menu Utama
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <Link to="/" className="hover:text-white transition-colors">Beranda</Link>
              </li>
              <li>
                <Link to="/profil" className="hover:text-white transition-colors">Profil Koperasi</Link>
              </li>
              <li>
                <Link to="/potensi-desa" className="hover:text-white transition-colors">Potensi Desa Cipageran</Link>
              </li>
              <li>
                <Link to="/produk" className="hover:text-white transition-colors">Katalog Produk UMKM</Link>
              </li>
              <li>
                <Link to="/artikel" className="hover:text-white transition-colors">Artikel & Edukasi</Link>
              </li>
              <li>
                <Link to="/promo" className="hover:text-white transition-colors">Promo & Diskon</Link>
              </li>
            </ul>
          </div>

          {/* Layanan & Keanggotaan Column */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-l-2 border-[#FFC107] pl-2.5">
              Informasi Resmi
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              <li>
                <Link to="/galeri" className="hover:text-white transition-colors">Galeri Kegiatan</Link>
              </li>
              <li>
                <Link to="/kontak" className="hover:text-white transition-colors">Kontak & Lokasi</Link>
              </li>
              <li className="pt-2 text-[11px] text-slate-500">
                AHU: {cooperativeProfile.legality.ahuNumber}
              </li>
              <li className="text-[11px] text-slate-500">
                NIB: {cooperativeProfile.legality.nibNumber}
              </li>
              <li className="text-[11px] text-slate-500">
                SIUP: {cooperativeProfile.legality.siupNumber}
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-l-2 border-emerald-500 pl-2.5">
              Buletin Desa
            </h4>
            <p className="text-xs text-slate-400 mb-3 leading-relaxed">
              Dapatkan berita terbaru seputar harga komoditas panen, info promo sembako, dan jadwal kegiatan warga.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="Masukkan Email Anda"
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-[#D32F2F]"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-1.5 bottom-1.5 px-3 bg-[#D32F2F] hover:bg-red-700 text-white rounded-lg text-xs font-bold transition-colors flex items-center justify-center cursor-pointer"
                  aria-label="Subscribe Newsletter"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
              {isSubscribed && (
                <div className="flex items-center gap-1.5 text-emerald-400 text-xs pt-1">
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Terima kasih! Anda telah berlangganan.</span>
                </div>
              )}
            </form>

            <div className="pt-4">
              <span className="text-xs font-semibold text-slate-400 block mb-2">Sosial Media Resmi:</span>
              <div className="flex items-center gap-2">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:bg-[#D32F2F] hover:text-white text-slate-400 transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="w-4 h-4" />
                </a>
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-lg bg-slate-900 border border-slate-800 hover:bg-blue-600 hover:text-white text-slate-400 transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} Koperasi Desa Merah Putih Desa Cipageran. Hak Cipta Dilindungi Undang-Undang.
          </div>
          <div className="flex items-center gap-4 text-[11px]">
            <span>Portal Digitalisasi Ekonomi Desa</span>
            <span>•</span>
            <span>Cipageran, Cimahi Utara, Bandung</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
