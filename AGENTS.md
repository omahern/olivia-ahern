# Project architecture

- Keep Markdown content loading in `src/lib/content.ts` and metadata parsing in `src/lib/frontmatter.ts` using browser-safe YAML and string operations; all pages load content in the browser, where Node Buffer is unavailable.
- Use semantic palette tokens in `src/index.css` and the shared `.sticker` class for all tag pills, so every page stays visually consistent.
- Read the Google Scholar URL from `getAbout().links.scholar`; use it for the home publications link and the legacy `/publications` redirect so both destinations stay consistent.
- Use the CV asset pointer for navigation and downloads; `/cv` redirects to the same PDF to preserve existing bookmarks without a duplicate CV.

- Use only the shared Inter `site-name`, `section-heading`, `card-title`, `body-text`/`publication-title`, and `small-text` styles for page typography; shared buttons and badges use `small-text`, and prose stays within 70ch to avoid inconsistent overrides.
- Render research media through `ResearchMedia` on all research views, so the Trophic Cascades movie stays consistent; use `ResourceLinks` for Code/Data, keeping placeholder destinations inactive until supplied.
