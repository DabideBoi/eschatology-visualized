'use client';

import React from 'react';
import { TimelineBase, TIMELINE_CONSTANTS } from './TimelineBase';
import { CrossMarker } from './CrossMarker';
import { TimelineSegment } from './TimelineSegment';
import { TimelineEvent } from './TimelineEvent';
import { RaptureIndicator } from './RaptureIndicator';

interface PostTribTimelineProps {
  className?: string;
}

/**
 * Post-Tribulation Rapture Timeline
 * - Rapture occurs at the END of the tribulation, simultaneous with Second Coming
 * - Timeline: Cross → Church Age → Tribulation → RAPTURE/2nd Coming (simultaneous) → Millennium → Eternity
 * - The church goes through the entire tribulation
 */
export function PostTribTimeline({ className = '' }: PostTribTimelineProps) {
  const width = TIMELINE_CONSTANTS.defaultWidth;
  const height = 350; // Increased height for complex layout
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
  const churchAgeWidth = timelineWidth * 0.28;
  
  const tribulationStart = churchAgeStart + churchAgeWidth + 8;
  const tribulationWidth = timelineWidth * 0.18;
  
  const millenniumStart = tribulationStart + tribulationWidth + 8;
  const millenniumWidth = timelineWidth * 0.26;
  
  const eternityStart = millenniumStart + millenniumWidth + 8;
  const eternityWidth = timelineWidth * 0.12;
  
  // Event positions - rapture and second coming are at the SAME position
  const raptureSecondComingX = millenniumStart - 5;
  
  // Colors
  const raptureColor = '#6B3FA0'; // Purple for rapture
  const tribulationColor = '#B22222'; // Dark red for tribulation
  const combinedEventColor = '#8B0000'; // Combined event color
  
  return (
    <TimelineBase width={width} height={height} padding={padding} className={className}>
      {/* Rapture/Second Coming highlight zone - shows where both occur simultaneously */}
      <rect
        x={raptureSecondComingX - 25}
        y={25}
        width={70}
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
      
      {/* Church through tribulation annotation - below tribulation segment */}
      <text
        x={tribulationStart + tribulationWidth / 2}
        y={segmentY + segmentHeight + 18}
        fontSize={9}
        fill={tribulationColor}
        textAnchor="middle"
        fontWeight="bold"
      >
        CHURCH GOES THROUGH
      </text>
      
      {/* Rapture indicator with dashed lines - positioned at END with Second Coming */}
      <RaptureIndicator
        x={raptureSecondComingX + 20}
        y={timelineY - 15}
        height={20}
        color={raptureColor}
      />
      
      {/* Combined Rapture/Second Coming Event - stacked vertically at top */}
      <TimelineEvent
        x={raptureSecondComingX - 10}
        y={30}
        label="RAPTURE"
        color={raptureColor}
        showArrow={false}
        width={70}
        height={22}
        fontSize={10}
      />
      
      {/* Plus sign connecting the two */}
      <text
        x={raptureSecondComingX + 10}
        y={68}
        fontSize={14}
        fill={combinedEventColor}
        textAnchor="middle"
        fontWeight="bold"
      >
        +
      </text>
      
      <TimelineEvent
        x={raptureSecondComingX - 10}
        y={75}
        label="2nd COMING"
        color={combinedEventColor}
        showArrow={true}
        arrowDirection="down"
        arrowLength={55}
        width={80}
        height={24}
        fontSize={10}
      />
      
      {/* Simultaneous annotation - positioned further right to avoid overlap */}
      <text
        x={millenniumStart + millenniumWidth / 2}
        y={segmentY + segmentHeight + 18}
        fontSize={9}
        fill={raptureColor}
        textAnchor="middle"
        fontWeight="bold"
      >
        SIMULTANEOUS
      </text>
      
      {/* Bottom annotation */}
      <text
        x={width / 2}
        y={height - 20}
        textAnchor="middle"
        fontSize={10}
        fill="#666"
        fontStyle="italic"
      >
        Church goes through tribulation; rapture and return occur together
      </text>
    </TimelineBase>
  );
}

export default PostTribTimeline;
