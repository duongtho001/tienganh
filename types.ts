
export interface AppInfo {
  id: string;
  title: string;
  language_ui: string;
  language_content: string;
}

export interface Activity {
  type: string;
  media?: string;
  items?: string;
  steps?: string[];
  prompt?: string;
  threshold?: number;
  clips?: ListeningClip[];
  pairs?: string[][];
  turns?: number;
  script?: string[];
}

export interface ListeningClip {
  id: string;
  duration: number;
  q: string;
  options: string[];
  answer: number;
}

export interface Assessment {
  quiz_min_score: number;
  speaking_min_score?: number;
  completion_rules?: string[];
}

export interface Reward {
  badge: string;
  xp: number;
}

export interface Unit {
  id: string;
  title: string;
  goals: string[];
  vocabulary: string[];
  phonics: string[];
  sentence_patterns: string[];
  activities: Activity[];
  assessment: Assessment;
  rewards?: Reward[];
}

export interface Curriculum {
  app: AppInfo;
  grade: string;
  units: Unit[];
}
