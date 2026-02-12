'use client';

import React from 'react';

interface ViewCyclerProps {
  currentIndex: number;
  totalViews: number;
  onPrev: () => void;
  onNext: () => void;
  viewNames?: string[];
  className?: string;
}

export function ViewCycler({
  currentIndex,
  totalViews,
  onPrev,
  onNext,
  viewNames,
  className = '',
}: ViewCyclerProps) {
  return (
    <div className={`flex items-center justify-center gap-4 ${className}`}>
      {/* Previous Button */}
      <button
        onClick={onPrev}
        className="flex items-center gap-2 px-4 py-2 bg-royal/10 hover:bg-royal/20 
                   text-royal-dark rounded-lg transition-colors duration-200
                   border border-royal/30 hover:border-royal/50"
        aria-label="Previous view"
      >
        <svg 
          width="20" 
          height="20" 
          viewBox="0 0 20 20" 
          fill="none" 
          className="flex-shrink-0"
        >
          <path 
            d="M12 15L7 10L12 5" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          />
        </svg>
        <span className="hidden sm:inline font-medium">Previous</span>
      </button>

      {/* View Indicator */}
      <div className="flex flex-col items-center min-w-[120px]">
        <span className="text-lg font-serif font-bold text-crimson-dark">
          {currentIndex + 1} of {totalViews}
        </span>
        {viewNames && viewNames[currentIndex] && (
          <span className="text-sm text-gray-600">
            {viewNames[currentIndex]}
          </span>
        )}
      </div>

      {/* Next Button */}
      <button
        onClick={onNext}
        className="flex items-center gap-2 px-4 py-2 bg-royal/10 hover:bg-royal/20 
                   text-royal-dark rounded-lg transition-colors duration-200
                   border border-royal/30 hover:border-royal/50"
        aria-label="Next view"
      >
        <span className="hidden sm:inline font-medium">Next</span>
        <svg 
          width="20" 
          height="20" 
          viewBox="0 0 20 20" 
          fill="none" 
          className="flex-shrink-0"
        >
          <path 
            d="M8 5L13 10L8 15" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  );
}

// View Dots Indicator Component
interface ViewDotsProps {
  currentIndex: number;
  totalViews: number;
  onSelect: (index: number) => void;
  viewNames?: string[];
  className?: string;
}

export function ViewDots({
  currentIndex,
  totalViews,
  onSelect,
  viewNames,
  className = '',
}: ViewDotsProps) {
  return (
    <div className={`flex items-center justify-center gap-2 ${className}`}>
      {Array.from({ length: totalViews }).map((_, index) => (
        <button
          key={index}
          onClick={() => onSelect(index)}
          className={`w-3 h-3 rounded-full transition-all duration-200 
                     ${index === currentIndex 
                       ? 'bg-royal scale-125' 
                       : 'bg-gray-300 hover:bg-gray-400'}`}
          aria-label={viewNames?.[index] || `View ${index + 1}`}
          title={viewNames?.[index] || `View ${index + 1}`}
        />
      ))}
    </div>
  );
}

export default ViewCycler;
