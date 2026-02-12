'use client';

import React from 'react';
import { MillenniumView, MillenniumViewId } from '@/types';
import {
  HistoricPremilTimeline,
  DispensationalPremilTimeline,
  AmillennialTimeline,
  PostmillennialTimeline,
} from '@/components/diagrams';

interface MillenniumViewCardProps {
  view: MillenniumView;
  className?: string;
}

/**
 * Renders the appropriate timeline diagram based on view ID
 */
function TimelineDiagram({ viewId }: { viewId: MillenniumViewId }) {
  switch (viewId) {
    case 'historic-premil':
      return <HistoricPremilTimeline />;
    case 'dispensational-premil':
      return <DispensationalPremilTimeline />;
    case 'amil':
      return <AmillennialTimeline />;
    case 'postmil':
      return <PostmillennialTimeline />;
    default:
      return null;
  }
}

/**
 * MillenniumViewCard Component
 * Displays a single millennium view with:
 * - Timeline diagram at the top
 * - View title
 * - Four doctrinal point sections
 */
export function MillenniumViewCard({ view, className = '' }: MillenniumViewCardProps) {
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
        {view.societyTrend && (
          <span
            className={`inline-block mt-3 px-4 py-1.5 rounded-full text-sm font-medium ${
              view.societyTrend === 'improving'
                ? 'bg-forest/20 text-forest-dark'
                : view.societyTrend === 'declining'
                ? 'bg-crimson/20 text-crimson-dark'
                : 'bg-gray-200 text-gray-700'
            }`}
          >
            Society:{' '}
            {view.societyTrend === 'improving'
              ? '📈 Improving'
              : view.societyTrend === 'declining'
              ? '📉 Declining'
              : '➡️ Neutral'}
          </span>
        )}
      </div>

      {/* Timeline Diagram */}
      <div className="bg-sepia/20 rounded-xl p-4 mb-6 border border-sepia/30">
        <TimelineDiagram viewId={view.id} />
      </div>

      {/* Doctrinal Points */}
      <div className="grid md:grid-cols-2 gap-4">
        {view.doctrinalPoints.map((point, index) => (
          <div
            key={index}
            className="bg-white rounded-lg p-4 shadow-sm border border-gray-100"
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

export default MillenniumViewCard;
