# Project architecture

- Keep Markdown content loading in `src/lib/content.ts` and metadata parsing in `src/lib/frontmatter.ts` using browser-safe YAML and string operations; all pages load content in the browser, where Node Buffer is unavailable.