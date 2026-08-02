import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Calculator, 
  CheckCircle2, 
  ArrowRight,
  Sparkles,
  TrendingUp,
  Building2,
  Users,
  DollarSign,
  Briefcase,
  AlertCircle,
  Factory,
  Landmark,
  Cpu
} from 'lucide-react';

interface BusinessImpactCalculatorProps {
  onOpenRegister: (programId?: string) => void;
}

export const BusinessImpactCalculator: React.FC<BusinessImpactCalculatorProps> = ({ onOpenRegister }) => {
  const [calcMode, setCalcMode] = useState<'clevel' | 'individual'>('clevel');
  const [industrySector, setIndustrySector] = useState<'manufacture' | 'banking' | 'office'>('manufacture');

  // C-Level Enterprise ROI State
  const [teamSize, setTeamSize] = useState<number>(10);
  const [avgCurrentSalary, setAvgCurrentSalary] = useState<number>(15000000); // Rp 15M avg salary
  
  // Sector specific parameters
  const sectorMultipliers = {
    manufacture: {
      label: 'Manufaktur & Industrial Smart Factory',
      downtimeReduction: '35% Pengurangan Downtime Mesin',
      defectReduction: '98% Akurasi Quality Control',
      efficiencyPct: 0.40, // 40% efficiency boost
      avgLossPreventedMonthly: 45000000 // 45M saved in downtime/defects per head
    },
    banking: {
      label: 'Perbankan & Financial Risk AI',
      downtimeReduction: '< 50ms Latensi Real-time Fraud AI',
      defectReduction: '99% Compliance Audit OJK',
      efficiencyPct: 0.45, // 45% efficiency boost
      avgLossPreventedMonthly: 60000000 // 60M saved in fraud/risk per head
    },
    office: {
      label: 'Corporate Office & Document Automation',
      downtimeReduction: '60% Penghematan Jam Kerja Manual',
      defectReduction: '100% Presisi Dokumen Enterprise RAG',
      efficiencyPct: 0.50, // 50% efficiency boost
      avgLossPreventedMonthly: 30000000 // 30M saved in manual hours
    }
  };

  const currentSector = sectorMultipliers[industrySector];
  const trainingCostPerHead = 12000000; // MIKADATA AI Engineering Corporate per head

  const annualOperationalSavings = Math.round(teamSize * currentSector.avgLossPreventedMonthly * 12);
  const annualProductivityGain = Math.round(teamSize * avgCurrentSalary * 12 * currentSector.efficiencyPct);
  const totalBusinessImpact = annualOperationalSavings + annualProductivityGain;
  const totalInvestment = teamSize * trainingCostPerHead;
  const roiPercentage = Math.round((totalBusinessImpact / totalInvestment) * 100);

  // Individual ISA State
  const [expectedSalary, setExpectedSalary] = useState<number>(15000000);
  const MIN_SALARY_THRESHOLD = 7000000;
  const ISA_PERCENTAGE = 0.15;
  const MAX_CAP = 40000000;

  const isEligibleForRepayment = expectedSalary >= MIN_SALARY_THRESHOLD;
  const monthlyPayment = isEligibleForRepayment ? Math.round(expectedSalary * ISA_PERCENTAGE) : 0;
  const estimatedMonthsToCap = isEligibleForRepayment ? Math.ceil(MAX_CAP / monthlyPayment) : 0;

  return (
    <section className="py-16 bg-slate-50 text-slate-900 relative border-b border-slate-200" id="business-impact">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Tag Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-red-50 border border-red-200 text-red-700 text-xs font-bold uppercase tracking-wider">
            <TrendingUp className="w-4 h-4 text-red-600" />
            <span>06 // BUSINESS IMPACT & ROI CALCULATOR</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Kalkulator Dampak Efisiensi Kerja Karyawan & ROI AI
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Perhitungkan estimasi penghematan jam kerja manual, peningkatkan produktivitas staf, dan ROI pelatihan AI untuk tim Manufaktur, Perbankan, dan Perkantoran.
          </p>

          {/* Mode Switcher */}
          <div className="pt-3 flex justify-center">
            <div className="inline-flex p-1 bg-white border border-slate-200 rounded-xl shadow-xs">
              <button
                onClick={() => setCalcMode('clevel')}
                className={`px-5 py-2 rounded-lg text-xs font-bold transition-all flex items-center space-x-2 ${
                  calcMode === 'clevel'
                    ? 'bg-red-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Building2 className="w-4 h-4" />
                <span>Simulasi C-Level / Corporate ROI</span>
              </button>
              <button
                onClick={() => setCalcMode('individual')}
                className={`px-5 py-2 rounded-lg text-xs font-bold transition-all flex items-center space-x-2 ${
                  calcMode === 'individual'
                    ? 'bg-red-600 text-white shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Users className="w-4 h-4" />
                <span>Simulasi Individu (Pay After Placement / ISA)</span>
              </button>
            </div>
          </div>
        </div>

        {/* C-LEVEL / CORPORATE ROI CALCULATOR */}
        {calcMode === 'clevel' ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Interactive C-Level Controls */}
            <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
              
              {/* Sector selector */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 uppercase tracking-wider block">
                  Pilih Sektor Industri Perusahaan Anda:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => setIndustrySector('manufacture')}
                    className={`p-3 rounded-xl border text-xs font-bold transition-all flex flex-col items-center justify-center space-y-1.5 ${
                      industrySector === 'manufacture'
                        ? 'bg-red-50 border-red-300 text-red-700 shadow-xs'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <Factory className="w-5 h-5" />
                    <span>Manufaktur</span>
                  </button>

                  <button
                    onClick={() => setIndustrySector('banking')}
                    className={`p-3 rounded-xl border text-xs font-bold transition-all flex flex-col items-center justify-center space-y-1.5 ${
                      industrySector === 'banking'
                        ? 'bg-indigo-50 border-indigo-300 text-indigo-700 shadow-xs'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <Landmark className="w-5 h-5" />
                    <span>Perbankan</span>
                  </button>

                  <button
                    onClick={() => setIndustrySector('office')}
                    className={`p-3 rounded-xl border text-xs font-bold transition-all flex flex-col items-center justify-center space-y-1.5 ${
                      industrySector === 'office'
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-700 shadow-xs'
                        : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                    }`}
                  >
                    <Briefcase className="w-5 h-5" />
                    <span>Office / Enterprise</span>
                  </button>
                </div>
              </div>

              {/* Slider 1: Team Size */}
              <div className="space-y-3 pt-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center space-x-1.5">
                    <Users className="w-4 h-4 text-slate-500" />
                    <span>Jumlah AI Engineer / Karyawan Di-training:</span>
                  </label>
                  <span className="text-2xl font-black text-slate-900 font-mono">
                    {teamSize} Peserta
                  </span>
                </div>
                <input 
                  type="range" 
                  min={3} 
                  max={50} 
                  step={1} 
                  value={teamSize}
                  onChange={(e) => setTeamSize(Number(e.target.value))}
                  className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-red-600"
                />
                <div className="flex justify-between text-[11px] text-slate-400 font-mono">
                  <span>3 Peserta</span>
                  <span>25 Peserta</span>
                  <span>50 Peserta</span>
                </div>
              </div>

              {/* Slider 2: Average Salary */}
              <div className="space-y-3 pt-1">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center space-x-1.5">
                    <DollarSign className="w-4 h-4 text-slate-500" />
                    <span>Rata-Rata Gaji AI Engineer Per Bulan:</span>
                  </label>
                  <span className="text-2xl font-black text-emerald-600 font-mono">
                    Rp {avgCurrentSalary.toLocaleString('id-ID')}
                  </span>
                </div>
                <input 
                  type="range" 
                  min={8000000} 
                  max={35000000} 
                  step={1000000} 
                  value={avgCurrentSalary}
                  onChange={(e) => setAvgCurrentSalary(Number(e.target.value))}
                  className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                />
                <div className="flex justify-between text-[11px] text-slate-400 font-mono">
                  <span>Rp 8 Juta</span>
                  <span>Rp 20 Juta</span>
                  <span>Rp 35 Juta</span>
                </div>
              </div>

              {/* Results Highlight Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1">
                  <span className="text-[11px] text-slate-500 block font-semibold">Efisiensi Biaya & Pencegahan Resiko</span>
                  <span className="text-lg font-extrabold text-emerald-600 font-mono">
                    Rp {(annualOperationalSavings / 1000000000).toFixed(2)} M / thn
                  </span>
                  <span className="text-[10px] text-slate-500 block">{currentSector.downtimeReduction}</span>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-1">
                  <span className="text-[11px] text-slate-500 block font-semibold">Kenaikan Produktivitas Tim</span>
                  <span className="text-lg font-extrabold text-indigo-600 font-mono">
                    Rp {(annualProductivityGain / 1000000000).toFixed(2)} M / thn
                  </span>
                  <span className="text-[10px] text-slate-500 block">+{Math.round(currentSector.efficiencyPct * 100)}% Efisiensi Eksekusi</span>
                </div>

                <div className="bg-red-50 p-4 rounded-xl border border-red-200 space-y-1">
                  <span className="text-[11px] text-red-700 block font-semibold">Proyeksi ROI Nilai Bisnis</span>
                  <span className="text-2xl font-black text-red-600 font-mono">
                    {roiPercentage}%
                  </span>
                  <span className="text-[10px] text-red-700 block">Return on Investment AI</span>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => onOpenRegister('ai-manufacture')}
                className="w-full py-3.5 rounded-lg font-bold text-sm bg-red-600 hover:bg-red-700 text-white shadow-sm flex items-center justify-center space-x-2 transition-colors"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Konsultasikan Kebutuhan Training AI C-Level</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Right Column - Executive Value Summary */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <span className="text-xs font-bold text-red-600 uppercase tracking-widest">Manfaat Bisnis AI Spesifik Sektor</span>
                <h3 className="text-2xl font-extrabold text-slate-900">{currentSector.label}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Bagi C-Level & Executive, keberhasilan proyek AI diukur langsung dari penurunan downtime pabrik, mitigasi fraud perbankan, dan kecepatan kerja kantor.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start space-x-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                  <div className="p-2 rounded-xl bg-red-50 text-red-600 border border-red-200 shrink-0">
                    <Factory className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">100% Studi Kasus Real Industri</h4>
                    <p className="text-xs text-slate-600 mt-1">
                      Peserta tidak belajar teori umum, melainkan langsung membangun pipeline AI nyata di server perusahaan Anda.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                  <div className="p-2 rounded-xl bg-indigo-50 text-indigo-600 border border-indigo-200 shrink-0">
                    <Landmark className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">Kepatuhan Standar Audit & Keamanan</h4>
                    <p className="text-xs text-slate-600 mt-1">
                      Model AI diajarkan dengan prinsip keamanan enterprise, Explainable AI (SHAP), dan tata kelola data yang ketat.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                  <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200 shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">Laporan Progres & Evaluasi Capstone C-Level</h4>
                    <p className="text-xs text-slate-600 mt-1">
                      Manajemen menerima laporan evaluasi mingguan dan presentasi hasil proyek AI langsung di depan jajaran eksekutif.
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        ) : (
          /* INDIVIDUAL ISA CALCULATOR */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Column - Interactive Calculator */}
            <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
                    <Calculator className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">Simulasi Angsuran ISA AI Engineer</h3>
                    <p className="text-xs text-slate-500">Geser slider untuk melihat proyeksi gaji AI Engineer & cicilan bulanan</p>
                  </div>
                </div>
              </div>

              {/* Salary Slider */}
              <div className="space-y-4 pt-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                    Proyeksi Gaji AI Engineer Setelah Lulus:
                  </label>
                  <span className="text-2xl font-black text-emerald-600 font-mono">
                    Rp {expectedSalary.toLocaleString('id-ID')}
                  </span>
                </div>

                <input 
                  type="range" 
                  min={5000000} 
                  max={30000000} 
                  step={500000} 
                  value={expectedSalary}
                  onChange={(e) => setExpectedSalary(Number(e.target.value))}
                  className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
                />

                <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                  <span>Rp 5.000.000</span>
                  <span className="text-amber-600 font-bold">Batas Ambang: Rp 7 Juta</span>
                  <span>Rp 30.000.000</span>
                </div>
              </div>

              {/* Alert if below threshold */}
              {!isEligibleForRepayment && (
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-amber-900 text-xs flex items-start space-x-3">
                  <AlertCircle className="w-5 h-5 shrink-0 text-amber-600 mt-0.5" />
                  <div>
                    <span className="font-bold block">Proteksi Bebas Bayar (Gaji &lt; Rp 7.000.000)</span>
                    <p className="text-[11px] text-amber-800 mt-0.5">
                      Jika setelah lulus gajimu di bawah Rp 7 Juta/bulan, kamu TIDAK PERLU membayar cicilan sama sekali hingga gajimu memenuhi batas ambang.
                    </p>
                  </div>
                </div>
              )}

              {/* Results Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-100">
                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-1">
                  <span className="text-[11px] text-slate-500 block font-semibold">Bagi Hasil Per Bulan</span>
                  <span className="text-xl font-bold text-slate-900 font-mono">15%</span>
                  <span className="text-[10px] text-slate-400 block">Dari gaji kotor bulanan</span>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-1">
                  <span className="text-[11px] text-slate-500 block font-semibold">Cicilan Bulanan</span>
                  <span className="text-xl font-bold text-emerald-600 font-mono">
                    Rp {monthlyPayment.toLocaleString('id-ID')}
                  </span>
                  <span className="text-[10px] text-slate-400 block">Hanya dibayar setelah bekerja</span>
                </div>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-100 space-y-1">
                  <span className="text-[11px] text-slate-500 block font-semibold">Estimasi Lunas Cap</span>
                  <span className="text-xl font-bold text-slate-900 font-mono">
                    {isEligibleForRepayment ? `~${estimatedMonthsToCap} Bulan` : '0 Bulan'}
                  </span>
                  <span className="text-[10px] text-slate-400 block">Maksimal Cap Rp 40 Juta</span>
                </div>
              </div>

              {/* CTA */}
              <button
                onClick={() => onOpenRegister('ai-manufacture')}
                className="w-full py-3.5 rounded-lg font-bold text-sm bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm flex items-center justify-center space-x-2 transition-colors"
              >
                <Sparkles className="w-4 h-4 text-emerald-200" />
                <span>Daftar Pelatihan AI Engineer (Skema ISA)</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Right Column - Term Highlights */}
            <div className="lg:col-span-5 space-y-6">
              <div className="space-y-2">
                <h3 className="text-2xl font-extrabold text-slate-900">4 Pilar Keunggulan ISA MIKADATA AI</h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  Skema ISA MIKADATA memfasilitasi talenta teknik untuk bertransisi menjadi AI Engineer profesional di industri tanpa resiko biaya awal.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start space-x-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                  <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200 shrink-0">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">0 Rupiah Biaya Pendaftaran Awal</h4>
                    <p className="text-xs text-slate-600 mt-1">
                      Kamu dapat mengikuti seluruh pelatihan AI Engineer tanpa DP atau uang muka.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                  <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200 shrink-0">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">Penyaluran Kerja ke Perusahaan Industri</h4>
                    <p className="text-xs text-slate-600 mt-1">
                      Terhubung dengan mitra manufaktur, perbankan, dan grup korporat besar di Indonesia.
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                  <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200 shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900">Batas Pembayaran Maksimal (Capped Limit)</h4>
                    <p className="text-xs text-slate-600 mt-1">
                      Total kewajiban dibatasi nilai cap transparan sehingga tidak memberatkan karirmu di masa depan.
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        )}

      </div>
    </section>
  );
};
