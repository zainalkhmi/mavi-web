import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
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

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'programs' | 'isa' | 'register'>('home');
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
    setActiveTab('home');
    setTimeout(() => {
      const el = document.getElementById('business-impact');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }, 100);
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
        {/* Landing Homepage Structure as Requested */}
        <HeroSection
          onOpenRegister={handleOpenRegister}
          onSelectProgram={() => setActiveTab('programs')}
          onOpenIsaCalculator={handleOpenBusinessImpact}
        />

        {/* PROPOSAL WORKSHOP: AI FUNDAMENTAL & TRANSFORMASI CARA KERJA (PT SOLUSI PINTAR TATA KELOLA) */}
        <WorkshopProposalSection
          onOpenRegister={handleOpenRegister}
        />

        {/* 06 // BUSINESS IMPACT CALCULATOR */}
        <BusinessImpactCalculator
          onOpenRegister={handleOpenRegister}
        />

        {/* 01 // MIKADATA VALUE PROPOSITION */}
        <ValueProposition
          onOpenRegister={handleOpenRegister}
        />

        {/* 02 // SPECIALIZED TRAINING TRACKS */}
        <BootcampCatalog
          onOpenRegister={handleOpenRegister}
        />

        {/* 04 // GOOGLE CERTIFIED FACILITATORS */}
        <GoogleFacilitators />

        {/* FORMULIR PENDAFTARAN WORKSHOP */}
        <WorkshopRegistrationSection
          onOpenRegister={handleOpenRegister}
        />

        {/* Testimonial (Tanpa Matriks Indikator Kesuksesan) */}
        <AlumniTestimonials />

        {/* 08 // FAQ & SUPPORT */}
        <FaqSupport
          onOpenAiAdvisor={() => setIsAiAdvisorOpen(true)}
          onOpenRegister={handleOpenRegister}
        />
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
