import React, { useState } from 'react';
import { 
  X, 
  Building2, 
  Phone, 
  Mail, 
  MessageCircle, 
  MapPin, 
  Copy, 
  Check, 
  Send,
  Clock,
  ShieldCheck
} from 'lucide-react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    message: ''
  });

  if (!isOpen) return null;

  const phoneNum = '0877-6113-1606';
  const rawPhone = '6287761131606';
  const emailAddr = 'mikadata.id@gmail.com';

  const handleCopy = (text: string, field: string) => {
    navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const handleSendWhatsapp = (e: React.FormEvent) => {
    e.preventDefault();
    const textMessage = `Halo PT. Mikadata Indonesia,\n\nSaya ${formData.name || 'Calon Peserta'}${formData.company ? ` dari ${formData.company}` : ''}.\nEmail: ${formData.email || '-'}\nHp: ${formData.phone || '-'}\n\nPesan: ${formData.message || 'Saya ingin bertanya informasi mengenai program bootcamp MIKADATA.'}`;
    const encoded = encodeURIComponent(textMessage);
    window.open(`https://wa.me/${rawPhone}?text=${encoded}`, '_blank');
    setFormSubmitted(true);
  };

  return (
    <div 
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/75 backdrop-blur-sm animate-fade-in overflow-y-auto"
    >
      <div 
        onClick={(e) => e.stopPropagation()}
        className="bg-white text-slate-900 rounded-2xl max-w-xl w-full max-h-[90vh] flex flex-col shadow-2xl border border-slate-200 overflow-hidden my-auto relative"
      >
        
        {/* Modal Header - Pinned at top */}
        <div className="bg-slate-900 text-white p-5 sm:p-6 relative shrink-0 border-b border-slate-800 flex items-start justify-between">
          <div>
            <div className="flex items-center space-x-2 mb-2">
              <div className="p-1.5 rounded-lg bg-red-600 text-white">
                <Building2 className="w-4 h-4" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-red-400 bg-red-950/80 border border-red-800/60 px-2.5 py-0.5 rounded-full">
                Kontak Resmi
              </span>
            </div>

            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight">
              PT. Mikadata Indonesia
            </h2>
            <p className="text-slate-300 text-xs mt-1">
              Hubungi tim admissions, partnership, & corporate training kami.
            </p>
          </div>

          <button 
            onClick={onClose}
            className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-red-600/90 hover:bg-red-600 text-white font-bold text-xs transition-colors shadow-sm cursor-pointer shrink-0 ml-2"
            aria-label="Tutup Menu Kontak"
          >
            <X className="w-4 h-4" />
            <span>Tutup</span>
          </button>
        </div>

        {/* Modal Content Body - Scrollable */}
        <div className="p-5 sm:p-6 space-y-6 overflow-y-auto flex-1">
          
          {/* Quick Contact Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Phone & WA Card */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-emerald-300 transition-all group">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2 text-emerald-700 font-bold text-xs uppercase tracking-wider">
                  <Phone className="w-4 h-4 text-emerald-600" />
                  <span>Telepon / WhatsApp</span>
                </div>
                <button
                  onClick={() => handleCopy(phoneNum, 'phone')}
                  className="text-slate-400 hover:text-slate-700 p-1 transition-colors"
                  title="Salin Nomor"
                >
                  {copiedField === 'phone' ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="text-lg font-black text-slate-900 tracking-tight mb-3">
                {phoneNum}
              </div>

              <a
                href={`https://wa.me/${rawPhone}?text=Halo%20PT.%20Mikadata%20Indonesia,%20saya%20ingin%20bertanya%20mengenai%20program%20bootcamp.`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2 px-3 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white flex items-center justify-center space-x-2 transition-colors shadow-xs"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Chat via WhatsApp</span>
              </a>
            </div>

            {/* Email Card */}
            <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 hover:border-red-300 transition-all group">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-2 text-red-700 font-bold text-xs uppercase tracking-wider">
                  <Mail className="w-4 h-4 text-red-600" />
                  <span>Email Resmi</span>
                </div>
                <button
                  onClick={() => handleCopy(emailAddr, 'email')}
                  className="text-slate-400 hover:text-slate-700 p-1 transition-colors"
                  title="Salin Email"
                >
                  {copiedField === 'email' ? (
                    <Check className="w-4 h-4 text-emerald-600" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="text-sm sm:text-base font-bold text-slate-900 tracking-tight mb-3 break-all">
                {emailAddr}
              </div>

              <a
                href={`mailto:${emailAddr}`}
                className="w-full py-2 px-3 rounded-lg text-xs font-bold bg-red-600 hover:bg-red-700 text-white flex items-center justify-center space-x-2 transition-colors shadow-xs"
              >
                <Mail className="w-4 h-4" />
                <span>Kirim Email</span>
              </a>
            </div>

          </div>

          {/* Quick Inquiry Form */}
          <div className="border-t border-slate-200 pt-6">
            <h3 className="text-sm font-bold text-slate-900 mb-1 flex items-center space-x-2">
              <span>Kirim Pesan Langsung</span>
            </h3>
            <p className="text-xs text-slate-500 mb-4">
              Isi formulir singkat ini untuk langsung terhubung dengan Konsultan Edukasi Mikadata.
            </p>

            {formSubmitted ? (
              <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-center space-y-2">
                <ShieldCheck className="w-8 h-8 text-emerald-600 mx-auto" />
                <h4 className="font-bold text-sm">Pesan Berhasil Terkirim!</h4>
                <p className="text-xs text-emerald-700">
                  Tim MIKADATA akan segera membalas pesan Anda melalui WhatsApp atau Email.
                </p>
                <button
                  onClick={() => setFormSubmitted(false)}
                  className="text-xs font-bold underline text-emerald-800 hover:text-emerald-900 pt-1"
                >
                  Kirim Pesan Lain
                </button>
              </div>
            ) : (
              <form onSubmit={handleSendWhatsapp} className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">Nama Lengkap</label>
                    <input 
                      type="text"
                      required
                      placeholder="Masukkan nama Anda"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">Nomor WhatsApp / HP</label>
                    <input 
                      type="tel"
                      required
                      placeholder="Contoh: 08123456789"
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">Email</label>
                    <input 
                      type="email"
                      required
                      placeholder="nama@email.com"
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-slate-700 mb-1">Perusahaan / Instansi (Opsional)</label>
                    <input 
                      type="text"
                      placeholder="Nama Perusahaan"
                      value={formData.company}
                      onChange={e => setFormData({ ...formData, company: e.target.value })}
                      className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-red-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-slate-700 mb-1">Pesan / Pertanyaan</label>
                  <textarea 
                    rows={3}
                    required
                    placeholder="Tuliskan pertanyaan atau kebutuhan konsultasi pelatihan..."
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3 py-2 text-xs rounded-lg border border-slate-300 focus:outline-none focus:ring-2 focus:ring-red-500 resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white flex items-center justify-center space-x-2 transition-colors shadow-sm"
                >
                  <Send className="w-4 h-4 text-red-500" />
                  <span>Kirim via WhatsApp Direct</span>
                </button>
              </form>
            )}
          </div>

          {/* Operational Hours & Address info */}
          <div className="p-4 rounded-xl bg-slate-100 text-slate-600 text-xs space-y-2 border border-slate-200">
            <div className="flex items-center space-x-2 font-bold text-slate-800">
              <Clock className="w-4 h-4 text-slate-600" />
              <span>Jam Operasional Layanan:</span>
            </div>
            <p className="text-[11px] text-slate-600">
              Senin - Jumat: 08.00 - 18.00 WIB | Sabtu: 09.00 - 15.00 WIB
            </p>

            <div className="pt-1 flex items-start space-x-2 text-[11px] text-slate-600 border-t border-slate-200/80 mt-2">
              <MapPin className="w-4 h-4 text-red-600 shrink-0 mt-0.5" />
              <span><strong>PT. Mikadata Indonesia</strong> — Alamanda C12 Kompas Tambun, Bekasi.</span>
            </div>
          </div>

        </div>

        {/* Modal Footer - Pinned at bottom */}
        <div className="px-5 py-3.5 bg-slate-100 border-t border-slate-200 shrink-0 flex items-center justify-between text-xs text-slate-600">
          <span className="font-medium hidden sm:inline">PT. Mikadata Indonesia — Bekasi</span>
          <button
            onClick={onClose}
            className="w-full sm:w-auto px-5 py-2 bg-slate-800 hover:bg-slate-900 text-white font-bold rounded-xl transition-colors flex items-center justify-center space-x-2 shadow-xs cursor-pointer ml-auto"
          >
            <X className="w-4 h-4 text-red-400" />
            <span>Tutup Jendela</span>
          </button>
        </div>

      </div>
    </div>
  );
};
