export type ProjectCategory =
  | "Full Stack & ERP"
  | "AI & Tools"
  | "E-Commerce"
  | "Automation & Integrations";

export type ProjectStatus = "Completed" | "In Progress";

export interface Project {
  slug: string;
  title: string;
  subtitle?: string;
  category: ProjectCategory;
  status: ProjectStatus;
  featured: boolean;
  summary: string;
  description: string;
  highlights: string[];
  techStack: string[];
  image?: string;
  liveUrl?: string;
  githubUrl?: string;
  year?: string;
  role?: string;
  archived?: boolean;
}

export interface SkillGroup {
  id: string;
  label: string;
  description: string;
  items: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  current: boolean;
  summary: string;
  highlights: string[];
  technologies: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  score: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  year?: string;
  credentialUrl?: string;
}

export interface ProfileInfo {
  fullName: string;
  shortName: string;
  initials: string;
  role: string;
  tagline: string;
  summary: string;
  email: string;
  phone: string;
  location: string;
  website: string;
  github: string;
  linkedin: string;
  linkedinCertifications: string;
  resumeUrl: string;
  availableForWork: boolean;
  stats: {
    label: string;
    value: string;
  }[];
  hobbies: string[];
}
