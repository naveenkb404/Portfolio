export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  accent: "lime" | "cyan";
  shortDescription: string;
  problemSolved: string;
  technologies: string[];
  keyFeatures: string[];
  contribution: string;
  status: string;
  githubUrl?: string;
  liveUrl?: string;
  architectureNote: string;
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  accent: "lime" | "cyan";
  skills: {
    name: string;
    context: string;
    usedInProjects?: string[];
  }[];
}

export interface JourneyMilestone {
  id: string;
  index: string;
  phase: string;
  period: string;
  title: string;
  description: string;
  highlights: string[];
  accent: "lime" | "cyan";
}

export interface Certification {
  id: string;
  index: string;
  title: string;
  issuer: string;
  type: string;
  completionDate?: string;
  verificationUrl?: string;
  documentLabel: string;
  focusArea: string;
  isEditableNote?: string;
}

export interface Achievement {
  id: string;
  index: string;
  category: string;
  title: string;
  description: string;
  scope: string;
  accent: "lime" | "cyan";
}

export interface SocialLink {
  id: "github" | "linkedin" | "email";
  label: string;
  handle: string;
  href?: string;
  isConfigured: boolean;
}
