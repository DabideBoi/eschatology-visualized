import React from 'react';

interface GlassesIconProps {
  className?: string;
  color?: string;
  size?: number;
}

export function GlassesIcon({ 
  className = '', 
  color = 'currentColor',
  size = 64 
}: GlassesIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Left lens */}
      <ellipse
        cx="18"
        cy="32"
        rx="12"
        ry="10"
        stroke={color}
        strokeWidth="2"
        fill="none"
      />
      {/* Right lens */}
      <ellipse
        cx="46"
        cy="32"
        rx="12"
        ry="10"
        stroke={color}
        strokeWidth="2"
        fill="none"
      />
      {/* Bridge */}
      <path
        d="M30 32 C32 28, 32 28, 34 32"
        stroke={color}
        strokeWidth="2"
        fill="none"
      />
      {/* Left temple arm */}
      <path
        d="M6 32 L2 28"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Right temple arm */}
      <path
        d="M58 32 L62 28"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default GlassesIcon;
