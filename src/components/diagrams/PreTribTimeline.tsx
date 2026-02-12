'use client';

import React from 'react';
import { TimelineBase, TIMELINE_CONSTANTS } from './TimelineBase';
import { CrossMarker } from './CrossMarker';
import { TimelineSegment } from './TimelineSegment';
import { TimelineEvent } from './TimelineEvent';
import { RaptureIndicator } from './RaptureIndicator';

interface PreTribTimelineProps {
  className?: string;
}

/**
 * Pre-Tribulation Rapture Timeline
 * - Rapture occurs BEFORE the tribulation begins
 * - Timeline: Cross → Church Age → RAPTURE → Tribulation (7 years) → 2nd Coming → Millennium → Eternity
 * - The church is "caught up" before any tribulation events
 */
export function PreTribTimeline({ className = '' }: PreTribTimelineProps) {
  const width = TIMELINE_CONSTANTS.defaultWidth;
  const height = 350; // Increased height for better spacing
  const padding = TIMELINE_CONSTANTS.defaultPadding;
  
  const timelineY = 160; // Adjusted timeline position
  const timelineStartX = TIMELINE_CONSTANTS.getTimelineStartX(padding);
  const timelineEndX = TIMELINE_CONSTANTS.getTimelineEndX(width, padding);
  const timelineWidth = timelineEndX - timelineStartX;
  
  // Segment positions
  const segmentHeight = 32;
  const segmentY = 190; // Below timeline
  
  // Calculate segment positions
  const churchAgeStart = timelineStartX + timelineWidth * 0.05;
  const churchAgeWidth = timelineWidth * 0.30;
  
  const tribulationStart = churchAgeStart + churchAgeWidth + 25;
  const tribulationWidth = timelineWidth * 0.18;
  
  const millenniumStart = tribulationStart + tribulationWidth + 8;
  const millenniumWidth = timelineWidth * 0.25;
  
  const eternityStart = millenniumStart + millenniumWidth + 8;
  const eternityWidth = timelineWidth * 0.12;
  
  // Event positions
  const raptureX = tribulationStart - 18;
  const secondComingX = millenniumStart;
  
  // Colors
  const raptureColor = '#6B3FA0'; // Purple for rapture
  const tribulationColor = '#B22222'; // Dark red for tribulation
  
  return (
    <TimelineBase width={width} height={height} padding={padding} className={className}>
      {/* Rapture highlight zone - shows where rapture occurs */}
      <rect
        x={raptureX - 18}
        y={25}
        width={55}
        height={timelineY - 10}
        fill={raptureColor}
        fillOpacity={0.08}
        rx={4}
      />
      
      {/* Cross marker at the start */}
      <CrossMarker
        x={timelineStartX}
        y={timelineY}
        size={28}
        color="#B22222"
      />
      
      {/* Timeline Segments */}
      <TimelineSegment
        x={churchAgeStart}
        y={segmentY}
        width={churchAgeWidth}
        height={segmentHeight}
        label="THE CHURCH AGE"
        color="#4169E1"
        fontSize={10}
      />
      
      <TimelineSegment
        x={tribulationStart}
        y={segmentY}
        width={tribulationWidth}
        height={segmentHeight}
        label="TRIBULATION (7 YRS)"
        color={tribulationColor}
        fontSize={9}
      />
      
      <TimelineSegment
        x={millenniumStart}
        y={segmentY}
        width={millenniumWidth}
        height={segmentHeight}
        label="MILLENNIUM"
        color="#4169E1"
        fontSize={10}
      />
      
      <TimelineSegment
        x={eternityStart}
        y={segmentY}
        width={eternityWidth}
        height={segmentHeight}
        label="ETERNITY"
        color="#00008B"
        fontSize={10}
      />
      
      {/* Rapture indicator with dashed lines - positioned BEFORE tribulation */}
      <RaptureIndicator
        x={raptureX + 25}
        y={timelineY - 15}
        height={20}
        color={raptureColor}
      />
      
      {/* Events above timeline - positioned at top */}
      <TimelineEvent
        x={raptureX}
        y={40}
        label="RAPTURE"
        color={raptureColor}
        showArrow={false}
        width={70}
        height={24}
        fontSize={10}
      />
      
      {/* Church escapes tribulation annotation */}
      <text
        x={raptureX + 10}
        y={78}
        fontSize={9}
        fill={raptureColor}
        textAnchor="middle"
        fontWeight="bold"
      >
        CHURCH ESCAPES
      </text>
      
      <TimelineEvent
        x={secondComingX}
        y={40}
        label="2nd COMING"
        color="#B22222"
        showArrow={true}
        arrowDirection="down"
        arrowLength={95}
        width={80}
        height={24}
        fontSize={10}
      />
      
      {/* Bottom annotation */}
      <text
        x={width / 2}
        y={height - 20}
        textAnchor="middle"
        fontSize={10}
        fill="#666"
        fontStyle="italic"
      >
        Church is raptured before the tribulation begins
      </text>
    </TimelineBase>
  );
}

export default PreTribTimeline;
