'use client';

import React from 'react';
import { TimelineBase, TIMELINE_CONSTANTS } from './TimelineBase';
import { CrossMarker } from './CrossMarker';
import { TimelineSegment } from './TimelineSegment';
import { TimelineEvent } from './TimelineEvent';
import { RaptureIndicator } from './RaptureIndicator';

interface MidTribTimelineProps {
  className?: string;
}

/**
 * Mid-Tribulation Rapture Timeline
 * - Rapture occurs at the MIDPOINT of the tribulation (3.5 years in)
 * - Timeline: Cross → Church Age → First half of Tribulation → RAPTURE → Great Tribulation → 2nd Coming → Millennium → Eternity
 * - The church experiences the first half but is spared the "Great Tribulation"
 */
export function MidTribTimeline({ className = '' }: MidTribTimelineProps) {
  const width = TIMELINE_CONSTANTS.defaultWidth;
  const height = TIMELINE_CONSTANTS.defaultHeight;
  const padding = TIMELINE_CONSTANTS.defaultPadding;
  
  const timelineY = TIMELINE_CONSTANTS.getTimelineY(height);
  const timelineStartX = TIMELINE_CONSTANTS.getTimelineStartX(padding);
  const timelineEndX = TIMELINE_CONSTANTS.getTimelineEndX(width, padding);
  const timelineWidth = timelineEndX - timelineStartX;
  
  // Segment positions
  const segmentHeight = 28;
  const segmentY = timelineY + 15;
  
  // Calculate segment positions
  const churchAgeStart = timelineStartX + timelineWidth * 0.05;
  const churchAgeWidth = timelineWidth * 0.25;
  
  // Split tribulation into two halves
  const trib1Start = churchAgeStart + churchAgeWidth + 5;
  const trib1Width = timelineWidth * 0.10;
  
  const trib2Start = trib1Start + trib1Width + 15; // Gap for rapture
  const trib2Width = timelineWidth * 0.10;
  
  const millenniumStart = trib2Start + trib2Width + 5;
  const millenniumWidth = timelineWidth * 0.25;
  
  const eternityStart = millenniumStart + millenniumWidth + 5;
  const eternityWidth = timelineWidth * 0.12;
  
  // Event positions
  const raptureX = trib1Start + trib1Width; // At midpoint
  const secondComingX = millenniumStart;
  
  // Colors
  const raptureColor = '#6B3FA0'; // Purple for rapture
  const tribulation1Color = '#E57373'; // Lighter red for first half
  const tribulation2Color = '#8B0000'; // Dark red for Great Tribulation
  
  return (
    <TimelineBase width={width} height={height} padding={padding} className={className}>
      {/* Rapture highlight zone - shows where rapture occurs */}
      <rect
        x={raptureX - 5}
        y={20}
        width={35}
        height={timelineY + segmentHeight + 10}
        fill={raptureColor}
        fillOpacity={0.1}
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
        fontSize={9}
      />
      
      {/* First half of tribulation */}
      <TimelineSegment
        x={trib1Start}
        y={segmentY}
        width={trib1Width}
        height={segmentHeight}
        label="TRIB (3.5 YRS)"
        color={tribulation1Color}
        fontSize={7}
      />
      
      {/* Second half - Great Tribulation */}
      <TimelineSegment
        x={trib2Start}
        y={segmentY}
        width={trib2Width}
        height={segmentHeight}
        label="GREAT TRIB"
        color={tribulation2Color}
        fontSize={7}
      />
      
      <TimelineSegment
        x={millenniumStart}
        y={segmentY}
        width={millenniumWidth}
        height={segmentHeight}
        label="MILLENNIUM"
        color="#4169E1"
        fontSize={9}
      />
      
      <TimelineSegment
        x={eternityStart}
        y={segmentY}
        width={eternityWidth}
        height={segmentHeight}
        label="ETERNITY"
        color="#00008B"
        fontSize={9}
      />
      
      {/* Midpoint marker */}
      <line
        x1={raptureX + 10}
        y1={segmentY - 5}
        x2={raptureX + 10}
        y2={segmentY + segmentHeight + 10}
        stroke={raptureColor}
        strokeWidth={2}
        strokeDasharray="4,2"
      />
      <text
        x={raptureX + 10}
        y={segmentY + segmentHeight + 22}
        fontSize={7}
        fill={raptureColor}
        textAnchor="middle"
        fontWeight="bold"
      >
        MIDPOINT
      </text>
      
      {/* Rapture indicator with dashed lines - positioned at MIDPOINT */}
      <RaptureIndicator
        x={raptureX + 20}
        y={timelineY - 30}
        height={35}
        color={raptureColor}
      />
      
      {/* Events above timeline */}
      <TimelineEvent
        x={raptureX - 10}
        y={timelineY - 75}
        label="RAPTURE"
        color={raptureColor}
        showArrow={false}
        width={65}
        height={22}
        fontSize={9}
      />
      
      {/* 7th Trumpet annotation */}
      <text
        x={raptureX + 10}
        y={25}
        fontSize={7}
        fill={raptureColor}
        textAnchor="middle"
        fontWeight="bold"
      >
        7TH
      </text>
      <text
        x={raptureX + 10}
        y={34}
        fontSize={7}
        fill={raptureColor}
        textAnchor="middle"
        fontWeight="bold"
      >
        TRUMPET
      </text>
      
      <TimelineEvent
        x={secondComingX}
        y={timelineY - 55}
        label="2nd COMING"
        color="#B22222"
        showArrow={true}
        arrowDirection="down"
        arrowLength={25}
        width={75}
        height={22}
        fontSize={9}
      />
    </TimelineBase>
  );
}

export default MidTribTimeline;
