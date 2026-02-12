'use client';

import { Suspense, useMemo } from 'react';
import { useSearchParams } from 'next/navigation';
import { prophecyViews, prophecyViewIds } from '@/data/prophecy-views';
import { ProphecyViewId } from '@/types';
import { useViewCycler } from '@/hooks/useViewCycler';
import { useKeyboardNavigation } from '@/hooks/useKeyboardNavigation';
import { ProphecyViewCard } from '@/components/views/ProphecyViewCard';
import { ViewCycler, ViewDots } from '@/components/ui/ViewCycler';

function ProphecyContent() {
  const {
    currentView,
    currentIndex,
    setView,
    nextView,
    prevView,
    totalViews,
  } = useViewCycler<ProphecyViewId>({
    views: prophecyViewIds as readonly ProphecyViewId[],
    paramName: 'view',
    defaultView: 'idealist',
  });

  // Enable keyboard navigation
  useKeyboardNavigation({
    onNext: nextView,
    onPrev: prevView,
    enabled: true,
  });

  // Get the current view data
  const currentViewData = useMemo(() => {
    return prophecyViews.find((v) => v.id === currentView) || prophecyViews[0];
  }, [currentView]);

  // Get view names for the cycler
  const viewNames = useMemo(() => {
    return prophecyViews.map((v) => v.name);
  }, []);

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-3xl md:text-4xl font-bold text-crimson-dark mb-4 text-center font-serif">
        Prophecy Interpretation Views
      </h1>
      <p className="text-gray-700 text-center mb-6 max-w-2xl mx-auto">
        Four major approaches to interpreting biblical prophecy, particularly the book of Revelation.
        Each view offers a different lens for understanding prophetic literature.
      </p>

      {/* View Selector Buttons */}
      <div className="flex flex-wrap justify-center gap-2 mb-6">
        {prophecyViews.map((view) => (
          <button
            key={view.id}
            onClick={() => setView(view.id)}
            className={`view-selector-btn transition-all duration-200 ${
              currentView === view.id
                ? 'bg-royal text-white border-royal'
                : 'hover:bg-royal/10'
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

      {/* Current View Card with Animation */}
      <div 
        key={currentView}
        className="animate-fadeIn"
      >
        <ProphecyViewCard view={currentViewData} />
      </div>

      {/* View Dots Indicator */}
      <ViewDots
        currentIndex={currentIndex}
        totalViews={totalViews}
        onSelect={(index) => setView(prophecyViewIds[index] as ProphecyViewId)}
        viewNames={viewNames}
        className="mt-6"
      />

      {/* Keyboard Navigation Hint */}
      <p className="text-center text-sm text-gray-500 mt-4">
        Use ← → arrow keys to navigate between views
      </p>
    </div>
  );
}

export default function ProphecyPage() {
  return (
    <Suspense fallback={
      <div className="max-w-4xl mx-auto">
        <div className="text-center py-8">
          <div className="animate-pulse">
            <div className="h-10 bg-gray-200 rounded w-3/4 mx-auto mb-4"></div>
            <div className="h-4 bg-gray-200 rounded w-1/2 mx-auto mb-8"></div>
            <div className="h-64 bg-gray-200 rounded"></div>
          </div>
        </div>
      </div>
    }>
      <ProphecyContent />
    </Suspense>
  );
}
