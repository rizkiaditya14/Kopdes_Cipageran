import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Calendar, User, Eye, ArrowLeft, Share2, Check, Tag } from 'lucide-react';
import { articlesData } from '../data/articlesData';
import { ArticleCard } from '../components/ArticleCard';
import { SEO } from '../components/SEO';
import { Badge } from '../components/Badge';

export const ArticleDetailPage: React.FC = () => {
  const { slug } = useParams<{ slug: string }>();
  const [copied, setCopied] = useState(false);

  const article = articlesData.find((a) => a.slug === slug) || articlesData[0];
  const relatedArticles = articlesData.filter((a) => a.id !== article.id).slice(0, 3);

  const handleShareCopy = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-12 pb-16 pt-6">
      <SEO
        title={`${article.title} | Koperasi Merah Putih Cipageran`}
        description={article.summary}
        image={article.image}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back navigation */}
        <Link to="/artikel" className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-[#D32F2F] mb-6">
          <ArrowLeft className="w-4 h-4" /> Kembali ke Daftar Artikel
        </Link>

        <article className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-10 border border-slate-200 dark:border-slate-800 shadow-md space-y-6">
          
          <div className="space-y-3">
            <Badge variant="primary">{article.category}</Badge>

            <h1 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white leading-tight">
              {article.title}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 pt-2 border-b border-slate-100 dark:border-slate-800 pb-4">
              <span className="flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-[#D32F2F]" /> {article.date}
              </span>
              <span className="flex items-center gap-1">
                <User className="w-3.5 h-3.5 text-[#FFC107]" /> Penulis: <strong>{article.author}</strong>
              </span>
              <span className="flex items-center gap-1">
                <Eye className="w-3.5 h-3.5 text-slate-400" /> {article.views} Pembaca
              </span>
              <span>•</span>
              <span>Waktu baca: {article.readTime}</span>
            </div>
          </div>

          {/* Banner Image */}
          <div className="aspect-16/9 w-full rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800">
            <img src={article.image} alt={article.title} className="w-full h-full object-cover" />
          </div>

          {/* Summary Callout */}
          <div className="bg-red-50 dark:bg-red-950/40 p-5 rounded-2xl border-l-4 border-[#D32F2F] italic text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
            "{article.summary}"
          </div>

          {/* Paragraphs Content */}
          <div className="space-y-4 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {article.content.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {/* Tags & Share */}
          <div className="pt-6 border-t border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <Tag className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              {article.tags.map((tag, i) => (
                <span key={i} className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-[11px] font-medium text-slate-600 dark:text-slate-300">
                  #{tag}
                </span>
              ))}
            </div>

            <button
              onClick={handleShareCopy}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Share2 className="w-4 h-4" />}
              <span>{copied ? 'Tautan Tersalin' : 'Bagikan Artikel'}</span>
            </button>
          </div>

        </article>

        {/* Related Articles */}
        {relatedArticles.length > 0 && (
          <div className="mt-12 space-y-6">
            <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
              Artikel Terkait Lainnya
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedArticles.map((art) => (
                <ArticleCard key={art.id} article={art} />
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
