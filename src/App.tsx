import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CompanyServicesSection } from './components/CompanyServicesSection';
import { BusinessImpactCalculator } from './components/BusinessImpactCalculator';
import { ValueProposition } from './components/ValueProposition';
import { BootcampCatalog } from './components/BootcampCatalog';
import { GoogleFacilitators } from './components/GoogleFacilitators';
import { WorkshopProposalSection } from './components/WorkshopProposalSection';
import { WorkshopRegistrationSection } from './components/WorkshopRegistrationSection';
import { AlumniTestimonials } from './components/AlumniTestimonials';
import { FaqSupport } from './components/FaqSupport';
import { RegistrationModal } from './components/RegistrationModal';
import { AiAdvisorDrawer } from './components/AiAdvisorDrawer';
import { ContactModal } from './components/ContactModal';
import { Footer } from './components/Footer';
import { ArrowLeft, Sparkles, GraduationCap, Briefcase, Calculator, UserCheck } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'programs' | 'workshop' | 'roi' | 'trainer' | 'isa'>('home');
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState<boolean>(false);
  const [selectedRegisterProgramId, setSelectedRegisterProgramId] = useState<string>('ai-manufacture');
  const [isAiAdvisorOpen, setIsAiAdvisorOpen] = useState<boolean>(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState<boolean>(false);

  const handleOpenRegister = (programId?: string) => {
    if (programId) {
      setSelectedRegisterProgramId(programId);
    }
    setIsRegisterModalOpen(true);
  };

  const handleOpenBusinessImpact = () => {
    setActiveTab('roi');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-red-500 selection:text-white">
      
      {/* Navigation Header */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenRegister={handleOpenRegister}
        onOpenAiAdvisor={() => setIsAiAdvisorOpen(true)}
        onOpenContact={() => setIsContactModalOpen(true)}
      />

      {/* Main Body Views */}
      <main>
        {/* VIEW 1: BERANDA (2 SOLUSI UTAMA PT MIKADATA INDONESIA) */}
        {activeTab === 'home' && (
          <>
            <HeroSection
              onOpenRegister={handleOpenRegister}
              onSelectProgram={() => setActiveTab('programs')}
              onOpenIsaCalculator={handleOpenBusinessImpact}
            />

            {/* 2 UTAMA LAYANAN PT MIKADATA INDONESIA: MAVI-CORE PLATFORM & AI TRAINING */}
            <CompanyServicesSection
              onOpenRegister={handleOpenRegister}
              onSelectPrograms={() => setActiveTab('programs')}
            />
          </>
        )}

        {/* VIEW 2: AI TRAINING TAB */}
        {activeTab === 'programs' && (
          <div className="animate-fadeIn">
            <div className="bg-slate-900 border-b border-slate-800 py-10 px-4">
              <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-red-950/80 border border-red-800/80 text-red-400 text-xs font-bold uppercase tracking-wider mb-2">
                    <GraduationCap className="w-4 h-4 text-red-500" />
                    <span>Halaman AI Training</span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-black text-white">
                    Program Upskilling & Efisiensi Kerja Karyawan Berbasis AI
                  </h1>
                  <p className="text-slate-400 text-xs sm:text-sm mt-1">
                    Jalur pelatihan spesialisasi AI untuk Manufaktur, Perbankan, dan Otomasi Perkantoran.
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab('home')}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white font-bold text-xs flex items-center space-x-2 transition-colors shrink-0"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Kembali ke Beranda</span>
                </button>
              </div>
            </div>

            <ValueProposition
              onOpenRegister={handleOpenRegister}
            />

            <BootcampCatalog
              onOpenRegister={handleOpenRegister}
            />

            <WorkshopRegistrationSection
              onOpenRegister={handleOpenRegister}
            />

            <FaqSupport
              onOpenAiAdvisor={() => setIsAiAdvisorOpen(true)}
              onOpenRegister={handleOpenRegister}
            />
          </div>
        )}

        {/* VIEW 3: WORKSHOP TAB */}
        {activeTab === 'workshop' && (
          <div className="animate-fadeIn">
            <div className="bg-slate-900 border-b border-slate-800 py-10 px-4">
              <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-950/80 border border-amber-800/80 text-amber-400 text-xs font-bold uppercase tracking-wider mb-2">
                    <Briefcase className="w-4 h-4 text-amber-500" />
                    <span>Halaman Workshop</span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-black text-white">
                    Proposal Workshop Workplace Efficiency & AI Implementation
                  </h1>
                  <p className="text-slate-400 text-xs sm:text-sm mt-1">
                    Pelatihan hands-on 1 hari untuk peningkatan efisiensi kerja karyawan lintas divisi.
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab('home')}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white font-bold text-xs flex items-center space-x-2 transition-colors shrink-0"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Kembali ke Beranda</span>
                </button>
              </div>
            </div>

            <WorkshopProposalSection
              onOpenRegister={handleOpenRegister}
            />

            <WorkshopRegistrationSection
              onOpenRegister={handleOpenRegister}
            />

            <FaqSupport
              onOpenAiAdvisor={() => setIsAiAdvisorOpen(true)}
              onOpenRegister={handleOpenRegister}
            />
          </div>
        )}

        {/* VIEW 4: ROI CALCULATOR TAB */}
        {(activeTab === 'roi' || activeTab === 'isa') && (
          <div className="animate-fadeIn">
            <div className="bg-slate-900 border-b border-slate-800 py-10 px-4">
              <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <div>
                  <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-emerald-950/80 border border-emerald-800/80 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-2">
                    <Calculator className="w-4 h-4 text-emerald-500" />
                    <span>Halaman ROI Calculator</span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-black text-white">
                    Kalkulator Dampak Efisiensi Kerja & ROI Pelatihan AI
                  </h1>
                  <p className="text-slate-400 text-xs sm:text-sm mt-1">
                    Hitung estimasi penghematan biaya operasional, peningkatan produktivitas, dan skema ISA.
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab('home')}
                  className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white font-bold text-xs flex items-center space-x-2 transition-colors shrink-0"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Kembali ke Beranda</span>
                </button>
              </div>
            </div>

            <BusinessImpactCalculator
              onOpenRegister={handleOpenRegister}
            />

            <WorkshopRegistrationSection
              onOpenRegister={handleOpenRegister}
            />

            <FaqSupport
              onOpenAiAdvisor={() => setIsAiAdvisorOpen(true)}
              onOpenRegister={handleOpenRegister}
            />
          </div>
        )}

        {/* VIEW 5: TRAINER TAB */}
        {activeTab === 'trainer' && (
          <div className="animate-fadeIn">
            <GoogleFacilitators />
          </div>
        )}
      </main>

      {/* Footer */}
      <Footer
        setActiveTab={setActiveTab}
        onOpenRegister={handleOpenRegister}
        onOpenContact={() => setIsContactModalOpen(true)}
      />

      {/* Interactive Registration Wizard Modal */}
      {isRegisterModalOpen && (
        <RegistrationModal
          initialProgramId={selectedRegisterProgramId}
          onClose={() => setIsRegisterModalOpen(false)}
          onSuccessGoToDashboard={() => setActiveTab('home')}
        />
      )}

      {/* Official Company Contact Modal */}
      <ContactModal
        isOpen={isContactModalOpen}
        onClose={() => setIsContactModalOpen(false)}
      />

      {/* AI Career & Coding Assistant Drawer */}
      <AiAdvisorDrawer
        isOpen={isAiAdvisorOpen}
        onClose={() => setIsAiAdvisorOpen(false)}
        onOpenRegister={handleOpenRegister}
      />

    </div>
  );
}

