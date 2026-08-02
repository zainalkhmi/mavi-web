import React from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  Award, 
  Building2, 
  Users, 
  TrendingUp, 
  Cpu,
  ShieldCheck,
  Zap,
  Bot,
  Factory,
  Landmark,
  Briefcase
} from 'lucide-react';

interface HeroSectionProps {
  onOpenRegister: (programId?: string) => void;
  onSelectProgram: () => void;
  onOpenIsaCalculator: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onOpenRegister,
  onSelectProgram,
  onOpenIsaCalculator
}) => {
  return (
    <div className="relative overflow-hidden bg-slate-50 text-slate-900 pt-12 pb-20 border-b border-slate-200">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column - Main Copy & CTAs */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Efficiency Badge */}
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-red-50 border border-red-100 text-red-700 text-xs font-bold tracking-wide">
              <Zap className="w-4 h-4 text-red-600" />
              <span>Program Upskilling & Efisiensi Kerja Karyawan Berbasis AI #1</span>
            </div>

            {/* Main Title */}
            <h1 className="text-4xl sm:text-5xl xl:text-6xl font-black tracking-tight text-slate-900 leading-[1.15]">
              Akselerasi <span className="text-red-600">Efisiensi Kerja Karyawan</span> dengan Pelatihan AI Terapan
            </h1>

            {/* Subheading */}
            <p className="text-slate-600 text-base sm:text-lg max-w-2xl font-normal leading-relaxed">
              Tujuan program MIKADATA bukan mencetak AI Engineer, melainkan meningkatkan <span className="text-slate-900 font-bold underline decoration-red-500/50">kemampuan dan efisiensi kerja karyawan</span>. Menguasai AI untuk menyelesaikan pekerjaan harian di <span className="text-slate-900 font-semibold">Manufaktur (Pabrik)</span>, <span className="text-slate-900 font-semibold">Perbankan</span>, dan <span className="text-slate-900 font-semibold">Otomasi Perkantoran</span> hingga 10x lebih cepat & presisi.
            </p>

            {/* Key Value Props */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-2">
              <div className="flex items-center space-x-2 text-slate-700 text-sm font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Tanpa Perlu Background Coding</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-700 text-sm font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Langsung Dipraktikkan di Pekerjaan</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-700 text-sm font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Opsi Corporate Training & ISA</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center space-y-3 sm:space-y-0 sm:space-x-4 pt-4">
              <button
                onClick={() => onOpenRegister('ai-manufacture')}
                className="px-6 py-3.5 rounded-lg font-bold text-sm bg-red-600 hover:bg-red-700 text-white shadow-sm flex items-center justify-center space-x-2.5 transition-colors"
              >
                <Zap className="w-4 h-4 text-amber-300 fill-amber-300" />
                <span>Daftar Pelatihan Efisiensi AI Karyawan</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onOpenIsaCalculator}
                className="px-6 py-3.5 rounded-lg font-semibold text-sm bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 shadow-sm flex items-center justify-center space-x-2 transition-colors"
              >
                <TrendingUp className="w-4 h-4 text-red-600" />
                <span>Hitung Penghematan & ROI Jam Kerja</span>
              </button>
            </div>

          </div>

          {/* Right Column - Industry Specialization Cards */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Manufacturing Card */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:border-red-300 transition-all flex items-start space-x-4">
              <div className="p-3 bg-red-50 text-red-600 rounded-xl border border-red-100 shrink-0">
                <Factory className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-red-600 uppercase tracking-widest">Sektor Manufaktur</span>
                <h3 className="text-base font-bold text-slate-900">Efisiensi Pabrik & Quality Control AI</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Bantu karyawan teknik & QC memprediksi downtime mesin pabrik serta otomatisasi deteksi cacat produksi secara instan.
                </p>
              </div>
            </div>

            {/* Banking Card */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:border-indigo-300 transition-all flex items-start space-x-4">
              <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl border border-indigo-100 shrink-0">
                <Landmark className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-widest">Sektor Perbankan</span>
                <h3 className="text-base font-bold text-slate-900">Efisiensi Analisis Risk & Operations AI</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Bantu staff perbankan mempercepat asesmen kredit, analisis fraud, dan pemeriksaan dokumen kepatuhan regulasi OJK.
                </p>
              </div>
            </div>

            {/* Office Automation Card */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs hover:border-emerald-300 transition-all flex items-start space-x-4">
              <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl border border-emerald-100 shrink-0">
                <Briefcase className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">Sektor Perkantoran / Office</span>
                <h3 className="text-base font-bold text-slate-900">Otomasi Dokumen & Workflows Karyawan</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Bantu karyawan kantor mengotomatisasi pengolahan PDF, laporan keuangan, invoice, email, dan integrasi ERP/CRM.
                </p>
              </div>
            </div>

          </div>

        </div>

        {/* Stats Strip */}
        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-6 pt-10 border-t border-slate-200">
          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm text-center sm:text-left">
            <div className="text-3xl sm:text-4xl font-black text-red-600 mb-1">
              60%
            </div>
            <div className="text-xs font-bold text-slate-800">Penghematan Waktu Kerja Manual</div>
            <div className="text-[11px] text-slate-500">Pekerjaan rutin selesai dalam hitungan menit</div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm text-center sm:text-left">
            <div className="text-3xl sm:text-4xl font-black text-slate-900 mb-1">
              10x
            </div>
            <div className="text-xs font-bold text-slate-800">Akselerasi Output Karyawan</div>
            <div className="text-[11px] text-slate-500">Produktivitas staf meningkat pesat</div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm text-center sm:text-left">
            <div className="text-3xl sm:text-4xl font-black text-emerald-600 mb-1">
              98%
            </div>
            <div className="text-xs font-bold text-slate-800">Tingkat Akurasi Pekerjaan</div>
            <div className="text-[11px] text-slate-500">Meminimalisir human error dengan AI</div>
          </div>

          <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm text-center sm:text-left">
            <div className="text-3xl sm:text-4xl font-black text-indigo-600 mb-1">
              1,000+
            </div>
            <div className="text-xs font-bold text-slate-800">Perusahaan Korporat Trained</div>
            <div className="text-[11px] text-slate-500">Tim karyawan telah ter-upskill</div>
          </div>
        </div>

      </div>
    </div>
  );
};
