import React from 'react';
import { FadeIn } from './FadeIn';

interface ServiceItem {
  number: string;
  name: string;
  description: string;
}

const SERVICES: ServiceItem[] = [
  {
    number: "01",
    name: "App Development",
    description: "Building production-ready, performant full-stack web and mobile applications with focus on security, seamless UX, and modern database frameworks."
  },
  {
    number: "02",
    name: "Motion Design",
    description: "Dynamic animations and motion graphics that add energy and storytelling to brands, products, and digital experiences."
  },
  {
    number: "03",
    name: "Branding",
    description: "Crafting cohesive visual identities -- from logos to full brand systems -- that communicate a clear and memorable presence."
  },
  {
    number: "04",
    name: "Web Design",
    description: "Designing clean, modern, and conversion-focused websites with attention to layout, typography, and user experience."
  }
];

export const ServicesSection: React.FC = () => {
  return (
    <section 
      id="services"
      className="bg-[#FFFFFF] text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] md:rounded-t-[60px] px-5 sm:px-8 md:px-10 py-20 sm:py-24 md:py-32 relative z-10"
    >
      <div className="max-w-5xl mx-auto">
        {/* Title */}
        <FadeIn delay={0} y={30}>
          <h2 className="text-[#0C0C0C] font-black uppercase text-center mb-16 sm:mb-20 md:mb-28 leading-none tracking-tight"
              style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}>
            Services
          </h2>
        </FadeIn>

        {/* Services List */}
        <div className="flex flex flex-col">
          {SERVICES.map((srv, index) => (
            <div 
              key={srv.number}
              className="border-b border-[#0C0C0C]/15 last:border-b-0"
            >
              <FadeIn 
                delay={index * 0.1} 
                y={40} 
                className="flex items-center gap-6 sm:gap-10 md:gap-16 py-8 sm:py-10 md:py-12 group hover:bg-[#0C0C0C]/[0.02] px-4 transition-colors duration-300"
              >
                {/* Number on left */}
                <div 
                  style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
                  className="font-black text-[#FF5F00] leading-none shrink-0 w-[80px] sm:w-[130px] md:w-[180px] transition-transform duration-300 group-hover:scale-105"
                >
                  {srv.number}
                </div>

                {/* Info on right stacked. Left margin keeps it beautifully aligned */}
                <div className="flex-1 flex flex-col gap-2 sm:gap-3">
                  <h3 
                    style={{ fontSize: 'clamp(1.2rem, 2.5vw, 2.25rem)' }}
                    className="font-extrabold uppercase text-[#0C0C0C] tracking-wide"
                  >
                    {srv.name}
                  </h3>
                  <p 
                    style={{ fontSize: 'clamp(0.9rem, 1.6vw, 1.2rem)' }}
                    className="font-normal leading-relaxed text-[#222222] max-w-2xl"
                  >
                    {srv.description}
                  </p>
                </div>
              </FadeIn>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
