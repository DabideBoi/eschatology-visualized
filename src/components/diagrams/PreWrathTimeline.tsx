'use client';

import React from 'react';
import { TimelineBase, TIMELINE_CONSTANTS } from './TimelineBase';
import { CrossMarker } from './CrossMarker';
import { TimelineSegment } from './TimelineSegment';
import { TimelineEvent } from './TimelineEvent';
import { RaptureIndicator } from './RaptureIndicator';

interface PreWrathTimelineProps {
  className?: string;
}

/**
 * Pre-Wrath Rapture Timeline
 * - Rapture occurs AFTER the midpoint but BEFORE God's wrath is poured out
 * - Timeline: Cross → Church Age → Beginning of Sorrows → Great Tribulation → RAPTURE → Day of the Lord → 2nd Coming → Millennium → Eternity
 * - Distinguishes between Satan's wrath (tribulation) and God's wrath (Day of the Lord)
 */
export function PreWrathTimeline({ className = '' }: PreWrathTimelineProps) {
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
  
  // Calculate segment positions - more detailed breakdown
  const churchAgeStart = timelineStartX + timelineWidth * 0.05;
  const churchAgeWidth = timelineWidth * 0.18;
  
  // Beginning of Sorrows (first part of tribulation)
  const sorrowsStart = churchAgeStart + churchAgeWidth + 6;
  const sorrowsWidth = timelineWidth * 0.09;
  
  // Great Tribulation (Satan's wrath)
  const greatTribStart = sorrowsStart + sorrowsWidth + 6;
  const greatTribWidth = timelineWidth * 0.11;
  
  // Day of the Lord (God's wrath) - after rapture
  const dayOfLordStart = greatTribStart + greatTribWidth + 25;
  const dayOfLordWidth = timelineWidth * 0.09;
  
  const millenniumStart = dayOfLordStart + dayOfLordWidth + 6;
  const millenniumWidth = timelineWidth * 0.20;
  
  const eternityStart = millenniumStart + millenniumWidth + 6;
  const eternityWidth = timelineWidth * 0.10;
  
  // Event positions
  const raptureX = greatTribStart + greatTribWidth + 8; // After Great Trib, before Day of Lord
  const secondComingX = millenniumStart;
  
  // Colors
  const raptureColor = '#6B3FA0'; // Purple for rapture
  const sorrowsColor = '#E57373'; // Lighter red for beginning of sorrows
  const greatTribColor = '#B22222'; // Dark red for Great Tribulation (Satan's wrath)
  const dayOfLordColor = '#FF6B00'; // Orange for Day of the Lord (God's wrath)
  
  return (
    <TimelineBase width={width} height={height} padding={padding} className={className}>
      {/* Rapture highlight zone - shows where rapture occurs */}
      <rect
        x={raptureX - 12}
        y={35}
        width={50}
        height={timelineY - 20}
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
        label="CHURCH AGE"
        color="#4169E1"
        fontSize={9}
      />
      
      {/* Beginning of Sorrows */}
      <TimelineSegment
        x={sorrowsStart}
        y={segmentY}
        width={sorrowsWidth}
        height={segmentHeight}
        label="SORROWS"
        color={sorrowsColor}
        fontSize={8}
      />
      
      {/* Great Tribulation - Satan's Wrath */}
      <TimelineSegment
        x={greatTribStart}
        y={segmentY}
        width={greatTribWidth}
        height={segmentHeight}
        label="GREAT TRIB"
        color={greatTribColor}
        fontSize={8}
      />
      
      {/* Day of the Lord - God's Wrath */}
      <TimelineSegment
        x={dayOfLordStart}
        y={segmentY}
        width={dayOfLordWidth}
        height={segmentHeight}
        label="DAY OF LORD"
        color={dayOfLordColor}
        fontSize={7}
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
        fontSize={9}
      />
      
      {/* Wrath labels - positioned below segments */}
      <text
        x={greatTribStart + greatTribWidth / 2}
        y={segmentY + segmentHeight + 18}
        fontSize={8}
        fill={greatTribColor}
        textAnchor="middle"
        fontWeight="bold"
      >
        SATAN&apos;S WRATH
      </text>
      
      <text
        x={dayOfLordStart + dayOfLordWidth / 2}
        y={segmentY + segmentHeight + 18}
        fontSize={8}
        fill={dayOfLordColor}
        textAnchor="middle"
        fontWeight="bold"
      >
        GOD&apos;S WRATH
      </text>
      
      {/* Rapture indicator with dashed lines */}
      <RaptureIndicator
        x={raptureX + 18}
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
      
      {/* 6th Seal annotation */}
      <text
        x={raptureX + 10}
        y={78}
        fontSize={9}
        fill={raptureColor}
        textAnchor="middle"
        fontWeight="bold"
      >
        AFTER 6TH SEAL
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
        Church is raptured after Satan&apos;s wrath but before God&apos;s wrath
      </text>
    </TimelineBase>
  );
}

export default PreWrathTimeline;
