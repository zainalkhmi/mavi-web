import React from 'react';
import { 
  Zap, 
  ArrowRight, 
  ShieldCheck, 
  CheckCircle2, 
  Calendar, 
  Users, 
  Clock,
  Sparkles,
  Cpu
} from 'lucide-react';

interface WorkshopRegistrationSectionProps {
  onOpenRegister: (programId?: string) => void;
}

export const WorkshopRegistrationSection: React.FC<WorkshopRegistrationSectionProps> = ({ onOpenRegister }) => {
  return (
    <section className="py-16 bg-white text-slate-900 border-b border-slate-200 relative" id="workshop-registration">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-slate-950 rounded-3xl p-8 sm:p-12 text-white relative overflow-hidden shadow-xl border border-slate-800">
          
          {/* Subtle Decorative Accents */}
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none"></div>
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-indigo-600/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6">
              
              <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-red-900/40 border border-red-700/50 text-red-400 text-xs font-bold uppercase tracking-wider">
                <Cpu className="w-4 h-4 text-amber-400" />
                <span>FORMULIR PENDAFTARAN WORKSHOP EFISIENSI KERJA AI KARYAWAN</span>
              </div>

              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight text-white">
                Tingkatkan Efisiensi Kerja Karyawan di Batch Pelatihan MIKADATA
              </h2>

              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                Pendaftaran untuk gelombang pelatihan efisiensi kerja AI Sektor Manufaktur, Perbankan, dan Perkantoran dibuka dengan kuota eksklusif <span className="text-amber-300 font-bold">20 peserta per batch</span> untuk mentoring intensif.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 text-xs text-slate-300">
                <div className="flex items-center space-x-2 bg-slate-900 p-3 rounded-xl border border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Tes Logika & Kualifikasi AI &lt; 10 Menit</span>
                </div>
                <div className="flex items-center space-x-2 bg-slate-900 p-3 rounded-xl border border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Opsi Corporate Training & Skema ISA Available</span>
                </div>
                <div className="flex items-center space-x-2 bg-slate-900 p-3 rounded-xl border border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Sertifikat AI Engineering Terverifikasi Instan</span>
                </div>
                <div className="flex items-center space-x-2 bg-slate-900 p-3 rounded-xl border border-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Konsultasi Kurikulum AI Bebas Biaya</span>
                </div>
              </div>

            </div>

            {/* Right Action Box */}
            <div className="lg:col-span-5 bg-slate-900/80 rounded-2xl p-6 border border-slate-800 space-y-5 text-center sm:text-left">
              
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Jadwal Kelas Terdekat</span>
                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-white">Batch AI Engineer 32</span>
                  <span className="text-xs font-bold text-amber-400 bg-amber-400/10 px-2.5 py-1 rounded-full border border-amber-400/20">
                    Sisa 5 Kursi
                  </span>
                </div>
              </div>

              <div className="space-y-2 text-xs text-slate-300 bg-slate-950 p-4 rounded-xl border border-slate-800/80 font-mono">
                <div className="flex justify-between">
                  <span className="text-slate-500">Mulai Kelas:</span>
                  <span className="text-white font-bold">15 Agustus 2026</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Sistem Kelas:</span>
                  <span className="text-emerald-400 font-bold">Live Interactive Zoom</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Sektor Industri:</span>
                  <span className="text-amber-300 font-bold">Manufaktur / Banking / Office</span>
                </div>
              </div>

              <button
                onClick={() => onOpenRegister('ai-manufacture')}
                className="w-full py-4 rounded-xl font-bold text-sm bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-600/30 flex items-center justify-center space-x-2 transition-all transform active:scale-95"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Buka Formulir Pendaftaran AI Workshop</span>
                <ArrowRight className="w-4 h-4" />
              </button>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
