import React, { useState } from 'react';
import { HeroSection } from './components/HeroSection';
import { MarqueeSection } from './components/MarqueeSection';
import { ServicesSection } from './components/ServicesSection';
import { ProjectsSection } from './components/ProjectsSection';
import { Footer } from './components/Footer';
import { ProjectPreviewModal } from './components/ProjectPreviewModal';

export default function App() {
  const [previewProject, setPreviewProject] = useState<string | null>(null);

  const handleContactClick = () => {
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main 
      style={{ overflowX: 'clip' }} 
      className="bg-[#0C0C0C] min-h-screen w-full relative font-sans text-[#D7E2EA] antialiased select-none"
    >
      {/* 1. HERO SECTION */}
      <HeroSection onContactClick={handleContactClick} />

      {/* 2. MARQUEE SECTION */}
      <MarqueeSection />

      {/* 3. SERVICES SECTION */}
      <ServicesSection />

      {/* 4. PROJECTS SECTION */}
      <ProjectsSection onLiveProjectClick={(name) => setPreviewProject(name)} />

      {/* FOOTER COMPONENT WITH DIRECT CONTACTS */}
      <Footer />

      <ProjectPreviewModal 
        projectName={previewProject} 
        onClose={() => setPreviewProject(null)} 
      />
    </main>
  );
}
