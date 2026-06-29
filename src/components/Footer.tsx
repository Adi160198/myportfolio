import React from 'react';
import { FadeIn } from './FadeIn';
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contact" className="w-full bg-[#080808] border-t border-[#D7E2EA]/10 pt-20 pb-12 px-6 sm:px-10 overflow-hidden relative z-10 select-none">
      {/* Decorative Glow background */}
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] rounded-full bg-[#FF5F00]/5 blur-[120px] pointer-events-none z-0" />
      <div className="absolute bottom-0 left-0 w-[200px] h-[200px] rounded-full bg-[#B600A8]/5 blur-[100px] pointer-events-none z-0" />

      <div className="max-w-6xl mx-auto relative z-10">
        
        {/* Core CTA & Header Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 pb-16">
          
          {/* Main heading branding */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <FadeIn delay={0} y={20}>
              <div className="flex items-center gap-1.5 mb-4">
                <span className="font-black text-[#D7E2EA] tracking-widest text-2xl uppercase">ELEMENTAL</span>
                <span className="w-2.5 h-2.5 rounded-full bg-[#FF5F00] shadow-[0_0_10px_rgba(255,95,0,0.8)] animate-pulse"></span>
              </div>
              <h4 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold uppercase text-[#D7E2EA] leading-tight tracking-tight max-w-md">
                Let&apos;s build something <span className="text-[#FF5F00] select-none">remarkable</span> together.
              </h4>
            </FadeIn>
          </div>

          {/* Contact coordinates list */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 md:gap-12">
              
              {/* Box: Email */}
              <FadeIn delay={0.1} y={30}>
                <div className="group flex flex-col gap-2">
                  <span className="font-mono text-[10px] tracking-widest text-[#FF5F00] uppercase font-bold flex items-center gap-1.5">
                    <Mail size={12} /> Contact Email
                  </span>
                  <a 
                    href="mailto:elementaluixagency@gmail.com"
                    className="text-lg sm:text-xl font-semibold text-[#D7E2EA] hover:text-[#FF5F00] transition-colors duration-200 flex items-center gap-1 group/link"
                  >
                    <span>elementaluixagency@gmail.com</span>
                    <ArrowUpRight size={16} className="opacity-0 group-hover/link:opacity-100 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-all duration-200" />
                  </a>
                </div>
              </FadeIn>

              {/* Box: Phone */}
              <FadeIn delay={0.2} y={30}>
                <div className="group flex flex-col gap-2">
                  <span className="font-mono text-[10px] tracking-widest text-[#FF5F00] uppercase font-bold flex items-center gap-1.5">
                    <Phone size={12} /> Hotline
                  </span>
                  <a 
                    href="tel:+918999620622"
                    className="text-lg sm:text-xl font-semibold text-[#D7E2EA] hover:text-[#FF5F00] transition-colors duration-200 flex items-center gap-1 group/link"
                  >
                    <span>+91 8999620622</span>
                    <ArrowUpRight size={16} className="opacity-0 group-hover/link:opacity-100 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-all duration-200" />
                  </a>
                </div>
              </FadeIn>

              {/* Box: Location */}
              <FadeIn delay={0.3} y={30}>
                <div className="flex flex-col gap-2">
                  <span className="font-mono text-[10px] tracking-widest text-[#FF5F00] uppercase font-bold flex items-center gap-1.5">
                    <MapPin size={12} /> Office Location
                  </span>
                  <span className="text-lg sm:text-xl font-semibold text-[#D7E2EA]">
                    Mumbai, India
                  </span>
                </div>
              </FadeIn>

              {/* Box: Quick navigation / scroll */}
              <FadeIn delay={0.4} y={30} className="flex items-end">
                <button
                  onClick={handleScrollToTop}
                  className="px-5 py-2.5 rounded-full border border-[#D7E2EA]/10 font-bold uppercase tracking-wider text-[11px] text-[#D7E2EA]/80 hover:text-white hover:border-[#FF5F00] hover:bg-[#FF5F00]/5 transition-all duration-300 flex items-center gap-1.5 cursor-pointer"
                >
                  Back to Top ↑
                </button>
              </FadeIn>

            </div>
          </div>
          
        </div>

        {/* Divider line */}
        <div className="w-full h-px bg-[#D7E2EA]/10 my-8" />

        {/* Bottom copyright row */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-[#D7E2EA]/40 text-xs font-mono">
          <p>© {currentYear} ELEMENTAL. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Crafted for <span className="text-[#FF5F00] font-bold">ELEMENTAL</span>
          </p>
        </div>

      </div>
    </footer>
  );
};
