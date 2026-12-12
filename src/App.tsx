import React, { useState } from 'react';
import { useSmoothScroll, scrollToSection } from './hooks/useSmoothScroll';
import { ScrollProgressBar } from './components/ui/ScrollProgressBar';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/sections/HeroSection';
import { AboutSection } from './components/sections/AboutSection';
import { ExpertiseSection } from './components/sections/ExpertiseSection';
import { RealizationsSection } from './components/sections/RealizationsSection';
import { MethodologySection } from './components/sections/MethodologySection';
import { WhyChooseUsSection } from './components/sections/WhyChooseUsSection';
import { CtaSection } from './components/sections/CtaSection';
import { ContactSection } from './components/sections/ContactSection';
import { ExpertiseModal } from './components/ui/ExpertiseModal';
import type { ExpertiseItem } from './data/content';

export const App: React.FC = () => {
  useSmoothScroll();

  const [selectedExpertise, setSelectedExpertise] = useState<ExpertiseItem | null>(null);
  const [preselectedProjectType, setPreselectedProjectType] = useState<string>('');

  const handleRequestQuoteForExpertise = (projectType: string) => {
    setPreselectedProjectType(projectType);
    setTimeout(() => {
      scrollToSection('#contact');
    }, 120);
  };

  return (
    <div className="relative min-h-screen bg-[#F3F5F8] text-[#20242D]">
      <ScrollProgressBar />
      <Header />

      <main>
        <HeroSection />
        <AboutSection />
        <ExpertiseSection onSelectExpertise={setSelectedExpertise} />
        <RealizationsSection />
        <MethodologySection />
        <WhyChooseUsSection />
        <CtaSection />
        <ContactSection preselectedProjectType={preselectedProjectType} />
      </main>

      <Footer />

      <ExpertiseModal
        item={selectedExpertise}
        onClose={() => setSelectedExpertise(null)}
        onRequestQuote={handleRequestQuoteForExpertise}
      />
    </div>
  );
};

export default App;
