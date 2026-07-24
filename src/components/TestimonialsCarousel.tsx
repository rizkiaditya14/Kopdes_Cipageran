import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { testimonialsData } from '../data/faqData';

export const TestimonialsCarousel: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonialsData.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonialsData.length) % testimonialsData.length);
  };

  const current = testimonialsData[currentIndex];

  return (
    <div className="relative bg-white dark:bg-slate-900 rounded-3xl p-8 sm:p-12 border border-slate-200 dark:border-slate-800 shadow-xl overflow-hidden">
      <Quote className="absolute top-6 right-8 w-20 h-20 text-slate-100 dark:text-slate-800/40 pointer-events-none" />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        {/* Rating Stars */}
        <div className="flex justify-center gap-1 text-amber-400 mb-6">
          {Array.from({ length: current.rating }).map((_, i) => (
            <Star key={i} className="w-5 h-5 fill-current" />
          ))}
        </div>

        {/* Comment */}
        <p className="text-base sm:text-xl font-medium text-slate-800 dark:text-slate-100 leading-relaxed italic mb-8">
          "{current.comment}"
        </p>

        {/* Author details */}
        <div className="flex items-center justify-center gap-4">
          <img
            src={current.avatar}
            alt={current.name}
            className="w-14 h-14 rounded-full object-cover border-2 border-[#D32F2F] shadow-md"
          />
          <div className="text-left">
            <h4 className="text-base font-bold text-slate-900 dark:text-white">
              {current.name}
            </h4>
            <span className="text-xs text-[#D32F2F] dark:text-red-400 font-semibold block">
              {current.role}
            </span>
          </div>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between absolute inset-x-4 top-1/2 -translate-y-1/2 pointer-events-none">
        <button
          onClick={handlePrev}
          className="p-2.5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 shadow-md hover:bg-slate-100 dark:hover:bg-slate-700 pointer-events-auto transition-transform active:scale-90"
          aria-label="Previous testimonial"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          onClick={handleNext}
          className="p-2.5 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 shadow-md hover:bg-slate-100 dark:hover:bg-slate-700 pointer-events-auto transition-transform active:scale-90"
          aria-label="Next testimonial"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Pagination Indicators */}
      <div className="flex justify-center gap-2 mt-8">
        {testimonialsData.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrentIndex(i)}
            className={`h-2 rounded-full transition-all cursor-pointer ${
              i === currentIndex ? 'w-8 bg-[#D32F2F]' : 'w-2 bg-slate-300 dark:bg-slate-700'
            }`}
            aria-label={`Go to slide ${i + 1}`}
          />
        ))}
      </div>
    </div>
  );
};
