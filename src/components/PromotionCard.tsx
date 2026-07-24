import React, { useState } from 'react';
import { Tag, Copy, Check, Info, ShoppingBag } from 'lucide-react';
import { Promotion } from '../types';
import { createWhatsAppLink } from '../utils/formatters';
import { Button } from './Button';
import { Badge } from './Badge';

interface PromotionCardProps {
  promo: Promotion;
}

export const PromotionCard: React.FC<PromotionCardProps> = ({ promo }) => {
  const [copied, setCopied] = useState(false);
  const [showTerms, setShowTerms] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(promo.voucherCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const waMessage = `Halo Admin Koperasi Merah Putih Cipageran, saya ingin mengklaim promo:\n- Judul: ${promo.title}\n- Kode Voucher: ${promo.voucherCode}\n\nMohon bantuannya untuk mengaktifkan diskon belanja saya. Terima kasih.`;
  const waLink = createWhatsAppLink("+6281234567890", waMessage);

  return (
    <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-md overflow-hidden flex flex-col md:flex-row">
      {/* Banner Image */}
      <div className="relative md:w-2/5 aspect-16/9 md:aspect-auto bg-slate-100 dark:bg-slate-800 overflow-hidden">
        <img
          src={promo.banner}
          alt={promo.title}
          loading="lazy"
          className="w-full h-full object-cover"
        />
        {promo.discountPercentage && (
          <div className="absolute top-4 left-4 bg-[#D32F2F] text-white px-3 py-1.5 rounded-xl font-extrabold text-sm shadow-md flex items-center gap-1">
            <Tag className="w-4 h-4 text-amber-300" />
            <span>Diskon {promo.discountPercentage}%</span>
          </div>
        )}
      </div>

      {/* Details */}
      <div className="p-6 md:w-3/5 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between gap-2 mb-2">
            <Badge variant="accent">
              Status: {promo.status === 'active' ? 'Berlangsung' : 'Mendatang'}
            </Badge>
            <span className="text-xs text-slate-400">
              Berlaku s/d: {new Date(promo.expiryDate).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}
            </span>
          </div>

          <h3 className="text-lg font-extrabold text-slate-900 dark:text-white leading-snug mb-2">
            {promo.title}
          </h3>

          <p className="text-xs text-slate-600 dark:text-slate-300 mb-4 leading-relaxed">
            {promo.description}
          </p>

          {/* Voucher Code Box */}
          <div className="bg-slate-50 dark:bg-slate-800/80 rounded-xl p-3 border border-dashed border-slate-300 dark:border-slate-700 flex items-center justify-between mb-4">
            <div>
              <span className="text-[10px] uppercase font-bold text-slate-400 block">Kode Voucher</span>
              <span className="text-sm font-mono font-extrabold text-[#D32F2F] dark:text-red-400 tracking-wider">
                {promo.voucherCode}
              </span>
            </div>

            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-white dark:bg-slate-700 rounded-lg text-xs font-bold text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-600 hover:bg-slate-100 transition-all cursor-pointer"
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-500" />
                  <span className="text-emerald-600 dark:text-emerald-400">Tersalin!</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Salin Kode</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div>
          {/* Terms Toggle */}
          <button
            onClick={() => setShowTerms(!showTerms)}
            className="flex items-center gap-1 text-xs text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 mb-4 cursor-pointer font-medium"
          >
            <Info className="w-3.5 h-3.5" />
            <span>{showTerms ? 'Sembunyikan Syarat & Ketentuan' : 'Lihat Syarat & Ketentuan'}</span>
          </button>

          {showTerms && (
            <ul className="mb-4 bg-slate-50 dark:bg-slate-800/40 p-3 rounded-xl space-y-1.5 text-[11px] text-slate-600 dark:text-slate-400 list-disc list-inside">
              {promo.terms.map((term, i) => (
                <li key={i}>{term}</li>
              ))}
            </ul>
          )}

          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <Button
              variant="whatsapp"
              size="md"
              icon={<ShoppingBag className="w-4 h-4" />}
              className="w-full"
            >
              Klaim Promo via WhatsApp
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
};
