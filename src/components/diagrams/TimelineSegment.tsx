'use client';

import React from 'react';

interface TimelineSegmentProps {
  x: number;
  y: number;
  width: number;
  height: number;
  label: string;
  color: string;
  borderColor?: string;
  textColor?: string;
  fontSize?: number;
  borderRadius?: number;
}

/**
 * Rounded rectangle segment for timeline periods
 * (Church Age, Tribulation, Millennium, Eternity)
 */
export function TimelineSegment({
  x,
  y,
  width,
  height,
  label,
  color,
  borderColor,
  textColor = '#FFFFFF',
  fontSize = 10,
  borderRadius = 4,
}: TimelineSegmentProps) {
  const effectiveBorderColor = borderColor || color;
  
  return (
    <g className="timeline-segment">
      {/* Background rectangle */}
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        fill={color}
        stroke={effectiveBorderColor}
        strokeWidth={1.5}
        rx={borderRadius}
        ry={borderRadius}
      />
      {/* Label text */}
      <text
        x={x + width / 2}
        y={y + height / 2}
        textAnchor="middle"
        dominantBaseline="middle"
        fill={textColor}
        fontSize={fontSize}
        fontWeight="bold"
        fontFamily="sans-serif"
        className="select-none"
      >
        {label}
      </text>
    </g>
  );
}

export default TimelineSegment;
