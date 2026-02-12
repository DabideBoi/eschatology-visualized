'use client';

import React, { ReactNode } from 'react';

interface TimelineBaseProps {
  width?: number;
  height?: number;
  padding?: number;
  children?: ReactNode;
  className?: string;
}

/**
 * Base timeline component with horizontal arrow representing time
 * Provides the SVG container and main timeline arrow
 */
export function TimelineBase({
  width = 700,
  height = 200,
  padding = 40,
  children,
  className = '',
}: TimelineBaseProps) {
  const timelineY = height * 0.55; // Position timeline slightly below center
  const timelineStartX = padding + 20;
  const timelineEndX = width - padding;
  const arrowHeadSize = 12;
  
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={`w-full h-auto ${className}`}
      preserveAspectRatio="xMidYMid meet"
    >
      <defs>
        {/* Gradient for main timeline arrow */}
        <linearGradient id="timeline-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#4169E1" />
          <stop offset="100%" stopColor="#00008B" />
        </linearGradient>
      </defs>
      
      {/* Main timeline arrow */}
      <g className="timeline-arrow">
        {/* Arrow line */}
        <line
          x1={timelineStartX}
          y1={timelineY}
          x2={timelineEndX - arrowHeadSize}
          y2={timelineY}
          stroke="url(#timeline-gradient)"
          strokeWidth={4}
          strokeLinecap="round"
        />
        {/* Arrow head */}
        <polygon
          points={`
            ${timelineEndX},${timelineY}
            ${timelineEndX - arrowHeadSize},${timelineY - arrowHeadSize / 2}
            ${timelineEndX - arrowHeadSize},${timelineY + arrowHeadSize / 2}
          `}
          fill="#00008B"
        />
      </g>
      
      {/* Child components (segments, events, etc.) */}
      {children}
    </svg>
  );
}

// Export timeline constants for child components
export const TIMELINE_CONSTANTS = {
  defaultWidth: 700,
  defaultHeight: 200,
  defaultPadding: 40,
  getTimelineY: (height: number) => height * 0.55,
  getTimelineStartX: (padding: number) => padding + 20,
  getTimelineEndX: (width: number, padding: number) => width - padding,
};

export default TimelineBase;
