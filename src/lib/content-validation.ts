import { externalUrl, projectFilters, type ContentFiles } from "./portfolio";

type Check = (value: unknown) => boolean;
type Fields = Record<string, Check>;

const string: Check = value => typeof value === "string";
const number: Check = value => typeof value === "number" && Number.isFinite(value);
const boolean: Check = value => typeof value === "boolean";
const slug: Check = value => typeof value === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
const month: Check = value => typeof value === "string" && /^\d{4}-(0[1-9]|1[0-2])$/.test(value);
const list = (check: Check): Check => value => Array.isArray(value) && value.every(check);
const strings = list(string);
const url: Check = value => typeof value === "string" && Boolean(externalUrl(value));
const distinctSlugs: Check = value => Array.isArray(value) &&
  new Set(value.map(item => item.slug)).size === value.length;

function object(required: Fields, optional: Fields = {}): Check {
  return (value) => {
    if (!value || typeof value !== "object" || Array.isArray(value)) return false;
    const entry = value as Record<string, unknown>;
    return Object.entries(required).every(([key, check]) => check(entry[key])) &&
      Object.entries(optional).every(([key, check]) => entry[key] === undefined || check(entry[key]));
  };
}

const project = object(
  {
    slug, title: string, category: string, shortDescription: string, description: string,
    technologies: strings, order: number, featured: boolean,
    filters: list(value => typeof value === "string" && Object.hasOwn(projectFilters, value)),
  },
  {
    shortTitle: string, type: string, team: string, status: string,
    startDate: month, endDate: month, problem: string, approach: string,
    highlights: strings, contributions: strings, githubUrl: url, demoUrl: url,
    visibility: value => value === "public" || value === "private",
    cover: value => typeof value === "string" && ["research", "machine-learning", "software", "music", "iot"].includes(value),
    image: object({ src: string, alt: string }),
  },
);

const validations: Record<keyof ContentFiles, Check> = {
  "site.json": object(
    { name: string, title: string, headline: string, hero: string, email: string },
    { availability: string, location: string, github: string, linkedin: string, resumePath: string, portraitPath: string },
  ),
  "about.json": object({ headline: string, intro: string, sections: list(object({ content: string }, { title: string })) }),
  "skills.json": object({ categories: list(object({ name: string, skills: list(object({ name: string }, { icon: string })) }, { note: string })) }),
  "experience.json": object({ roles: list(object(
    { title: string, organization: string },
    { department: string, type: string, module: string, startDate: month, endDate: month, responsibilities: strings, technologies: strings },
  )) }),
  "education.json": object({
    qualifications: list(object({ institution: string, period: string, details: strings }, { qualification: string })),
    certifications: list(object({ title: string, issuer: string }, { url })),
    achievements: strings,
    activities: strings,
  }),
  "projects.json": object({ projects: value => list(project)(value) && distinctSlugs(value) }),
  "blog.json": object({ posts: value => list(object({
    slug, title: string, content: string, tags: strings, publishedAt: string, excerpt: string,
  }))(value) && distinctSlugs(value) }),
};

export function isValidContent(file: keyof ContentFiles, value: unknown) {
  return validations[file](value);
}
