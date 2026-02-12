'use client';

import { Suspense, useMemo } from 'react';
import { millenniumViews, millenniumViewIds } from '@/data/millennium-views';
import { useViewCycler } from '@/hooks/useViewCycler';
import { useKeyboardNavigation } from '@/hooks/useKeyboardNavigation';
import { ViewCycler, ViewDots } from '@/components/ui/ViewCycler';
import { MillenniumViewCard } from '@/components/views/MillenniumViewCard';
import { MillenniumViewId } from '@/types';

function MillenniumContent() {
  // Use the view cycler hook with URL query params
  const {
    currentView,
    currentIndex,
    setView,
    nextView,
    prevView,
    totalViews,
  } = useViewCycler<MillenniumViewId>({
    views: millenniumViewIds as unknown as readonly MillenniumViewId[],
    paramName: 'view',
    defaultView: 'historic-premil',
  });

  // Enable keyboard navigation
  useKeyboardNavigation({
    onNext: nextView,
    onPrev: prevView,
    enabled: true,
  });

  // Get the current view data
  const currentViewData = useMemo(() => {
    return millenniumViews.find((v) => v.id === currentView) || millenniumViews[0];
  }, [currentView]);

  // Get view names for the cycler
  const viewNames = useMemo(() => {
    return millenniumViews.map((v) => v.shortName);
  }, []);

  return (
    <div className="max-w-4xl mx-auto">
      {/* Page Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-crimson-dark mb-4 font-serif">
          Millennial Kingdom Views
        </h1>
        <p className="text-gray-700 max-w-2xl mx-auto">
          Four major perspectives on Christ&apos;s thousand-year reign described in Revelation 20.
          Each view interprets the timing and nature of the millennium differently.
        </p>
      </div>

      {/* View Selector Buttons */}
      <div className="flex flex-wrap justify-center gap-2 mb-6">
        {millenniumViews.map((view) => (
          <button
            key={view.id}
            onClick={() => setView(view.id)}
            className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200
              ${
                currentView === view.id
                  ? 'bg-royal text-white shadow-md scale-105'
                  : 'bg-royal/10 text-royal-dark hover:bg-royal/20 border border-royal/30'
              }`}
          >
            {view.shortName}
          </button>
        ))}
      </div>

      {/* View Cycler Navigation */}
      <ViewCycler
        currentIndex={currentIndex}
        totalViews={totalViews}
        onPrev={prevView}
        onNext={nextView}
        viewNames={viewNames}
        className="mb-6"
      />

      {/* Current View Card with transition */}
      <div
        key={currentView}
        className="animate-fadeIn"
      >
        <MillenniumViewCard view={currentViewData} />
      </div>

      {/* View Dots Indicator */}
      <ViewDots
        currentIndex={currentIndex}
        totalViews={totalViews}
        onSelect={(index) => setView(millenniumViewIds[index] as MillenniumViewId)}
        viewNames={viewNames}
        className="mt-6"
      />

      {/* Keyboard Navigation Hint */}
      <p className="text-center text-gray-500 text-sm mt-6">
        Use <kbd className="px-2 py-1 bg-gray-100 rounded text-xs font-mono">←</kbd>{' '}
        <kbd className="px-2 py-1 bg-gray-100 rounded text-xs font-mono">→</kbd> arrow keys to navigate
      </p>
    </div>
  );
}

export default function MillenniumPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center py-12">
          <div className="animate-pulse text-center">
            <div className="h-8 w-64 bg-gray-200 rounded mb-4 mx-auto"></div>
            <div className="h-4 w-96 bg-gray-200 rounded mx-auto"></div>
          </div>
        </div>
      }
    >
      <MillenniumContent />
    </Suspense>
  );
}
