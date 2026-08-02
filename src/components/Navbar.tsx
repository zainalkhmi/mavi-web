import React, { useState } from 'react';
import { 
  Sparkles, 
  GraduationCap, 
  Code2, 
  Calculator, 
  UserCheck, 
  Briefcase,
  Menu, 
  X, 
  ChevronRight,
  BookOpenCheck,
  Bot,
  Phone,
  Cpu,
  ExternalLink
} from 'lucide-react';

interface NavbarProps {
  activeTab: 'home' | 'programs' | 'workshop' | 'roi' | 'trainer' | 'isa';
  setActiveTab: (tab: 'home' | 'programs' | 'workshop' | 'roi' | 'trainer' | 'isa') => void;
  onOpenRegister: (programId?: string) => void;
  onOpenAiAdvisor: () => void;
  onOpenContact: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onOpenRegister,
  onOpenAiAdvisor,
  onOpenContact
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 text-slate-900 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Logo & Brand */}
          <div 
            className="flex items-center space-x-3 cursor-pointer group shrink-0"
            onClick={() => setActiveTab('home')}
          >
            <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center font-bold text-white shadow-sm group-hover:bg-red-700 transition-colors">
              <Code2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center space-x-1.5">
                <span className="text-xl font-black tracking-tighter text-slate-900">MIKA<span className="text-red-600">DATA</span></span>
                <span className="text-[10px] font-bold tracking-wider bg-red-50 text-red-600 px-1.5 py-0.5 rounded border border-red-200 uppercase">PRO</span>
              </div>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-4 lg:space-x-5 text-xs lg:text-sm font-medium">
            <button
              onClick={() => setActiveTab('home')}
              className={`h-16 flex items-center transition-colors ${
                activeTab === 'home' 
                  ? 'text-red-600 border-b-2 border-red-600 font-bold' 
                  : 'text-slate-600 hover:text-red-600'
              }`}
            >
              Beranda
            </button>

            <button
              onClick={() => setActiveTab('programs')}
              className={`h-16 flex items-center space-x-1 transition-colors ${
                activeTab === 'programs' 
                  ? 'text-red-600 border-b-2 border-red-600 font-bold' 
                  : 'text-slate-600 hover:text-red-600'
              }`}
            >
              <GraduationCap className="w-4 h-4 text-red-600 shrink-0" />
              <span>AI Training</span>
            </button>

            <button
              onClick={() => setActiveTab('workshop')}
              className={`h-16 flex items-center space-x-1 transition-colors ${
                activeTab === 'workshop' 
                  ? 'text-red-600 border-b-2 border-red-600 font-bold' 
                  : 'text-slate-600 hover:text-red-600'
              }`}
            >
              <Briefcase className="w-4 h-4 text-amber-600 shrink-0" />
              <span>Workshop</span>
            </button>

            <button
              onClick={() => setActiveTab('roi')}
              className={`h-16 flex items-center space-x-1 transition-colors ${
                activeTab === 'roi' 
                  ? 'text-red-600 border-b-2 border-red-600 font-bold' 
                  : 'text-slate-600 hover:text-red-600'
              }`}
            >
              <Calculator className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>ROI Calculator</span>
            </button>

            <button
              onClick={() => setActiveTab('trainer')}
              className={`h-16 flex items-center space-x-1 transition-colors ${
                activeTab === 'trainer' 
                  ? 'text-red-600 border-b-2 border-red-600 font-bold' 
                  : 'text-slate-600 hover:text-red-600'
              }`}
            >
              <UserCheck className="w-4 h-4 text-indigo-600 shrink-0" />
              <span>Trainer</span>
            </button>

            <button
              onClick={onOpenContact}
              className="h-16 flex items-center space-x-1 text-slate-600 hover:text-red-600 font-medium transition-colors"
            >
              <Phone className="w-4 h-4 text-red-600 shrink-0" />
              <span>Kontak</span>
            </button>
          </nav>

          {/* Action CTAs */}
          <div className="hidden xl:flex items-center space-x-2.5">
            <button
              onClick={onOpenAiAdvisor}
              className="px-3 py-2 rounded-lg text-xs font-semibold bg-indigo-50 hover:bg-indigo-100 text-indigo-700 border border-indigo-200 flex items-center space-x-1.5 transition-colors"
            >
              <Bot className="w-4 h-4 text-indigo-600" />
              <span>Tanya Aira AI</span>
            </button>

            <button
              onClick={() => onOpenRegister()}
              className="px-3.5 py-2 rounded-lg text-xs lg:text-sm font-bold bg-red-600 hover:bg-red-700 text-white shadow-sm flex items-center space-x-1 transition-colors"
            >
              <span>Daftar Training</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden flex items-center space-x-2">
            <button
              onClick={onOpenAiAdvisor}
              className="p-2 rounded-lg bg-indigo-50 text-indigo-700 border border-indigo-200"
            >
              <Bot className="w-5 h-5" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-100"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-slate-200 px-4 pt-2 pb-6 space-y-2 shadow-lg">
          <button
            onClick={() => { setActiveTab('home'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium ${activeTab === 'home' ? 'bg-red-50 text-red-600 font-bold' : 'text-slate-700 hover:bg-slate-50'}`}
          >
            Beranda
          </button>
          <button
            onClick={() => { setActiveTab('programs'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium flex items-center space-x-2 ${activeTab === 'programs' ? 'bg-red-50 text-red-600 font-bold' : 'text-slate-700 hover:bg-slate-50'}`}
          >
            <GraduationCap className="w-4 h-4 text-red-600" />
            <span>AI Training & Corporate Upskilling</span>
          </button>
          <button
            onClick={() => { setActiveTab('workshop'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium flex items-center space-x-2 ${activeTab === 'workshop' ? 'bg-red-50 text-red-600 font-bold' : 'text-slate-700 hover:bg-slate-50'}`}
          >
            <Briefcase className="w-4 h-4 text-amber-600" />
            <span>Workshop</span>
          </button>
          <button
            onClick={() => { setActiveTab('roi'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium flex items-center space-x-2 ${activeTab === 'roi' ? 'bg-red-50 text-red-600 font-bold' : 'text-slate-700 hover:bg-slate-50'}`}
          >
            <Calculator className="w-4 h-4 text-emerald-600" />
            <span>ROI Calculator</span>
          </button>
          <button
            onClick={() => { setActiveTab('trainer'); setMobileMenuOpen(false); }}
            className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium flex items-center space-x-2 ${activeTab === 'trainer' ? 'bg-red-50 text-red-600 font-bold' : 'text-slate-700 hover:bg-slate-50'}`}
          >
            <UserCheck className="w-4 h-4 text-indigo-600" />
            <span>Trainer Utama</span>
          </button>
          <button
            onClick={() => { onOpenContact(); setMobileMenuOpen(false); }}
            className="w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 flex items-center space-x-2"
          >
            <Phone className="w-4 h-4 text-red-600" />
            <span>Kontak (PT. Mikadata Indonesia)</span>
          </button>
          
          <div className="pt-2">
            <button
              onClick={() => { onOpenRegister(); setMobileMenuOpen(false); }}
              className="w-full py-2.5 rounded-lg text-center font-bold bg-red-600 hover:bg-red-700 text-white shadow-sm"
            >
              Daftar Training Sekarang
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

