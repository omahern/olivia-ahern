import matter from "gray-matter";
// Polyfill Buffer for gray-matter in the browser
import { Buffer } from "buffer";
if (typeof window !== "undefined" && !(window as any).Buffer) {
  (window as any).Buffer = Buffer;
}

export interface Publication {
  slug: string;
  title: string;
  authors: string[];
  venue: string;
  year: number;
  type: string;
  tags: string[];
  links: {
    pdf?: string;
    doi?: string;
    arxiv?: string;
    code?: string;
    bibtex?: string;
  };
  abstract: string;
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  cover?: string;
  tags: string[];
  status: string;
  collaborators?: string[];
  links: { website?: string; github?: string };
  papers?: { label: string; url: string }[];
  body: string;
}

export interface Post {
  slug: string;
  title: string;
  date: string;
  tags: string[];
  excerpt: string;
  body: string;
  readingTime: number;
}

export interface About {
  name: string;
  role: string;
  affiliation: string;
  tagline: string;
  email: string;
  location?: string;
  interests: string[];
  links: Record<string, string>;
  body: string;
}

export interface CVEntry {
  degree?: string;
  title?: string;
  institution?: string;
  venue?: string;
  year: string;
  note?: string;
}

export interface CV {
  pdfUrl: string;
  education: CVEntry[];
  positions: CVEntry[];
  awards: CVEntry[];
  talks: CVEntry[];
  teaching: CVEntry[];
  service: CVEntry[];
}

const parse = (raw: string) => matter(raw);

const slugFromPath = (path: string) =>
  path.split("/").pop()!.replace(/\.md$/, "");

const pubFiles = import.meta.glob("/src/content/publications/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const projFiles = import.meta.glob("/src/content/projects/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const writingFiles = import.meta.glob("/src/content/writing/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const aboutRaw = import.meta.glob("/src/content/about.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

const cvRaw = import.meta.glob("/src/content/cv.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

export const getPublications = (): Publication[] =>
  Object.entries(pubFiles)
    .map(([path, raw]) => {
      const { data, content } = parse(raw);
      return {
        slug: slugFromPath(path),
        title: data.title,
        authors: data.authors || [],
        venue: data.venue,
        year: data.year,
        type: data.type,
        tags: data.tags || [],
        links: data.links || {},
        abstract: content.trim(),
      } as Publication;
    })
    .sort((a, b) => b.year - a.year || a.title.localeCompare(b.title));

export const getProjects = (): Project[] =>
  Object.entries(projFiles).map(([path, raw]) => {
    const { data, content } = parse(raw);
    return {
      slug: slugFromPath(path),
      title: data.title,
      summary: data.summary,
      cover: data.cover,
      tags: data.tags || [],
      status: data.status,
      collaborators: data.collaborators,
      links: data.links || {},
      papers: data.papers || [],
      body: content,
    } as Project;
  });

export const getProject = (slug: string) =>
  getProjects().find((p) => p.slug === slug);

export const getPosts = (): Post[] =>
  Object.entries(writingFiles)
    .map(([path, raw]) => {
      const { data, content } = parse(raw);
      const words = content.split(/\s+/).length;
      return {
        slug: slugFromPath(path),
        title: data.title,
        date: data.date,
        tags: data.tags || [],
        excerpt: data.excerpt || "",
        body: content,
        readingTime: Math.max(1, Math.round(words / 220)),
      } as Post;
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));

export const getPost = (slug: string) =>
  getPosts().find((p) => p.slug === slug);

export const getAbout = (): About => {
  const raw = Object.values(aboutRaw)[0];
  const { data, content } = parse(raw);
  return { ...(data as any), body: content };
};

export const getCV = (): CV => {
  const raw = Object.values(cvRaw)[0];
  const { data } = parse(raw);
  return data as CV;
};
