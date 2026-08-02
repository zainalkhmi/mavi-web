import React from 'react';
import { 
  Cpu, 
  GraduationCap, 
  ExternalLink, 
  CheckCircle2, 
  Factory, 
  Zap, 
  ArrowRight,
  Sparkles,
  Eye,
  Activity,
  Layers,
  Wand2,
  PenTool,
  Send
} from 'lucide-react';

interface CompanyServicesSectionProps {
  onOpenRegister: (programId?: string) => void;
  onSelectPrograms: () => void;
}

export const CompanyServicesSection: React.FC<CompanyServicesSectionProps> = ({
  onOpenRegister,
  onSelectPrograms
}) => {
  return (
    <section className="py-16 bg-slate-900 text-white relative border-b border-slate-800">
      
      {/* Background Subtle Gradient Overlay */}
      <div className="absolute inset-0 bg-radial from-slate-800/40 via-transparent to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-red-950/80 border border-red-800/80 text-red-400 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-red-500" />
            <span>2 Solusi Utama PT Mikadata Indonesia</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Program AI Training & Platform Produk MAVI-Core
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            PT Mikadata Indonesia memberikan solusi peningkatan efisiensi kerja karyawan (<strong className="text-white">Program AI Training & Corporate Upskilling</strong>) serta produk software buatan sendiri (<strong className="text-white">MAVI-Core Platform: Solusi AI-Driven Manufaktur & Quality Control</strong>).
          </p>
        </div>

        {/* 2 Main Services Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          
          {/* SERVICE 1: PROGRAM AI TRAINING */}
          <div className="bg-slate-950 rounded-2xl border-2 border-indigo-600/70 p-6 sm:p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden group hover:border-indigo-500 transition-all">
            
            {/* Top Badge */}
            <div className="absolute top-0 right-0 bg-indigo-900 text-indigo-200 border-l border-b border-indigo-700/80 text-[11px] font-black uppercase px-4 py-1.5 rounded-bl-xl shadow-md flex items-center space-x-1">
              <GraduationCap className="w-3.5 h-3.5 text-indigo-300" />
              <span>Solusi No. 1 — Program AI Training</span>
            </div>

            <div className="space-y-6 pt-2">
              
              {/* Service Icon & Badge */}
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-xl bg-indigo-600/20 border border-indigo-500/40 text-indigo-400 flex items-center justify-center font-bold shadow-inner">
                  <GraduationCap className="w-6 h-6 text-indigo-400" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase text-indigo-400 tracking-wider">Layanan Pelatihan Utama</span>
                  <h3 className="text-2xl font-black text-white tracking-tight flex items-center space-x-2">
                    <span>Program AI Training</span>
                    <span className="text-xs font-extrabold bg-indigo-600 text-white px-2 py-0.5 rounded-full">Upskilling</span>
                  </h3>
                </div>
              </div>

              {/* Tagline & Description */}
              <div className="space-y-2">
                <h4 className="text-base font-bold text-slate-100">
                  Pelatihan Efisiensi Kerja Karyawan Berbasis AI Terapan #1
                </h4>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  Program edukasi dan workshop khusus dari PT Mikadata Indonesia untuk meningkatkan efisiensi harian staff & eksekutif di Manufaktur, Perbankan, dan Perkantoran hingga 10x lebih cepat.
                </p>
              </div>

              {/* Feature Highlights */}
              <div className="space-y-2.5 pt-1 border-t border-slate-800">
                <div className="flex items-start space-x-2.5 text-xs sm:text-sm text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Spesialisasi Sektor:</strong> Kurikulum disesuaikan untuk Manufaktur, Banking (OJK Risk), dan Perkantoran.</span>
                </div>
                <div className="flex items-start space-x-2.5 text-xs sm:text-sm text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Tanpa Coding Required:</strong> Fokus praktis menggunakan prompt engineering & automations AI harian.</span>
                </div>
                <div className="flex items-start space-x-2.5 text-xs sm:text-sm text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Opsi Corporate In-House & ISA:</strong> Dukungan penuh pelatihan corporate & skema Pay After Placement.</span>
                </div>
              </div>

            </div>

            {/* Bottom Actions */}
            <div className="pt-8 mt-6 border-t border-slate-800/80 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => onOpenRegister('ai-manufacture')}
                className="flex-1 py-3.5 px-5 rounded-xl font-bold text-sm bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg flex items-center justify-center space-x-2 transition-all"
              >
                <Zap className="w-4 h-4 text-amber-300 fill-amber-300" />
                <span>Daftar AI Training</span>
              </button>

              <button
                onClick={onSelectPrograms}
                className="py-3.5 px-5 rounded-xl font-bold text-sm bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 flex items-center justify-center space-x-2 transition-all"
              >
                <span>Lihat Katalog Track</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

          </div>

          {/* SERVICE 2: MAVI-CORE PRODUCT PLATFORM */}
          <div className="bg-slate-950 rounded-2xl border-2 border-red-600/70 p-6 sm:p-8 flex flex-col justify-between shadow-2xl relative overflow-hidden group hover:border-red-500 transition-all">
            
            {/* Top Accent Ribbon */}
            <div className="absolute top-0 right-0 bg-gradient-to-l from-red-600 to-amber-600 text-white text-[11px] font-black uppercase px-4 py-1.5 rounded-bl-xl shadow-md flex items-center space-x-1.5">
              <Cpu className="w-3.5 h-3.5" />
              <span>Solusi No. 2 — Platform MAVI-Core</span>
            </div>

            <div className="space-y-6 pt-2">
              
              {/* Service Icon & Badge */}
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-xl bg-red-600/20 border border-red-500/40 text-red-400 flex items-center justify-center font-bold shadow-inner">
                  <Factory className="w-6 h-6 text-red-500" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase text-red-400 tracking-wider">Product Platform</span>
                  <h3 className="text-2xl font-black text-white tracking-tight flex items-center space-x-2">
                    <span>Platform Produk MAVI-Core</span>
                    <span className="text-xs font-extrabold bg-red-600 text-white px-2 py-0.5 rounded-full">v2.0 MES</span>
                  </h3>
                </div>
              </div>

              {/* Tagline & Description */}
              <div className="space-y-2">
                <h4 className="text-base font-bold text-slate-100">
                  Solusi AI-Driven Manufaktur & Quality Control
                </h4>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  MAVI-Core adalah platform buatan PT Mikadata Indonesia untuk memodernisasi pabrik manufaktur. Menggabungkan Computer Vision AI untuk inspeksi kualitas otomatis, pemantauan predictive maintenance, dan analitik operasional real-time.
                </p>
              </div>

              {/* Solusi Utama Feature Highlights */}
              <div className="space-y-2.5 pt-1 border-t border-slate-800">
                <div className="flex items-start space-x-2.5 text-xs sm:text-sm text-slate-200">
                  <Eye className="w-4 h-4 text-red-400 shrink-0 mt-0.5" />
                  <span><strong>Visual Quality Inspection AI:</strong> Deteksi cacat produksi secara presisi dan otomatis dengan sensor kamera industri.</span>
                </div>
                <div className="flex items-start space-x-2.5 text-xs sm:text-sm text-slate-200">
                  <PenTool className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                  <span><strong>Drawing Inspection Designer:</strong> Analisis dan inspeksi gambar cetak biru/CAD engineering secara otomatis.</span>
                </div>
                <div className="flex items-start space-x-2.5 text-xs sm:text-sm text-slate-200">
                  <Send className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span><strong>Automation Manufacturing Driven:</strong> Alur kerja otomatis dengan integrasi notifikasi Email & WhatsApp secara real-time.</span>
                </div>
                <div className="flex items-start space-x-2.5 text-xs sm:text-sm text-slate-200">
                  <Activity className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                  <span><strong>Predictive Maintenance:</strong> Mencegah downtime mesin sebelum masalah terjadi dengan analitik AI.</span>
                </div>
                <div className="flex items-start space-x-2.5 text-xs sm:text-sm text-slate-200">
                  <Layers className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                  <span><strong>Dashboard Operasional Pabrik:</strong> Integrasi langsung dengan sistem ERP, MES, & sensor IoT industri.</span>
                </div>
                <div className="flex items-start space-x-2.5 text-xs sm:text-sm text-slate-200">
                  <Wand2 className="w-4 h-4 text-purple-400 shrink-0 mt-0.5" />
                  <span><strong>Mavi Builder AI Copilot:</strong> Buat form, tabel, logika, dan dashboard otomatis dari instruksi teks singkat.</span>
                </div>
              </div>

            </div>

            {/* Bottom External Link Action */}
            <div className="pt-8 mt-6 border-t border-slate-800/80">
              <a
                href="https://mavi-core.vercel.app"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-6 rounded-xl font-bold text-sm bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 text-white shadow-lg flex items-center justify-center space-x-2.5 transition-all group-hover:scale-[1.01]"
              >
                <Cpu className="w-4 h-4 text-amber-300" />
                <span>Kunjungi Platform MAVI-Core</span>
                <ExternalLink className="w-4 h-4 text-white/80" />
              </a>
              <p className="text-[11px] text-slate-400 text-center mt-2.5">
                Buka situs resmi platform MAVI-Core: <span className="text-red-400 underline font-mono">https://mavi-core.vercel.app</span>
              </p>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
};
