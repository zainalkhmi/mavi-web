import React, { useState } from 'react';
import { 
  HelpCircle, 
  ChevronDown, 
  MessageSquare, 
  Bot, 
  ArrowRight,
  ShieldCheck,
  PhoneCall
} from 'lucide-react';

interface FaqSupportProps {
  onOpenAiAdvisor: () => void;
  onOpenRegister: (programId?: string) => void;
}

export const FaqSupport: React.FC<FaqSupportProps> = ({ onOpenAiAdvisor, onOpenRegister }) => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: 'Apakah tujuan pelatihan ini untuk menjadi AI Engineer profesi koding?',
      a: 'Bukan. Tujuan utama MIKADATA bukan untuk menjadi AI Engineer, melainkan untuk menaikkan kemampuan efisiensi kerja karyawan. Karyawan diajarkan memanfaatkan tools AI terapan, otomasi dokumen, agentic workflows, serta analisis smart factory agar pekerjaan harian di Manufaktur, Perbankan, dan Perkantoran selesai 10x lebih cepat, akurat, dan efisien.'
    },
    {
      q: 'Apakah karyawan tanpa background koding atau IT bisa mengikuti pelatihan ini?',
      a: 'Sangat bisa. Kurikulum dirancang sangat praktis dan hands-on tanpa kerumitan koding teori. Kami memfokuskan peserta pada penggunaan AI tools, integrasi otomasi alur kerja, dan penerapan solusi AI langsung pada tugas harian karyawan.'
    },
    {
      q: 'Bagaimana skema Pay After Placement (ISA) bekerja untuk jalur AI Engineer?',
      a: 'Melalui skema ISA, peserta individu dapat belajar tanpa biaya pendaftaran awal ($0 DP). Setelah lulus dan bekerja sebagai AI Engineer dengan gaji di atas Rp 7.000.000/bulan, peserta mengangsur 15% gaji bulanan hingga mencapai batas pembayaran maksimal (cap limit).'
    },
    {
      q: 'Bagaimana MIKADATA membantu C-Level / Korporat Manufaktur & Perbankan dalam Corporate Upskilling?',
      a: 'MIKADATA merancang program pelatihan tim teknik internal perusahaan dengan studi kasus 100% riil di lingkungan server/pabrik perusahaan. Kami memberikan laporan evaluasi berkala dan garansi peningkatan efisiensi operasional.'
    },
    {
      q: 'Berapa lama durasi pelatihan AI Engineer dan bagaimana metode kelasnya?',
      a: 'Durasi pelatihan berkisar antara 10 hingga 14 minggu. Kelas diselenggarakan secara live interactive online via Zoom bersama Google Certified AI Instructors dan dilengkapi sesi mentoring 1-on-1.'
    }
  ];

  return (
    <section className="py-16 bg-slate-50 text-slate-900 border-b border-slate-200 relative" id="faq">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-slate-200 border border-slate-300 text-slate-800 text-xs font-bold uppercase tracking-wider">
            <HelpCircle className="w-4 h-4 text-red-600" />
            <span>08 // FAQ & SUPPORT</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Pertanyaan Yang Sering Diajukan
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed max-w-2xl mx-auto">
            Temukan jawaban lengkap mengenai program pelatihan AI Engineer, skema ISA, dan layanan corporate training MIKADATA.
          </p>
        </div>

        {/* FAQ Accordion List */}
        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div 
                key={idx}
                className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden transition-all"
              >
                <button
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between space-x-4 focus:outline-none"
                >
                  <span className="font-bold text-sm sm:text-base text-slate-900">
                    {faq.q}
                  </span>
                  <div className={`p-1.5 rounded-full bg-slate-100 text-slate-500 transition-transform ${isOpen ? 'rotate-180 bg-red-50 text-red-600' : ''}`}>
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-6 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Live Support Box */}
        <div className="mt-12 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-2xl bg-red-600 flex items-center justify-center text-white shrink-0 shadow-sm">
              <Bot className="w-6 h-6" />
            </div>
            <div>
              <h4 className="text-base font-bold text-slate-900">Masih Punya Pertanyaan Spesifik?</h4>
              <p className="text-xs text-slate-500">Konsultasikan kebutuhan AI milikmu/perusahaanmu secara langsung dengan Aira - AI Career Advisor MIKADATA.</p>
            </div>
          </div>

          <button
            onClick={onOpenAiAdvisor}
            className="px-5 py-3 rounded-xl font-bold text-xs bg-slate-900 hover:bg-slate-800 text-white flex items-center space-x-2 shrink-0 transition-colors"
          >
            <MessageSquare className="w-4 h-4 text-red-400" />
            <span>Tanya Aira AI Advisor</span>
          </button>
        </div>

      </div>
    </section>
  );
};
