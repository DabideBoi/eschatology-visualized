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
 * 
 * Layout zones (from top to bottom):
 * - Y=20-60: Event labels and markers (Rapture, 2nd Coming, Judgement)
 * - Y=70-100: Society trend arrow with text
 * - Y=130-150: Main timeline arrow with cross marker
 * - Y=170-210: Period segment boxes (Church Age, Tribulation, etc.)
 * - Y=220-250: Period labels below segments
 * - Y=260+: Any additional annotations
 */
export function TimelineBase({
  width = 700,
  height = 320,
  padding = 40,
  children,
  className = '',
}: TimelineBaseProps) {
  const timelineY = 140; // Fixed position for timeline arrow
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
  defaultHeight: 320,
  defaultPadding: 40,
  // Fixed Y positions for consistent layout
  eventLabelY: 30,        // Top area for event labels
  societyArrowY: 75,      // Society trend arrow area
  timelineY: 140,         // Main timeline arrow
  segmentY: 165,          // Period segments below timeline
  annotationY: 240,       // Bottom annotations
  // Helper functions
  getTimelineY: () => 140,
  getTimelineStartX: (padding: number) => padding + 20,
  getTimelineEndX: (width: number, padding: number) => width - padding,
};

export default TimelineBase;
