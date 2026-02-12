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
 * - Timeline: Cross → Church Age → Beginning of Sorrows → Abomination → Great Tribulation → RAPTURE → Day of the Lord → 2nd Coming → Millennium → Eternity
 * - Distinguishes between Satan's wrath (tribulation) and God's wrath (Day of the Lord)
 */
export function PreWrathTimeline({ className = '' }: PreWrathTimelineProps) {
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
  
  // Calculate segment positions - more detailed breakdown
  const churchAgeStart = timelineStartX + timelineWidth * 0.05;
  const churchAgeWidth = timelineWidth * 0.20;
  
  // Beginning of Sorrows (first part of tribulation)
  const sorrowsStart = churchAgeStart + churchAgeWidth + 5;
  const sorrowsWidth = timelineWidth * 0.08;
  
  // Great Tribulation (Satan's wrath)
  const greatTribStart = sorrowsStart + sorrowsWidth + 3;
  const greatTribWidth = timelineWidth * 0.10;
  
  // Day of the Lord (God's wrath) - after rapture
  const dayOfLordStart = greatTribStart + greatTribWidth + 15;
  const dayOfLordWidth = timelineWidth * 0.08;
  
  const millenniumStart = dayOfLordStart + dayOfLordWidth + 5;
  const millenniumWidth = timelineWidth * 0.22;
  
  const eternityStart = millenniumStart + millenniumWidth + 5;
  const eternityWidth = timelineWidth * 0.10;
  
  // Event positions
  const raptureX = greatTribStart + greatTribWidth; // After Great Trib, before Day of Lord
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
        x={raptureX - 5}
        y={15}
        width={35}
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
        label="CHURCH AGE"
        color="#4169E1"
        fontSize={8}
      />
      
      {/* Beginning of Sorrows */}
      <TimelineSegment
        x={sorrowsStart}
        y={segmentY}
        width={sorrowsWidth}
        height={segmentHeight}
        label="SORROWS"
        color={sorrowsColor}
        fontSize={7}
      />
      
      {/* Great Tribulation - Satan's Wrath */}
      <TimelineSegment
        x={greatTribStart}
        y={segmentY}
        width={greatTribWidth}
        height={segmentHeight}
        label="GREAT TRIB"
        color={greatTribColor}
        fontSize={7}
      />
      
      {/* Day of the Lord - God's Wrath */}
      <TimelineSegment
        x={dayOfLordStart}
        y={segmentY}
        width={dayOfLordWidth}
        height={segmentHeight}
        label="DAY OF LORD"
        color={dayOfLordColor}
        fontSize={6}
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
        fontSize={8}
      />
      
      {/* Satan's Wrath annotation */}
      <text
        x={greatTribStart + greatTribWidth / 2}
        y={25}
        fontSize={6}
        fill={greatTribColor}
        textAnchor="middle"
        fontWeight="bold"
      >
        SATAN&apos;S
      </text>
      <text
        x={greatTribStart + greatTribWidth / 2}
        y={33}
        fontSize={6}
        fill={greatTribColor}
        textAnchor="middle"
        fontWeight="bold"
      >
        WRATH
      </text>
      
      {/* God's Wrath annotation */}
      <text
        x={dayOfLordStart + dayOfLordWidth / 2}
        y={25}
        fontSize={6}
        fill={dayOfLordColor}
        textAnchor="middle"
        fontWeight="bold"
      >
        GOD&apos;S
      </text>
      <text
        x={dayOfLordStart + dayOfLordWidth / 2}
        y={33}
        fontSize={6}
        fill={dayOfLordColor}
        textAnchor="middle"
        fontWeight="bold"
      >
        WRATH
      </text>
      
      {/* Rapture indicator with dashed lines */}
      <RaptureIndicator
        x={raptureX + 18}
        y={timelineY - 25}
        height={30}
        color={raptureColor}
      />
      
      {/* Events above timeline */}
      <TimelineEvent
        x={raptureX - 10}
        y={timelineY - 70}
        label="RAPTURE"
        color={raptureColor}
        showArrow={false}
        width={60}
        height={20}
        fontSize={8}
      />
      
      {/* 6th Seal annotation */}
      <text
        x={raptureX + 10}
        y={timelineY - 78}
        fontSize={6}
        fill={raptureColor}
        textAnchor="middle"
        fontWeight="bold"
      >
        AFTER 6TH SEAL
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
      
      {/* Distinction annotation */}
      <text
        x={raptureX + 10}
        y={segmentY + segmentHeight + 18}
        fontSize={6}
        fill={raptureColor}
        textAnchor="middle"
        fontWeight="bold"
      >
        BEFORE GOD&apos;S WRATH
      </text>
    </TimelineBase>
  );
}

export default PreWrathTimeline;
