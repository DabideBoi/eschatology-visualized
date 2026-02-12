'use client';

import React from 'react';

interface RaptureIndicatorProps {
  x: number;
  y: number;
  height?: number;
  color?: string;
  strokeWidth?: number;
}

/**
 * Dashed lines showing rapture "up and back" pattern
 * Used in Dispensational Premillennialism view to show
 * believers being caught up to meet Christ
 */
export function RaptureIndicator({
  x,
  y,
  height = 40,
  color = '#1a1a1a',
  strokeWidth = 2,
}: RaptureIndicatorProps) {
  const curveWidth = 15;
  
  return (
    <g className="rapture-indicator">
      {/* Dashed line going up */}
      <path
        d={`M ${x} ${y} 
            Q ${x} ${y - height * 0.6} ${x - curveWidth} ${y - height}
            `}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeDasharray="4,3"
      />
      {/* Dashed line coming back down */}
      <path
        d={`M ${x - curveWidth} ${y - height}
            Q ${x - curveWidth * 2} ${y - height * 0.6} ${x - curveWidth * 2} ${y}
            `}
        fill="none"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeDasharray="4,3"
      />
      {/* Arrow head at the top */}
      <polygon
        points={`
          ${x - curveWidth},${y - height - 5}
          ${x - curveWidth - 4},${y - height + 3}
          ${x - curveWidth + 4},${y - height + 3}
        `}
        fill={color}
      />
    </g>
  );
}

export default RaptureIndicator;
