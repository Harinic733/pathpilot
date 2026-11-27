export interface StudentProfile {
  education: string;
  interests: string[];
  skills: string[];
  workStyle: string;
}

export interface RadarSkillPoint {
  skill: string;
  current: number;   // 0 - 100
  required: number;  // 0 - 100
}

export interface MissingSkill {
  id: string;
  name: string;
  priority: 'High' | 'Medium' | 'Low';
  category: string;
  reason: string;
}

export interface ResourceLink {
  title: string;
  url: string;
  type: 'Course' | 'Docs' | 'Tutorial' | 'Interactive' | 'Guide';
  platform: string;
}

export interface WeeklyMilestone {
  weekNumber: number;
  title: string;
  description: string;
  tasks: Array<{
    id: string;
    text: string;
  }>;
  resources: ResourceLink[];
}

export interface RoadmapPhase {
  phaseNumber: number;
  phaseName: string;
  weekRange: string;
  focus: string;
  miniProject: {
    title: string;
    description: string;
    deliverable: string;
  };
  weeks: WeeklyMilestone[];
}

export interface CareerMatch {
  id: string;
  title: string;
  matchPercentage: number;
  fitRationale: string;
  summary: string;
  salaryRange: string;
  jobGrowth: string;
  keyStrengths: string[];
  radarSkills: RadarSkillPoint[];
  missingSkills: MissingSkill[];
  roadmap: RoadmapPhase[];
}

export interface RecommendationResponse {
  success: boolean;
  careers: CareerMatch[];
  source: 'gemini' | 'fallback';
  message?: string;
}
