# Eschatology Visualization App - Architecture Document

## Overview

An interactive React web application for visualizing Christian End Times theology, featuring three main categories of eschatological views with SVG-based timeline diagrams and educational content.

---

## 1. Project Structure

```
eschatology-app/
├── public/
│   ├── favicon.ico
│   └── og-image.png                    # Social sharing image
├── src/
│   ├── app/                            # Next.js App Router
│   │   ├── layout.tsx                  # Root layout with providers
│   │   ├── page.tsx                    # Home/landing page
│   │   ├── globals.css                 # Global styles & Tailwind
│   │   ├── prophecy/
│   │   │   └── page.tsx                # Prophecy interpretation views
│   │   ├── millennium/
│   │   │   └── page.tsx                # Millennial kingdom views
│   │   ├── rapture/
│   │   │   └── page.tsx                # Second coming/rapture views
│   │   └── terminology/
│   │       └── page.tsx                # Glossary of terms
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Header.tsx              # Navigation header
│   │   │   ├── Footer.tsx              # Site footer
│   │   │   ├── Navigation.tsx          # Main navigation
│   │   │   └── PageWrapper.tsx         # Common page wrapper with background
│   │   ├── ui/
│   │   │   ├── Button.tsx              # Reusable button component
│   │   │   ├── Card.tsx                # Content card component
│   │   │   ├── ViewSelector.tsx        # View cycling controls
│   │   │   ├── ProConList.tsx          # Pros/Cons display component
│   │   │   └── DoctrineCard.tsx        # Doctrinal point card
│   │   ├── diagrams/
│   │   │   ├── Timeline.tsx            # Base timeline SVG component
│   │   │   ├── TimelineSegment.tsx     # Individual timeline segment
│   │   │   ├── TimelineMarker.tsx      # Event markers on timeline
│   │   │   ├── TimelineArrow.tsx       # Directional arrows
│   │   │   ├── RaptureIndicator.tsx    # Rapture event visualization
│   │   │   └── CrossMarker.tsx         # Cross symbol for timeline start
│   │   ├── views/
│   │   │   ├── prophecy/
│   │   │   │   ├── IdealistView.tsx
│   │   │   │   ├── FuturistView.tsx
│   │   │   │   ├── PreteristView.tsx
│   │   │   │   └── HistoricistView.tsx
│   │   │   ├── millennium/
│   │   │   │   ├── HistoricPremillennialism.tsx
│   │   │   │   ├── DispensationalPremillennialism.tsx
│   │   │   │   ├── Amillennialism.tsx
│   │   │   │   └── Postmillennialism.tsx
│   │   │   └── rapture/
│   │   │       ├── PreTribulation.tsx
│   │   │       ├── MidTribulation.tsx
│   │   │       ├── PostTribulation.tsx
│   │   │       └── PreWrath.tsx
│   │   └── icons/
│   │       ├── GlassesIcon.tsx         # Idealist icon
│   │       ├── ClockIcon.tsx           # Futurist icon
│   │       ├── TempleIcon.tsx          # Preterist icon
│   │       ├── PillarIcon.tsx          # Historicist icon
│   │       └── index.ts                # Icon exports
│   ├── data/
│   │   ├── prophecyViews.ts            # Prophecy interpretation data
│   │   ├── millenniumViews.ts          # Millennial kingdom data
│   │   ├── raptureViews.ts             # Rapture timing data
│   │   ├── terminology.ts              # Glossary definitions
│   │   └── colors.ts                   # Design system colors
│   ├── hooks/
│   │   ├── useViewCycler.ts            # View cycling logic
│   │   ├── useKeyboardNavigation.ts    # Keyboard shortcuts
│   │   └── useLocalStorage.ts          # Persist user preferences
│   ├── types/
│   │   ├── index.ts                    # Main type exports
│   │   ├── views.ts                    # View-related types
│   │   ├── timeline.ts                 # Timeline component types
│   │   └── doctrine.ts                 # Doctrinal content types
│   ├── lib/
│   │   ├── utils.ts                    # Utility functions
│   │   └── cn.ts                       # Tailwind class merger
│   └── styles/
│       └── timeline.css                # Timeline-specific styles
├── .env.local                          # Environment variables
├── next.config.js                      # Next.js configuration
├── tailwind.config.ts                  # Tailwind configuration
├── tsconfig.json                       # TypeScript configuration
├── vercel.json                         # Vercel deployment config
├── package.json
└── README.md
```

---

## 2. Component Hierarchy

```mermaid
graph TD
    A[RootLayout] --> B[Header]
    A --> C[PageWrapper]
    A --> D[Footer]
    
    C --> E[HomePage]
    C --> F[ProphecyPage]
    C --> G[MillenniumPage]
    C --> H[RapturePage]
    C --> I[TerminologyPage]
    
    F --> J[ViewSelector]
    F --> K[ProphecyViewCard]
    K --> L[ViewIcon]
    K --> M[GistSection]
    K --> N[ProConList]
    
    G --> J
    G --> O[MillenniumViewCard]
    O --> P[Timeline]
    O --> Q[DoctrineCards]
    
    P --> R[CrossMarker]
    P --> S[TimelineSegment]
    P --> T[TimelineMarker]
    P --> U[TimelineArrow]
    P --> V[RaptureIndicator]
    
    Q --> W[DoctrineCard]
    
    H --> J
    H --> X[RaptureViewCard]
    X --> P
    X --> Q
```

### Component Descriptions

| Component | Purpose |
|-----------|---------|
| `RootLayout` | App shell with providers, fonts, and global styles |
| `PageWrapper` | Sepia background with biblical artwork overlay |
| `ViewSelector` | Horizontal tabs/buttons to cycle through views |
| `Timeline` | SVG container for timeline visualizations |
| `TimelineSegment` | Colored bar representing a time period |
| `TimelineMarker` | Labels and event indicators on timeline |
| `ProConList` | Two-column layout for pros and cons |
| `DoctrineCard` | Card displaying doctrinal point explanation |

---

## 3. Data Models

### TypeScript Interfaces

```typescript
// types/views.ts

export type ViewCategory = 'prophecy' | 'millennium' | 'rapture';

export type ProphecyViewId = 'idealist' | 'futurist' | 'preterist' | 'historicist';
export type MillenniumViewId = 'historic-premil' | 'dispensational-premil' | 'amil' | 'postmil';
export type RaptureViewId = 'pre-trib' | 'mid-trib' | 'post-trib' | 'pre-wrath';

export interface ViewBase {
  id: string;
  name: string;
  shortName: string;
  description: string;
  icon?: string;
}

export interface ProphecyView extends ViewBase {
  id: ProphecyViewId;
  gist: string;
  pros: string[];
  cons: string[];
}

export interface DoctrinalPoint {
  topic: 'secondComing' | 'millennium' | 'resurrection' | 'tribulation';
  title: string;
  description: string;
}

export interface MillenniumView extends ViewBase {
  id: MillenniumViewId;
  timeline: TimelineConfig;
  doctrinalPoints: DoctrinalPoint[];
  societyTrend?: 'improving' | 'declining' | 'neutral';
}

export interface RaptureView extends ViewBase {
  id: RaptureViewId;
  timeline: TimelineConfig;
  doctrinalPoints: DoctrinalPoint[];
  rapturePosition: 'before' | 'middle' | 'after' | 'pre-wrath';
}
```

```typescript
// types/timeline.ts

export type TimelinePeriod = 
  | 'churchAge' 
  | 'tribulation' 
  | 'millennium' 
  | 'eternity';

export type TimelineEventType = 
  | 'cross' 
  | 'rapture' 
  | 'secondComing' 
  | 'judgment' 
  | 'resurrection';

export interface TimelineSegmentConfig {
  id: TimelinePeriod;
  label: string;
  color: string;
  startPercent: number;
  endPercent: number;
  overlapping?: boolean;
}

export interface TimelineEventConfig {
  id: string;
  type: TimelineEventType;
  label: string;
  position: number;        // Percentage along timeline
  color: string;
  showArrow?: boolean;
  arrowDirection?: 'up' | 'down';
}

export interface TimelineConfig {
  segments: TimelineSegmentConfig[];
  events: TimelineEventConfig[];
  societyArrow?: {
    label: string;
    color: string;
    direction: 'improving' | 'declining';
  };
}
```

```typescript
// types/doctrine.ts

export interface Term {
  id: string;
  term: string;
  definition: string;
  icon?: string;
  relatedTerms?: string[];
}

export interface Terminology {
  eschatology: Term;
  secondComing: Term;
  churchAge: Term;
  millennium: Term;
  rapture: Term;
  tribulation: Term;
  preTribulation: Term;
  postTribulation: Term;
}
```

### Sample Data Structure

```typescript
// data/millenniumViews.ts

import { MillenniumView } from '@/types/views';
import { colors } from './colors';

export const millenniumViews: MillenniumView[] = [
  {
    id: 'historic-premil',
    name: 'Historic Premillennialism',
    shortName: 'Historic Premil',
    description: 'Christ returns before a literal thousand-year reign on earth.',
    societyTrend: 'declining',
    timeline: {
      segments: [
        {
          id: 'churchAge',
          label: 'THE CHURCH AGE',
          color: colors.blue,
          startPercent: 0,
          endPercent: 45,
        },
        {
          id: 'tribulation',
          label: 'TRIBULATION',
          color: colors.teal,
          startPercent: 45,
          endPercent: 60,
        },
        {
          id: 'millennium',
          label: 'MILLENNIUM',
          color: colors.blue,
          startPercent: 60,
          endPercent: 85,
        },
        {
          id: 'eternity',
          label: 'ETERNITY',
          color: colors.darkBlue,
          startPercent: 85,
          endPercent: 100,
        },
      ],
      events: [
        {
          id: 'cross',
          type: 'cross',
          label: '',
          position: 0,
          color: colors.darkRed,
        },
        {
          id: 'secondComing',
          type: 'secondComing',
          label: '2nd COMING',
          position: 60,
          color: colors.coral,
          showArrow: true,
          arrowDirection: 'down',
        },
        {
          id: 'judgment',
          type: 'judgment',
          label: 'JUDGEMENT',
          position: 65,
          color: colors.coral,
        },
      ],
      societyArrow: {
        label: 'SOCIETY GROWS PROGRESSIVELY MORE EVIL',
        color: colors.olive,
        direction: 'declining',
      },
    },
    doctrinalPoints: [
      {
        topic: 'secondComing',
        title: 'SECOND COMING',
        description: 'The rapture and second coming are simultaneous.',
      },
      {
        topic: 'millennium',
        title: 'MILLENNIUM',
        description: 'Present and Future - Christ rules now and in the future on earth and not necessarily for a literal 1000 years.',
      },
      {
        topic: 'resurrection',
        title: 'RESURRECTION',
        description: 'Believers are resurrected at the beginning of the millennium, unbelievers at the end of it.',
      },
      {
        topic: 'tribulation',
        title: 'TRIBULATION',
        description: 'The Church goes through the tribulation, which purifies the Church (post-trib).',
      },
    ],
  },
  // ... other millennium views
];
```

---

## 4. State Management

### Strategy: React Context + URL State

For this application, we'll use a lightweight state management approach combining:

1. **URL State** - Current view selection stored in URL for shareability
2. **React Context** - Theme and user preferences
3. **Local Storage** - Persist user preferences across sessions

```mermaid
graph LR
    A[URL Params] -->|view selection| B[ViewContext]
    C[LocalStorage] -->|preferences| D[PreferencesContext]
    B --> E[Components]
    D --> E
```

### Implementation

```typescript
// hooks/useViewCycler.ts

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
```

```typescript
// hooks/useKeyboardNavigation.ts

import { useEffect } from 'react';

interface UseKeyboardNavigationOptions {
  onNext: () => void;
  onPrev: () => void;
  enabled?: boolean;
}

export function useKeyboardNavigation({
  onNext,
  onPrev,
  enabled = true,
}: UseKeyboardNavigationOptions) {
  useEffect(() => {
    if (!enabled) return;
    
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        onNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        onPrev();
      }
    };
    
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onNext, onPrev, enabled]);
}
```

---

## 5. Routing Strategy

### URL Structure

| Route | Description | Query Params |
|-------|-------------|--------------|
| `/` | Landing page with overview | - |
| `/prophecy` | Prophecy interpretation views | `?view=idealist\|futurist\|preterist\|historicist` |
| `/millennium` | Millennial kingdom views | `?view=historic-premil\|dispensational-premil\|amil\|postmil` |
| `/rapture` | Second coming/rapture views | `?view=pre-trib\|mid-trib\|post-trib\|pre-wrath` |
| `/terminology` | Glossary of terms | - |

### Navigation Flow

```mermaid
graph TD
    A[Home /] --> B[Prophecy /prophecy]
    A --> C[Millennium /millennium]
    A --> D[Rapture /rapture]
    A --> E[Terminology /terminology]
    
    B --> B1[?view=idealist]
    B --> B2[?view=futurist]
    B --> B3[?view=preterist]
    B --> B4[?view=historicist]
    
    C --> C1[?view=historic-premil]
    C --> C2[?view=dispensational-premil]
    C --> C3[?view=amil]
    C --> C4[?view=postmil]
    
    D --> D1[?view=pre-trib]
    D --> D2[?view=mid-trib]
    D --> D3[?view=post-trib]
    D --> D4[?view=pre-wrath]
```

### Deep Linking Support

All view states are encoded in the URL, enabling:
- Direct linking to specific views
- Browser back/forward navigation
- Shareable URLs for specific theological positions

---

## 6. SVG Component Strategy

### Timeline Architecture

The timeline diagrams are built from composable SVG primitives:

```mermaid
graph TD
    A[Timeline Container] --> B[Background Layer]
    A --> C[Segments Layer]
    A --> D[Events Layer]
    A --> E[Labels Layer]
    A --> F[Arrows Layer]
    
    C --> C1[TimelineSegment]
    C --> C2[TimelineSegment]
    C --> C3[TimelineSegment]
    
    D --> D1[CrossMarker]
    D --> D2[RaptureIndicator]
    D --> D3[TimelineMarker]
    
    F --> F1[SocietyArrow]
    F --> F2[EventArrow]
```

### Base Timeline Component

```typescript
// components/diagrams/Timeline.tsx

import React from 'react';
import { TimelineConfig } from '@/types/timeline';
import { TimelineSegment } from './TimelineSegment';
import { TimelineMarker } from './TimelineMarker';
import { CrossMarker } from './CrossMarker';
import { RaptureIndicator } from './RaptureIndicator';
import { SocietyArrow } from './SocietyArrow';

interface TimelineProps {
  config: TimelineConfig;
  width?: number;
  height?: number;
  className?: string;
}

export function Timeline({
  config,
  width = 800,
  height = 300,
  className,
}: TimelineProps) {
  const padding = { top: 80, right: 40, bottom: 100, left: 60 };
  const timelineY = height / 2;
  const timelineWidth = width - padding.left - padding.right;
  
  const getX = (percent: number) => 
    padding.left + (percent / 100) * timelineWidth;
  
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={className}
      role="img"
      aria-label="Eschatological timeline diagram"
    >
      {/* Society trend arrow */}
      {config.societyArrow && (
        <SocietyArrow
          config={config.societyArrow}
          startX={getX(0)}
          endX={getX(60)}
          y={timelineY - 40}
        />
      )}
      
      {/* Main timeline segments */}
      <g className="timeline-segments">
        {config.segments.map((segment) => (
          <TimelineSegment
            key={segment.id}
            config={segment}
            startX={getX(segment.startPercent)}
            endX={getX(segment.endPercent)}
            y={timelineY}
            height={12}
          />
        ))}
      </g>
      
      {/* Timeline arrow head */}
      <polygon
        points={`${width - padding.right},${timelineY} ${width - padding.right - 15},${timelineY - 8} ${width - padding.right - 15},${timelineY + 8}`}
        fill="#00008B"
      />
      
      {/* Events and markers */}
      <g className="timeline-events">
        {config.events.map((event) => {
          if (event.type === 'cross') {
            return (
              <CrossMarker
                key={event.id}
                x={getX(event.position)}
                y={timelineY}
              />
            );
          }
          if (event.type === 'rapture') {
            return (
              <RaptureIndicator
                key={event.id}
                x={getX(event.position)}
                y={timelineY}
                label={event.label}
              />
            );
          }
          return (
            <TimelineMarker
              key={event.id}
              config={event}
              x={getX(event.position)}
              y={timelineY}
            />
          );
        })}
      </g>
      
      {/* Segment labels */}
      <g className="timeline-labels">
        {config.segments.map((segment) => (
          <text
            key={`label-${segment.id}`}
            x={getX((segment.startPercent + segment.endPercent) / 2)}
            y={timelineY + 40}
            textAnchor="middle"
            className="fill-current text-sm font-semibold"
            style={{ fill: segment.color }}
          >
            <tspan className="border border-current px-2 py-1">
              {segment.label}
            </tspan>
          </text>
        ))}
      </g>
    </svg>
  );
}
```

### Reusable SVG Primitives

```typescript
// components/diagrams/TimelineSegment.tsx

interface TimelineSegmentProps {
  config: TimelineSegmentConfig;
  startX: number;
  endX: number;
  y: number;
  height: number;
}

export function TimelineSegment({
  config,
  startX,
  endX,
  y,
  height,
}: TimelineSegmentProps) {
  return (
    <rect
      x={startX}
      y={y - height / 2}
      width={endX - startX}
      height={height}
      fill={config.color}
      rx={2}
      className="transition-all duration-300"
    />
  );
}
```

```typescript
// components/diagrams/CrossMarker.tsx

interface CrossMarkerProps {
  x: number;
  y: number;
  size?: number;
}

export function CrossMarker({ x, y, size = 30 }: CrossMarkerProps) {
  return (
    <g transform={`translate(${x - size / 2}, ${y - size})`}>
      {/* Vertical beam */}
      <rect
        x={size / 2 - 2}
        y={0}
        width={4}
        height={size}
        fill="#8B0000"
      />
      {/* Horizontal beam */}
      <rect
        x={size / 4}
        y={size / 4}
        width={size / 2}
        height={4}
        fill="#8B0000"
      />
    </g>
  );
}
```

```typescript
// components/diagrams/RaptureIndicator.tsx

interface RaptureIndicatorProps {
  x: number;
  y: number;
  label: string;
}

export function RaptureIndicator({ x, y, label }: RaptureIndicatorProps) {
  return (
    <g>
      {/* Label box */}
      <rect
        x={x - 40}
        y={y - 80}
        width={80}
        height={24}
        fill="white"
        stroke="black"
        strokeWidth={1}
      />
      <text
        x={x}
        y={y - 63}
        textAnchor="middle"
        className="text-sm font-bold"
      >
        {label}
      </text>
      
      {/* Dashed lines showing rapture movement */}
      <path
        d={`M ${x} ${y - 56} L ${x} ${y - 20} L ${x + 30} ${y + 20}`}
        fill="none"
        stroke="black"
        strokeWidth={2}
        strokeDasharray="5,5"
      />
      
      {/* Arrow head */}
      <polygon
        points={`${x + 30},${y + 20} ${x + 25},${y + 10} ${x + 35},${y + 15}`}
        fill="black"
      />
    </g>
  );
}
```

### View-Specific Icons

```typescript
// components/icons/GlassesIcon.tsx

export function GlassesIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 60 30"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
    >
      {/* Left lens */}
      <circle cx={15} cy={15} r={12} />
      {/* Right lens */}
      <circle cx={45} cy={15} r={12} />
      {/* Bridge */}
      <path d="M 27 15 Q 30 10 33 15" />
      {/* Left arm */}
      <line x1={3} y1={15} x2={0} y2={12} />
      {/* Right arm */}
      <line x1={57} y1={15} x2={60} y2={12} />
    </svg>
  );
}
```

---

## 7. Deployment Configuration

### Vercel Configuration

```json
// vercel.json
{
  "framework": "nextjs",
  "buildCommand": "npm run build",
  "outputDirectory": ".next",
  "regions": ["sin1"],
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "X-XSS-Protection",
          "value": "1; mode=block"
        }
      ]
    }
  ],
  "rewrites": [
    {
      "source": "/sitemap.xml",
      "destination": "/api/sitemap"
    }
  ]
}
```

### Next.js Configuration

```javascript
// next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  swcMinify: true,
  images: {
    formats: ['image/avif', 'image/webp'],
  },
  experimental: {
    optimizeCss: true,
  },
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Cache-Control',
            value: 'public, max-age=31536000, immutable',
          },
        ],
      },
    ];
  },
};

module.exports = nextConfig;
```

### Environment Variables

```bash
# .env.local
NEXT_PUBLIC_SITE_URL=https://eschatology-app.vercel.app
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

### Package.json Scripts

```json
{
  "name": "eschatology-app",
  "version": "1.0.0",
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "type-check": "tsc --noEmit",
    "format": "prettier --write .",
    "test": "vitest",
    "test:coverage": "vitest --coverage"
  },
  "dependencies": {
    "next": "^14.0.0",
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "clsx": "^2.0.0",
    "tailwind-merge": "^2.0.0"
  },
  "devDependencies": {
    "@types/node": "^20.0.0",
    "@types/react": "^18.2.0",
    "@types/react-dom": "^18.2.0",
    "autoprefixer": "^10.4.0",
    "postcss": "^8.4.0",
    "tailwindcss": "^3.4.0",
    "typescript": "^5.3.0",
    "vitest": "^1.0.0",
    "prettier": "^3.0.0",
    "eslint": "^8.0.0",
    "eslint-config-next": "^14.0.0"
  }
}
```

---

## 8. Design System Implementation

### Tailwind Configuration

```typescript
// tailwind.config.ts
import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Primary palette from reference designs
        olive: {
          DEFAULT: '#556B2F',
          light: '#6B8E23',
          dark: '#3D4F22',
        },
        forest: {
          DEFAULT: '#228B22',
          light: '#32CD32',
          dark: '#006400',
        },
        crimson: {
          DEFAULT: '#8B0000',
          light: '#B22222',
          dark: '#660000',
        },
        royal: {
          DEFAULT: '#4169E1',
          light: '#6495ED',
          dark: '#00008B',
        },
        teal: {
          DEFAULT: '#00BCD4',
          light: '#00CED1',
          dark: '#008B8B',
        },
        coral: {
          DEFAULT: '#E57373',
          light: '#EF9A9A',
          dark: '#C62828',
        },
        purple: {
          DEFAULT: '#6B3FA0',
          light: '#9575CD',
          dark: '#4A148C',
        },
        sepia: {
          DEFAULT: '#D4B896',
          light: '#E8D4B8',
          dark: '#C4A882',
        },
      },
      fontFamily: {
        serif: ['Georgia', 'Times New Roman', 'serif'],
        sans: ['Arial', 'Helvetica', 'sans-serif'],
      },
      backgroundImage: {
        'parchment': "url('/images/parchment-texture.png')",
        'biblical-art': "url('/images/biblical-artwork.png')",
      },
    },
  },
  plugins: [],
};

export default config;
```

### Color Constants

```typescript
// data/colors.ts

export const colors = {
  // Greens - used for PROs and positive elements
  olive: '#556B2F',
  oliveLight: '#6B8E23',
  forest: '#228B22',
  
  // Reds - used for CONs and negative elements
  darkRed: '#8B0000',
  brightRed: '#B22222',
  coral: '#E57373',
  
  // Blues - used for timeline segments
  blue: '#4169E1',
  darkBlue: '#00008B',
  
  // Teals - used for timeline segments
  teal: '#00BCD4',
  cyan: '#00CED1',
  
  // Purple - accent color
  purple: '#6B3FA0',
  
  // Background
  sepia: '#D4B896',
  sepiaLight: '#E8D4B8',
  
  // Text
  textDark: '#1a1a1a',
  textMuted: '#666666',
} as const;

export type ColorKey = keyof typeof colors;
```

---

## 9. Accessibility Considerations

### ARIA Labels and Roles

```typescript
// Example accessible timeline component
<svg
  role="img"
  aria-label="Timeline showing Historic Premillennialism view of end times"
  aria-describedby="timeline-description"
>
  <title>Historic Premillennialism Timeline</title>
  <desc id="timeline-description">
    A horizontal timeline showing the Church Age, followed by Tribulation,
    then the Millennium, and finally Eternity. The Second Coming occurs
    at the transition from Tribulation to Millennium.
  </desc>
  {/* SVG content */}
</svg>
```

### Keyboard Navigation

- Arrow keys cycle through views
- Tab navigation for interactive elements
- Focus indicators on all interactive components
- Skip links for main content

### Screen Reader Support

- Descriptive alt text for all diagrams
- ARIA live regions for view changes
- Semantic HTML structure
- Proper heading hierarchy

---

## 10. Performance Optimization

### Code Splitting Strategy

```typescript
// Dynamic imports for view components
const HistoricPremillennialism = dynamic(
  () => import('@/components/views/millennium/HistoricPremillennialism'),
  { loading: () => <ViewSkeleton /> }
);
```

### Image Optimization

- SVG diagrams rendered inline (no external requests)
- Background images optimized and lazy-loaded
- Next.js Image component for any raster images

### Bundle Size Targets

| Metric | Target |
|--------|--------|
| First Load JS | < 100KB |
| Largest Contentful Paint | < 2.5s |
| Time to Interactive | < 3.5s |
| Cumulative Layout Shift | < 0.1 |

---

## 11. Testing Strategy

### Unit Tests

```typescript
// __tests__/components/Timeline.test.tsx
import { render, screen } from '@testing-library/react';
import { Timeline } from '@/components/diagrams/Timeline';
import { millenniumViews } from '@/data/millenniumViews';

describe('Timeline', () => {
  it('renders all segments', () => {
    const config = millenniumViews[0].timeline;
    render(<Timeline config={config} />);
    
    config.segments.forEach((segment) => {
      expect(screen.getByText(segment.label)).toBeInTheDocument();
    });
  });
  
  it('has accessible description', () => {
    const config = millenniumViews[0].timeline;
    render(<Timeline config={config} />);
    
    expect(screen.getByRole('img')).toHaveAttribute('aria-label');
  });
});
```

### Integration Tests

```typescript
// __tests__/pages/millennium.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import MillenniumPage from '@/app/millennium/page';

describe('Millennium Page', () => {
  it('cycles through views with arrow keys', () => {
    render(<MillenniumPage />);
    
    expect(screen.getByText('Historic Premillennialism')).toBeInTheDocument();
    
    fireEvent.keyDown(window, { key: 'ArrowRight' });
    
    expect(screen.getByText('Dispensational Premillennialism')).toBeInTheDocument();
  });
});
```

---

## 12. Content Data Reference

### Prophecy Interpretation Views

| View | Icon | Gist |
|------|------|------|
| Idealist | Glasses | Timeless spiritual truths depicted symbolically in the visions |
| Futurist | Clock | Everything after chapter 3 or 18 to be fulfilled in the future |
| Preterist | Temple | Everything was fulfilled before AD 70, shortly after the writing of Revelation |
| Historicist | Pillar | God revealed the entire church age in advance through the symbolic visions |

### Millennial Kingdom Views

| View | Society Trend | Key Distinction |
|------|---------------|-----------------|
| Historic Premillennialism | Declining | Rapture and second coming are simultaneous |
| Dispensational Premillennialism | Declining | Two phases: rapture of church, then rule on earth 7 years later |
| Amillennialism | Neutral | No literal millennium; Kingdom present in Church age |
| Postmillennialism | Improving | Christ returns after the millennium |

---

## 13. Future Enhancements

### Phase 2 Features

1. **Comparison Mode** - Side-by-side view comparison
2. **Animation** - Animated timeline transitions
3. **Print Styles** - Optimized print layouts
4. **PDF Export** - Download views as PDF
5. **Localization** - Multi-language support

### Phase 3 Features

1. **Quiz Mode** - Test knowledge of views
2. **Scripture References** - Link to Bible passages
3. **Historical Context** - Timeline of theological development
4. **Community Features** - Comments and discussions

---

## Summary

This architecture provides a solid foundation for building an interactive, accessible, and performant Eschatology visualization application. Key design decisions include:

1. **Next.js App Router** for modern React patterns and Vercel optimization
2. **URL-based state** for shareable view selections
3. **Composable SVG components** for flexible timeline diagrams
4. **TypeScript throughout** for type safety and developer experience
5. **Tailwind CSS** for consistent styling with the established design system
6. **Accessibility-first** approach for inclusive user experience

The modular component structure allows for easy extension and maintenance, while the data-driven approach to timeline rendering enables quick addition of new theological views or modifications to existing ones.
