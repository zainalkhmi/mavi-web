import React from 'react';
import { Quote, Star, Building2, CheckCircle2 } from 'lucide-react';

export const AlumniTestimonials: React.FC = () => {
  const stories = [
    {
      name: 'Andi Kurniawan, S.T.',
      role: 'AI Industrial Engineer',
      company: 'PT Astra International (Manufaktur)',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
      background: 'Alumni MIKADATA AI Manufacturing',
      quote: 'Pelatihan AI Manufaktur MIKADATA memberikan pemahaman praktis implementasi Vision Quality Control & Predictive Maintenance. Mesin perakitan kami kini mendeteksi cacat mutu otomatis!'
    },
    {
      name: 'Rizky Pratama, S.Kom.',
      role: 'Senior AI Risk & Fraud Analyst',
      company: 'Bank BCA Tech',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
      background: 'Alumni MIKADATA AI Banking Track',
      quote: 'Materi Real-time Fraud AI dan Explainable AI (SHAP) sangat up-to-date dengan kebutuhan sistem perbankan digital. Model yang dibangun langsung lolos audit kepatuhan OJK.'
    },
    {
      name: 'Siti Rahmawati, S.E.',
      role: 'Enterprise AI Specialist',
      company: 'PT Indofood Sukses Makmur',
      avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=150&q=80',
      background: 'Alumni MIKADATA Office AI Track',
      quote: 'Sistem Enterprise RAG dan AI Agent yang dipelajari mampu mengotomatisasi ekstraksi ribuan dokumen laporan dan invoice perkantoran kami dengan penghematan waktu 60%.'
    }
  ];

  return (
    <section className="py-16 bg-slate-50 text-slate-900 relative border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <span className="text-xs font-bold text-amber-700 bg-amber-50 border border-amber-200 px-3.5 py-1.5 rounded-full uppercase tracking-wider">
            Testimonial Peningkatan Efisiensi Kerja Karyawan MIKADATA
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Pekerjaan Karyawan Selesai 10x Lebih Cepat & Efisien dengan AI
          </h2>
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Kisah nyata dari karyawan dan tim profesional Manufaktur, Perbankan, dan Perkantoran yang pekerjaannya menjadi lebih cepat, mudah, dan produktif setelah mengikuti pelatihan MIKADATA.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {stories.map((s, idx) => (
            <div 
              key={idx}
              className="bg-white rounded-2xl border border-slate-200 p-6 flex flex-col justify-between space-y-6 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden"
            >
              <Quote className="w-10 h-10 text-red-100 absolute top-4 right-4 pointer-events-none" />

              <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic relative z-10">
                "{s.quote}"
              </p>

              <div className="pt-4 border-t border-slate-100 flex items-center space-x-3">
                <img src={s.avatar} alt={s.name} className="w-12 h-12 rounded-xl object-cover border border-slate-200" />
                <div>
                  <h4 className="text-sm font-bold text-slate-900">{s.name}</h4>
                  <p className="text-xs text-red-600 font-semibold">{s.role}</p>
                  <p className="text-[10px] text-slate-500 font-medium">{s.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
