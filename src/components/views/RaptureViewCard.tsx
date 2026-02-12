'use client';

import React from 'react';
import { RaptureView, RaptureViewId } from '@/types';
import {
  PreTribTimeline,
  MidTribTimeline,
  PostTribTimeline,
  PreWrathTimeline,
} from '@/components/diagrams';

interface RaptureViewCardProps {
  view: RaptureView;
  className?: string;
}

/**
 * Renders the appropriate rapture timeline diagram based on view ID
 */
function RaptureTimelineDiagram({ viewId }: { viewId: RaptureViewId }) {
  switch (viewId) {
    case 'pre-trib':
      return <PreTribTimeline />;
    case 'mid-trib':
      return <MidTribTimeline />;
    case 'post-trib':
      return <PostTribTimeline />;
    case 'pre-wrath':
      return <PreWrathTimeline />;
    default:
      return null;
  }
}

/**
 * Returns the rapture position badge styling and text
 */
function getRapturePositionBadge(position: RaptureView['rapturePosition']) {
  switch (position) {
    case 'before':
      return {
        className: 'bg-purple/20 text-purple-dark border-purple/30',
        icon: '⬆️',
        text: 'Before Tribulation',
      };
    case 'middle':
      return {
        className: 'bg-teal/20 text-teal-dark border-teal/30',
        icon: '↕️',
        text: 'Mid-Tribulation',
      };
    case 'after':
      return {
        className: 'bg-royal/20 text-royal-dark border-royal/30',
        icon: '⬇️',
        text: 'After Tribulation',
      };
    case 'pre-wrath':
      return {
        className: 'bg-coral/20 text-coral-dark border-coral/30',
        icon: '⚡',
        text: 'Before God\'s Wrath',
      };
    default:
      return {
        className: 'bg-gray-200 text-gray-700 border-gray-300',
        icon: '•',
        text: 'Unknown',
      };
  }
}

/**
 * RaptureViewCard Component
 * Displays a single rapture view with:
 * - Timeline diagram at the top
 * - View title and description
 * - Rapture position badge
 * - Four doctrinal point sections
 */
export function RaptureViewCard({ view, className = '' }: RaptureViewCardProps) {
  const badge = getRapturePositionBadge(view.rapturePosition);
  
  return (
    <div className={`card bg-white/90 backdrop-blur-sm ${className}`}>
      {/* View Title */}
      <div className="text-center mb-4">
        <h2 className="text-2xl md:text-3xl font-bold text-crimson-dark font-serif">
          {view.name}
        </h2>
        <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
          {view.description}
        </p>
        <span
          className={`inline-flex items-center gap-2 mt-3 px-4 py-1.5 rounded-full text-sm font-medium border ${badge.className}`}
        >
          <span>{badge.icon}</span>
          <span>Rapture: {badge.text}</span>
        </span>
      </div>

      {/* Timeline Diagram */}
      <div className="bg-sepia/20 rounded-xl p-4 mb-6 border border-sepia/30">
        <RaptureTimelineDiagram viewId={view.id} />
      </div>

      {/* Doctrinal Points */}
      <div className="grid md:grid-cols-2 gap-4">
        {view.doctrinalPoints.map((point, index) => (
          <div
            key={index}
            className="bg-white rounded-lg p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
          >
            <h4 className="font-bold text-royal text-sm mb-2 pb-2 border-b border-royal/20">
              {point.title}
            </h4>
            <p className="text-gray-700 text-sm leading-relaxed">
              {point.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RaptureViewCard;
