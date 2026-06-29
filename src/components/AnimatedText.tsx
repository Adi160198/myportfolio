import React, { useRef } from 'react';
import { motion, useScroll, useTransform, MotionValue } from 'motion/react';

interface AnimatedTextProps {
  text: string;
}

export const AnimatedText: React.FC<AnimatedTextProps> = ({ text }) => {
  const containerRef = useRef<HTMLParagraphElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef as any,
    offset: ['start 0.8', 'end 0.2'],
  });

  const chars = text.split("");

  return (
    <p
      ref={containerRef}
      className="text-[#D7E2EA] font-medium text-center leading-relaxed max-w-[560px] mx-auto select-none"
      style={{ fontSize: "clamp(1rem, 2vw, 1.35rem)" }}
    >
      {chars.map((char, index) => {
        const start = index / chars.length;
        const end = (index + 1) / chars.length;
        
        return (
          <Character 
            key={index} 
            char={char} 
            progress={scrollYProgress} 
            range={[start, end]} 
          />
        );
      })}
    </p>
  );
};

interface CharacterProps {
  char: string;
  progress: MotionValue<number>;
  range: [number, number];
}

const Character: React.FC<CharacterProps> = ({ char, progress, range }) => {
  const opacity = useTransform(progress, range, [0.2, 1]);

  // For space or specialized line characters, just render them directly
  if (char === " ") {
    return <span className="inline-block">&nbsp;</span>;
  }

  return (
    <span className="relative inline-block">
      {/* Invisible placeholder for size */}
      <span className="opacity-0 select-none pointer-events-none">{char}</span>
      {/* Absolute positioned animated span */}
      <motion.span style={{ opacity }} className="absolute left-0 top-0 select-none">
        {char}
      </motion.span>
    </span>
  );
};
