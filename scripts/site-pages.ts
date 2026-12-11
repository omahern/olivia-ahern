import { readdirSync } from "node:fs";
import { resolve } from "node:path";

// Keep the owner's existing canonical GitHub Pages address.
export const SITE_URL = "https://omahern.github.io/olivia-ahern/";
export const MAX_PRERENDER_PAGES = 100;

export function pagePaths(projectFiles: string[]) {
  return ["/", "/projects", ...projectFiles.filter(file => file.endsWith(".md"))
    .sort().map(file => `/projects/${file.slice(0, -3)}`)];
}

export function getPagePaths(root = process.cwd()) {
  return pagePaths(readdirSync(resolve(root, "src/content/projects")));
}

export const pageUrl = (route: string) => new URL(route.slice(1), SITE_URL).href;

export function sitemapXml(routes: string[]) {
  const escape = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  // No page-specific authoritative modification dates are stored: omit lastmod.
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes.map(route => `  <url><loc>${escape(pageUrl(route))}</loc></url>`).join("\n")}\n</urlset>\n`;
}