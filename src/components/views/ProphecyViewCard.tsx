'use client';

import React from 'react';
import { ProphecyView } from '@/types';
import { colors } from '@/data/colors';
import { GlassesIcon, ClockIcon, TempleIcon, PillarIcon } from '@/components/icons';

interface ProphecyViewCardProps {
  view: ProphecyView;
  className?: string;
}

const iconMap = {
  glasses: GlassesIcon,
  clock: ClockIcon,
  temple: TempleIcon,
  pillar: PillarIcon,
} as const;

export function ProphecyViewCard({ view, className = '' }: ProphecyViewCardProps) {
  const IconComponent = view.icon ? iconMap[view.icon as keyof typeof iconMap] : null;

  return (
    <div className={`bg-sepia-light/50 rounded-lg p-6 ${className}`}>
      {/* Header with Icon and Title */}
      <div className="flex items-start gap-6 mb-6">
        {/* Icon Box */}
        <div 
          className="flex-shrink-0 w-24 h-24 border-2 border-black rounded-lg flex items-center justify-center bg-white/50"
        >
          {IconComponent && (
            <IconComponent 
              size={64} 
              color={colors.textDark}
            />
          )}
        </div>
        
        {/* Title */}
        <div className="flex-1">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-crimson-dark mb-2">
            {view.name}
          </h2>
          <p className="text-gray-600 text-lg">
            {view.description}
          </p>
        </div>
      </div>

      {/* GIST Section */}
      <div className="mb-6">
        <h3 
          className="text-xl font-serif font-bold mb-2 pb-1 border-b-2 border-black inline-block"
        >
          GIST
        </h3>
        <p className="text-gray-700 text-lg leading-relaxed mt-2">
          {view.gist}
        </p>
      </div>

      {/* PROs and CONs Grid */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* PROs Section */}
        <div>
          <h3 
            className="text-xl font-serif font-bold mb-3"
            style={{ color: colors.forest }}
          >
            PROs
          </h3>
          <ul className="space-y-3">
            {view.pros.map((pro, index) => (
              <li key={index} className="flex items-start gap-2">
                <span 
                  className="flex-shrink-0 mt-1"
                  style={{ color: colors.forest }}
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                    <circle cx="8" cy="8" r="4" />
                  </svg>
                </span>
                <span className="text-gray-700">{pro}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* CONs Section */}
        <div>
          <h3 
            className="text-xl font-serif font-bold mb-3"
            style={{ color: colors.darkRed }}
          >
            CONs
          </h3>
          <ul className="space-y-3">
            {view.cons.map((con, index) => (
              <li key={index} className="flex items-start gap-2">
                <span 
                  className="flex-shrink-0 mt-1"
                  style={{ color: colors.darkRed }}
                >
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
                    <circle cx="8" cy="8" r="4" />
                  </svg>
                </span>
                <span className="text-gray-700">{con}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default ProphecyViewCard;
