import React, { useState } from 'react';
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, Instagram, Facebook } from 'lucide-react';
import { cooperativeProfile } from '../data/cooperativeData';
import { Button } from '../components/Button';
import { SEO } from '../components/SEO';
import { Badge } from '../components/Badge';

export const ContactPage: React.FC = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [isSent, setIsSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSent(true);
  };

  return (
    <div className="space-y-12 pb-16">
      <SEO
        title="Kontak & Lokasi Kantor Koperasi Merah Putih Cipageran"
        description="Hubungi Sekretariat Koperasi Merah Putih Desa Cipageran Cimahi Utara Kabupaten Bandung. Alamat, nomor telepon, WhatsApp, dan jam layanan kantor."
      />

      {/* Header Banner */}
      <section className="bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 text-white py-16 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
        <div className="max-w-7xl mx-auto text-center space-y-4 relative z-10">
          <Badge variant="accent">Sekretariat & Pelayanan</Badge>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            Hubungi Koperasi Merah Putih
          </h1>
          <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto">
            Kami siap melayani kebutuhan informasi keanggotaan, pemesanan produk, dan kerjasama kemitraan UMKM Desa.
          </p>
        </div>
      </section>

      {/* Contact Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Info Side (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-md space-y-6">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3">
                Informasi Kantor & Layanan
              </h3>

              <div className="space-y-4 text-xs sm:text-sm">
                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-red-50 dark:bg-red-950/50 rounded-xl text-[#D32F2F] shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white block">Alamat Kantor Resmi</span>
                    <span className="text-slate-600 dark:text-slate-400 leading-relaxed block mt-0.5">
                      {cooperativeProfile.legality.address}, {cooperativeProfile.legality.subDistrict}, {cooperativeProfile.legality.district}, {cooperativeProfile.legality.regency}, {cooperativeProfile.legality.province} 40381
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-amber-50 dark:bg-amber-950/50 rounded-xl text-amber-500 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white block">Telepon / WhatsApp</span>
                    <span className="text-slate-600 dark:text-slate-400 block mt-0.5">
                      +62 812-3456-7890 (Layanan Umum)
                    </span>
                    <span className="text-slate-600 dark:text-slate-400 block">
                      +62 813-9876-5432 (Seksi Perdagangan)
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-emerald-50 dark:bg-emerald-950/50 rounded-xl text-emerald-500 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white block">Email Resmi</span>
                    <span className="text-slate-600 dark:text-slate-400 block mt-0.5">
                      info@koperasi-cipageran.desa.id
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2.5 bg-purple-50 dark:bg-purple-950/50 rounded-xl text-purple-500 shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="font-bold text-slate-900 dark:text-white block">Jam Operasional Pelayanan</span>
                    <span className="text-slate-600 dark:text-slate-400 block mt-0.5">
                      Senin – Sabtu: 08.00 – 16.30 WIB
                    </span>
                    <span className="text-slate-400 text-xs block">
                      (Respon WhatsApp melayani 07.00 – 20.00 WIB)
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
                <span className="text-xs font-bold text-slate-400 block mb-3">Media Sosial Resmi:</span>
                <div className="flex gap-2">
                  <a
                    href="https://instagram.com"
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-[#D32F2F] hover:text-white transition-colors"
                    aria-label="Instagram"
                  >
                    <Instagram className="w-4 h-4" />
                  </a>
                  <a
                    href="https://facebook.com"
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-blue-600 hover:text-white transition-colors"
                    aria-label="Facebook"
                  >
                    <Facebook className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form Side (7 cols) */}
          <div className="lg:col-span-7">
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-200 dark:border-slate-800 shadow-md">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                Kirim Pesan / Pertanyaan Direct
              </h3>
              <p className="text-xs text-slate-500 mb-6">
                Silakan isi formulir di bawah ini. Tim sekretariat akan menghubungi Anda dalam waktu 1x24 jam kerja.
              </p>

              {!isSent ? (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Nama Lengkap *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Contoh: Ahmad Hidayat"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs bg-slate-50 dark:bg-slate-800 focus:bg-white focus:ring-2 focus:ring-[#D32F2F] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                        No. Telepon / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="08123456789"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs bg-slate-50 dark:bg-slate-800 focus:bg-white focus:ring-2 focus:ring-[#D32F2F] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Email (Opsional)
                      </label>
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="nama@email.com"
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs bg-slate-50 dark:bg-slate-800 focus:bg-white focus:ring-2 focus:ring-[#D32F2F] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Subjek Pesan *
                      </label>
                      <select
                        value={subject}
                        onChange={(e) => setSubject(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs bg-slate-50 dark:bg-slate-800 focus:bg-white focus:ring-2 focus:ring-[#D32F2F] focus:outline-none"
                      >
                        <option value="">-- Pilih Topik --</option>
                        <option value="Keanggotaan">Informasi Keanggotaan Koperasi</option>
                        <option value="Pemesanan Produk">Pemesanan Sembako / Produk</option>
                        <option value="Kemitraan UMKM">Kemitraan Usaha & UMKM</option>
                        <option value="Kerjasama Investasi">Kerjasama & Penanaman Modal</option>
                        <option value="Lainnya">Pertanyaan Umum Lainnya</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Isi Pesan / Pertanyaan *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tuliskan pertanyaan atau informasi yang Anda butuhkan..."
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs bg-slate-50 dark:bg-slate-800 focus:bg-white focus:ring-2 focus:ring-[#D32F2F] focus:outline-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    icon={<Send className="w-4 h-4" />}
                    className="w-full"
                  >
                    Kirim Pesan Sekarang
                  </Button>
                </form>
              ) : (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    Pesan Anda Berhasil Terkirim!
                  </h3>
                  <p className="text-xs text-slate-500 max-w-sm mx-auto">
                    Terima kasih {name}. Tim Sekretariat Koperasi Desa Merah Putih Cipageran akan merespons pesan Anda sesegera mungkin.
                  </p>
                  <Button variant="outline" size="sm" onClick={() => setIsSent(false)}>
                    Kirim Pesan Lain
                  </Button>
                </div>
              )}
            </div>
          </div>

        </div>

        {/* Map Interactive Embed Box */}
        <div className="mt-12 bg-white dark:bg-slate-900 rounded-3xl p-6 border border-slate-200 dark:border-slate-800 shadow-md">
          <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-[#D32F2F]" />
            Peta Lokasi Desa Cipageran Cimahi Utara / Ciparay Kab. Bandung
          </h3>
          <div className="w-full h-80 rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 relative">
            <iframe
              title="Peta Lokasi Desa Cipageran"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31688.19934125881!2d107.5312!3d-6.8654!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e4c76b4a5323%3A0x501e8f1fc297120!2sCipageran%2C%20North%20Cimahi%2C%20Cimahi%20City%2C%20West%20Java!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>

      </section>
    </div>
  );
};
