import { parseFrontmatter } from "./frontmatter";

/** Prefix root-relative public/ files with the deploy base (e.g. /olivia-ahern/). */
export const publicUrl = (path?: string) =>
  path && path.startsWith("/") && !path.startsWith("//") ? `${import.meta.env.BASE_URL}${path.slice(1)}` : path;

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
    pdfLabel?: string;
    preprint?: string;
    doi?: string;
    arxiv?: string;
    code?: string;
    data?: string;
    bibtex?: string;
  };
  abstract: string;
}

export interface Project {
  slug: string;
  title: string;
  summary: string;
  cover?: string;
  video?: string;
  image?: string;
  order?: number;
  tags: string[];
  status: string;
  collaborators?: string[];
  links: { website?: string; github?: string; data?: string };
  papers?: { label: string; url: string }[];
  body: string;
}
export interface About {
  name: string;
  publicationName: string;
  role: string;
  affiliation: string;
  tagline: string;
  email: string;
  location?: string;
  interests: string[];
  education: string[];
  questions: string[];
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
  authors?: string;
  presenter?: string;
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

const parse = parseFrontmatter;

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
    .sort((a, b) => {
      if (b.year !== a.year) return b.year - a.year;
      const isPreprint = (t: string) => /preprint/i.test(t);
      if (isPreprint(a.type) !== isPreprint(b.type)) return isPreprint(a.type) ? 1 : -1;
      return a.title.localeCompare(b.title);
    });

export const getProjects = (): Project[] =>
  Object.entries(projFiles).map(([path, raw]) => {
    const { data, content } = parse(raw);
    return {
      slug: slugFromPath(path),
      title: data.title,
      summary: data.summary,
      cover: publicUrl(data.cover),
      video: data.video,
      image: data.image,
      order: data.order,
      tags: data.tags || [],
      status: data.status,
      collaborators: data.collaborators,
      links: data.links || {},
      papers: data.papers || [],
      body: content,
    } as Project;
  }).sort((a, b) => (a.order ?? 99) - (b.order ?? 99));

export const getProject = (slug: string) =>
  getProjects().find((p) => p.slug === slug);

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
