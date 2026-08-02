import React from 'react';
import { 
  Cpu, 
  Factory, 
  Landmark, 
  Briefcase, 
  ShieldCheck, 
  TrendingUp, 
  CheckCircle,
  Sparkles,
  Bot
} from 'lucide-react';

interface ValuePropositionProps {
  onOpenRegister: (programId?: string) => void;
}

export const ValueProposition: React.FC<ValuePropositionProps> = ({ onOpenRegister }) => {
  const valuePillars = [
    {
      icon: <Factory className="w-6 h-6 text-red-600" />,
      title: 'Spesialisasi AI Manufaktur & Smart Factory',
      description: 'Implementasi Predictive Maintenance mesin industri, Computer Vision untuk inspeksi cacat mutu (Quality Control) di lini perakitan, dan integrasi IoT SCADA.',
      badge: 'Industrial IoT & Vision'
    },
    {
      icon: <Landmark className="w-6 h-6 text-indigo-600" />,
      title: 'AI Perbankan, Fraud & Financial Risk',
      description: 'Model Fraud Detection sub-100ms real-time, Credit Risk Scoring dengan Explainable AI (SHAP) berstandar audit OJK, dan otomasi KYC perbankan.',
      badge: 'Banking & Fintech AI'
    },
    {
      icon: <Briefcase className="w-6 h-6 text-emerald-600" />,
      title: 'Otomasi Dokumen & Office Agentic AI',
      description: 'Otomatisasikan ekstraksi dokumen laporan, invoice, SOP internal perusahaan dengan Enterprise RAG System dan AI Agent yang terhubung ERP/CRM.',
      badge: 'Office Automation'
    },
    {
      icon: <Cpu className="w-6 h-6 text-amber-600" />,
      title: '100% Mentoring Pakar & Kasus Real Enterprise',
      description: 'Diajar langsung oleh Google Certified AI Engineers dan praktisi senior industri. Peserta dibimbing membuat arsitektur AI produksi yang siap pakai.',
      badge: 'Google Certified Mentors'
    }
  ];

  return (
    <section className="py-16 bg-white text-slate-900 border-b border-slate-200 relative" id="value-proposition">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-800 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-4 h-4 text-red-600" />
            <span>01 // MIKADATA VALUE PROPOSITION</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Keunggulan Pelatihan Efisiensi Kerja Karyawan Berbasis AI
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Fokus utama kami adalah membekali karyawan agar pekerjaan sehari-hari di Manufaktur, Perbankan, dan Perkantoran selesai 10x lebih cepat, efisien, dan presisi.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {valuePillars.map((pillar, idx) => (
            <div 
              key={idx}
              className="bg-slate-50 rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-xs hover:shadow-sm transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="p-3 bg-white rounded-xl border border-slate-200 shadow-xs">
                    {pillar.icon}
                  </div>
                  <span className="text-[10px] font-bold text-slate-600 bg-white border border-slate-200 px-2.5 py-1 rounded-full uppercase tracking-wider">
                    {pillar.badge}
                  </span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                  {pillar.description}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-200/60 flex items-center space-x-2 text-xs font-semibold text-slate-700">
                <CheckCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Teruji dan siap diimplementasikan di industri</span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Selling Highlight Strip */}
        <div className="mt-12 bg-slate-900 rounded-2xl p-6 sm:p-8 text-white flex flex-col sm:flex-row items-center justify-between gap-6 shadow-md">
          <div className="space-y-1 text-center sm:text-left">
            <span className="text-xs font-bold text-red-400 uppercase tracking-widest">Tingkatkan Kapabilitas Tim Enterprise Anda</span>
            <h3 className="text-xl sm:text-2xl font-bold">Gabung Pelatihan Efisiensi Kerja Karyawan MIKADATA</h3>
            <p className="text-xs text-slate-300">Dapatkan konsultasi kurikulum custom sesuai kuis & kebutuhan perusahaan Anda.</p>
          </div>
          <button
            onClick={() => onOpenRegister('ai-manufacture')}
            className="px-6 py-3.5 rounded-xl font-bold text-xs bg-red-600 hover:bg-red-700 text-white shrink-0 shadow-sm transition-colors"
          >
            Konsultasi Kurikulum AI Gratis
          </button>
        </div>

      </div>
    </section>
  );
};
