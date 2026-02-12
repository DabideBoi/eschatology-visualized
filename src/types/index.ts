// View Category Types
export type ViewCategory = 'prophecy' | 'millennium' | 'rapture';

export type ProphecyViewId = 'idealist' | 'futurist' | 'preterist' | 'historicist';
export type MillenniumViewId = 'historic-premil' | 'dispensational-premil' | 'amil' | 'postmil';
export type RaptureViewId = 'pre-trib' | 'mid-trib' | 'post-trib' | 'pre-wrath';

// Base View Interface
export interface ViewBase {
  id: string;
  name: string;
  shortName: string;
  description: string;
  icon?: string;
}

// Prophecy View Interface
export interface ProphecyView extends ViewBase {
  id: ProphecyViewId;
  gist: string;
  pros: string[];
  cons: string[];
}

// Timeline Types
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
  position: number;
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

// Doctrinal Point Interface
export type DoctrinalTopic = 'secondComing' | 'millennium' | 'resurrection' | 'tribulation';

export interface DoctrinalPoint {
  topic: DoctrinalTopic;
  title: string;
  description: string;
}

// Millennium View Interface
export interface MillenniumView extends ViewBase {
  id: MillenniumViewId;
  timeline: TimelineConfig;
  doctrinalPoints: DoctrinalPoint[];
  societyTrend?: 'improving' | 'declining' | 'neutral';
}

// Rapture View Interface
export interface RaptureView extends ViewBase {
  id: RaptureViewId;
  timeline: TimelineConfig;
  doctrinalPoints: DoctrinalPoint[];
  rapturePosition: 'before' | 'middle' | 'after' | 'pre-wrath';
}

// Terminology Types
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
