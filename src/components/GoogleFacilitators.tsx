import React from 'react';
import { 
  Award, 
  Sparkles, 
  ExternalLink,
  Linkedin,
  ShieldCheck,
  Check
} from 'lucide-react';
import hendroImage from '../assets/images/regenerated_image_1785636823502.png';

export const GoogleFacilitators: React.FC = () => {
  const hendroDetails = {
    name: 'HENDRO JULIANTO',
    title: 'IT Expert in AI & Digital Transformation',
    linkedin: 'https://www.linkedin.com/in/hendrojulianto',
    linkedinDisplay: 'www.linkedin.com/in/hendrojulianto',
    avatar: hendroImage,
    highlights: [
      'Sertifikasi AI Profesional oleh Google dalam bidang Research and Insight, Brainstorming and Planning, Writing & Communicating, Content Creator and App Building.',
      'Praktisi Digital Transformation and IT Leadership selama 20+ Tahun.',
      'Chief Technology Officer di PT Solusi Pintar Tata Kelola Indonesia.',
      'Facilitator AI di PT BPR Mandiri Artha Abadi - Semarang.'
    ]
  };

  return (
    <section className="py-16 bg-slate-50 text-slate-900 border-b border-slate-200 relative" id="facilitators">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-red-50 border border-red-200 text-red-700 text-xs font-bold uppercase tracking-wider">
            <Award className="w-4 h-4 text-red-600" />
            <span>04 // PROFIL TRAINER & UTAMA</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Diajar Langsung Oleh Pakar AI & Digital Transformation Terkemuka
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Kurikulum MIKADATA dipimpin langsung oleh praktisi IT & AI berpengalaman 20+ tahun dan pemegang sertifikasi Google AI Profesional.
          </p>
        </div>

        {/* Featured Trainer Card - HENDRO JULIANTO */}
        <div className="bg-white rounded-3xl border border-slate-200 p-6 sm:p-10 shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-red-500/5 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8 relative z-10">
            {/* Trainer Image & Main Title */}
            <div className="w-full lg:w-1/3 flex flex-col items-center text-center space-y-4 shrink-0">
              <div className="relative">
                <img 
                  src={hendroDetails.avatar} 
                  alt={hendroDetails.name} 
                  className="w-44 h-44 sm:w-52 sm:h-52 rounded-2xl object-cover border-4 border-red-100 shadow-md"
                />
                <div className="absolute -bottom-3 bg-red-600 text-white text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full shadow-sm flex items-center space-x-1">
                  <Sparkles className="w-3 h-3 text-amber-300 fill-amber-300" />
                  <span>LEAD TRAINER</span>
                </div>
              </div>

              <div className="pt-2">
                <h3 className="text-2xl font-black text-slate-900 tracking-tight">{hendroDetails.name}</h3>
                <p className="text-sm font-bold text-red-600 mt-0.5">{hendroDetails.title}</p>
                <a 
                  href={`https://${hendroDetails.linkedinDisplay}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-1.5 text-xs text-indigo-600 hover:text-indigo-800 font-semibold mt-2 bg-indigo-50 px-3 py-1.5 rounded-lg border border-indigo-100 transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5" />
                  <span>{hendroDetails.linkedinDisplay}</span>
                  <ExternalLink className="w-3 h-3 ml-0.5" />
                </a>
              </div>
            </div>

            {/* Trainer Qualifications & Highlights */}
            <div className="w-full lg:w-2/3 space-y-5">
              <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-slate-500 pb-1 border-b border-slate-100">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>Kualifikasi & Pengalaman Utama Trainer</span>
              </div>

              <div className="space-y-3 text-sm text-slate-700">
                {hendroDetails.highlights.map((point, idx) => (
                  <div key={idx} className="flex items-start space-x-3 bg-slate-50 p-3.5 rounded-xl border border-slate-200/80">
                    <div className="p-1 bg-red-100 text-red-600 rounded-lg shrink-0 mt-0.5">
                      <Check className="w-3.5 h-3.5 font-bold" />
                    </div>
                    <span className="leading-relaxed text-slate-800 font-medium text-xs sm:text-sm">{point}</span>
                  </div>
                ))}
              </div>

              {/* Extra Badges */}
              <div className="pt-3 grid grid-cols-2 sm:grid-cols-3 gap-3 text-center">
                <div className="bg-amber-50 border border-amber-200 p-2.5 rounded-xl">
                  <div className="text-base sm:text-lg font-black text-amber-900">Google AI</div>
                  <div className="text-[10px] font-bold text-amber-700 uppercase">Certified Professional</div>
                </div>
                <div className="bg-slate-900 text-white p-2.5 rounded-xl">
                  <div className="text-base sm:text-lg font-black text-amber-400">20+ Tahun</div>
                  <div className="text-[10px] font-bold text-slate-300 uppercase">IT Leadership & AI</div>
                </div>
                <div className="col-span-2 sm:col-span-1 bg-red-50 border border-red-200 p-2.5 rounded-xl">
                  <div className="text-base sm:text-lg font-black text-red-700">CTO & Advisor</div>
                  <div className="text-[10px] font-bold text-red-800 uppercase">Enterprise AI Expert</div>
                </div>
              </div>

            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
