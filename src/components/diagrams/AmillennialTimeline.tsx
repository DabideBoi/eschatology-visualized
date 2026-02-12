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
  const height = TIMELINE_CONSTANTS.defaultHeight + 30; // Extra height for overlapping segments
  const padding = TIMELINE_CONSTANTS.defaultPadding;
  
  const timelineY = height * 0.50;
  const timelineStartX = TIMELINE_CONSTANTS.getTimelineStartX(padding);
  const timelineEndX = TIMELINE_CONSTANTS.getTimelineEndX(width, padding);
  const timelineWidth = timelineEndX - timelineStartX;
  
  // Segment positions
  const segmentHeight = 24;
  
  // Calculate segment positions - overlapping segments
  const churchAgeStart = timelineStartX + timelineWidth * 0.05;
  const churchAgeWidth = timelineWidth * 0.65;
  
  const eternityStart = churchAgeStart + churchAgeWidth + 10;
  const eternityWidth = timelineWidth * 0.20;
  
  // Event positions
  const secondComingX = eternityStart - 5;
  const judgementX = eternityStart + 30;
  
  return (
    <TimelineBase width={width} height={height} padding={padding} className={className}>
      {/* Cross marker at the start */}
      <CrossMarker
        x={timelineStartX}
        y={timelineY}
        size={28}
        color="#B22222"
      />
      
      {/* Overlapping segments - stacked vertically */}
      {/* Church Age - top layer */}
      <TimelineSegment
        x={churchAgeStart}
        y={timelineY + 12}
        width={churchAgeWidth}
        height={segmentHeight}
        label="THE CHURCH AGE"
        color="#4169E1"
        fontSize={9}
      />
      
      {/* Millennium - middle layer (overlapping with Church Age) */}
      <TimelineSegment
        x={churchAgeStart}
        y={timelineY + 38}
        width={churchAgeWidth}
        height={segmentHeight}
        label="MILLENNIUM (SPIRITUAL)"
        color="#6B8E23"
        fontSize={8}
      />
      
      {/* Tribulation - bottom layer (continuous throughout) */}
      <TimelineSegment
        x={churchAgeStart}
        y={timelineY + 64}
        width={churchAgeWidth}
        height={segmentHeight}
        label="TRIBULATION (CONTINUOUS)"
        color="#00BCD4"
        fontSize={8}
      />
      
      {/* Bracket to show overlapping */}
      <g className="overlap-bracket">
        <path
          d={`M ${churchAgeStart - 8} ${timelineY + 12}
              L ${churchAgeStart - 15} ${timelineY + 12}
              L ${churchAgeStart - 15} ${timelineY + 88}
              L ${churchAgeStart - 8} ${timelineY + 88}`}
          fill="none"
          stroke="#666"
          strokeWidth={2}
        />
        <text
          x={churchAgeStart - 20}
          y={timelineY + 50}
          textAnchor="middle"
          fontSize={8}
          fill="#666"
          transform={`rotate(-90, ${churchAgeStart - 20}, ${timelineY + 50})`}
        >
          CONCURRENT
        </text>
      </g>
      
      {/* Eternity segment */}
      <TimelineSegment
        x={eternityStart}
        y={timelineY + 38}
        width={eternityWidth}
        height={segmentHeight}
        label="ETERNITY"
        color="#00008B"
        fontSize={9}
      />
      
      {/* Events above timeline */}
      <TimelineEvent
        x={secondComingX}
        y={timelineY - 55}
        label="2nd COMING"
        color="#B22222"
        showArrow={true}
        arrowDirection="down"
        arrowLength={35}
        width={75}
        height={22}
        fontSize={9}
      />
      
      <TimelineEvent
        x={judgementX + 40}
        y={timelineY - 55}
        label="JUDGEMENT"
        color="#B22222"
        showArrow={true}
        arrowDirection="down"
        arrowLength={35}
        width={75}
        height={22}
        fontSize={9}
      />
      
      {/* Note about no literal millennium */}
      <text
        x={width / 2}
        y={height - 10}
        textAnchor="middle"
        fontSize={9}
        fill="#666"
        fontStyle="italic"
      >
        No literal earthly millennium - Christ reigns spiritually now
      </text>
    </TimelineBase>
  );
}

export default AmillennialTimeline;
