import React from 'react';

interface TempleIconProps {
  className?: string;
  color?: string;
  size?: number;
}

export function TempleIcon({ 
  className = '', 
  color = 'currentColor',
  size = 64 
}: TempleIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Pediment (triangular roof) */}
      <path
        d="M8 20 L32 6 L56 20"
        stroke={color}
        strokeWidth="2"
        fill="none"
        strokeLinejoin="round"
      />
      {/* Entablature (horizontal beam under roof) */}
      <line x1="6" y1="20" x2="58" y2="20" stroke={color} strokeWidth="2" />
      <line x1="6" y1="24" x2="58" y2="24" stroke={color} strokeWidth="2" />
      {/* Left column */}
      <rect
        x="10"
        y="24"
        width="6"
        height="30"
        stroke={color}
        strokeWidth="2"
        fill="none"
      />
      {/* Left-center column */}
      <rect
        x="22"
        y="24"
        width="6"
        height="30"
        stroke={color}
        strokeWidth="2"
        fill="none"
      />
      {/* Right-center column */}
      <rect
        x="36"
        y="24"
        width="6"
        height="30"
        stroke={color}
        strokeWidth="2"
        fill="none"
      />
      {/* Right column */}
      <rect
        x="48"
        y="24"
        width="6"
        height="30"
        stroke={color}
        strokeWidth="2"
        fill="none"
      />
      {/* Base/Stylobate */}
      <line x1="4" y1="54" x2="60" y2="54" stroke={color} strokeWidth="2" />
      <line x1="2" y1="58" x2="62" y2="58" stroke={color} strokeWidth="2" />
    </svg>
  );
}

export default TempleIcon;
