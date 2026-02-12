'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useMemo } from 'react';

interface UseViewCyclerOptions<T extends string> {
  views: readonly T[];
  paramName?: string;
  defaultView?: T;
}

export function useViewCycler<T extends string>({
  views,
  paramName = 'view',
  defaultView,
}: UseViewCyclerOptions<T>) {
  const router = useRouter();
  const searchParams = useSearchParams();
  
  const currentView = useMemo(() => {
    const param = searchParams.get(paramName);
    if (param && views.includes(param as T)) {
      return param as T;
    }
    return defaultView ?? views[0];
  }, [searchParams, paramName, views, defaultView]);
  
  const currentIndex = views.indexOf(currentView);
  
  const setView = useCallback((view: T) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set(paramName, view);
    router.push(`?${params.toString()}`, { scroll: false });
  }, [router, searchParams, paramName]);
  
  const nextView = useCallback(() => {
    const nextIndex = (currentIndex + 1) % views.length;
    setView(views[nextIndex]);
  }, [currentIndex, views, setView]);
  
  const prevView = useCallback(() => {
    const prevIndex = (currentIndex - 1 + views.length) % views.length;
    setView(views[prevIndex]);
  }, [currentIndex, views, setView]);
  
  return {
    currentView,
    currentIndex,
    setView,
    nextView,
    prevView,
    totalViews: views.length,
  };
}
