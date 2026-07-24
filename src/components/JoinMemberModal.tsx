import React, { useState } from 'react';
import { Shield, CheckCircle2, Send, User, Phone, MapPin, Briefcase } from 'lucide-react';
import { Modal } from './Modal';
import { Button } from './Button';
import { createWhatsAppLink } from '../utils/formatters';

interface JoinMemberModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const JoinMemberModal: React.FC<JoinMemberModalProps> = ({ isOpen, onClose }) => {
  const [formType, setFormType] = useState<'anggota' | 'umkm'>('anggota');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [nik, setNik] = useState('');
  const [address, setAddress] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const resetForm = () => {
    setIsSubmitted(false);
    setFullName('');
    setPhone('');
    setNik('');
    setAddress('');
    setBusinessName('');
    onClose();
  };

  const generateWaMessage = () => {
    if (formType === 'anggota') {
      return `Halo Pengurus Koperasi Merah Putih Cipageran, saya ingin mendaftar keanggotaan baru:\n- Nama Lengkap: ${fullName}\n- No. WhatsApp: ${phone}\n- NIK: ${nik}\n- Alamat: ${address}\n\nMohon petunjuk langkah verifikasi selanjutnya. Terima kasih.`;
    } else {
      return `Halo Pengurus Koperasi Merah Putih Cipageran, saya ingin mendaftar Kemitraan UMKM Desa:\n- Nama Pemilik: ${fullName}\n- Nama Usaha/Produk: ${businessName}\n- No. WhatsApp: ${phone}\n- Alamat Produksi: ${address}\n\nMohon bantuannya untuk proses kurasi dan pendaftaran e-katalog. Terima kasih.`;
    }
  };

  const waLink = createWhatsAppLink("+6281234567890", generateWaMessage());

  return (
    <Modal
      isOpen={isOpen}
      onClose={resetForm}
      title={formType === 'anggota' ? 'Formulir Pendaftaran Anggota Koperasi' : 'Formulir Kemitraan UMKM Desa'}
      maxWidth="lg"
    >
      {/* Type Switcher */}
      <div className="grid grid-cols-2 gap-2 p-1 bg-slate-100 dark:bg-slate-800 rounded-xl mb-6">
        <button
          type="button"
          onClick={() => setFormType('anggota')}
          className={`py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
            formType === 'anggota'
              ? 'bg-white dark:bg-slate-900 text-[#D32F2F] shadow-xs'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          Daftar Anggota Koperasi
        </button>
        <button
          type="button"
          onClick={() => setFormType('umkm')}
          className={`py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
            formType === 'umkm'
              ? 'bg-white dark:bg-slate-900 text-[#D32F2F] shadow-xs'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          Daftar Kemitraan UMKM
        </button>
      </div>

      {!isSubmitted ? (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Nama Lengkap (Sesuai KTP)
            </label>
            <div className="relative">
              <User className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Contoh: Budi Santoso"
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs bg-white dark:bg-slate-800 focus:ring-2 focus:ring-[#D32F2F] focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                Nomor WhatsApp Active
              </label>
              <div className="relative">
                <Phone className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="08123456789"
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs bg-white dark:bg-slate-800 focus:ring-2 focus:ring-[#D32F2F] focus:outline-none"
                />
              </div>
            </div>

            <div>
              {formType === 'anggota' ? (
                <>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    NIK KTP
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={16}
                    value={nik}
                    onChange={(e) => setNik(e.target.value)}
                    placeholder="3204xxxxxxxxxxxx"
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs bg-white dark:bg-slate-800 focus:ring-2 focus:ring-[#D32F2F] focus:outline-none"
                  />
                </>
              ) : (
                <>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Nama Usaha / Produk
                  </label>
                  <div className="relative">
                    <Briefcase className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
                    <input
                      type="text"
                      required
                      value={businessName}
                      onChange={(e) => setBusinessName(e.target.value)}
                      placeholder="Keripik Tempe Cipageran"
                      className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs bg-white dark:bg-slate-800 focus:ring-2 focus:ring-[#D32F2F] focus:outline-none"
                    />
                  </div>
                </>
              )}
            </div>
          </div>

          <div>
            <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
              Alamat Lengkap RT/RW di Desa Cipageran
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-2.5 w-4 h-4 text-slate-400" />
              <textarea
                required
                rows={2}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="Jl. Raya Cipageran RT 02 RW 05 Desa Cipageran"
                className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs bg-white dark:bg-slate-800 focus:ring-2 focus:ring-[#D32F2F] focus:outline-none"
              />
            </div>
          </div>

          <div className="bg-red-50 dark:bg-red-950/40 p-3 rounded-xl border border-red-200 dark:border-red-900/50 text-[11px] text-red-900 dark:text-red-300 flex items-start gap-2">
            <Shield className="w-4 h-4 shrink-0 text-[#D32F2F] mt-0.5" />
            <span>
              Pendaftaran resmi dilindungi privasi. Setelah mengirimkan data, Anda dapat melanjutkan verifikasi via WhatsApp Sekretariat Koperasi.
            </span>
          </div>

          <div className="pt-2 flex items-center justify-end gap-2">
            <Button type="button" variant="outline" size="md" onClick={resetForm}>
              Batal
            </Button>
            <Button type="submit" variant="primary" size="md" icon={<Send className="w-4 h-4" />}>
              Lanjutkan Pendaftaran
            </Button>
          </div>
        </form>
      ) : (
        <div className="text-center py-6 space-y-4">
          <div className="w-16 h-16 bg-emerald-100 dark:bg-emerald-900/50 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-10 h-10" />
          </div>

          <h3 className="text-lg font-bold text-slate-900 dark:text-white">
            Formulir Berhasil Diisi!
          </h3>

          <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed max-w-sm mx-auto">
            Terima kasih {fullName}. Silakan klik tombol di bawah untuk langsung mengirim formulir Anda ke WhatsApp Sekretariat Koperasi Merah Putih Cipageran.
          </p>

          <div className="pt-2 flex flex-col gap-2">
            <a href={waLink} target="_blank" rel="noopener noreferrer" className="w-full">
              <Button variant="whatsapp" size="lg" icon={<Send className="w-4 h-4" />} className="w-full">
                Kirim via WhatsApp Sekarang
              </Button>
            </a>
            <Button variant="ghost" size="sm" onClick={resetForm}>
              Tutup Modal
            </Button>
          </div>
        </div>
      )}
    </Modal>
  );
};
