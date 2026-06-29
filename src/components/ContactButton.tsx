import React from 'react';

interface ContactButtonProps {
  onClick?: () => void;
  className?: string;
  label?: string;
}

export const ContactButton: React.FC<ContactButtonProps> = ({
  onClick,
  className = '',
  label = 'Contact Me',
}) => {
  return (
    <button
      onClick={onClick}
      style={{
        background: 'linear-gradient(123deg, #1A0A00 7%, #FF5F00 45%, #CC4C00 75%, #4C1D00 100%)',
        boxShadow: '0px 4px 14px rgba(255, 95, 0, 0.4), inset 2px 2px 8px rgba(255, 255, 255, 0.3)',
        outline: '2px solid white',
        outlineOffset: '-3px',
      }}
      className={`rounded-full text-white font-medium uppercase tracking-widest transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] cursor-pointer px-8 py-3 sm:px-10 sm:py-3.5 md:px-12 md:py-4 text-xs sm:text-sm md:text-base ${className}`}
    >
      {label}
    </button>
  );
};
