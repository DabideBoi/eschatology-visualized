import React from 'react';

interface PillarIconProps {
  className?: string;
  color?: string;
  size?: number;
}

export function PillarIcon({ 
  className = '', 
  color = 'currentColor',
  size = 64 
}: PillarIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Capital (top decorative element) */}
      <path
        d="M18 10 L46 10 L44 16 L20 16 Z"
        stroke={color}
        strokeWidth="2"
        fill="none"
        strokeLinejoin="round"
      />
      {/* Abacus (flat slab on top of capital) */}
      <rect
        x="16"
        y="6"
        width="32"
        height="4"
        stroke={color}
        strokeWidth="2"
        fill="none"
      />
      {/* Echinus (curved part of capital) */}
      <path
        d="M20 16 Q22 18, 24 16"
        stroke={color}
        strokeWidth="1.5"
        fill="none"
      />
      <path
        d="M28 16 Q30 18, 32 16"
        stroke={color}
        strokeWidth="1.5"
        fill="none"
      />
      <path
        d="M36 16 Q38 18, 40 16"
        stroke={color}
        strokeWidth="1.5"
        fill="none"
      />
      {/* Column shaft with fluting */}
      <rect
        x="22"
        y="16"
        width="20"
        height="36"
        stroke={color}
        strokeWidth="2"
        fill="none"
      />
      {/* Fluting lines */}
      <line x1="26" y1="16" x2="26" y2="52" stroke={color} strokeWidth="1" />
      <line x1="32" y1="16" x2="32" y2="52" stroke={color} strokeWidth="1" />
      <line x1="38" y1="16" x2="38" y2="52" stroke={color} strokeWidth="1" />
      {/* Base */}
      <rect
        x="20"
        y="52"
        width="24"
        height="4"
        stroke={color}
        strokeWidth="2"
        fill="none"
      />
      <rect
        x="18"
        y="56"
        width="28"
        height="4"
        stroke={color}
        strokeWidth="2"
        fill="none"
      />
    </svg>
  );
}

export default PillarIcon;
