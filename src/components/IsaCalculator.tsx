import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Calculator, 
  CheckCircle2, 
  HelpCircle, 
  ArrowRight,
  Sparkles,
  TrendingUp,
  AlertCircle
} from 'lucide-react';

interface IsaCalculatorProps {
  onOpenRegister: (programId?: string) => void;
}

export const IsaCalculator: React.FC<IsaCalculatorProps> = ({ onOpenRegister }) => {
  const [expectedSalary, setExpectedSalary] = useState<number>(12000000);
  const MIN_SALARY_THRESHOLD = 6000000;
  const ISA_PERCENTAGE = 0.15; // 15%
  const MAX_CAP = 35000000; // Cap total repayment

  const isEligibleForRepayment = expectedSalary >= MIN_SALARY_THRESHOLD;
  const monthlyPayment = isEligibleForRepayment ? Math.round(expectedSalary * ISA_PERCENTAGE) : 0;
  const estimatedMonthsToCap = isEligibleForRepayment ? Math.ceil(MAX_CAP / monthlyPayment) : 0;

  return (
    <section className="py-16 bg-slate-50 text-slate-900 relative border-b border-slate-200" id="isa">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-bold">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>Skema Pay After Placement (Income Share Agreement)</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Belajar Tanpa Biaya di Muka, Bayar Setelah Dapat Kerja
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Fokus penuh pada studi tanpa beban finansial awal. Kamu hanya mulai membayar persentase gaji setelah bekerja dengan kompensasi di atas <span className="text-emerald-700 font-bold">Rp 6.000.000 / bulan</span>.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          
          {/* Left Column - Interactive Calculator */}
          <div className="lg:col-span-7 bg-white rounded-2xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
            
            <div className="flex items-center justify-between border-b border-slate-100 pb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
                  <Calculator className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Simulasi Angsuran ISA</h3>
                  <p className="text-xs text-slate-500">Geser slider untuk melihat proyeksi gaji & cicilan bulanan</p>
                </div>
              </div>
            </div>

            {/* Salary Slider */}
            <div className="space-y-4 pt-2">
              <div className="flex items-center justify-between">
                <label className="text-xs font-bold text-slate-600 uppercase tracking-wider">
                  Proyeksi Gaji Bulanan Setelah Lulus:
                </label>
                <span className="text-2xl font-black text-emerald-600 font-mono">
                  Rp {expectedSalary.toLocaleString('id-ID')}
                </span>
              </div>

              <input 
                type="range" 
                min={4000000} 
                max={25000000} 
                step={500000} 
                value={expectedSalary}
                onChange={(e) => setExpectedSalary(Number(e.target.value))}
                className="w-full h-3 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-emerald-600"
              />

              <div className="flex justify-between text-[11px] text-slate-500 font-mono">
                <span>Rp 4.000.000</span>
                <span className="text-amber-600 font-bold">Batas Ambang: Rp 6 Juta</span>
                <span>Rp 25.000.000</span>
              </div>
            </div>

            {/* Alert if below threshold */}
            {!isEligibleForRepayment && (
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-amber-900 text-xs flex items-start space-x-3">
                <AlertCircle className="w-5 h-5 shrink-0 text-amber-600 mt-0.5" />
                <div>
                  <span className="font-bold block">Proteksi Bebas Bayar (Gaji &lt; Rp 6.000.000)</span>
                  <p className="text-[11px] text-amber-800 mt-0.5">
                    Jika setelah lulus gajimu di bawah Rp 6 Juta/bulan, kamu TIDAK PERLU membayar cicilan sama sekali hingga gajimu memenuhi batas ambang.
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
                <span className="text-[10px] text-slate-400 block">Maksimal Cap Rp 35 Juta</span>
              </div>

            </div>

            {/* CTA */}
            <button
              onClick={() => onOpenRegister('fullstack-js')}
              className="w-full py-3.5 rounded-lg font-bold text-sm bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm flex items-center justify-center space-x-2 transition-colors"
            >
              <Sparkles className="w-4 h-4 text-emerald-200" />
              <span>Daftar Pendaftaran Skema ISA (Pay After Placement)</span>
              <ArrowRight className="w-4 h-4" />
            </button>

          </div>

          {/* Right Column - Term Highlights */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="space-y-2">
              <h3 className="text-2xl font-extrabold text-slate-900">4 Pilar Keunggulan ISA MIKADATA</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Skema ISA MIKADATA diciptakan untuk membuka akses pendidikan teknologi bagi talenta terbaik tanpa batasan finansial.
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
                    Kamu tidak perlu menyetorkan uang muka (DP) atau jaminan sertifikat fisik untuk mengikuti bootcamp.
                  </p>
                </div>
              </div>

              <div className="flex items-start space-x-3 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
                <div className="p-2 rounded-xl bg-emerald-50 text-emerald-600 border border-emerald-200 shrink-0">
                  <TrendingUp className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900">Garansi Proteksi Karir & Penyaluran</h4>
                  <p className="text-xs text-slate-600 mt-1">
                    MIKADATA terhubung langsung dengan 1,000+ hiring partners yang siap menyerap lulusan.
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
                    Ada batas maksimal total pembayaran, sehingga tidak ada bunga berlebihan meskipun gajimu terus meningkat pesat.
                  </p>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
