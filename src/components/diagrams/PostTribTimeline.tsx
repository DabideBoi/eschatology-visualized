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
  const churchAgeWidth = timelineWidth * 0.28;
  
  const tribulationStart = churchAgeStart + churchAgeWidth + 5;
  const tribulationWidth = timelineWidth * 0.18;
  
  const millenniumStart = tribulationStart + tribulationWidth + 5;
  const millenniumWidth = timelineWidth * 0.26;
  
  const eternityStart = millenniumStart + millenniumWidth + 5;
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
        x={raptureSecondComingX - 15}
        y={15}
        width={50}
        height={timelineY + segmentHeight + 15}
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
      
      {/* Church through tribulation annotation */}
      <text
        x={tribulationStart + tribulationWidth / 2}
        y={25}
        fontSize={7}
        fill={tribulationColor}
        textAnchor="middle"
        fontWeight="bold"
      >
        CHURCH GOES
      </text>
      <text
        x={tribulationStart + tribulationWidth / 2}
        y={34}
        fontSize={7}
        fill={tribulationColor}
        textAnchor="middle"
        fontWeight="bold"
      >
        THROUGH
      </text>
      
      {/* Rapture indicator with dashed lines - positioned at END with Second Coming */}
      <RaptureIndicator
        x={raptureSecondComingX + 20}
        y={timelineY - 25}
        height={30}
        color={raptureColor}
      />
      
      {/* Combined Rapture/Second Coming Event */}
      <TimelineEvent
        x={raptureSecondComingX - 20}
        y={timelineY - 80}
        label="RAPTURE"
        color={raptureColor}
        showArrow={false}
        width={60}
        height={20}
        fontSize={8}
      />
      
      {/* Plus sign connecting the two */}
      <text
        x={raptureSecondComingX + 10}
        y={timelineY - 62}
        fontSize={14}
        fill={combinedEventColor}
        textAnchor="middle"
        fontWeight="bold"
      >
        +
      </text>
      
      <TimelineEvent
        x={raptureSecondComingX - 20}
        y={timelineY - 55}
        label="2nd COMING"
        color={combinedEventColor}
        showArrow={true}
        arrowDirection="down"
        arrowLength={25}
        width={75}
        height={22}
        fontSize={9}
      />
      
      {/* Simultaneous annotation */}
      <text
        x={raptureSecondComingX + 10}
        y={segmentY + segmentHeight + 18}
        fontSize={7}
        fill={raptureColor}
        textAnchor="middle"
        fontWeight="bold"
      >
        SIMULTANEOUS
      </text>
    </TimelineBase>
  );
}

export default PostTribTimeline;
