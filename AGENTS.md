# Project architecture

- Keep Markdown content loading in `src/lib/content.ts` and metadata parsing in `src/lib/frontmatter.ts` using browser-safe YAML and string operations; all pages load content in the browser, where Node Buffer is unavailable.
- Use semantic palette tokens in `src/index.css` and the shared `.sticker` class for all tag pills, so every page stays visually consistent.
- Render publication version links with `PublicationLinks` on both the home and publications pages to avoid nested anchors and keep labels consistent.
- Use the CV asset pointer for navigation and downloads; `/cv` redirects to the same PDF to preserve existing bookmarks without a duplicate CV.

- Use Inter through the global font tokens and shared `site-name`, `section-heading`, and `card-title` classes; constrain prose to 70ch to keep typography consistent across pages.
