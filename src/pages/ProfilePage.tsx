import React from 'react';
import { Shield, Award, Users, FileCheck, Phone, CheckCircle2 } from 'lucide-react';
import { cooperativeProfile, boardMembers } from '../data/cooperativeData';
import { SEO } from '../components/SEO';
import { Badge } from '../components/Badge';

export const ProfilePage: React.FC = () => {
  return (
    <div className="space-y-16 pb-16">
      <SEO
        title="Profil Koperasi Desa Merah Putih Cipageran | Sejarah & Pengurus"
        description="Profil resmi, sejarah pendirian, visi misi, legalitas AHU, dan susunan pengurus Koperasi Desa Merah Putih Desa Cipageran Cimahi Utara."
      />

      {/* Header Banner */}
      <section className="bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto text-center space-y-4 relative z-10">
          <Badge variant="accent">Profil Resmi Organization</Badge>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            Profil Koperasi Desa Merah Putih
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            {cooperativeProfile.legality.subDistrict}, {cooperativeProfile.legality.district}, {cooperativeProfile.legality.regency}, {cooperativeProfile.legality.province}
          </p>
        </div>
      </section>

      {/* Sejarah & Latar Belakang */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-4">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#D32F2F] dark:text-red-400">
              Sejarah Pendirian
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white leading-tight">
              Lahir dari Semangat Gotong Royong Petani & UMKM Cipageran
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              {cooperativeProfile.history}
            </p>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Hingga hari ini, Koperasi telah melayani lebih dari 480 anggota terdaftar dengan jaringan pasokan beras organik, sayur segar, dan olahan pangan UMKM yang terintegrasi secara digital.
            </p>
          </div>

          <div className="lg:col-span-5 bg-slate-50 dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-md">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2 border-b border-slate-200 dark:border-slate-800 pb-3">
              <FileCheck className="w-5 h-5 text-[#D32F2F]" />
              Legalitas Resmi Badan Hukum
            </h3>

            <div className="space-y-4 text-xs">
              <div>
                <span className="text-slate-400 font-medium block">Nomor SK Badan Hukum (AHU)</span>
                <span className="text-sm font-bold text-slate-900 dark:text-white">{cooperativeProfile.legality.ahuNumber}</span>
              </div>
              <div>
                <span className="text-slate-400 font-medium block">Nomor Induk Berusaha (NIB)</span>
                <span className="text-sm font-bold text-slate-900 dark:text-white">{cooperativeProfile.legality.nibNumber}</span>
              </div>
              <div>
                <span className="text-slate-400 font-medium block">Izin Usaha Koperasi (SIUP)</span>
                <span className="text-sm font-bold text-slate-900 dark:text-white">{cooperativeProfile.legality.siupNumber}</span>
              </div>
              <div>
                <span className="text-slate-400 font-medium block">Tahun Berdiri</span>
                <span className="text-sm font-bold text-[#D32F2F]">{cooperativeProfile.legality.establishedYear}</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visi & Misi */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-red-900 via-[#D32F2F] to-amber-600 rounded-3xl p-8 sm:p-12 text-white shadow-xl space-y-8">
          <div className="max-w-3xl">
            <span className="px-3 py-1 bg-white/20 text-white rounded-full text-xs font-bold uppercase mb-2 inline-block">
              Visi Koperasi
            </span>
            <h3 className="text-xl sm:text-3xl font-black leading-snug">
              "{cooperativeProfile.vision}"
            </h3>
          </div>

          <div className="pt-6 border-t border-white/20">
            <span className="text-xs font-bold text-amber-300 uppercase tracking-wider block mb-4">
              Misi Strategis:
            </span>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
              {cooperativeProfile.missions.map((misi, idx) => (
                <div key={idx} className="flex items-start gap-3 bg-white/10 p-4 rounded-xl backdrop-blur-xs">
                  <CheckCircle2 className="w-5 h-5 text-amber-300 shrink-0 mt-0.5" />
                  <span className="leading-relaxed">{misi}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Timeline Perkembangan */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#D32F2F] dark:text-red-400 block mb-1">
            Jejak Langkah
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            Timeline Perkembangan Koperasi (2018 - 2026)
          </h2>
        </div>

        <div className="relative border-l-2 border-red-200 dark:border-red-950 ml-4 sm:ml-32 space-y-8">
          {cooperativeProfile.timeline.map((item, idx) => (
            <div key={idx} className="relative pl-6 sm:pl-8 group">
              <div className="absolute -left-2.5 top-1.5 w-5 h-5 rounded-full bg-[#D32F2F] border-4 border-white dark:border-slate-900 shadow-md group-hover:scale-125 transition-transform" />
              <div className="sm:absolute sm:-left-32 sm:top-1 text-sm font-extrabold text-[#D32F2F] dark:text-red-400">
                Tahun {item.year}
              </div>
              <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xs">
                <h4 className="text-base font-extrabold text-slate-900 dark:text-white mb-1">
                  {item.title}
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Susunan Pengurus */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs font-extrabold uppercase tracking-wider text-[#D32F2F] dark:text-red-400 block mb-1">
            Struktur Organisasi
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
            Pengurus Koperasi Desa Merah Putih
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {boardMembers.map((member) => (
            <div key={member.id} className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200 dark:border-slate-800 shadow-xs text-center flex flex-col justify-between">
              <div>
                <img
                  src={member.photo}
                  alt={member.name}
                  className="w-24 h-24 rounded-full object-cover mx-auto mb-4 border-2 border-[#D32F2F] shadow-md"
                />
                <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">
                  {member.name}
                </h3>
                <span className="inline-block px-3 py-1 rounded-full bg-red-50 dark:bg-red-950/60 text-[#D32F2F] dark:text-red-400 text-xs font-bold mb-3">
                  {member.role}
                </span>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
                  {member.bio}
                </p>
              </div>

              {member.phone && (
                <div className="pt-3 border-t border-slate-100 dark:border-slate-800 text-xs font-medium text-slate-500 flex items-center justify-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-emerald-500" />
                  <span>{member.phone}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};
