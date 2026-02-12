'use client';

import React, { useId } from 'react';

interface SocietyArrowProps {
  x: number;
  y: number;
  width: number;
  direction: 'improving' | 'declining';
  label?: string;
  color?: string;
  height?: number;
}

/**
 * Gradient arrow showing society trend (improving or declining)
 * For premillennial views: declining (cyan gradient)
 * For postmillennial view: improving (green gradient)
 */
export function SocietyArrow({
  x,
  y,
  width,
  direction,
  label,
  color = '#00CED1',
  height = 20,
}: SocietyArrowProps) {
  const arrowHeadWidth = 24;
  const arrowBodyWidth = width - arrowHeadWidth;
  
  // Generate unique ID for gradient using React's useId hook for SSR compatibility
  const uniqueId = useId();
  const gradientId = `society-gradient-${direction}-${uniqueId}`;
  
  // Determine gradient colors based on direction
  const gradientColors = direction === 'improving' 
    ? { start: '#228B22', end: '#90EE90' }  // Forest green to light green
    : { start: '#00CED1', end: '#E0FFFF' }; // Cyan to light cyan
  
  // Arrow points based on direction
  const isImproving = direction === 'improving';
  
  return (
    <g className="society-arrow">
      <defs>
        <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor={gradientColors.start} stopOpacity={0.9} />
          <stop offset="100%" stopColor={gradientColors.end} stopOpacity={0.3} />
        </linearGradient>
      </defs>
      
      {/* Label text - positioned above the arrow */}
      {label && (
        <text
          x={x + width / 2}
          y={y - 8}
          textAnchor="middle"
          fontSize={10}
          fontWeight="bold"
          fontFamily="sans-serif"
          className="select-none"
        >
          {direction === 'declining' ? (
            <>
              <tspan fill="#228B22">SOCIETY GROWS </tspan>
              <tspan fill="#B22222">PROGRESSIVELY MORE EVIL</tspan>
            </>
          ) : (
            <tspan fill="#228B22">{label}</tspan>
          )}
        </text>
      )}
      
      {/* Arrow body - angled based on direction */}
      <path
        d={
          isImproving
            ? `M ${x} ${y + height} 
               L ${x + arrowBodyWidth} ${y} 
               L ${x + arrowBodyWidth} ${y + height * 0.4}
               L ${x} ${y + height + height * 0.4}
               Z`
            : `M ${x} ${y} 
               L ${x + arrowBodyWidth} ${y + height} 
               L ${x + arrowBodyWidth} ${y + height + height * 0.4}
               L ${x} ${y + height * 0.4}
               Z`
        }
        fill={`url(#${gradientId})`}
      />
      
      {/* Arrow head */}
      <polygon
        points={
          isImproving
            ? `${x + arrowBodyWidth},${y - height * 0.3} 
               ${x + width},${y + height * 0.5} 
               ${x + arrowBodyWidth},${y + height * 1.3}`
            : `${x + arrowBodyWidth},${y + height * 0.7} 
               ${x + width},${y + height * 0.5} 
               ${x + arrowBodyWidth},${y + height * 1.6}`
        }
        fill={color}
        opacity={0.8}
      />
    </g>
  );
}

export default SocietyArrow;
