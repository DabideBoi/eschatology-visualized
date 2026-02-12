'use client';

import React from 'react';

interface CrossMarkerProps {
  x: number;
  y: number;
  size?: number;
  color?: string;
}

/**
 * Red cross symbol representing Christ's first coming
 * Used as the origin point on timeline diagrams
 */
export function CrossMarker({
  x,
  y,
  size = 24,
  color = '#B22222',
}: CrossMarkerProps) {
  const halfSize = size / 2;
  const strokeWidth = size / 6;
  
  return (
    <g className="cross-marker">
      {/* Vertical beam */}
      <line
        x1={x}
        y1={y - halfSize}
        x2={x}
        y2={y + halfSize}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
      {/* Horizontal beam - positioned higher like a traditional cross */}
      <line
        x1={x - halfSize * 0.7}
        y1={y - halfSize * 0.3}
        x2={x + halfSize * 0.7}
        y2={y - halfSize * 0.3}
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
      />
    </g>
  );
}

export default CrossMarker;
