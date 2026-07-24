import React from 'react';

export const SkeletonCard: React.FC = () => {
  return (
    <div className="bg-white dark:bg-slate-800/80 rounded-2xl p-4 border border-slate-200 dark:border-slate-700/60 shadow-xs animate-pulse">
      <div className="w-full h-48 bg-slate-200 dark:bg-slate-700 rounded-xl mb-4" />
      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded-sm w-1/3 mb-2" />
      <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-sm w-3/4 mb-3" />
      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded-sm w-full mb-2" />
      <div className="h-4 bg-slate-200 dark:bg-slate-700 rounded-sm w-2/3 mb-4" />
      <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-700">
        <div className="h-6 bg-slate-200 dark:bg-slate-700 rounded-sm w-1/4" />
        <div className="h-9 bg-slate-200 dark:bg-slate-700 rounded-xl w-1/3" />
      </div>
    </div>
  );
};
