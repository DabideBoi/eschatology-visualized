'use client';

import React from 'react';
import { TimelineBase, TIMELINE_CONSTANTS } from './TimelineBase';
import { CrossMarker } from './CrossMarker';
import { TimelineSegment } from './TimelineSegment';
import { TimelineEvent } from './TimelineEvent';
import { SocietyArrow } from './SocietyArrow';

interface PostmillennialTimelineProps {
  className?: string;
}

/**
 * Postmillennialism Timeline
 * - Society GRADUALLY IMPROVES (opposite of premillennial views - green arrow)
 * - Cross → Church Age → Millennium (Golden Age) → 2nd Coming → Final Judgement → Eternity
 * - Christ returns AFTER the millennium
 */
export function PostmillennialTimeline({ className = '' }: PostmillennialTimelineProps) {
  const width = TIMELINE_CONSTANTS.defaultWidth;
  const height = TIMELINE_CONSTANTS.defaultHeight;
  const padding = TIMELINE_CONSTANTS.defaultPadding;
  
  const timelineY = TIMELINE_CONSTANTS.timelineY;
  const timelineStartX = TIMELINE_CONSTANTS.getTimelineStartX(padding);
  const timelineEndX = TIMELINE_CONSTANTS.getTimelineEndX(width, padding);
  const timelineWidth = timelineEndX - timelineStartX;
  
  // Segment positions
  const segmentHeight = 32;
  const segmentY = TIMELINE_CONSTANTS.segmentY;
  
  // Calculate segment positions
  const churchAgeStart = timelineStartX + timelineWidth * 0.05;
  const churchAgeWidth = timelineWidth * 0.28;
  
  const millenniumStart = churchAgeStart + churchAgeWidth + 8;
  const millenniumWidth = timelineWidth * 0.38;
  
  const eternityStart = millenniumStart + millenniumWidth + 8;
  const eternityWidth = timelineWidth * 0.18;
  
  // Event positions
  const secondComingX = eternityStart - 5;
  const judgementX = eternityStart + 50;
  
  return (
    <TimelineBase width={width} height={height} padding={padding} className={className}>
      {/* Society Arrow - improving (green) */}
      <SocietyArrow
        x={churchAgeStart}
        y={TIMELINE_CONSTANTS.societyArrowY}
        width={millenniumStart + millenniumWidth - churchAgeStart}
        direction="improving"
        label="SOCIETY GRADUALLY IMPROVES"
        color="#228B22"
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
      
      {/* Millennium - Golden Age (green to show improvement) */}
      <TimelineSegment
        x={millenniumStart}
        y={segmentY}
        width={millenniumWidth}
        height={segmentHeight}
        label="MILLENNIUM (GOLDEN AGE)"
        color="#228B22"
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
      
      {/* Events above timeline */}
      <TimelineEvent
        x={secondComingX}
        y={TIMELINE_CONSTANTS.eventLabelY}
        label="2nd COMING"
        color="#B22222"
        showArrow={true}
        arrowDirection="down"
        arrowLength={80}
        width={80}
        height={24}
        fontSize={10}
      />
      
      <TimelineEvent
        x={judgementX + 20}
        y={TIMELINE_CONSTANTS.eventLabelY}
        label="JUDGEMENT"
        color="#B22222"
        showArrow={true}
        arrowDirection="down"
        arrowLength={80}
        width={80}
        height={24}
        fontSize={10}
      />
      
      {/* Note about Christ returning after millennium */}
      <text
        x={width / 2}
        y={TIMELINE_CONSTANTS.annotationY}
        textAnchor="middle"
        fontSize={11}
        fill="#228B22"
        fontWeight="bold"
      >
        Christ returns AFTER the millennium
      </text>
    </TimelineBase>
  );
}

export default PostmillennialTimeline;
