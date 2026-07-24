import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, ShoppingCart, ArrowLeft, CheckCircle2, ShieldCheck, MapPin } from 'lucide-react';
import { productsData } from '../data/productsData';
import { formatIDR, createWhatsAppLink } from '../utils/formatters';
import { Button } from '../components/Button';
import { Badge } from '../components/Badge';
import { ProductCard } from '../components/ProductCard';
import { SEO } from '../components/SEO';
import { Product } from '../types';

interface ProductDetailPageProps {
  onSelectProductDetail: (product: Product) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({ onSelectProductDetail }) => {
  const { id } = useParams<{ id: string }>();

  const product = productsData.find((p) => p.id === id) || productsData[0];
  const relatedProducts = productsData.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  const waMessage = `Halo Admin Koperasi Merah Putih Cipageran, saya ingin memesan:\n- Nama Produk: ${product.name}\n- Harga: ${formatIDR(product.price)} / ${product.unit}\n- Produsen: ${product.producer}\n\nMohon petunjuk alamat pengiriman dan proses pembayaran. Terima kasih.`;
  const waLink = createWhatsAppLink("+6281234567890", waMessage);

  return (
    <div className="space-y-12 pb-16 pt-6">
      <SEO
        title={`${product.name} | Katalog Koperasi Cipageran`}
        description={product.description}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Link */}
        <Link to="/produk" className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-[#D32F2F] mb-6">
          <ArrowLeft className="w-4 h-4" /> Kembali ke Katalog Produk
        </Link>

        {/* Product Details Layout */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-slate-800 shadow-md grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Image Column */}
          <div className="lg:col-span-5">
            <div className="relative aspect-4/3 sm:aspect-square w-full rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 shadow-md">
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 flex flex-col gap-1.5">
                <Badge variant="primary">{product.category}</Badge>
                {product.isFeatured && <Badge variant="accent">Produk Unggulan</Badge>}
              </div>
            </div>
          </div>

          {/* Info Column */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
            <div>
              <div className="flex items-center gap-1.5 text-amber-500 mb-2 text-sm font-bold">
                <Star className="w-4 h-4 fill-current" />
                <span>{product.rating}</span>
                <span className="text-slate-400 font-normal">({product.reviewsCount} ulasan konsumen)</span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white leading-tight mb-3">
                {product.name}
              </h1>

              <div className="flex items-center gap-2 text-xs text-slate-500 mb-6">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-[#D32F2F]" /> Desa Cipageran
                </span>
                <span>•</span>
                <span>Produsen: <strong className="text-slate-800 dark:text-slate-200">{product.producer}</strong></span>
              </div>

              {/* Price Box */}
              <div className="bg-red-50 dark:bg-red-950/40 p-4 rounded-2xl border border-red-100 dark:border-red-900/50 mb-6 flex items-baseline gap-2">
                <span className="text-2xl sm:text-3xl font-black text-[#D32F2F] dark:text-red-400">
                  {formatIDR(product.price)}
                </span>
                <span className="text-xs text-slate-500 font-medium">
                  / {product.unit}
                </span>
              </div>

              {/* Description */}
              <div className="space-y-2 mb-6">
                <h3 className="text-xs font-extrabold uppercase text-slate-400 tracking-wider">
                  Deskripsi Produk
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* Guarantees */}
              <div className="grid grid-cols-2 gap-3 pt-4 border-t border-slate-100 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-400">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Stok Tersedia ({product.stock} {product.unit})</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
                  <span>Jaminan Higienis & Asli</span>
                </div>
              </div>
            </div>

            {/* Action Checkout */}
            <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="block"
              >
                <Button
                  variant="whatsapp"
                  size="lg"
                  icon={<ShoppingCart className="w-5 h-5" />}
                  className="w-full text-sm font-bold"
                >
                  Pesan Langsung via WhatsApp Admin Koperasi
                </Button>
              </a>
            </div>

          </div>

        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="mt-16">
            <h2 className="text-xl font-extrabold text-slate-900 dark:text-white mb-6">
              Produk Sejenis Lainnya
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p) => (
                <ProductCard key={p.id} product={p} onSelectDetail={onSelectProductDetail} />
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
