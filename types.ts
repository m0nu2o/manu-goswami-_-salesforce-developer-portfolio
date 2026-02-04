
export enum AppTab {
  OVERVIEW = 'OVERVIEW',
  PROJECTS = 'PROJECTS',
  EXPERIENCE = 'EXPERIENCE',
  AI_ASSISTANT = 'AI_ASSISTANT',
  CONTACT = 'CONTACT'
}

export enum Theme {
  LIGHT = 'light',
  DARK = 'dark',
  MIDNIGHT = 'midnight',
  EMERALD = 'emerald',
  SUNSET = 'sunset'
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

export interface Skill {
  name: string;
  level: number;
  color: string;
}

export interface ProjectData {
  title: string;
  slug: string;
  stack: string[];
  description: string;
  achievements: string[];
  icon: any;
  category: string;
  link: string;
}
