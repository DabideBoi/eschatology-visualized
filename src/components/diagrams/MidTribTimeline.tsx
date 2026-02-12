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
  const churchAgeWidth = timelineWidth * 0.25;
  
  // Split tribulation into two halves
  const trib1Start = churchAgeStart + churchAgeWidth + 8;
  const trib1Width = timelineWidth * 0.10;
  
  const trib2Start = trib1Start + trib1Width + 25; // Gap for rapture
  const trib2Width = timelineWidth * 0.10;
  
  const millenniumStart = trib2Start + trib2Width + 8;
  const millenniumWidth = timelineWidth * 0.25;
  
  const eternityStart = millenniumStart + millenniumWidth + 8;
  const eternityWidth = timelineWidth * 0.12;
  
  // Event positions
  const raptureX = trib1Start + trib1Width + 8; // At midpoint
  const secondComingX = millenniumStart;
  
  // Colors
  const raptureColor = '#6B3FA0'; // Purple for rapture
  const tribulation1Color = '#E57373'; // Lighter red for first half
  const tribulation2Color = '#8B0000'; // Dark red for Great Tribulation
  
  return (
    <TimelineBase width={width} height={height} padding={padding} className={className}>
      {/* Rapture highlight zone - shows where rapture occurs */}
      <rect
        x={raptureX - 12}
        y={25}
        width={50}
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
      
      {/* First half of tribulation */}
      <TimelineSegment
        x={trib1Start}
        y={segmentY}
        width={trib1Width}
        height={segmentHeight}
        label="TRIB (3.5 YRS)"
        color={tribulation1Color}
        fontSize={8}
      />
      
      {/* Second half - Great Tribulation */}
      <TimelineSegment
        x={trib2Start}
        y={segmentY}
        width={trib2Width}
        height={segmentHeight}
        label="GREAT TRIB"
        color={tribulation2Color}
        fontSize={8}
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
      
      {/* Midpoint marker */}
      <line
        x1={raptureX + 10}
        y1={segmentY - 8}
        x2={raptureX + 10}
        y2={segmentY + segmentHeight + 8}
        stroke={raptureColor}
        strokeWidth={2}
        strokeDasharray="4,2"
      />
      <text
        x={raptureX + 10}
        y={segmentY + segmentHeight + 22}
        fontSize={9}
        fill={raptureColor}
        textAnchor="middle"
        fontWeight="bold"
      >
        MIDPOINT
      </text>
      
      {/* Rapture indicator with dashed lines - positioned at MIDPOINT */}
      <RaptureIndicator
        x={raptureX + 20}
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
      
      {/* 7th Trumpet annotation */}
      <text
        x={raptureX + 10}
        y={78}
        fontSize={9}
        fill={raptureColor}
        textAnchor="middle"
        fontWeight="bold"
      >
        7TH TRUMPET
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
        Church is raptured at the midpoint of the tribulation
      </text>
    </TimelineBase>
  );
}

export default MidTribTimeline;
