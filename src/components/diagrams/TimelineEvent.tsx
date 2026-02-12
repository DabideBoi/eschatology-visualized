'use client';

import React from 'react';

interface TimelineEventProps {
  x: number;
  y: number;
  label: string;
  color: string;
  borderColor?: string;
  textColor?: string;
  width?: number;
  height?: number;
  fontSize?: number;
  showArrow?: boolean;
  arrowDirection?: 'up' | 'down';
  arrowLength?: number;
}

/**
 * Event marker boxes above timeline
 * (2nd Coming, Rapture, Judgement)
 */
export function TimelineEvent({
  x,
  y,
  label,
  color,
  borderColor,
  textColor,
  width = 70,
  height = 24,
  fontSize = 9,
  showArrow = false,
  arrowDirection = 'down',
  arrowLength = 20,
}: TimelineEventProps) {
  const effectiveBorderColor = borderColor || color;
  const effectiveTextColor = textColor || color;
  
  // Calculate box position (centered on x)
  const boxX = x - width / 2;
  const boxY = y;
  
  // Arrow points
  const arrowStartY = arrowDirection === 'down' ? boxY + height : boxY;
  const arrowEndY = arrowDirection === 'down' ? arrowStartY + arrowLength : arrowStartY - arrowLength;
  
  return (
    <g className="timeline-event">
      {/* Event box */}
      <rect
        x={boxX}
        y={boxY}
        width={width}
        height={height}
        fill="white"
        stroke={effectiveBorderColor}
        strokeWidth={2}
        rx={3}
        ry={3}
      />
      {/* Event label */}
      <text
        x={x}
        y={boxY + height / 2}
        textAnchor="middle"
        dominantBaseline="middle"
        fill={effectiveTextColor}
        fontSize={fontSize}
        fontWeight="bold"
        fontFamily="sans-serif"
        className="select-none"
      >
        {label}
      </text>
      {/* Arrow pointing to timeline */}
      {showArrow && (
        <g className="event-arrow">
          <line
            x1={x}
            y1={arrowStartY}
            x2={x}
            y2={arrowEndY}
            stroke={effectiveBorderColor}
            strokeWidth={2}
          />
          {/* Arrow head */}
          <polygon
            points={
              arrowDirection === 'down'
                ? `${x},${arrowEndY} ${x - 5},${arrowEndY - 8} ${x + 5},${arrowEndY - 8}`
                : `${x},${arrowEndY} ${x - 5},${arrowEndY + 8} ${x + 5},${arrowEndY + 8}`
            }
            fill={effectiveBorderColor}
          />
        </g>
      )}
    </g>
  );
}

export default TimelineEvent;
