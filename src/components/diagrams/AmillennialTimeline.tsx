'use client';

import React from 'react';
import { TimelineBase, TIMELINE_CONSTANTS } from './TimelineBase';
import { CrossMarker } from './CrossMarker';
import { TimelineSegment } from './TimelineSegment';
import { TimelineEvent } from './TimelineEvent';

interface AmillennialTimelineProps {
  className?: string;
}

/**
 * Amillennialism Timeline
 * - Millennium and Church Age run concurrently (overlapping)
 * - Tribulation runs throughout the church age
 * - Cross → (Millennium/Church Age/Tribulation overlapping) → 2nd Coming → Final Judgement → Eternity
 * - No literal millennium on earth
 */
export function AmillennialTimeline({ className = '' }: AmillennialTimelineProps) {
  const width = TIMELINE_CONSTANTS.defaultWidth;
  const height = 380; // Extra height for overlapping segments
  const padding = TIMELINE_CONSTANTS.defaultPadding;
  
  const timelineY = 160; // Adjusted for this layout
  const timelineStartX = TIMELINE_CONSTANTS.getTimelineStartX(padding);
  const timelineEndX = TIMELINE_CONSTANTS.getTimelineEndX(width, padding);
  const timelineWidth = timelineEndX - timelineStartX;
  
  // Segment positions
  const segmentHeight = 28;
  const segmentY = 190; // Below timeline
  
  // Calculate segment positions - overlapping segments
  const churchAgeStart = timelineStartX + timelineWidth * 0.05;
  const churchAgeWidth = timelineWidth * 0.65;
  
  const eternityStart = churchAgeStart + churchAgeWidth + 15;
  const eternityWidth = timelineWidth * 0.20;
  
  // Event positions
  const secondComingX = eternityStart - 5;
  const judgementX = eternityStart + 50;
  
  return (
    <TimelineBase width={width} height={height} padding={padding} className={className}>
      {/* Cross marker at the start */}
      <CrossMarker
        x={timelineStartX}
        y={timelineY}
        size={28}
        color="#B22222"
      />
      
      {/* Events above timeline - positioned at top */}
      <TimelineEvent
        x={secondComingX}
        y={30}
        label="2nd COMING"
        color="#B22222"
        showArrow={true}
        arrowDirection="down"
        arrowLength={100}
        width={80}
        height={24}
        fontSize={10}
      />
      
      <TimelineEvent
        x={judgementX + 20}
        y={30}
        label="JUDGEMENT"
        color="#B22222"
        showArrow={true}
        arrowDirection="down"
        arrowLength={100}
        width={80}
        height={24}
        fontSize={10}
      />
      
      {/* Overlapping segments - stacked vertically */}
      {/* Church Age - top layer */}
      <TimelineSegment
        x={churchAgeStart}
        y={segmentY}
        width={churchAgeWidth}
        height={segmentHeight}
        label="THE CHURCH AGE"
        color="#4169E1"
        fontSize={10}
      />
      
      {/* Millennium - middle layer (overlapping with Church Age) */}
      <TimelineSegment
        x={churchAgeStart}
        y={segmentY + 35}
        width={churchAgeWidth}
        height={segmentHeight}
        label="MILLENNIUM (SPIRITUAL)"
        color="#6B8E23"
        fontSize={9}
      />
      
      {/* Tribulation - bottom layer (continuous throughout) */}
      <TimelineSegment
        x={churchAgeStart}
        y={segmentY + 70}
        width={churchAgeWidth}
        height={segmentHeight}
        label="TRIBULATION (CONTINUOUS)"
        color="#00BCD4"
        fontSize={9}
      />
      
      {/* Bracket to show overlapping */}
      <g className="overlap-bracket">
        <path
          d={`M ${churchAgeStart - 10} ${segmentY}
              L ${churchAgeStart - 18} ${segmentY}
              L ${churchAgeStart - 18} ${segmentY + 98}
              L ${churchAgeStart - 10} ${segmentY + 98}`}
          fill="none"
          stroke="#666"
          strokeWidth={2}
        />
        <text
          x={churchAgeStart - 25}
          y={segmentY + 50}
          textAnchor="middle"
          fontSize={9}
          fill="#666"
          fontWeight="bold"
          transform={`rotate(-90, ${churchAgeStart - 25}, ${segmentY + 50})`}
        >
          CONCURRENT
        </text>
      </g>
      
      {/* Eternity segment */}
      <TimelineSegment
        x={eternityStart}
        y={segmentY + 35}
        width={eternityWidth}
        height={segmentHeight}
        label="ETERNITY"
        color="#00008B"
        fontSize={10}
      />
      
      {/* Note about no literal millennium */}
      <text
        x={width / 2}
        y={height - 20}
        textAnchor="middle"
        fontSize={10}
        fill="#666"
        fontStyle="italic"
      >
        No literal earthly millennium - Christ reigns spiritually now
      </text>
    </TimelineBase>
  );
}

export default AmillennialTimeline;
