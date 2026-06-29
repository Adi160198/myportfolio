import React from 'react';
import { FadeIn } from './FadeIn';
import { ContactButton } from './ContactButton';
import { TypographicShowcase } from './TypographicShowcase';

interface HeroSectionProps {
  onContactClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onContactClick }) => {
  return (
    <section className="h-screen w-full flex flex-col justify-between relative overflow-hidden bg-[#0C0C0C]">
      {/* Navbar - Minimalist brand display */}
      <FadeIn delay={0} y={-20} as="nav" className="w-full flex justify-between items-center px-6 md:px-10 pt-6 md:pt-8 z-20">
        <div className="flex items-center gap-1.5 cursor-default select-none">
          <span className="font-black text-[#D7E2EA] tracking-wider text-xl md:text-2xl uppercase">ELEMENTAL</span>
          <span className="w-2 h-2 rounded-full bg-[#FF5F00] animate-pulse shadow-[0_0_8px_rgba(255,95,0,0.8)]"></span>
        </div>
      </FadeIn>

      {/* Hero Heading Typographic Showcase */}
      <div className="flex-1 flex items-center justify-center w-full z-15 overflow-hidden">
        <FadeIn delay={0.15} y={40} className="w-full text-center px-4 overflow-hidden">
          <TypographicShowcase />
        </FadeIn>
      </div>

      {/* Bottom bar with centered Action Button */}
      <div className="px-6 md:px-10 pb-10 w-full flex justify-center items-center z-20">
        <FadeIn delay={0.35} y={20}>
          <ContactButton onClick={onContactClick} />
        </FadeIn>
      </div>
    </section>
  );
};
