import React from 'react';

interface ClockIconProps {
  className?: string;
  color?: string;
  size?: number;
}

export function ClockIcon({ 
  className = '', 
  color = 'currentColor',
  size = 64 
}: ClockIconProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Clock face */}
      <circle
        cx="32"
        cy="32"
        r="26"
        stroke={color}
        strokeWidth="2"
        fill="none"
      />
      {/* Hour markers */}
      {/* 12 o'clock */}
      <line x1="32" y1="8" x2="32" y2="12" stroke={color} strokeWidth="2" />
      {/* 3 o'clock */}
      <line x1="52" y1="32" x2="56" y2="32" stroke={color} strokeWidth="2" />
      {/* 6 o'clock */}
      <line x1="32" y1="52" x2="32" y2="56" stroke={color} strokeWidth="2" />
      {/* 9 o'clock */}
      <line x1="8" y1="32" x2="12" y2="32" stroke={color} strokeWidth="2" />
      {/* Hour hand (pointing to ~10) */}
      <line
        x1="32"
        y1="32"
        x2="22"
        y2="18"
        stroke={color}
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Minute hand (pointing to ~2) */}
      <line
        x1="32"
        y1="32"
        x2="44"
        y2="16"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Center dot */}
      <circle
        cx="32"
        cy="32"
        r="3"
        fill={color}
      />
    </svg>
  );
}

export default ClockIcon;
