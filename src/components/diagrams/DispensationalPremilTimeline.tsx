'use client';

import React from 'react';
import { TimelineBase, TIMELINE_CONSTANTS } from './TimelineBase';
import { CrossMarker } from './CrossMarker';
import { TimelineSegment } from './TimelineSegment';
import { TimelineEvent } from './TimelineEvent';
import { SocietyArrow } from './SocietyArrow';
import { RaptureIndicator } from './RaptureIndicator';

interface DispensationalPremilTimelineProps {
  className?: string;
}

/**
 * Dispensational Premillennialism Timeline
 * - Society grows progressively more evil
 * - Separate RAPTURE event with dashed lines showing believers going up
 * - Cross → Church Age → Rapture → Tribulation → 2nd Coming → Millennium → Final Judgement → Eternity
 * - Two-phase return (rapture + second coming 7 years later)
 */
export function DispensationalPremilTimeline({ className = '' }: DispensationalPremilTimelineProps) {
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
  const churchAgeWidth = timelineWidth * 0.32;
  
  const tribulationStart = churchAgeStart + churchAgeWidth + 8;
  const tribulationWidth = timelineWidth * 0.12;
  
  const millenniumStart = tribulationStart + tribulationWidth + 8;
  const millenniumWidth = timelineWidth * 0.28;
  
  const eternityStart = millenniumStart + millenniumWidth + 8;
  const eternityWidth = timelineWidth * 0.13;
  
  // Event positions
  const raptureX = tribulationStart - 5;
  const secondComingX = millenniumStart;
  const judgementX = eternityStart;
  
  return (
    <TimelineBase width={width} height={height} padding={padding} className={className}>
      {/* Society Arrow - declining */}
      <SocietyArrow
        x={churchAgeStart}
        y={TIMELINE_CONSTANTS.societyArrowY}
        width={tribulationStart + tribulationWidth - churchAgeStart}
        direction="declining"
        label="SOCIETY GROWS PROGRESSIVELY MORE EVIL"
        color="#00CED1"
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
        label="TRIBULATION"
        color="#00BCD4"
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
      
      {/* Rapture indicator with dashed lines */}
      <RaptureIndicator
        x={raptureX + 35}
        y={timelineY - 20}
        height={25}
        color="#1a1a1a"
      />
      
      {/* Events above timeline */}
      <TimelineEvent
        x={raptureX}
        y={TIMELINE_CONSTANTS.eventLabelY}
        label="RAPTURE"
        color="#1a1a1a"
        showArrow={false}
        width={70}
        height={24}
        fontSize={10}
      />
      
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
        x={judgementX}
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
      
      {/* Bottom annotation */}
      <text
        x={width / 2}
        y={TIMELINE_CONSTANTS.annotationY}
        textAnchor="middle"
        fontSize={10}
        fill="#666"
        fontStyle="italic"
      >
        Two-phase return: Rapture before Tribulation, Second Coming after
      </text>
    </TimelineBase>
  );
}

export default DispensationalPremilTimeline;
