import React, { useState } from 'react';
import { 
  FileText, 
  CheckCircle2, 
  Sparkles, 
  Clock, 
  Users, 
  Building2, 
  ShieldCheck, 
  Cpu, 
  Layers, 
  ArrowRight, 
  Zap, 
  Award, 
  BarChart3, 
  Compass, 
  HelpCircle,
  Factory,
  Landmark,
  Briefcase,
  Bot
} from 'lucide-react';

interface WorkshopProposalSectionProps {
  onOpenRegister: (programId?: string) => void;
}

export const WorkshopProposalSection: React.FC<WorkshopProposalSectionProps> = ({ onOpenRegister }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'agenda' | 'divisions' | 'kpi'>('overview');

  const divisions = [
    { name: 'Production & Manufacturing', icon: Factory, desc: 'Pemangkasan bottleneck administratif & laporan Kaizen/OEE lini pabrik.' },
    { name: 'Quality Assurance & Control', icon: ShieldCheck, desc: 'Penyusunan laporan 8D, investigasi Quality Defect, & analisis FMEA otomatis.' },
    { name: 'Engineering & Maintenance', icon: Cpu, desc: 'Otomasi SOP, Work Instruction, & panduan troubleshooting mesin presisi.' },
    { name: 'Supply Chain & Logistics', icon: Layers, desc: 'Analis instan data stok, pemesanan, & optimasi alur kerja material.' },
    { name: 'Finance & Accounting', icon: BarChart3, desc: 'Konversi data spreadsheet ERP kaku menjadi narasi keputusan eksekutif.' },
    { name: 'HR & Learning Center', icon: Users, desc: 'Pembuatan silabus internal, materi training, & evaluasi performa karyawan.' },
    { name: 'Administration & Operations', icon: Briefcase, desc: 'Otomasi ekstraksi dokumen, surat-menyurat, & pengarsipan digital.' },
    { name: 'Management & Leaders', icon: Award, desc: 'Pengambilan keputusan berbasis data, mitigasi risiko, & AI Governance.' }
  ];

  const agendaList = [
    {
      time: '09.00 - 09.15',
      session: 'Opening & Pre-Test',
      topic: 'Perkenalan, orientasi program, & pre-test pemahaman AI.',
      type: 'Intro'
    },
    {
      time: '09.15 - 10.30',
      session: 'Sesi 1: AI Fundamental & Future of Work',
      topic: 'Evolusi AI, Mitos vs Realita, Mindset Shifting dari AI analitis konvensional menuju Generative AI sebagai Force Multiplier karyawan.',
      type: 'Core Concept'
    },
    {
      time: '10.30 - 10.45',
      session: 'Coffee Break',
      topic: 'Networking & istirahat sejenak.',
      type: 'Break'
    },
    {
      time: '10.45 - 12.00',
      session: 'Sesi 2: Prompting Framework, AI Governance & Data Security',
      topic: 'Google Best Practice Framework, etika AI, risiko halusinasi, keamanan data rahasia industri/OJK, & pendelegasian tugas ke AI.',
      type: 'Framework'
    },
    {
      time: '12.00 - 13.00',
      session: 'Ishoma (Lunch Break)',
      topic: 'Makan siang & konsultasi santai bersama trainer.',
      type: 'Break'
    },
    {
      time: '13.00 - 14.30',
      session: 'Sesi 3: Department Hands-on Workshop',
      topic: 'Studi kasus & praktik mandiri langsung untuk kasus divisi Finance, Admin, HR, Supply Chain, Engineering, Maintenance, Quality, & Production.',
      type: 'Hands-on'
    },
    {
      time: '14.30 - 14.45',
      session: 'Coffee Break',
      topic: 'Istirahat sejenak.',
      type: 'Break'
    },
    {
      time: '14.45 - 15.45',
      session: 'Sesi 4: Build AI Action Plan',
      topic: 'Penyusunan list tugas & rencana aksi (30-90 hari) per departemen yang akan didelegasikan menggunakan Generative AI.',
      type: 'Action Plan'
    },
    {
      time: '15.45 - 16.00',
      session: 'Post Test & Closing',
      topic: 'Post-test online, penyerahan sertifikat, & penutupan workshop.',
      type: 'Closing'
    }
  ];

  const kpis = [
    { component: 'Engagement', metric: 'Kehadiran penuh & keaktifan peserta sepanjang sesi', target: '90% Tingkat Kehadiran' },
    { component: 'Adoption', metric: 'Peserta aktif menggunakan AI Tools dalam operasional harian (14-90 hari)', target: '70% Peserta Menerapkan Action Plan' },
    { component: 'Productivity', metric: 'Kecepatan penyusunan draf dokumen rutin, SOP, & laporan', target: 'Pemangkasan waktu kerja hingga 40%' },
    { component: 'Satisfaction', metric: 'Nilai kepuasan peserta terhadap materi & kemudahan pemahaman', target: 'Score > 4 dari skala 5' },
    { component: 'Knowledge Upgrade', metric: 'Ketepatan formulasi prompt & pemahaman materi workshop', target: '75% Peserta berhasil score > 85 post-test' }
  ];

  return (
    <section className="py-16 bg-white text-slate-900 border-b border-slate-200 relative overflow-hidden" id="workshop-proposal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-red-50 border border-red-200 text-red-700 text-xs font-bold uppercase tracking-wider">
            <FileText className="w-4 h-4 text-red-600" />
            <span>PROPOSAL WORKSHOP WORKPLACE EFFICIENCY #1</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 tracking-tight">
            Proposal Workshop: <span className="text-red-600">AI Fundamental & Transformasi Cara Kerja</span>
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Penyelenggara: <strong className="text-slate-900">PT Solusi Pintar Tata Kelola (The Sparta) & MIKADATA</strong>. Dirancang khusus untuk meningkatkan efisiensi kerja karyawan di Manufaktur, Perbankan, dan Otomasi Perkantoran.
          </p>
        </div>

        {/* Tab Selector */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10 border-b border-slate-200 pb-4">
          <button
            onClick={() => setActiveTab('overview')}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center space-x-2 transition-all ${
              activeTab === 'overview' 
                ? 'bg-red-600 text-white shadow-md' 
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>Executive Summary & GenAI</span>
          </button>

          <button
            onClick={() => setActiveTab('divisions')}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center space-x-2 transition-all ${
              activeTab === 'divisions' 
                ? 'bg-red-600 text-white shadow-md' 
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Cakupan Divisi & Peserta</span>
          </button>

          <button
            onClick={() => setActiveTab('agenda')}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center space-x-2 transition-all ${
              activeTab === 'agenda' 
                ? 'bg-red-600 text-white shadow-md' 
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <Clock className="w-4 h-4" />
            <span>Agenda Pelatihan 1 Hari</span>
          </button>

          <button
            onClick={() => setActiveTab('kpi')}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center space-x-2 transition-all ${
              activeTab === 'kpi' 
                ? 'bg-red-600 text-white shadow-md' 
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>Indikator Kesuksesan (KPI)</span>
          </button>
        </div>

        {/* TAB 1: OVERVIEW & GENAI VALUE */}
        {activeTab === 'overview' && (
          <div className="space-y-8 animate-fadeIn">
            
            {/* ERP vs AI Comparison Card */}
            <div className="bg-slate-950 text-white rounded-3xl p-6 sm:p-10 border border-slate-800 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 rounded-full blur-3xl pointer-events-none"></div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center relative z-10">
                
                <div className="space-y-4">
                  <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-red-900/40 border border-red-700/50 text-red-400 text-xs font-bold uppercase">
                    <span>Paradigma Baru Efisiensi Kerja</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black text-white leading-tight">
                    ERP adalah System of Record, <br />
                    AI adalah <span className="text-amber-400">System of Intelligence</span>
                  </h3>
                  <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                    Jika ERP mengelola transaksi & proses operasional bisnis, maka AI adalah alat yang meningkatkan kualitas berpikir, analisis, komunikasi, dokumentasi, kreativitas, dan pengambilan keputusan manusia di tempat kerja.
                  </p>

                  <div className="space-y-2 pt-2 text-xs text-slate-200">
                    <div className="flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Selaras Budaya Monozukuri, Kaizen, TPM & Quality First</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Hasil Instan: Efisiensi waktu kerja karyawan hingga <strong>40%</strong></span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Action Plan 14–90 Hari tanpa mengganggu integritas data perusahaan</span>
                    </div>
                  </div>
                </div>

                {/* 4 Pillars Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 space-y-2">
                    <div className="w-8 h-8 rounded-lg bg-red-600/20 text-red-400 flex items-center justify-center font-bold text-xs">01</div>
                    <h4 className="text-sm font-bold text-white">Akselerasi Budaya Kaizen</h4>
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      AI sebagai sparring partner eksplorasi ide perbaikan lini produksi & waste elimination (muda).
                    </p>
                  </div>

                  <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 space-y-2">
                    <div className="w-8 h-8 rounded-lg bg-amber-600/20 text-amber-400 flex items-center justify-center font-bold text-xs">02</div>
                    <h4 className="text-sm font-bold text-white">Kecepatan Lead Time Kerja</h4>
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      Pembuatan dokumentasi teknis, justifikasi budget, & laporan 8D dari hari menjadi hitungan jam.
                    </p>
                  </div>

                  <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 space-y-2">
                    <div className="w-8 h-8 rounded-lg bg-indigo-600/20 text-indigo-400 flex items-center justify-center font-bold text-xs">03</div>
                    <h4 className="text-sm font-bold text-white">Bridging Data ERP</h4>
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      Ubah data spreadsheet ERP kaku menjadi narasi keputusan eksekutif yang tajam.
                    </p>
                  </div>

                  <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 space-y-2">
                    <div className="w-8 h-8 rounded-lg bg-emerald-600/20 text-emerald-400 flex items-center justify-center font-bold text-xs">04</div>
                    <h4 className="text-sm font-bold text-white">Preservasi Pengetahuan</h4>
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      Dokumentasikan keahlian senior menjadi SOP & panduan troubleshooting karyawan baru.
                    </p>
                  </div>
                </div>

              </div>
            </div>

            {/* Quote Box */}
            <div className="bg-red-50 border border-red-200 rounded-2xl p-6 text-center space-y-2">
              <p className="text-sm sm:text-base text-red-950 font-semibold italic">
                "Teknologi AI adalah alat pemberdayaan, bukan pengganti manusia. Implementasi AI bukanlah proyek pergantian sistem, melainkan cognitive upgrade aset terpenting perusahaan."
              </p>
              <span className="text-xs font-bold text-red-700 block">— Hendro Julianto (IT Expert in AI & Digital Transformation, PT Solusi Pintar Tata Kelola)</span>
            </div>

          </div>
        )}

        {/* TAB 2: DIVISIONS COVERAGE */}
        {activeTab === 'divisions' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-4">
              <div>
                <h3 className="text-lg font-bold text-slate-900">Target Peserta & Cakupan Divisi Karyawan</h3>
                <p className="text-xs text-slate-600">Dirancang untuk level Manajer, Kepala Bagian, Leader, & Staff Profesional lintas divisi perusahaan.</p>
              </div>
              <div className="px-4 py-2 bg-white rounded-xl border border-slate-200 text-xs font-bold text-red-600 shrink-0">
                Pra-syarat: Tanpa Perlu Koding
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {divisions.map((div, idx) => {
                const Icon = div.icon;
                return (
                  <div key={idx} className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs hover:border-red-300 transition-all space-y-3">
                    <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">{div.name}</h4>
                      <p className="text-xs text-slate-600 leading-relaxed mt-1">{div.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: AGENDA 1 HARI */}
        {activeTab === 'agenda' && (
          <div className="space-y-4 animate-fadeIn">
            <div className="bg-slate-900 text-white p-4 rounded-2xl flex items-center justify-between text-xs font-bold">
              <span>Jadwal Pelatihan Intensif Workshop 1-Hari</span>
              <span className="text-amber-400">Total 7 Jam Pelatihan Hands-On</span>
            </div>

            <div className="space-y-3">
              {agendaList.map((item, idx) => (
                <div 
                  key={idx} 
                  className={`p-4 rounded-2xl border transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 ${
                    item.type === 'Break' 
                      ? 'bg-slate-50 border-slate-200 text-slate-500' 
                      : 'bg-white border-slate-200 shadow-xs hover:border-red-200'
                  }`}
                >
                  <div className="flex items-center space-x-4">
                    <span className="font-mono text-xs font-bold text-red-600 bg-red-50 px-3 py-1.5 rounded-lg border border-red-100 shrink-0">
                      {item.time}
                    </span>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900">{item.session}</h4>
                      <p className="text-xs text-slate-600 leading-relaxed mt-0.5">{item.topic}</p>
                    </div>
                  </div>

                  <span className={`text-[10px] font-bold uppercase px-2.5 py-1 rounded-full shrink-0 ${
                    item.type === 'Hands-on' 
                      ? 'bg-amber-100 text-amber-800' 
                      : item.type === 'Action Plan' 
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-slate-100 text-slate-600'
                  }`}>
                    {item.type}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: KPI & SUCCESS METRICS */}
        {activeTab === 'kpi' && (
          <div className="space-y-6 animate-fadeIn">
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 text-center sm:text-left">
              <h3 className="text-lg font-bold text-slate-900">Success Metrics & Indikator Kesuksesan (KPI) Workshop</h3>
              <p className="text-xs text-slate-600">Untuk memastikan perusahaan melihat nilai pengembalian investasi (ROI) terukur dari workshop pelatihan ini.</p>
            </div>

            <div className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-900 text-white uppercase text-[10px] tracking-wider">
                    <tr>
                      <th className="p-4">Komponen Evaluation</th>
                      <th className="p-4">Indikator Kinerja (KPI)</th>
                      <th className="p-4">Target Capaian Peserta</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-slate-700">
                    {kpis.map((kpi, idx) => (
                      <tr key={idx} className="hover:bg-slate-50">
                        <td className="p-4 font-bold text-slate-900 flex items-center space-x-2">
                          <CheckCircle2 className="w-4 h-4 text-red-600 shrink-0" />
                          <span>{kpi.component}</span>
                        </td>
                        <td className="p-4">{kpi.metric}</td>
                        <td className="p-4 font-bold text-emerald-600">{kpi.target}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="pt-4 text-center">
              <button
                onClick={() => onOpenRegister('ai-manufacture')}
                className="px-8 py-3.5 rounded-xl font-bold text-sm bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-600/20 inline-flex items-center space-x-2 transition-colors"
              >
                <span>Ajukan Proposal & Undang Workshop Corporate</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
