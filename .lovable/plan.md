
# Personal Academic Research Website

A modern, polished personal site to showcase your research, publications, projects, writing, and CV. Content lives as markdown files in the repo so you can edit and version it directly.

## Pages & Navigation
Top nav with: **Home · Publications · Projects · Writing · CV · Contact**

### Home (About / Bio)
- Hero with your name, role/affiliation, short tagline, and headshot
- Short bio paragraph and current research interests (tag chips)
- Highlights strip: latest publication, latest project, latest post
- Quick links to email, Google Scholar, GitHub, ORCID, X/LinkedIn

### Publications
- Grouped by year (newest first), filter chips by type (Journal / Conference / Preprint / Workshop) and by tag
- Each entry: title, authors (you bolded), venue + year, short abstract toggle, links (PDF, DOI, arXiv, code, BibTeX copy button)
- Search bar (title/author/keyword)

### Projects
- Card grid with cover image, title, one-line summary, tags, status (Active / Completed)
- Click → project detail page rendered from markdown with images, links, collaborators

### Writing
- Reverse-chronological list of posts with title, date, reading time, excerpt, tags
- Post detail page renders markdown with code blocks, math (KaTeX), images, footnotes
- Tag pages

### CV
- Structured sections: Education, Positions, Awards, Talks, Teaching, Service
- "Download PDF" button (links to a PDF you drop in `/public`)

### Contact
- Email, social links, optional short message form (mailto for now — no backend)

## Content System (Markdown)
- `content/publications/*.md` — frontmatter (title, authors, venue, year, type, tags, links) + abstract body
- `content/projects/*.md` — frontmatter (title, summary, cover, tags, status, links) + body
- `content/writing/*.md` — frontmatter (title, date, tags, excerpt) + body
- `content/cv.md` and `content/about.md` for editable bio + CV
- Vite imports markdown at build time; parsed with frontmatter + rendered with a markdown renderer (GFM, code highlighting, KaTeX)

## Design — Modern & Polished
- Clean sans-serif (Inter) with a refined display accent for headings
- Generous whitespace, max content width ~720–960px for reading
- Light theme primary with a tasteful dark mode toggle
- Subtle card shadows, rounded corners, smooth hover states
- Accent color (deep indigo/teal — final pick during build), muted neutral palette
- Fully responsive, accessible, keyboard-navigable

## Out of Scope (for v1)
- No login/admin, no database, no comments
- Contact form is mailto only (can add backend later)

After approval I'll scaffold the routes, the markdown loader, seed a few example entries in each section, and apply the design system so you can immediately start swapping in your real content.
