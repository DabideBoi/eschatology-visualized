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
  const churchAgeWidth = timelineWidth * 0.30;
  
  const tribulationStart = churchAgeStart + churchAgeWidth + 15;
  const tribulationWidth = timelineWidth * 0.18;
  
  const millenniumStart = tribulationStart + tribulationWidth + 5;
  const millenniumWidth = timelineWidth * 0.25;
  
  const eternityStart = millenniumStart + millenniumWidth + 5;
  const eternityWidth = timelineWidth * 0.12;
  
  // Event positions
  const raptureX = tribulationStart - 15;
  const secondComingX = millenniumStart;
  
  // Colors
  const raptureColor = '#6B3FA0'; // Purple for rapture
  const tribulationColor = '#B22222'; // Dark red for tribulation
  
  return (
    <TimelineBase width={width} height={height} padding={padding} className={className}>
      {/* Rapture highlight zone - shows where rapture occurs */}
      <rect
        x={raptureX - 10}
        y={20}
        width={40}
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
      
      <TimelineSegment
        x={tribulationStart}
        y={segmentY}
        width={tribulationWidth}
        height={segmentHeight}
        label="TRIBULATION (7 YRS)"
        color={tribulationColor}
        fontSize={8}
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
      
      {/* Rapture indicator with dashed lines - positioned BEFORE tribulation */}
      <RaptureIndicator
        x={raptureX + 25}
        y={timelineY - 30}
        height={35}
        color={raptureColor}
      />
      
      {/* Events above timeline */}
      <TimelineEvent
        x={raptureX - 5}
        y={timelineY - 75}
        label="RAPTURE"
        color={raptureColor}
        showArrow={false}
        width={65}
        height={22}
        fontSize={9}
      />
      
      {/* Church escapes tribulation annotation */}
      <text
        x={raptureX + 10}
        y={25}
        fontSize={7}
        fill={raptureColor}
        textAnchor="middle"
        fontWeight="bold"
      >
        CHURCH
      </text>
      <text
        x={raptureX + 10}
        y={34}
        fontSize={7}
        fill={raptureColor}
        textAnchor="middle"
        fontWeight="bold"
      >
        ESCAPES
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

export default PreTribTimeline;
