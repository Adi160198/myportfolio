import React from 'react';

interface LiveProjectButtonProps {
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  className?: string;
  label?: string;
}

export const LiveProjectButton: React.FC<LiveProjectButtonProps> = ({
  onClick,
  className = '',
  label = 'Live Project',
}) => {
  return (
    <button
      onClick={onClick}
      className={`rounded-full border-2 border-[#D7E2EA] text-[#D7E2EA] font-medium uppercase tracking-widest transition-all duration-300 hover:bg-[#D7E2EA]/10 active:scale-[0.97] cursor-pointer px-4 py-2 sm:px-8 sm:py-3 text-[10px] sm:text-xs md:text-sm ${className}`}
    >
      {label}
    </button>
  );
};

