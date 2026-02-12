'use client';

import { Suspense, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { raptureViews, raptureViewIds } from '@/data/rapture-views';
import { RaptureViewId } from '@/types';
import { useViewCycler } from '@/hooks/useViewCycler';
import { useKeyboardNavigation } from '@/hooks/useKeyboardNavigation';
import { ViewCycler, ViewDots } from '@/components/ui/ViewCycler';
import { RaptureViewCard } from '@/components/views/RaptureViewCard';

function RaptureContent() {
  const {
    currentView,
    currentIndex,
    setView,
    nextView,
    prevView,
    totalViews,
  } = useViewCycler<RaptureViewId>({
    views: raptureViewIds as unknown as readonly RaptureViewId[],
    paramName: 'view',
    defaultView: 'pre-trib',
  });

  // Enable keyboard navigation
  useKeyboardNavigation({
    onNext: nextView,
    onPrev: prevView,
    enabled: true,
  });

  // Get the current view data
  const currentViewData = useMemo(() => {
    return raptureViews.find((v) => v.id === currentView) || raptureViews[0];
  }, [currentView]);

  // Get view names for the cycler
  const viewNames = useMemo(() => {
    return raptureViews.map((v) => v.shortName);
  }, []);

  return (
    <div className="max-w-4xl mx-auto">
      {/* Page Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-crimson-dark mb-4 font-serif">
          Rapture & Second Coming Views
        </h1>
        <p className="text-gray-700 max-w-2xl mx-auto">
          Four perspectives on the timing of the rapture in relation to the tribulation period.
          Each view interprets key biblical passages differently.
        </p>
        <p className="text-sm text-gray-500 mt-2">
          Use arrow keys or buttons to navigate between views
        </p>
      </div>

      {/* View Selector Buttons */}
      <div className="flex flex-wrap justify-center gap-2 mb-6">
        {raptureViews.map((view) => (
          <button
            key={view.id}
            onClick={() => setView(view.id)}
            className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 border ${
              currentView === view.id
                ? 'bg-royal text-white border-royal shadow-md scale-105'
                : 'bg-white text-royal-dark border-royal/30 hover:bg-royal/10 hover:border-royal/50'
            }`}
          >
            {view.shortName}
          </button>
        ))}
      </div>

      {/* View Dots Indicator */}
      <ViewDots
        currentIndex={currentIndex}
        totalViews={totalViews}
        onSelect={(index) => setView(raptureViewIds[index] as RaptureViewId)}
        viewNames={viewNames}
        className="mb-6"
      />

      {/* Current View Card with Animation */}
      <div
        key={currentView}
        className="animate-fadeIn"
      >
        <RaptureViewCard view={currentViewData} />
      </div>

      {/* Navigation Controls */}
      <ViewCycler
        currentIndex={currentIndex}
        totalViews={totalViews}
        onPrev={prevView}
        onNext={nextView}
        viewNames={viewNames}
        className="mt-8"
      />

      {/* Keyboard Navigation Hint */}
      <div className="text-center mt-4 text-sm text-gray-500">
        <span className="inline-flex items-center gap-2">
          <kbd className="px-2 py-1 bg-gray-100 rounded border border-gray-300 text-xs">←</kbd>
          <span>Previous</span>
          <span className="mx-2">|</span>
          <span>Next</span>
          <kbd className="px-2 py-1 bg-gray-100 rounded border border-gray-300 text-xs">→</kbd>
        </span>
      </div>
    </div>
  );
}

export default function RapturePage() {
  return (
    <Suspense fallback={
      <div className="max-w-4xl mx-auto text-center py-8">
        <div className="animate-pulse">
          <div className="h-10 bg-gray-200 rounded w-3/4 mx-auto mb-4"></div>
          <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto mb-8"></div>
          <div className="h-64 bg-gray-200 rounded mb-4"></div>
        </div>
      </div>
    }>
      <RaptureContent />
    </Suspense>
  );
}
