import React from 'react';
import { Star, ShoppingCart, CheckCircle2 } from 'lucide-react';
import { Product } from '../types';
import { formatIDR, createWhatsAppLink } from '../utils/formatters';
import { Button } from './Button';
import { Badge } from './Badge';

interface ProductCardProps {
  product: Product;
  onSelectDetail?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onSelectDetail
}) => {
  const waMessage = `Halo Admin Koperasi Merah Putih Cipageran, saya berminat membeli produk:\n- Nama: ${product.name}\n- Harga: ${formatIDR(product.price)} / ${product.unit}\n- Produsen: ${product.producer}\n\nMohon konfirmasi ketersediaan stok dan total pembayaran. Terima kasih.`;
  const waLink = createWhatsAppLink("+6281234567890", waMessage);

  return (
    <div className="group relative bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden">
      {/* Image Container */}
      <div className="relative aspect-4/3 w-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 flex flex-col gap-1 z-10">
          <Badge variant="primary">
            {product.category}
          </Badge>
          {product.isFeatured && (
            <Badge variant="accent">
              Unggulan
            </Badge>
          )}
        </div>

        {/* Stock Badge */}
        <div className="absolute top-3 right-3 z-10">
          {product.stock > 0 ? (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-emerald-950/80 text-emerald-300 text-[10px] font-bold backdrop-blur-xs">
              <CheckCircle2 className="w-3 h-3 text-emerald-400" />
              Stok {product.stock}
            </span>
          ) : (
            <span className="px-2 py-0.5 rounded-md bg-slate-950/80 text-slate-300 text-[10px] font-bold backdrop-blur-xs">
              Habis
            </span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-1 text-amber-500 mb-1.5 text-xs font-semibold">
            <Star className="w-3.5 h-3.5 fill-current" />
            <span>{product.rating}</span>
            <span className="text-slate-400 font-normal">({product.reviewsCount} ulasan)</span>
          </div>

          <h3
            onClick={() => onSelectDetail && onSelectDetail(product)}
            className="text-sm font-bold text-slate-900 dark:text-white group-hover:text-[#D32F2F] dark:group-hover:text-red-400 transition-colors line-clamp-2 cursor-pointer mb-1 leading-snug"
          >
            {product.name}
          </h3>

          <p className="text-[11px] text-slate-500 dark:text-slate-400 mb-3 truncate">
            Produsen: {product.producer}
          </p>
        </div>

        <div>
          <div className="mb-4">
            <span className="text-base font-extrabold text-[#D32F2F] dark:text-red-400">
              {formatIDR(product.price)}
            </span>
            <span className="text-xs text-slate-400 font-normal ml-1">
              / {product.unit}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onSelectDetail && onSelectDetail(product)}
              className="w-full text-[11px]"
            >
              Detail
            </Button>
            <a
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full"
            >
              <Button
                variant="whatsapp"
                size="sm"
                icon={<ShoppingCart className="w-3.5 h-3.5" />}
                className="w-full text-[11px]"
              >
                Pesan WA
              </Button>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
