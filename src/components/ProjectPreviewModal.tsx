import React, { useState } from 'react';
import { X, Cpu, Maximize2, Zap, Layers, Activity } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ProjectPreviewModalProps {
  projectName: string | null;
  onClose: () => void;
}

const PROJECT_SPECS: Record<string, {
  polys: string;
  materials: string;
  software: string;
  renders: string;
  desc: string;
  gif: string;
  accent: string;
}> = {
  "Logistic Portal": {
    polys: "FCP < 0.3s | 100% Mobile Responsive",
    materials: "",
    software: "React 19 / Vite / Express / Tailwinds",
    renders: "Modern Enterprise Tracking UI",
    desc: "A secure, enterprise-grade cloud logistics tracking portal. It offers real-time cargo monitoring, automated route calculation, dynamic dispatch logs, and interactive analytics for fleet management.",
    gif: "https://res.cloudinary.com/dvn8lckck/image/upload/f_auto,q_auto/Screenshot_2026-06-29_195430_pcytdt",
    accent: "#FF3B30"
  },
  "Wealth Management": {
    polys: "Optimized hydration | Smooth Recharts",
    materials: "",
    software: "React / Recharts / Framer Motion",
    renders: "Premium FinTech Glassmorphism",
    desc: "A bespoke digital wealth advisory interface tailored for private equity management, asset allocation visualization, high-growth investment tracking, and user portfolio analytics.",
    gif: "https://res.cloudinary.com/dvn8lckck/image/upload/f_auto,q_auto/Screenshot_2026-06-29_195507_udxrdo",
    accent: "#10B981"
  },
  "Mumbai Restaurant": {
    polys: "99 Performance | SEO Optimized",
    materials: "",
    software: "React / Tailwind CSS / Lucide Icons",
    renders: "Rich Gastronomy Culinary UI",
    desc: "An immersive cultural and culinary website showcasing traditional Mumbai delicacies. Features interactive dining reservations, a curated digital food menu with hover animations, and location mapping.",
    gif: "https://res.cloudinary.com/dvn8lckck/image/upload/f_auto,q_auto/Screenshot_2026-06-29_195533_rhanqg",
    accent: "#F59E0B"
  },
  "Chinatown Resto": {
    polys: "Fast Static Render | Mobile Primed",
    materials: "",
    software: "React / Tailwind CSS / Tailwind-Vite",
    renders: "Warm Heritage Asian Aesthetic",
    desc: "A beautiful visual portal designed for a traditional Chinatown restaurant. Highlights authentic house specialties, user reviews, customizable dining order previews, and integrated reservations.",
    gif: "https://res.cloudinary.com/dvn8lckck/image/upload/f_auto,q_auto/Screenshot_2026-06-29_195603_vy386e",
    accent: "#DC2626"
  }
};

export const ProjectPreviewModal: React.FC<ProjectPreviewModalProps> = ({ projectName, onClose }) => {
  const [wireframe, setWireframe] = useState(false);
  const [lighting, setLighting] = useState('Vibrant'); // Vibrant, Minimal, Contrast
  const spec = projectName ? PROJECT_SPECS[projectName] || PROJECT_SPECS["Logistic Portal"] : null;

  return (
    <AnimatePresence>
      {projectName && spec && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop screen */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#0C0C0C]/90 backdrop-blur-md cursor-pointer"
          />

          {/* Modal box */}
          <motion.div
            initial={{ scale: 0.95, y: 15, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.95, y: 15, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="bg-[#121212]/95 border border-[#D7E2EA]/20 rounded-[32px] sm:rounded-[40px] p-6 sm:p-8 w-full max-w-4xl relative z-55 overflow-hidden shadow-2xl flex flex-col gap-6"
          >
            {/* Header */}
            <div className="flex justify-between items-start">
              <div>
                <span className="text-xs font-semibold uppercase tracking-wider text-[#D7E2EA]/60 flex items-center gap-1.5 mb-1">
                  <Activity size={12} className="text-[#FF5F00]" /> PRODUCTION WEB PREVIEW
                </span>
                <h3 className="font-extrabold uppercase text-white text-xl sm:text-2xl tracking-tight">
                  {projectName}
                </h3>
              </div>
              <button 
                onClick={onClose}
                className="text-[#D7E2EA]/60 hover:text-[#D7E2EA] transition-colors p-2 rounded-full hover:bg-white/5 cursor-pointer z-20"
              >
                <X size={20} />
              </button>
            </div>

            {/* Split layout */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
              {/* Left Column: Interactive Simulated CAD Viewer (7 columns) */}
              <div className="md:col-span-7 bg-[#0C0C0C] border border-[#D7E2EA]/10 rounded-2xl relative overflow-hidden min-h-[260px] flex flex-col justify-between p-4">
                {/* Status indicator overlay */}
                <div className="absolute top-3 left-3 bg-[#121212]/85 px-2.5 py-1 rounded-md border border-white/5 flex items-center gap-2 z-10">
                  <span className={`w-2 h-2 rounded-full ${wireframe ? 'bg-cyan-400 animate-pulse' : 'bg-green-400'}`}></span>
                  <span className="font-mono text-[9px] text-white/85 uppercase tracking-widest">
                    {wireframe ? 'Mesh - Grid Blueprint' : `Style: ${lighting}`}
                  </span>
                </div>

                <div className="absolute top-3 right-3 bg-[#121212]/85 px-2 py-1 rounded-md border border-white/5 flex items-center gap-1 z-10 text-white/50 hover:text-white transition-colors cursor-pointer text-[9px] font-mono">
                  <Maximize2 size={10} /> LOCK VIEWPORT
                </div>

                {/* Simulated Rendering Container */}
                <div className="flex-1 flex items-center justify-center py-6 relative">
                  <div className={`w-full max-w-[340px] aspect-video rounded-xl overflow-hidden transition-all duration-300 relative bg-[#080808] flex items-center justify-center border border-white/5 ${wireframe ? 'border-cyan-400/50 grayscale opacity-40 scale-[0.98]' : 'shadow-xl'}`}>
                    <img 
                      src={spec.gif} 
                      alt="Production website screenshot" 
                      referrerPolicy="no-referrer"
                      className="max-h-full max-w-full object-contain select-none pointer-events-none"
                    />
                    
                    {/* Simulated Wireframe overlay */}
                    {wireframe && (
                      <div className="absolute inset-0 bg-transparent pointer-events-none border-2 border-cyan-400 flex flex-col items-center justify-center">
                        <div className="w-full h-full grid grid-cols-10 grid-rows-6 opacity-40">
                          {Array.from({ length: 60 }).map((_, i) => (
                            <div key={i} className="border border-cyan-400/30"></div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Shading custom styling */}
                    {!wireframe && lighting === 'Minimal' && (
                      <div className="absolute inset-0 bg-[#E0E0E0] mix-blend-color opacity-90 pointer-events-none"></div>
                    )}
                    {!wireframe && lighting === 'Contrast' && (
                      <div className="absolute inset-0 bg-[#0C0C0C] mix-blend-difference pointer-events-none"></div>
                    )}
                  </div>
                </div>

                {/* Controls toolbar */}
                <div className="border-t border-white/5 pt-3 flex flex-wrap gap-2 justify-between items-center z-10">
                  <div className="flex gap-1">
                    <button 
                      onClick={() => setWireframe(!wireframe)}
                      className={`px-3 py-1 rounded-md font-mono text-[10px] uppercase transition-colors select-none cursor-pointer ${wireframe ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-500/30' : 'bg-[#1C1C1C] text-[#D7E2EA]/60 border border-white/5 hover:text-white'}`}
                    >
                      Blueprint Grid
                    </button>
                    {!wireframe && (
                      <div className="flex gap-1 overflow-hidden rounded-md border border-white/5 bg-[#1C1C1C]">
                        {['Vibrant', 'Minimal', 'Contrast'].map(mode => (
                          <button 
                            key={mode}
                            onClick={() => setLighting(mode)}
                            className={`px-2 py-1 font-mono text-[10px] uppercase transition-colors select-none cursor-pointer ${lighting === mode ? 'bg-white/10 text-white font-semibold' : 'text-[#D7E2EA]/50 hover:text-white'}`}
                          >
                            {mode}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="font-mono text-[9px] text-white/40 uppercase tracking-wider hidden sm:block">
                    rtt: 35ms &nbsp;|&nbsp; protocol: http/3
                  </div>
                </div>
              </div>

              {/* Right Column: Engine Specs (5 columns) */}
              <div className="md:col-span-5 flex flex-col justify-between gap-6">
                <div className="flex flex-col gap-4">
                  <span className="text-xs uppercase font-semibold text-[#D7E2EA] tracking-wider select-none">
                    SPECIFICATIONS
                  </span>

                  <p className="text-xs text-[#D7E2EA]/70 font-light leading-relaxed select-none">
                    {spec.desc}
                  </p>

                  <div className="h-px bg-[#D7E2EA]/15 my-1" />

                  {/* Technical properties */}
                  <div className="flex flex-col gap-3 font-mono">
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] text-white/40 uppercase flex items-center gap-1.5">
                        <Layers size={10} /> Metrics
                      </span>
                      <span className="text-xs text-white/95">{spec.polys}</span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-[10px] text-white/40 uppercase flex items-center gap-1.5">
                        <Zap size={10} /> Design Style
                      </span>
                      <span className="text-xs text-white/95">{spec.renders}</span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-[10px] text-white/40 uppercase flex items-center gap-1.5">
                        <Cpu size={10} /> Stack
                      </span>
                      <span className="text-xs text-white/95">{spec.software}</span>
                    </div>
                  </div>
                </div>

                {/* Simulated live project view disclaimer */}
                <div style={{ borderColor: `${spec.accent}25` }} className="border bg-white/[0.02] p-4 rounded-xl flex flex-col gap-1 select-none">
                  <span className="text-[10px] font-bold text-[#D7E2EA] uppercase tracking-widest">
                    Production Asset Status
                  </span>
                  <p className="text-[10px] text-[#D7E2EA]/55 leading-normal">
                    This website layout represents optimized production software successfully delivered and hosted for the client.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
