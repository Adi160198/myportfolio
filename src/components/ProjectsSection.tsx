import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { LiveProjectButton } from './LiveProjectButton';
import { FadeIn } from './FadeIn';

interface Project {
  number: string;
  name: string;
  category: string;
  col1Image1: string;
  col1Image2: string;
  col2Image: string;
  liveUrl: string;
}

const PROJECTS: Project[] = [
  {
    number: "01",
    name: "Logistic Portal",
    category: "Client",
    col1Image1: "https://res.cloudinary.com/dvn8lckck/image/upload/f_auto,q_auto/WhatsApp_Image_2026-06-29_at_19.55.47_w6vjdh",
    col1Image2: "https://res.cloudinary.com/dvn8lckck/image/upload/f_auto,q_auto/WhatsApp_Image_2026-06-29_at_19.55.47_w6vjdh",
    col2Image: "https://res.cloudinary.com/dvn8lckck/image/upload/f_auto,q_auto/Screenshot_2026-06-29_195430_pcytdt",
    liveUrl: "https://google-webui-logistic.vercel.app/"
  },
  {
    number: "02",
    name: "Wealth Management",
    category: "Client",
    col1Image1: "https://res.cloudinary.com/dvn8lckck/image/upload/f_auto,q_auto/WhatsApp_Image_2026-06-29_at_19.57.25_qgri7o",
    col1Image2: "https://res.cloudinary.com/dvn8lckck/image/upload/f_auto,q_auto/WhatsApp_Image_2026-06-29_at_19.57.25_qgri7o",
    col2Image: "https://res.cloudinary.com/dvn8lckck/image/upload/f_auto,q_auto/Screenshot_2026-06-29_195507_udxrdo",
    liveUrl: "https://google-webui.vercel.app/"
  },
  {
    number: "03",
    name: "Mumbai Restaurant",
    category: "Client",
    col1Image1: "https://res.cloudinary.com/dvn8lckck/image/upload/f_auto,q_auto/WhatsApp_Image_2026-06-29_at_19.58.57_isewaa",
    col1Image2: "https://res.cloudinary.com/dvn8lckck/image/upload/f_auto,q_auto/WhatsApp_Image_2026-06-29_at_19.58.57_isewaa",
    col2Image: "https://res.cloudinary.com/dvn8lckck/image/upload/f_auto,q_auto/Screenshot_2026-06-29_195533_rhanqg",
    liveUrl: "https://mumbai-restaurant.vercel.app/"
  },
  {
    number: "04",
    name: "Chinatown Resto",
    category: "Client",
    col1Image1: "https://res.cloudinary.com/dvn8lckck/image/upload/f_auto,q_auto/WhatsApp_Image_2026-06-29_at_19.59.27_lrjsps",
    col1Image2: "https://res.cloudinary.com/dvn8lckck/image/upload/f_auto,q_auto/WhatsApp_Image_2026-06-29_at_19.59.27_lrjsps",
    col2Image: "https://res.cloudinary.com/dvn8lckck/image/upload/f_auto,q_auto/Screenshot_2026-06-29_195603_vy386e",
    liveUrl: "https://chineseresto.vercel.app/"
  }
];

interface ProjectCardProps {
  project: Project;
  index: number;
  totalCards: number;
  onLiveProjectClick: (projectName: string) => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index, totalCards, onLiveProjectClick }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll of this card's sticky container
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  // Scale calculation: targetScale = 1 - (totalCards - 1 - index) * 0.03
  const targetScale = 1 - (totalCards - 1 - index) * 0.03;

  // As you scroll past, scale down to targetScale
  const scale = useTransform(scrollYProgress, [0, 1], [1, targetScale]);

  return (
    <div 
      ref={containerRef} 
      className="relative w-full h-[85vh] flex flex-col justify-start"
    >
      <motion.div
        style={{
          scale,
          top: `${index * 28 + 96}px`, // 24px (top-24 sm+) converted to top spacing offset
        }}
        className="sticky w-full rounded-[40px] sm:rounded-[50px] md:rounded-[60px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 sm:p-6 md:p-8 z-15 shadow-2xl flex flex-col justify-between h-[75vh]"
      >
        {/* Top row */}
        <div className="flex flex-row justify-between items-center gap-4 pb-4">
          <div 
            onClick={() => onLiveProjectClick(project.name)}
            className="flex items-center gap-4 sm:gap-6 cursor-pointer group"
          >
            <span className="font-black text-[#D7E2EA] leading-none text-3xl sm:text-5xl md:text-7xl select-none group-hover:text-white transition-colors">
              {project.number}
            </span>
            <div className="flex flex-col">
              <span className="text-[10px] sm:text-xs text-[#D7E2EA] font-light uppercase tracking-widest bg-white/10 px-2 py-0.5 rounded-md w-max mb-1 select-none">
                {project.category}
              </span>
              <h3 className="font-extrabold text-[#D7E2EA] uppercase tracking-wide text-sm sm:text-lg md:text-2xl select-none group-hover:text-white transition-colors flex items-center gap-2">
                {project.name}
                <span className="text-xs font-normal lowercase tracking-normal text-white/30 group-hover:text-white/60 transition-colors hidden sm:inline">(view details)</span>
              </h3>
            </div>
          </div>
          <div>
            <LiveProjectButton onClick={(e) => {
              e.stopPropagation();
              window.open(project.liveUrl, '_blank', 'noopener,noreferrer');
            }} />
          </div>
        </div>

        {/* Bottom row: Two-column grid with dedicated device frames */}
        <div 
          onClick={() => onLiveProjectClick(project.name)}
          className="flex-1 grid grid-cols-12 gap-4 sm:gap-6 min-h-0 mt-2 overflow-hidden cursor-pointer"
        >
          {/* Left Column (Smartphone Mockup) - hidden on mobile/tablet, shown on desktop (md and up) */}
          <div className="col-span-12 md:col-span-4 hidden md:flex flex-col h-full justify-center min-h-0">
            <div className="flex-1 bg-[#121212] rounded-[36px] border border-white/10 p-2.5 flex flex-col shadow-2xl relative select-none min-h-0">
              {/* Dynamic Island / Camera Notch */}
              <div className="absolute top-4 left-1/2 -translate-x-1/2 w-20 h-4 bg-black rounded-full z-10 border border-white/5 flex items-center justify-center">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-950/60 ml-auto mr-2" />
              </div>
              {/* Screen Area */}
              <div className="flex-1 bg-black rounded-[28px] overflow-hidden relative border border-white/5 min-h-0 w-full h-full">
                <img
                  src={project.col1Image1}
                  alt={`${project.name} Mobile View`}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-cover object-top transition-all duration-700 grayscale hover:grayscale-0 hover:scale-[1.02] rounded-[24px]"
                />
              </div>
            </div>
          </div>

          {/* Right Column (Web Browser Mockup) - visible on all devices, full width below md */}
          <div className="col-span-12 md:col-span-8 flex flex-col h-full justify-center min-h-0">
            <div className="flex-1 bg-[#121212] rounded-[24px] border border-white/10 overflow-hidden flex flex-col shadow-2xl min-h-0">
              {/* Browser Header */}
              <div className="bg-[#181818] px-4 py-2.5 flex items-center border-b border-white/5 select-none shrink-0">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                </div>
              </div>
              {/* Browser Viewport */}
              <div className="flex-1 bg-[#0a0a0a] p-3 sm:p-5 overflow-hidden relative flex items-center justify-center min-h-0">
                <img
                  src={project.col2Image}
                  alt={`${project.name} Desktop View`}
                  referrerPolicy="no-referrer"
                  loading="lazy"
                  className="w-full h-full object-contain rounded-lg transition-all duration-700 grayscale hover:grayscale-0 hover:scale-[1.01]"
                />
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

interface ProjectsSectionProps {
  onLiveProjectClick: (projectName: string) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onLiveProjectClick }) => {
  return (
    <section 
      id="projects"
      className="bg-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] -mt-10 sm:-mt-12 md:-mt-14 pt-20 pb-20 px-5 sm:px-8 md:px-10 relative z-10"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <FadeIn delay={0} y={30} className="mb-12">
          <h2 className="hero-heading font-black uppercase text-center leading-none tracking-tight mb-8"
              style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>
            Project
          </h2>
        </FadeIn>

        {/* Sticky Stacking Cards Container */}
        <div className="flex flex-col relative w-full gap-8">
          {PROJECTS.map((proj, idx) => (
            <ProjectCard 
              key={proj.number}
              project={proj}
              index={idx}
              totalCards={PROJECTS.length}
              onLiveProjectClick={onLiveProjectClick}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
