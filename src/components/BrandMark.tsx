import React, { useId } from 'react';

interface BrandMarkProps {
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ className = 'brand-mark-loader' }) => {
  const gradId = useId();

  return (
    <svg
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Subtle Crown */}
      <path d="M44 26L50.5 14L60 23L69.5 14L76 26H44Z" fill={`url(#${gradId})`} />
      <circle cx="50.5" cy="12" r="2.2" fill="#F6DF92" />
      <circle cx="60" cy="10" r="2.6" fill="#F6DF92" />
      <circle cx="69.5" cy="12" r="2.2" fill="#F6DF92" />

      {/* Interlocking WW Monogram */}
      <path
        d="M21 40L35 84L49 48L60 84L71 48L85 84L99 40"
        stroke="#F8F5EE"
        strokeWidth="6.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Signature Golden Swoosh */}
      <path
        d="M15 68C41 51 74 47 106 41"
        stroke={`url(#${gradId})`}
        strokeWidth="4.5"
        strokeLinecap="round"
      />

      <defs>
        <linearGradient id={gradId} x1="15" y1="68" x2="106" y2="14" gradientUnits="userSpaceOnUse">
          <stop stopColor="#A88226" />
          <stop offset="0.5" stopColor="#F5DC8B" />
          <stop offset="1" stopColor="#D4AF37" />
        </linearGradient>
      </defs>
    </svg>
  );
};
