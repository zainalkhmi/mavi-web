import React from 'react';
import { Code2, MapPin, Phone, Mail, ShieldCheck, Heart } from 'lucide-react';

interface FooterProps {
  setActiveTab: (tab: 'home' | 'programs' | 'workshop' | 'roi' | 'trainer' | 'isa') => void;
  onOpenRegister: () => void;
  onOpenContact?: () => void;
}

export const Footer: React.FC<FooterProps> = ({ setActiveTab, onOpenRegister, onOpenContact }) => {
  return (
    <footer className="bg-white text-slate-600 text-xs border-t border-slate-200 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('home')}>
              <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center font-black text-white shadow-sm">
                <Code2 className="w-5 h-5" />
              </div>
              <span className="text-xl font-black text-slate-900 tracking-tight">MIKA<span className="text-red-600">DATA</span></span>
            </div>

            <p className="text-slate-600 leading-relaxed max-w-sm">
              <strong>PT Mikadata Indonesia</strong> adalah penyedia solusi AI terpadu: <strong className="text-slate-900">MAVI-Core Platform</strong> (Solusi AI-Driven Manufaktur & Quality Control) dan <strong className="text-slate-900">Program AI Training</strong> untuk efisiensi kerja karyawan.
            </p>

            <div className="flex items-center space-x-2 text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-1.5 rounded-lg w-fit text-xs font-semibold">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Terakreditasi Kemenristekdikti & Mitra Kadin</span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Produk & Layanan Utama</h4>
            <ul className="space-y-2">
              <li>
                <a 
                  href="https://mavi-core.vercel.app" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="font-bold text-red-600 hover:text-red-700 transition-colors flex items-center space-x-1"
                >
                  <span>MAVI-Core Platform</span>
                  <span className="text-[10px] bg-red-100 text-red-700 px-1.5 py-0.2 rounded uppercase">Produk AI</span>
                </a>
              </li>
              <li>
                <button onClick={() => setActiveTab('programs')} className="hover:text-red-600 transition-colors text-left">
                  AI Training Manufaktur & Quality Control
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('programs')} className="hover:text-red-600 transition-colors text-left">
                  AI Training Perbankan & OJK Risk
                </button>
              </li>
              <li>
                <button onClick={() => setActiveTab('programs')} className="hover:text-red-600 transition-colors text-left">
                  AI Training Otomasi Dokumen Perkantoran
                </button>
              </li>
            </ul>
          </div>

          {/* Financing & Portal */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Skema Bayar & Siswa</h4>
            <ul className="space-y-2">
              <li>
                <button onClick={() => setActiveTab('isa')} className="hover:text-red-600 transition-colors">
                  Pay After Placement (ISA)
                </button>
              </li>
              <li>
                <button onClick={() => onOpenRegister()} className="hover:text-red-600 transition-colors">
                  Pendaftaran Batch Baru
                </button>
              </li>
              <li>
                <a href="#isa" className="hover:text-red-600 transition-colors">
                  Kalkulator Simulasi ISA
                </a>
              </li>
            </ul>
          </div>

          {/* Contact & Campus Locations */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Hubungi Kami</h4>
            <div className="space-y-2 text-slate-600">
              <div className="font-bold text-slate-900 text-xs">
                PT. Mikadata Indonesia
              </div>
              <a 
                href="https://wa.me/6287761131606" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center space-x-2 text-emerald-700 hover:text-emerald-800 font-bold transition-colors"
              >
                <Phone className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>HP / WA: 0877-6113-1606</span>
              </a>
              <a 
                href="mailto:mikadata.id@gmail.com" 
                className="flex items-center space-x-2 text-red-600 hover:text-red-700 font-medium transition-colors break-all"
              >
                <Mail className="w-4 h-4 text-red-600 shrink-0" />
                <span>mikadata.id@gmail.com</span>
              </a>
              <div className="flex items-start space-x-2 text-slate-500 pt-1">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                <span>Alamanda C12 Kompas Tambun, Bekasi</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright */}
        <div className="pt-8 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 text-[11px]">
          <p>© {new Date().getFullYear()} PT Mikadata Teknologi Indonesia. Hak Cipta Dilindungi Undang-Undang.</p>
          <p className="flex items-center space-x-1">
            <span>Dibuat dengan</span>
            <Heart className="w-3.5 h-3.5 text-red-600 fill-red-600" />
            <span>untuk talenta digital Indonesia</span>
          </p>
        </div>

      </div>
    </footer>
  );
};
