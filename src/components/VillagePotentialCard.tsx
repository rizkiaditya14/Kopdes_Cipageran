import React, { useState } from 'react';
import { Sprout, Trees, Milk, Fish, ShoppingBag, Compass, Palette, MapPin, TrendingUp, Briefcase } from 'lucide-react';
import { VillagePotential } from '../types';
import { Modal } from './Modal';
import { Button } from './Button';

interface VillagePotentialCardProps {
  potential: VillagePotential;
}

export const VillagePotentialCard: React.FC<VillagePotentialCardProps> = ({ potential }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const renderIcon = (name: string) => {
    switch (name) {
      case 'Sprout': return <Sprout className="w-5 h-5 text-emerald-500" />;
      case 'Trees': return <Trees className="w-5 h-5 text-emerald-600" />;
      case 'Milk': return <Milk className="w-5 h-5 text-amber-500" />;
      case 'Fish': return <Fish className="w-5 h-5 text-sky-500" />;
      case 'ShoppingBag': return <ShoppingBag className="w-5 h-5 text-red-500" />;
      case 'Compass': return <Compass className="w-5 h-5 text-purple-500" />;
      case 'Palette': return <Palette className="w-5 h-5 text-pink-500" />;
      default: return <Sprout className="w-5 h-5 text-emerald-500" />;
    }
  };

  return (
    <>
      <div className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between">
        <div>
          {/* Cover image */}
          <div className="relative aspect-16/10 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
            <img
              src={potential.image}
              alt={potential.title}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute top-3 left-3 bg-white/90 dark:bg-slate-900/90 backdrop-blur-xs p-2 rounded-xl shadow-md border border-slate-200 dark:border-slate-700">
              {renderIcon(potential.iconName)}
            </div>
            <div className="absolute bottom-3 left-3 right-3 flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-950/70 text-slate-200 text-xs backdrop-blur-xs">
              <MapPin className="w-3.5 h-3.5 text-[#D32F2F] shrink-0" />
              <span className="truncate">{potential.location}</span>
            </div>
          </div>

          <div className="p-5">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#D32F2F] dark:text-red-400 block mb-1">
              Potensi {potential.category}
            </span>

            <h3 className="text-base font-extrabold text-slate-900 dark:text-white leading-snug mb-2">
              {potential.title}
            </h3>

            <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed mb-4">
              {potential.description}
            </p>
          </div>
        </div>

        <div className="px-5 pb-5 pt-2 border-t border-slate-100 dark:border-slate-800">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setIsModalOpen(true)}
            className="w-full text-xs"
          >
            Pelajari Peluang Investasi
          </Button>
        </div>
      </div>

      {/* Detail Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={potential.title}
        maxWidth="lg"
      >
        <div className="space-y-4">
          <div className="aspect-16/9 rounded-xl overflow-hidden">
            <img src={potential.image} alt={potential.title} className="w-full h-full object-cover" />
          </div>

          <div>
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider block mb-1">Lokasi Potensi</span>
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#D32F2F]" />
              {potential.location}
            </p>
          </div>

          <div className="bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl border border-slate-200 dark:border-slate-700">
            <h4 className="text-xs font-extrabold text-[#D32F2F] uppercase tracking-wide flex items-center gap-1.5 mb-1.5">
              <TrendingUp className="w-4 h-4" /> Nilai Ekonomis
            </h4>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
              {potential.economicValue}
            </p>
          </div>

          <div className="bg-amber-50 dark:bg-amber-950/30 p-4 rounded-xl border border-amber-200 dark:border-amber-800/50">
            <h4 className="text-xs font-extrabold text-amber-800 dark:text-amber-400 uppercase tracking-wide flex items-center gap-1.5 mb-1.5">
              <Briefcase className="w-4 h-4" /> Peluang Kemitraan & Investasi
            </h4>
            <p className="text-xs text-amber-900 dark:text-amber-200 leading-relaxed">
              {potential.investmentOpportunity}
            </p>
          </div>

          <div className="pt-2 flex justify-end">
            <Button variant="primary" size="md" onClick={() => setIsModalOpen(false)}>
              Tutup InformasI
            </Button>
          </div>
        </div>
      </Modal>
    </>
  );
};
