import React from 'react';

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  showTagline?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'dark',
  showTagline = false,
}) => {
  const isLightText = variant === 'light';

  return (
    <a
      href="#home"
      className="group inline-flex items-center gap-3 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6E6E]"
      aria-label="Jimverse Home"
    >
      {/* Flat pharmaceutical benzene + cellular nucleus mark */}
      <span
        className={`flex h-9 w-9 items-center justify-center rounded-lg border transition-colors duration-150 ${
          isLightText
            ? 'bg-[#16253D] border-white/15'
            : 'bg-[#0B172A] border-[#0B172A]'
        }`}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
        >
          <polygon
            points="12,3 19.8,7.5 19.8,16.5 12,21 4.2,16.5 4.2,7.5"
            stroke="#FFFFFF"
            strokeWidth="1.5"
          />
          <line x1="12" y1="6.4" x2="16.8" y2="9.2" stroke="#99D6D6" strokeWidth="1.2" />
          <line x1="16.8" y1="14.8" x2="12" y2="17.6" stroke="#99D6D6" strokeWidth="1.2" />
          <circle cx="12" cy="12" r="2.2" fill="#149191" />
        </svg>
      </span>

      <span className="flex flex-col leading-none">
        <span
          className={`text-[17px] font-semibold tracking-[-0.01em] ${
            isLightText ? 'text-white' : 'text-[#0B172A]'
          }`}
        >
          Jimverse
        </span>
        {showTagline && (
          <span
            className={`mt-1 font-mono-meta text-[11px] ${
              isLightText ? 'text-white/60' : 'text-[#64748B]'
            }`}
          >
            Biology &amp; Chemistry
          </span>
        )}
      </span>
    </a>
  );
};
