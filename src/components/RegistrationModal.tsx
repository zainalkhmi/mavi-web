import React, { useState } from 'react';
import { MIKADATA_BOOTCAMPS, LOGIC_QUIZ_QUESTIONS } from '../data/bootcamps';
import { RegistrationFormData } from '../types';
import { 
  X, 
  CheckCircle2, 
  ArrowRight, 
  ArrowLeft, 
  ShieldCheck, 
  Zap, 
  FileText, 
  User, 
  Check, 
  Award, 
  QrCode, 
  Download, 
  Sparkles,
  HelpCircle,
  Upload,
  BookOpenCheck
} from 'lucide-react';

interface RegistrationModalProps {
  initialProgramId?: string;
  onClose: () => void;
  onSuccessGoToDashboard: () => void;
}

export const RegistrationModal: React.FC<RegistrationModalProps> = ({
  initialProgramId = 'ai-manufacture',
  onClose,
  onSuccessGoToDashboard
}) => {
  const [step, setStep] = useState<number>(1);
  const [selectedProgramId, setSelectedProgramId] = useState<string>(initialProgramId);
  const [paymentMethod, setPaymentMethod] = useState<'cash' | 'installment' | 'isa'>('isa');
  const [studyMode, setStudyMode] = useState<string>('Online Live');

  // Quiz State
  const [quizAnswers, setQuizAnswers] = useState<{ [qId: number]: number }>({});
  const [quizScore, setQuizScore] = useState<number>(100);
  const [quizEvaluated, setQuizEvaluated] = useState<boolean>(false);

  // Form State
  const [fullName, setFullName] = useState<string>('Budi Santoso');
  const [email, setEmail] = useState<string>('budi.santoso@manufacture-corp.co.id');
  const [phone, setPhone] = useState<string>('081234567890');
  const [education, setEducation] = useState<string>('S1 / D4 Teknik / MIPA / Umum');
  const [employmentStatus, setEmploymentStatus] = useState<string>('Praktisi Teknik / Enterprise Team');
  const [reason, setReason] = useState<string>('Ingin menguasai AI Engineering untuk otomatisasi industri Manufaktur / Perbankan / Office.');
  const [uploadedDocName, setUploadedDocName] = useState<string | null>('KTP_Budi_Santoso.pdf');
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [registrationSuccessData, setRegistrationSuccessData] = useState<any | null>(null);

  const currentProgram = MIKADATA_BOOTCAMPS.find(b => b.id === selectedProgramId) || MIKADATA_BOOTCAMPS[0];

  const handleQuizOptionSelect = (qId: number, optionIdx: number) => {
    setQuizAnswers(prev => ({ ...prev, [qId]: optionIdx }));
  };

  const handleEvaluateQuiz = () => {
    let score = 0;
    LOGIC_QUIZ_QUESTIONS.forEach(q => {
      if (quizAnswers[q.id] === q.correctAnswer) {
        score += 1;
      }
    });
    const percentage = Math.round((score / LOGIC_QUIZ_QUESTIONS.length) * 100);
    setQuizScore(percentage);
    setQuizEvaluated(true);
  };

  const handleSubmitRegistration = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const payload: RegistrationFormData = {
        programId: currentProgram.id,
        programTitle: currentProgram.title,
        batchNumber: currentProgram.nextBatchNumber,
        batchDate: currentProgram.nextBatchDate,
        studyMode,
        paymentMethod,
        fullName,
        email,
        phone,
        education,
        employmentStatus,
        reason,
        quizScore,
        quizCompleted: true,
        agreedToTerms: true
      };

      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      const data = await res.json();
      if (data.success) {
        setRegistrationSuccessData(data.data);
        setStep(5); // Success step
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-slate-900 border border-slate-800 w-full max-w-3xl rounded-3xl overflow-hidden text-white shadow-2xl relative my-auto">
        
        {/* Header Bar */}
        <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 rounded-lg bg-red-600 flex items-center justify-center font-black text-xs text-white">
              MD
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Formulir Pendaftaran Interaktif MIKADATA</h3>
              <p className="text-[11px] text-slate-400">Langkah {step} dari 5: {
                step === 1 ? 'Program & Batch' :
                step === 2 ? 'Metode Pembayaran' :
                step === 3 ? 'Tes Potensi Logika' :
                step === 4 ? 'Data Diri & Dokumen' : 'Konfirmasi Pendaftaran'
              }</p>
            </div>
          </div>

          <button 
            onClick={onClose}
            className="p-2 rounded-full bg-slate-900 text-slate-400 hover:text-white hover:bg-slate-800"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-950 h-1.5 border-b border-slate-800">
          <div 
            className="bg-gradient-to-r from-red-600 via-rose-500 to-amber-400 h-full transition-all duration-300"
            style={{ width: `${(step / 5) * 100}%` }}
          ></div>
        </div>

        {/* Modal Content Steps */}
        <div className="p-6 sm:p-8 space-y-6">

          {/* STEP 1: Program & Batch Selection */}
          {step === 1 && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h4 className="text-xl font-bold text-white">Pilih Program Bootcamp & Batch</h4>
                <p className="text-xs text-slate-400">
                  Tentukan spesialisasi teknologi dan metode kelas yang paling sesuai dengan jadwalmu.
                </p>
              </div>

              {/* Program Selector Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-60 overflow-y-auto pr-1">
                {MIKADATA_BOOTCAMPS.map(prog => (
                  <div
                    key={prog.id}
                    onClick={() => setSelectedProgramId(prog.id)}
                    className={`p-4 rounded-xl border cursor-pointer transition-all ${
                      selectedProgramId === prog.id
                        ? 'bg-red-500/10 border-red-500 text-white shadow-md'
                        : 'bg-slate-950 border-slate-800 hover:border-slate-700 text-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-bold text-red-400">Batch {prog.nextBatchNumber}</span>
                      <span className="text-[10px] text-slate-500 font-mono">{prog.durationWeeks} Minggu</span>
                    </div>
                    <h5 className="text-sm font-bold text-white mb-1">{prog.title}</h5>
                    <p className="text-[11px] text-slate-400 line-clamp-1">{prog.nextBatchDate}</p>
                  </div>
                ))}
              </div>

              {/* Study Mode */}
              <div className="space-y-2 pt-2">
                <label className="text-xs font-bold text-slate-300 block">Metode Pembelajaran:</label>
                <div className="grid grid-cols-3 gap-3">
                  {['Online Live', 'Onsite Jakarta', 'Onsite BSD'].map(mode => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setStudyMode(mode)}
                      className={`py-2.5 rounded-xl text-xs font-bold border transition-all ${
                        studyMode === mode
                          ? 'bg-slate-800 border-red-500 text-red-400'
                          : 'bg-slate-950 border-slate-800 text-slate-400'
                      }`}
                    >
                      {mode}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  onClick={() => setStep(2)}
                  className="px-6 py-3 rounded-xl font-bold text-xs bg-gradient-to-r from-red-600 to-rose-600 text-white flex items-center space-x-2"
                >
                  <span>Lanjut: Metode Pembayaran</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Payment Plan */}
          {step === 2 && (
            <div className="space-y-6">
              <div className="space-y-1">
                <h4 className="text-xl font-bold text-white">Pilih Skema Pembiayaan</h4>
                <p className="text-xs text-slate-400">
                  MIKADATA menyediakan fleksibilitas skema bayar awal maupun Pay After Placement (ISA).
                </p>
              </div>

              <div className="space-y-3">
                {/* ISA / Pay After Placement */}
                {currentProgram.isaEligible && (
                  <div
                    onClick={() => setPaymentMethod('isa')}
                    className={`p-5 rounded-2xl border cursor-pointer transition-all ${
                      paymentMethod === 'isa'
                        ? 'bg-emerald-500/10 border-emerald-500 text-white shadow-lg'
                        : 'bg-slate-950 border-slate-800 text-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <ShieldCheck className="w-5 h-5 text-emerald-400" />
                        <span className="text-sm font-bold text-white">Pay After Placement (ISA)</span>
                      </div>
                      <span className="text-[10px] font-bold bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded">
                        REKOMENDASI #1
                      </span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed">
                      Belajar tanpa biaya di muka (0 DP). Kamu baru mulai membayar 15% dari gaji per bulan HANYA setelah bekerja dengan gaji di atas Rp 6 Juta/bulan.
                    </p>
                  </div>
                )}

                {/* Cash Upfront */}
                <div
                  onClick={() => setPaymentMethod('cash')}
                  className={`p-5 rounded-2xl border cursor-pointer transition-all ${
                    paymentMethod === 'cash'
                      ? 'bg-red-500/10 border-red-500 text-white shadow-lg'
                      : 'bg-slate-950 border-slate-800 text-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-bold text-white">Cash Upfront / Lunas</span>
                    <span className="text-xs font-bold text-red-400 font-mono">
                      Rp {currentProgram.priceCash.toLocaleString('id-ID')}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Dapatkan potongan khusus pendaftaran sebesar Rp 2.000.000 untuk pembayaran lunas sebelum batch dimulai.
                  </p>
                </div>

                {/* Monthly Installments */}
                <div
                  onClick={() => setPaymentMethod('installment')}
                  className={`p-5 rounded-2xl border cursor-pointer transition-all ${
                    paymentMethod === 'installment'
                      ? 'bg-red-500/10 border-red-500 text-white shadow-lg'
                      : 'bg-slate-950 border-slate-800 text-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-bold text-white">Cicilan Bulanan (12x)</span>
                    <span className="text-xs font-bold text-amber-400 font-mono">
                      ~Rp {currentProgram.priceInstallmentMonth.toLocaleString('id-ID')} / bln
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">
                    Skema cicilan fleksibel menggunakan Kartu Kredit atau Mitra Fintek terpercaya (Danacita/Kredivo).
                  </p>
                </div>

              </div>

              <div className="pt-4 flex items-center justify-between">
                <button
                  onClick={() => setStep(1)}
                  className="px-4 py-2.5 rounded-xl text-xs font-medium bg-slate-800 text-slate-300 flex items-center space-x-1"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Kembali</span>
                </button>
                <button
                  onClick={() => setStep(3)}
                  className="px-6 py-3 rounded-xl font-bold text-xs bg-gradient-to-r from-red-600 to-rose-600 text-white flex items-center space-x-2"
                >
                  <span>Lanjut: Tes Potensi Logika</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* STEP 3: Interactive Logic Quiz */}
          {step === 3 && (
            <div className="space-y-6">
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <h4 className="text-xl font-bold text-white">Tes Potensi Logika Interaktif</h4>
                  <span className="text-xs font-mono font-bold bg-slate-800 px-2.5 py-1 rounded text-amber-400">
                    3 Soal Singkat
                  </span>
                </div>
                <p className="text-xs text-slate-400">
                  Jawab pertanyaan logika dasar berikut untuk menilai kesiapan belajar awalmu di MIKADATA.
                </p>
              </div>

              <div className="space-y-5 max-h-72 overflow-y-auto pr-1">
                {LOGIC_QUIZ_QUESTIONS.map((q, qIndex) => (
                  <div key={q.id} className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-3">
                    <p className="text-xs font-bold text-slate-200">
                      Soal {qIndex + 1}: {q.question}
                    </p>

                    {q.codeSnippet && (
                      <pre className="p-3 rounded-lg bg-slate-900 border border-slate-800 text-[11px] font-mono text-amber-300 overflow-x-auto">
                        {q.codeSnippet}
                      </pre>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt, optIndex) => (
                        <button
                          key={optIndex}
                          type="button"
                          onClick={() => handleQuizOptionSelect(q.id, optIndex)}
                          className={`p-2.5 rounded-xl text-xs text-left border transition-all ${
                            quizAnswers[q.id] === optIndex
                              ? 'bg-red-500/20 border-red-500 text-white font-bold'
                              : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {!quizEvaluated ? (
                <div className="pt-2 flex justify-center">
                  <button
                    onClick={handleEvaluateQuiz}
                    className="px-6 py-2.5 rounded-xl font-bold text-xs bg-indigo-600 hover:bg-indigo-500 text-white flex items-center space-x-2"
                  >
                    <Zap className="w-4 h-4 text-amber-300" />
                    <span>Cek Hasil & Hitung Skor Tes</span>
                  </button>
                </div>
              ) : (
                <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <CheckCircle2 className="w-6 h-6 text-emerald-400 shrink-0" />
                    <div>
                      <span className="font-bold text-sm block text-white">Skor Tes Logika: {quizScore} / 100</span>
                      <p className="text-[11px] opacity-90">Kualifikasi logika kamu sangat baik! Siap lanjut mengisi data diri.</p>
                    </div>
                  </div>
                </div>
              )}

              <div className="pt-4 flex items-center justify-between">
                <button
                  onClick={() => setStep(2)}
                  className="px-4 py-2.5 rounded-xl text-xs font-medium bg-slate-800 text-slate-300 flex items-center space-x-1"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Kembali</span>
                </button>
                <button
                  onClick={() => setStep(4)}
                  className="px-6 py-3 rounded-xl font-bold text-xs bg-gradient-to-r from-red-600 to-rose-600 text-white flex items-center space-x-2"
                >
                  <span>Lanjut: Data Diri & Dokumen</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          )}

          {/* STEP 4: Personal Info & Document Upload */}
          {step === 4 && (
            <form onSubmit={handleSubmitRegistration} className="space-y-5">
              <div className="space-y-1">
                <h4 className="text-xl font-bold text-white">Data Diri & Upload Dokumen</h4>
                <p className="text-xs text-slate-400">
                  Lengkapi data untuk penerbitan Kartu Tanda Peserta & Registrasi Siswa.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Nama Lengkap (Sesuai KTP):</label>
                  <input 
                    type="text" 
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-300 mb-1">Email Aktif:</label>
                  <input 
                    type="email" 
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-300 mb-1">Nomor WhatsApp / HP:</label>
                  <input 
                    type="tel" 
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-red-500"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-300 mb-1">Pendidikan Terakhir:</label>
                  <select
                    value={education}
                    onChange={(e) => setEducation(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-white focus:outline-none focus:border-red-500"
                  >
                    <option value="SMA / SMK / sederajat">SMA / SMK / sederajat</option>
                    <option value="S1 / D4 Teknik / Computer Science">S1 / D4 Teknik / Computer Science</option>
                    <option value="S1 / D4 Non-IT (Career Switcher)">S1 / D4 Non-IT (Career Switcher)</option>
                    <option value="Magister S2">Magister S2</option>
                  </select>
                </div>
              </div>

              {/* Document Simulator Dropzone */}
              <div className="space-y-1 pt-1">
                <label className="block font-bold text-xs text-slate-300">Upload KTP / Identitas (Simulasi):</label>
                <div className="border-2 border-dashed border-slate-800 hover:border-slate-700 bg-slate-950 p-4 rounded-2xl text-center space-y-2">
                  <Upload className="w-6 h-6 text-slate-400 mx-auto" />
                  <p className="text-xs text-slate-300 font-medium">
                    {uploadedDocName ? `File Terunggah: ${uploadedDocName}` : 'Tarik & lepas file KTP / Ijazah di sini'}
                  </p>
                  <button
                    type="button"
                    onClick={() => setUploadedDocName('KTP_Verified_Budi.pdf')}
                    className="text-[11px] text-red-400 hover:underline"
                  >
                    Simulasi Pilih File Dokumen
                  </button>
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  className="px-4 py-2.5 rounded-xl text-xs font-medium bg-slate-800 text-slate-300 flex items-center space-x-1"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Kembali</span>
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-8 py-3.5 rounded-xl font-bold text-xs bg-gradient-to-r from-red-600 via-rose-600 to-amber-500 text-white shadow-xl shadow-red-600/30 flex items-center space-x-2 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <span>Memproses Registrasi...</span>
                  ) : (
                    <>
                      <span>Konfirmasi & Terbitkan Pass Pendaftaran</span>
                      <Sparkles className="w-4 h-4 text-amber-200" />
                    </>
                  )}
                </button>
              </div>
            </form>
          )}

          {/* STEP 5: Official Registration Pass Badge & Direct Link to Dashboard */}
          {step === 5 && (
            <div className="space-y-6 text-center">
              
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto shadow-lg shadow-emerald-500/20">
                <Check className="w-8 h-8" />
              </div>

              <div className="space-y-2">
                <span className="text-xs font-bold text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full uppercase">
                  Pendaftaran Terkonfirmasi
                </span>
                <h4 className="text-2xl font-black text-white">Selamat, Pendaftaran Berhasil!</h4>
                <p className="text-xs text-slate-300 max-w-lg mx-auto leading-relaxed">
                  Data pendaftaranmu telah terverifikasi oleh admisi MIKADATA. Kartu Tanda Peserta Resmi kamu telah dibuat.
                </p>
              </div>

              {/* Official Student Pass Badge Card */}
              <div className="bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 border border-red-500/30 p-6 rounded-3xl text-left max-w-md mx-auto shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/10 blur-2xl pointer-events-none"></div>

                <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-7 h-7 rounded bg-red-600 flex items-center justify-center font-black text-[10px] text-white">MD</div>
                    <span className="text-xs font-bold tracking-wider text-white">OFFICIAL STUDENT PASS</span>
                  </div>
                  <span className="text-[10px] bg-emerald-500/20 text-emerald-400 px-2 py-0.5 rounded font-mono font-bold">VERIFIED</span>
                </div>

                <div className="space-y-3 text-xs">
                  <div>
                    <span className="text-slate-500 block text-[10px]">Nomor Registrasi ID:</span>
                    <span className="font-mono font-extrabold text-amber-300 text-sm">{registrationSuccessData?.id || 'MD-REG-2026-8942'}</span>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <span className="text-slate-500 block text-[10px]">Nama Peserta:</span>
                      <span className="font-bold text-white">{fullName}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block text-[10px]">Program:</span>
                      <span className="font-bold text-red-400">{currentProgram.title}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-800/80">
                    <div>
                      <span className="text-slate-500 block text-[10px]">Metode Skema:</span>
                      <span className="font-bold text-emerald-400 uppercase">{paymentMethod}</span>
                    </div>
                    <div>
                      <span className="text-slate-500 block text-[10px]">Batch Mulai:</span>
                      <span className="font-bold text-white">{currentProgram.nextBatchDate}</span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800 flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <QrCode className="w-8 h-8 text-slate-400" />
                    <span className="text-[10px] text-slate-500">Scan ID Validasi MIKADATA Portal</span>
                  </div>
                </div>
              </div>

              {/* Action Options */}
              <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
                <button
                  onClick={() => {
                    onClose();
                    onSuccessGoToDashboard();
                  }}
                  className="w-full sm:w-auto px-8 py-3.5 rounded-2xl font-bold text-xs bg-gradient-to-r from-red-600 via-rose-600 to-amber-500 text-white shadow-xl shadow-red-600/30 flex items-center justify-center space-x-2 hover:scale-[1.02] transition-all"
                >
                  <BookOpenCheck className="w-4 h-4 text-amber-200" />
                  <span>Masuk ke Dashboard Belajar Siswa</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

            </div>
          )}

        </div>

      </div>
    </div>
  );
};
