'use client';

import { useState } from 'react';
import { beliefSections, closingExhortation, BeliefSection } from '@/data/beliefs';
import { cn } from '@/lib/utils';

function BeliefCard({ section, isExpanded, onToggle }: { 
  section: BeliefSection; 
  isExpanded: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="bg-white border-2 border-sepia-dark/30 rounded-lg shadow-md overflow-hidden transition-all duration-300 hover:shadow-lg">
      <button
        onClick={onToggle}
        className="w-full px-6 py-4 text-left flex items-center justify-between bg-sepia/30 hover:bg-sepia/50 transition-colors"
      >
        <h3 className="text-xl font-serif font-bold text-crimson-dark">
          {section.title}
        </h3>
        <span className={cn(
          "text-crimson transition-transform duration-300",
          isExpanded ? "rotate-180" : ""
        )}>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </span>
      </button>
      
      <div className={cn(
        "transition-all duration-300 overflow-hidden",
        isExpanded ? "max-h-[2000px] opacity-100" : "max-h-0 opacity-0"
      )}>
        <div className="px-6 py-4 space-y-4">
          <p className="text-gray-700 italic border-l-4 border-crimson/30 pl-4">
            {section.description}
          </p>
          
          <div>
            <h4 className="font-semibold text-crimson-dark mb-2">Key Points:</h4>
            <ul className="space-y-2">
              {section.keyPoints.map((point, index) => (
                <li key={index} className="flex items-start gap-2 text-gray-700">
                  <span className="text-crimson mt-1">•</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-semibold text-crimson-dark mb-3">Scripture References:</h4>
            <div className="space-y-3">
              {section.scriptures.map((scripture, index) => (
                <div key={index} className="bg-sepia/20 rounded-lg p-4 border border-sepia-dark/20">
                  <p className="font-serif font-semibold text-royal-dark mb-1">
                    {scripture.reference}
                  </p>
                  <p className="text-gray-700 text-sm italic">
                    &ldquo;{scripture.text}&rdquo;
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function BeliefsPage() {
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set(['blessed-hope']));

  const toggleSection = (id: string) => {
    setExpandedSections(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const expandAll = () => {
    setExpandedSections(new Set(beliefSections.map(s => s.id)));
  };

  const collapseAll = () => {
    setExpandedSections(new Set());
  };

  return (
    <div className="max-w-4xl mx-auto">
      {/* Page Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-crimson-dark mb-4 font-serif">
          What We Believe
        </h1>
        <p className="text-gray-700 max-w-2xl mx-auto">
          Our eschatological beliefs are based on the Word of God. The return of our Lord Jesus Christ 
          is one of the cardinal doctrines of Scripture, referred to as the &ldquo;Blessed Hope&rdquo; in Titus 2:13.
        </p>
        <p className="text-sm text-gray-500 mt-2">
          Based on WBC ABCs of Christian Life Study 18 – The Return of Jesus Christ
        </p>
      </div>

      {/* Expand/Collapse Controls */}
      <div className="flex justify-center gap-4 mb-6">
        <button
          onClick={expandAll}
          className="px-4 py-2 text-sm font-medium text-crimson-dark border border-crimson/30 rounded-lg hover:bg-crimson/10 transition-colors"
        >
          Expand All
        </button>
        <button
          onClick={collapseAll}
          className="px-4 py-2 text-sm font-medium text-crimson-dark border border-crimson/30 rounded-lg hover:bg-crimson/10 transition-colors"
        >
          Collapse All
        </button>
      </div>

      {/* Quick Navigation */}
      <div className="bg-sepia/30 rounded-lg p-4 mb-8 border border-sepia-dark/20">
        <h2 className="font-semibold text-crimson-dark mb-3 text-center">Quick Navigation</h2>
        <div className="flex flex-wrap justify-center gap-2">
          {beliefSections.map((section) => (
            <button
              key={section.id}
              onClick={() => {
                setExpandedSections(prev => {
                  const newSet = new Set(Array.from(prev));
                  newSet.add(section.id);
                  return newSet;
                });
                document.getElementById(section.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="px-3 py-1 text-xs font-medium text-royal-dark bg-white border border-royal/30 rounded-full hover:bg-royal/10 hover:border-royal/50 transition-colors"
            >
              {section.title}
            </button>
          ))}
        </div>
      </div>

      {/* Belief Sections */}
      <div className="space-y-4">
        {beliefSections.map((section) => (
          <div key={section.id} id={section.id}>
            <BeliefCard
              section={section}
              isExpanded={expandedSections.has(section.id)}
              onToggle={() => toggleSection(section.id)}
            />
          </div>
        ))}
      </div>

      {/* Closing Exhortation */}
      <div className="mt-12 bg-crimson/10 rounded-lg p-6 border-2 border-crimson/30">
        <h2 className="text-2xl font-serif font-bold text-crimson-dark mb-4 text-center">
          Our Exhortation
        </h2>
        <div className="text-center">
          <p className="font-serif font-semibold text-royal-dark mb-2">
            {closingExhortation.reference}
          </p>
          <p className="text-gray-700 italic max-w-2xl mx-auto">
            &ldquo;{closingExhortation.text}&rdquo;
          </p>
        </div>
      </div>

      {/* Summary Box */}
      <div className="mt-8 bg-sepia/30 rounded-lg p-6 border border-sepia-dark/20">
        <h2 className="text-xl font-serif font-bold text-crimson-dark mb-4 text-center">
          Summary of Our Position
        </h2>
        <div className="grid md:grid-cols-2 gap-4 text-sm">
          <div className="bg-white rounded-lg p-4 border border-sepia-dark/20">
            <h3 className="font-semibold text-royal-dark mb-2">Rapture Timing</h3>
            <p className="text-gray-700">Pre-Tribulation – Christ will rapture His church before the seven-year tribulation period.</p>
          </div>
          <div className="bg-white rounded-lg p-4 border border-sepia-dark/20">
            <h3 className="font-semibold text-royal-dark mb-2">Millennium View</h3>
            <p className="text-gray-700">Premillennial – Christ will return before establishing a literal 1000-year reign on earth.</p>
          </div>
          <div className="bg-white rounded-lg p-4 border border-sepia-dark/20">
            <h3 className="font-semibold text-royal-dark mb-2">Second Coming</h3>
            <p className="text-gray-700">Two Stages – The Rapture (for His saints) and the Revelation (with His saints).</p>
          </div>
          <div className="bg-white rounded-lg p-4 border border-sepia-dark/20">
            <h3 className="font-semibold text-royal-dark mb-2">Tribulation</h3>
            <p className="text-gray-700">Seven Years – Daniel&apos;s 70th Week, a time of God&apos;s wrath from which believers are exempt.</p>
          </div>
        </div>
      </div>

      {/* Footer Note */}
      <div className="mt-8 text-center text-sm text-gray-500">
        <p>
          This study is introductory in nature. As you grow in your Christian life, 
          you will learn many things from the Bible about your future.
        </p>
      </div>
    </div>
  );
}
