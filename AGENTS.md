# Project architecture

- Keep Markdown content loading in `src/lib/content.ts` and metadata parsing in `src/lib/frontmatter.ts` using browser-safe YAML and string operations; all pages load content in the browser, where Node Buffer is unavailable.
- Use semantic palette tokens in `src/index.css` and the shared `.sticker` class for all tag pills, so every page stays visually consistent.
- Read the Google Scholar URL from `getAbout().links.scholar`; use it for the home publications link and the legacy `/publications` redirect so both destinations stay consistent.
- Use the CV asset pointer for navigation and downloads; `/cv` redirects to the same PDF to preserve existing bookmarks without a duplicate CV.

- Keep Inter and shared heading/text classes; global paragraphs and list items use text-base/leading-relaxed, with a text-lg tagline exception and text-sm items in the compact Interests/Education row to preserve its requested hierarchy. Constrain prose to 70ch and keep shared links/buttons small to ensure consistent presentation.
- Render research media through `ResearchMedia` on all research views, so the Trophic Cascades movie stays consistent; use `ResourceLinks` for Code/Data, hiding placeholder destinations until real URLs are supplied.
- Load files from `public/` through `publicUrl()` in `src/lib/content.ts` (BASE_URL prefix), so the GitHub Pages `/olivia-ahern/` build finds them; Vite `base` is set only in production so the Lovable preview keeps serving at `/`.
- Resolve asset pointers with `assetUrl()` for media and PDFs; keep matching copies in `public/media/` for external hosting, because Lovable's asset proxy is unavailable on GitHub Pages. Research videos keep poster frames and show playback controls only when paused so blocked autoplay is recoverable.
- Share `AppRoutes` between browser and build-time rendering; the Vite prerender plugin emits the homepage, research index, and every Markdown project as HTML so text is readable without JavaScript. Keep generated pages capped and temporary rendering bundles outside deployment output.
- Generate sitemap entries from `scripts/site-pages.ts`, mirroring all project Markdown filenames and using the owner's canonical site URL; omit redirect-only routes and lastmod without authoritative page-specific dates.
