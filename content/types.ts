/* Shapes of the content files. You don't need to edit this file. */

export interface AvailabilityItem { label: string; value: string }

export interface Profile {
  name: string;
  shortName: string;
  headline: string;
  valueLine: string;
  location: string;
  email: string;
  githubUsername: string;
  linkedinUrl: string;
  cvPath: string;
  bookCallUrl?: string;
  availability: AvailabilityItem[];
  openToWorkText: string;
  replyTime: string;
}

export type ProjectArea = "LLM/RAG" | "AI Security" | "ML" | "Data";

export interface Project {
  slug: string;
  title: string;
  area: ProjectArea;
  summary: string;
  problem: string;
  role: string;
  data: string;
  approach: string;
  metric: { name: string; why: string };
  results: { value: string; label: string }[];
  decision: string;
  limitations: string;
  tags: string[];
  repo?: string;
  video?: string;
  featured: boolean;
  date: string; // YYYY-MM
}

export interface NotebookEntry { date: string; text: string; proof?: string }

export interface SkillGroup { group: string; skills: { name: string; evidence: string[] }[] }

export interface EducationItem { title: string; place: string; dates: string; detail?: string }

export interface ExperienceItem { role: string; company: string; companyUrl?: string; dates: string; points: string[] }

export interface Certification { name: string; issuer: string; date: string; verifyUrl?: string }

export interface Achievement { title: string; detail: string }

export interface GlobePin { id: string; label: string; lat: number; lon: number; href: string; description: string }
