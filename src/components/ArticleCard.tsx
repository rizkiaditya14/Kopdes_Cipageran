import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, User, Eye, ArrowRight } from 'lucide-react';
import { Article } from '../types';
import { Badge } from './Badge';

interface ArticleCardProps {
  article: Article;
}

export const ArticleCard: React.FC<ArticleCardProps> = ({ article }) => {
  return (
    <article className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden">
      {/* Thumbnail */}
      <div className="relative aspect-16/9 w-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
        <img
          src={article.image}
          alt={article.title}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 z-10">
          <Badge variant="primary">
            {article.category}
          </Badge>
        </div>
      </div>

      {/* Body */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Metadata */}
          <div className="flex flex-wrap items-center gap-3 text-[11px] text-slate-400 mb-2">
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3 text-[#D32F2F]" />
              {article.date}
            </span>
            <span className="flex items-center gap-1">
              <User className="w-3 h-3 text-[#FFC107]" />
              {article.author}
            </span>
            <span className="flex items-center gap-1 ml-auto">
              <Eye className="w-3 h-3 text-slate-400" />
              {article.views}
            </span>
          </div>

          <Link to={`/artikel/${article.slug}`}>
            <h3 className="text-base font-bold text-slate-900 dark:text-white group-hover:text-[#D32F2F] dark:group-hover:text-red-400 transition-colors line-clamp-2 leading-snug mb-2">
              {article.title}
            </h3>
          </Link>

          <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed mb-4">
            {article.summary}
          </p>
        </div>

        <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
          <span className="text-[11px] font-medium text-slate-400">
            Waktu baca: {article.readTime}
          </span>
          <Link
            to={`/artikel/${article.slug}`}
            className="inline-flex items-center gap-1 text-xs font-bold text-[#D32F2F] hover:text-red-700 dark:text-red-400 group/btn"
          >
            <span>Baca Selengkapnya</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
          </Link>
        </div>
      </div>
    </article>
  );
};
