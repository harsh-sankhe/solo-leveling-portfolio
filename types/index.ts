export interface Project {
  slug: string;
  name: string;
  tagline: string;
  period: string;
  stack: string[];
  points: string[];
  href: string;
}

export interface SkillCategory {
  label: string;
  path: string;
  items: string[];
}

export interface Achievement {
  value: string;
  label: string;
}

export interface LeadershipRole {
  org: string;
  role: string;
  points: string[];
}

export interface NavLink {
  label: string;
  href: string;
}
