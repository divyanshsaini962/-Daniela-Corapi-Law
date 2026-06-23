import React from 'react';
import Navbar from './components/Navbar.tsx';
import Hero from './components/Hero.tsx';
import TrustBar from './components/TrustBar.tsx';
import PracticeAreas from './components/PracticeAreas.tsx';
import AboutSection from './components/AboutSection.tsx';
import MediationADR from './components/MediationADR.tsx';
import Testimonials from './components/Testimonials.tsx';
import ContactSection from './components/ContactSection.tsx';
import Footer from './components/Footer.tsx';
import { ActivePage } from './types.ts';
import { Shield, Sparkles, Scale, HeartHandshake, PhoneCall, CheckCircle } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = React.useState<ActivePage>('home');
  const [selectedAreaId, setSelectedAreaId] = React.useState<string | null>(null);

  // Navigate to full practice areas with a specific area auto-selected
  const handleNavigateToPracticeArea = (areaId?: string) => {
    setCurrentPage('practice-areas');
    if (areaId) {
      setSelectedAreaId(areaId);
    } else {
      setSelectedAreaId(null);
    }
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  // Triggers contact section transition and scrolls
  const handleOpenConsultation = () => {
    setCurrentPage('contact');
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-brand-navy flex flex-col justify-between selection:bg-brand-gold/35 selection:text-brand-cream">
      
      {/* Sticky Header */}
      <Navbar 
        currentPage={currentPage} 
        setCurrentPage={(page) => {
          setCurrentPage(page);
          if (page !== 'practice-areas') {
            setSelectedAreaId(null);
          }
        }} 
        onOpenConsultation={handleOpenConsultation}
      />

      {/* Main Body */}
      <main className="flex-grow">
        {currentPage === 'home' && (
          <div className="animate-fadeIn">
            {/* ① Flagship Hero Area */}
            <Hero 
              setCurrentPage={setCurrentPage} 
              onOpenConsultation={handleOpenConsultation} 
            />

            {/* ② trust signals metrics */}
            <TrustBar />

            {/* ③ practice areas overview */}
            <PracticeAreas 
              isPreviewOnly={true} 
              onNavigateToFull={handleNavigateToPracticeArea} 
            />

            {/* ④ About Attorney Spotlight */}
            <AboutSection 
              isPreviewOnly={true} 
              onNavigateToFull={() => setCurrentPage('about')} 
            />

            {/* ⑤ Mediation & ADR inline services highlight */}
            <MediationADR onOpenConsultation={handleOpenConsultation} />

            {/* ⑥ Client perspectives and ratings */}
            <Testimonials />

            {/* ⑦ Core Intake Action */}
            <ContactSection />
          </div>
        )}

        {currentPage === 'practice-areas' && (
          <PracticeAreas 
            isPreviewOnly={false} 
            selectedAreaId={selectedAreaId || undefined}
            onSelectAreaId={setSelectedAreaId}
          />
        )}

        {currentPage === 'mediation-adr' && (
          <div className="animate-fadeIn">
            <MediationADR onOpenConsultation={handleOpenConsultation} />
            <Testimonials />
          </div>
        )}

        {currentPage === 'about' && (
          <div className="animate-fadeIn">
            <AboutSection 
              isPreviewOnly={false} 
            />
            <Testimonials />
          </div>
        )}

        {currentPage === 'contact' && (
          <div className="animate-fadeIn">
            <ContactSection initialPracticeAreaId={selectedAreaId || ''} />
          </div>
        )}
      </main>

      {/* Footer Area */}
      <Footer setCurrentPage={(page) => {
        setCurrentPage(page);
        if (page !== 'practice-areas') {
          setSelectedAreaId(null);
        }
      }} />

    </div>
  );
}
