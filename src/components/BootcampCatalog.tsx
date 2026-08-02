import React, { useState } from 'react';
import { 
  MIKADATA_BOOTCAMPS 
} from '../data/bootcamps';
import { BootcampProgram } from '../types';
import { 
  CheckCircle2, 
  Clock, 
  Users, 
  Star, 
  ArrowRight, 
  BookOpen, 
  ShieldCheck, 
  Calendar, 
  X,
  Code,
  Briefcase,
  Layers,
  Cpu,
  Factory,
  Landmark
} from 'lucide-react';

interface BootcampCatalogProps {
  onOpenRegister: (programId: string) => void;
}

export const BootcampCatalog: React.FC<BootcampCatalogProps> = ({ onOpenRegister }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeProgramModal, setActiveProgramModal] = useState<BootcampProgram | null>(null);

  const filteredBootcamps = MIKADATA_BOOTCAMPS.filter(b => {
    if (selectedCategory === 'all') return true;
    if (selectedCategory === 'manufacture') return b.id === 'ai-manufacture';
    if (selectedCategory === 'banking') return b.id === 'ai-banking';
    if (selectedCategory === 'office') return b.id === 'ai-office-automation';
    if (selectedCategory === 'agentic') return b.id === 'ai-generative-agent';
    return true;
  });

  return (
    <section className="py-16 bg-white text-slate-900 relative border-b border-slate-200" id="programs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-10">
          <span className="text-xs font-bold text-red-600 bg-red-50 border border-red-100 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            02 // SPECIALIZED AI WORKPLACE EFFICIENCY TRACKS
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Pilih Jalur Pelatihan Efisiensi Kerja AI Sesuai Sektor
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Kurikulum terapan tanpa kerumitan koding untuk membantu karyawan bekerja 10x lebih cepat & efisien di Manufaktur, Perbankan, dan Perkantoran Modern.
          </p>
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {[
            { id: 'all', label: 'Semua Program AI' },
            { id: 'manufacture', label: 'AI Manufaktur & IoT' },
            { id: 'banking', label: 'AI Perbankan & Risk' },
            { id: 'office', label: 'Otomasi Office & Dokumen' },
            { id: 'agentic', label: 'Agentic AI Specialist' }
          ].map(cat => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-all ${
                selectedCategory === cat.id
                  ? 'bg-red-600 text-white shadow-sm'
                  : 'bg-slate-100 text-slate-600 hover:text-slate-900 hover:bg-slate-200 border border-slate-200'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Bootcamp Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {filteredBootcamps.map(bootcamp => (
            <div 
              key={bootcamp.id}
              className="bg-white rounded-2xl border border-slate-200 hover:border-slate-300 transition-all duration-200 flex flex-col justify-between overflow-hidden group shadow-sm hover:shadow-md"
            >
              <div>
                {/* Header Banner */}
                <div className="p-6 border-b border-slate-100 bg-slate-50/50 space-y-3">
                  
                  {/* Badges */}
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-extrabold tracking-wider text-red-700 bg-red-50 border border-red-100 px-2.5 py-0.5 rounded uppercase">
                      {bootcamp.scheduleType}
                    </span>
                    {bootcamp.isaEligible && (
                      <span className="text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded flex items-center space-x-1">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>Corporate / ISA Available</span>
                      </span>
                    )}
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-red-600 transition-colors">
                    {bootcamp.title}
                  </h3>

                  <p className="text-xs text-slate-600 leading-relaxed font-medium">
                    {bootcamp.tagline}
                  </p>

                  {/* Rating & Alumni */}
                  <div className="flex items-center space-x-4 text-xs text-slate-500 pt-1">
                    <div className="flex items-center space-x-1 text-amber-600 font-bold">
                      <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                      <span>{bootcamp.rating}</span>
                    </div>
                    <span>•</span>
                    <span>{bootcamp.alumniCount.toLocaleString()} Praktisi Trained</span>
                  </div>

                </div>

                {/* Body Content */}
                <div className="p-6 space-y-5">
                  
                  {/* Outcomes list */}
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">Core Deliverables & Outcomes:</span>
                    <ul className="space-y-2 text-xs text-slate-700">
                      {bootcamp.outcomes.slice(0, 3).map((outcome, oIdx) => (
                        <li key={oIdx} className="flex items-start space-x-2">
                          <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                          <span>{outcome}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Stack Pills */}
                  <div className="space-y-2">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">AI Tools & Tech Stack:</span>
                    <div className="flex flex-wrap gap-1.5">
                      {bootcamp.techStack.map((tech, tIdx) => (
                        <span 
                          key={tIdx} 
                          className="text-[11px] bg-slate-100 text-slate-700 border border-slate-200 px-2.5 py-1 rounded-md font-mono"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Schedule & Batch */}
                  <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-100 flex items-center justify-between text-xs text-slate-600">
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-red-600" />
                      <span>Batch {bootcamp.nextBatchNumber}: <strong className="text-slate-900">{bootcamp.nextBatchDate}</strong></span>
                    </div>
                    <span className="font-bold text-slate-900 font-mono">
                      {bootcamp.durationWeeks} Minggu
                    </span>
                  </div>

                </div>
              </div>

              {/* Card Footer Actions */}
              <div className="p-6 border-t border-slate-100 bg-slate-50/30 flex items-center justify-between gap-3">
                <button
                  onClick={() => setActiveProgramModal(bootcamp)}
                  className="px-4 py-2.5 rounded-lg text-xs font-bold text-slate-700 bg-white hover:bg-slate-100 border border-slate-200 shadow-2xs transition-colors flex items-center space-x-1"
                >
                  <BookOpen className="w-3.5 h-3.5 text-slate-500" />
                  <span>Lihat Silabus Detail</span>
                </button>

                <button
                  onClick={() => onOpenRegister(bootcamp.id)}
                  className="px-5 py-2.5 rounded-lg text-xs font-bold text-white bg-red-600 hover:bg-red-700 shadow-2xs transition-colors flex items-center space-x-1.5"
                >
                  <span>Daftar Track AI</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Detailed Curriculum Modal */}
        {activeProgramModal && (
          <div className="fixed inset-0 z-50 bg-slate-950/70 backdrop-blur-xs flex items-center justify-center p-4">
            <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 relative text-slate-900 shadow-2xl">
              
              <button
                onClick={() => setActiveProgramModal(null)}
                className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 rounded-full hover:bg-slate-100 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-2 border-b border-slate-100 pb-4">
                <span className="text-[11px] font-bold text-red-600 uppercase tracking-widest">Detail Silabus Kurikulum AI</span>
                <h3 className="text-2xl font-extrabold text-slate-900">{activeProgramModal.title}</h3>
                <p className="text-xs text-slate-600">{activeProgramModal.description}</p>
              </div>

              {/* Phases */}
              <div className="space-y-4">
                <h4 className="text-sm font-bold uppercase tracking-wider text-slate-800">Tahapan Kurikulum & Proyek Real:</h4>
                <div className="space-y-3">
                  {activeProgramModal.curriculumPhases.map((phase, pIdx) => (
                    <div key={pIdx} className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-bold text-red-600">{phase.phase}</span>
                        <span className="text-slate-400 font-mono">{phase.duration}</span>
                      </div>
                      <h5 className="font-bold text-sm text-slate-900">{phase.title}</h5>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {phase.topics.map((topic, tIdx) => (
                          <span key={tIdx} className="text-[11px] bg-white border border-slate-200 px-2 py-0.5 rounded text-slate-700 font-medium">
                            {topic}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Modal Action */}
              <div className="pt-4 border-t border-slate-100 flex justify-end space-x-3">
                <button
                  onClick={() => setActiveProgramModal(null)}
                  className="px-5 py-2.5 rounded-lg text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors"
                >
                  Tutup
                </button>
                <button
                  onClick={() => {
                    const id = activeProgramModal.id;
                    setActiveProgramModal(null);
                    onOpenRegister(id);
                  }}
                  className="px-6 py-2.5 rounded-lg text-xs font-bold text-white bg-red-600 hover:bg-red-700 shadow-sm transition-colors flex items-center space-x-1.5"
                >
                  <span>Daftar Track Ini</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
};
