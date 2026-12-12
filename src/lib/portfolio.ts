export interface SiteData {
  name: string;
  title: string;
  headline: string;
  hero: string;
  availability?: string;
  email: string;
  github?: string;
  linkedin?: string;
  location?: string;
  resumePath?: string;
  portraitPath?: string;
}

export interface AboutData {
  headline: string;
  intro: string;
  sections: { title?: string; content: string }[];
}

export interface Skill {
  name: string;
  icon?: string;
}

export interface SkillsData {
  categories: { name: string; note?: string; skills: Skill[] }[];
}

interface DatedEntry {
  startDate?: string;
  endDate?: string;
}

export interface ExperienceData {
  roles: (DatedEntry & {
    title: string;
    organization: string;
    department?: string;
    type?: string;
    module?: string;
    responsibilities?: string[];
    technologies?: string[];
  })[];
}

export interface EducationData {
  qualifications: {
    institution: string;
    qualification?: string;
    period: string;
    details: string[];
  }[];
  certifications: { title: string; issuer: string; url?: string }[];
  achievements: string[];
  activities: string[];
}

export const projectFilters = {
  "ai-ml": "AI & Machine Learning",
  software: "Software Engineering",
  research: "Research",
  iot: "IoT",
} as const;

export type ProjectFilter = keyof typeof projectFilters;

export interface PortfolioProject extends DatedEntry {
  slug: string;
  title: string;
  shortTitle?: string;
  category: string;
  filters: ProjectFilter[];
  shortDescription: string;
  description: string;
  problem?: string;
  approach?: string;
  status?: string;
  type?: string;
  team?: string;
  order: number;
  featured: boolean;
  visibility?: "public" | "private";
  technologies: string[];
  highlights?: string[];
  contributions?: string[];
  cover?: "research" | "machine-learning" | "software" | "music" | "iot";
  image?: { src: string; alt: string };
  githubUrl?: string;
  demoUrl?: string;
}

export interface ProjectData {
  projects: PortfolioProject[];
}

export interface BlogPost {
  title: string;
  slug: string;
  content: string;
  tags: string[];
  publishedAt: string;
  excerpt: string;
}

export interface BlogData {
  posts: BlogPost[];
}

export interface ContentFiles {
  "site.json": SiteData;
  "about.json": AboutData;
  "skills.json": SkillsData;
  "experience.json": ExperienceData;
  "education.json": EducationData;
  "projects.json": ProjectData;
  "blog.json": BlogData;
}

const monthAndYear = new Intl.DateTimeFormat("en", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export function formatPeriod({ startDate, endDate }: DatedEntry, ongoing = false) {
  const format = (value?: string) => {
    if (!value || !/^\d{4}-(0[1-9]|1[0-2])$/.test(value)) return undefined;
    return monthAndYear.format(new Date(`${value}-01T00:00:00Z`));
  };
  const end = ongoing ? "Present" : format(endDate);
  return [format(startDate), end].filter(Boolean).join(" – ");
}

export function externalUrl(value?: string, host?: string) {
  if (!value) return undefined;
  try {
    const url = new URL(value);
    if (url.protocol !== "https:" || url.username || url.password) return undefined;
    return !host || url.hostname === host ? url.href : undefined;
  } catch {
    return undefined;
  }
}
