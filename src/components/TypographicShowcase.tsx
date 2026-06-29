import React from 'react';
import { motion } from 'motion/react';

export const TypographicShowcase: React.FC = () => {
  const letters = "ELEMENTAL".split("");

  return (
    <div className="w-full flex justify-center items-center overflow-hidden py-10 select-none">
      <div className="flex justify-center items-center gap-1 select-none flex-nowrap">
        {letters.map((char, index) => (
          <motion.span
            key={`${char}-${index}`}
            // Spring animate on hover and tap
            whileHover={{
              scale: 1.25,
              y: -25,
              textShadow: "0px 10px 30px rgba(182, 0, 168, 0.55)",
              color: "#FFFFFF",
            }}
            whileTap={{
              scale: 1.35,
              y: -35,
              textShadow: "0px 15px 40px rgba(182, 0, 168, 0.85)",
              color: "#FFFFFF",
            }}
            transition={{
              type: "spring",
              stiffness: 450,
              damping: 12,
            }}
            style={{
              willChange: "transform, color",
              // Use Kanit display font weights
              fontWeight: 900,
            }}
            className="hero-heading inline-block text-[11vw] sm:text-[12vw] md:text-[13vw] lg:text-[14.5vw] leading-none tracking-tight cursor-pointer select-none"
          >
            {char}
          </motion.span>
        ))}
      </div>
    </div>
  );
};
