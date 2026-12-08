import React from 'react';

interface TenaciousLogoProps {
  size?: number;
  withWordmark?: boolean;
  darkText?: boolean;
  className?: string;
}

export const TenaciousLogo: React.FC<TenaciousLogoProps> = ({
  size = 42,
  withWordmark = true,
  darkText = true,
  className = '',
}) => {
  return (
    <div className={`inline-flex items-center gap-3 select-none ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 120 120"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role="img"
        aria-label="Tenacious Techies emblem"
      >
        <defs>
          <linearGradient id="tt-grad-main" x1="12" y1="10" x2="108" y2="110" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2563EB" />
            <stop offset="55%" stopColor="#7C3AED" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>
        </defs>
        {/* Hex / Shield Tech Container */}
        <rect x="8" y="8" width="104" height="104" rx="26" fill="#0B1220" />
        <rect
          x="10"
          y="10"
          width="100"
          height="100"
          rx="24"
          stroke="url(#tt-grad-main)"
          strokeWidth="3"
        />
        {/* Futuristic Double-T / Circuit Monogram */}
        <path
          d="M28 38H92V50H66V88H54V50H28V38Z"
          fill="url(#tt-grad-main)"
        />
        <path
          d="M36 60H48V88H36V60Z"
          fill="#06B6D4"
          fillOpacity="0.88"
        />
        <circle cx="82" cy="76" r="7" fill="#7C3AED" />
        <circle cx="82" cy="76" r="3" fill="#FFFFFF" />
      </svg>

      {withWordmark && (
        <div className="flex flex-col leading-none">
          <span
            className={`font-display text-lg sm:text-xl font-bold tracking-tight ${
              darkText ? 'text-[#0B1220]' : 'text-white'
            }`}
          >
            Tenacious <span className="text-[#2563EB]">Techies</span>
          </span>
          <span
            className={`text-[10px] font-mono uppercase tracking-[0.2em] mt-1 ${
              darkText ? 'text-[#0B1220]/55' : 'text-[#06B6D4]/85'
            }`}
          >
            IT &amp; Digital Solutions
          </span>
        </div>
      )}
    </div>
  );
};
