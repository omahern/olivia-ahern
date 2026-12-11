import { build, type Plugin } from "vite";
import { mkdtemp, readFile, writeFile, mkdir, rm, symlink } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { tmpdir } from "node:os";
import { pathToFileURL } from "node:url";
import { getPagePaths, MAX_PRERENDER_PAGES, pageUrl, sitemapXml } from "./site-pages";

export function prerenderPages(): Plugin {
  let root: string;
  let outDir: string;
  let mode: string;
  let base: string;
  return {
    name: "research-static-pages",
    apply: "build",
    configResolved(config) {
      root = config.root;
      outDir = resolve(root, config.build.outDir);
      mode = config.mode;
      base = config.base;
    },
    async closeBundle() {
      const routes = getPagePaths(root);
      if (routes.length > MAX_PRERENDER_PAGES) throw new Error(`Static page limit exceeded (${MAX_PRERENDER_PAGES}).`);
      // Temporary server bundle never goes into the published output.
      const temporary = await mkdtemp(resolve(tmpdir(), "research-prerender-"));
      try {
        await symlink(resolve(root, "node_modules"), resolve(temporary, "node_modules"), "dir");
        await build({
          configFile: false, root, mode, base,
          resolve: { alias: { "@": resolve(root, "src") } },
          esbuild: { jsx: "automatic" },
          build: {
            ssr: resolve(root, "src/entry-prerender.tsx"),
            outDir: temporary, emptyOutDir: false,
            rollupOptions: { output: { entryFileNames: "render.mjs" } },
          },
        });
        const { renderPage } = await import(/* @vite-ignore */ pathToFileURL(resolve(temporary, "render.mjs")).href);
        const template = await readFile(resolve(outDir, "index.html"), "utf8");
        for (const route of routes) {
          const content = renderPage(`${base.replace(/\/$/, "")}${route}`, base);
          if (!content.includes("<main")) throw new Error(`No content rendered for ${route}`);
          const url = pageUrl(route);
          const html = template.replace('<div id="root"></div>', `<div id="root">${content}</div>`)
            .replace(/(<link rel="canonical" href=")[^"]*("\s*\/>)/, `$1${url}$2`)
            .replace(/(<meta property="og:url" content=")[^"]*("\s*\/>)/, `$1${url}$2`);
          const destination = route === "/" ? resolve(outDir, "index.html") : resolve(outDir, route.slice(1), "index.html");
          await mkdir(dirname(destination), { recursive: true });
          await writeFile(destination, html);
        }
        await writeFile(resolve(outDir, "sitemap.xml"), sitemapXml(routes));
        console.log(`Prerendered ${routes.length} pages as static HTML.`);
      } finally {
        await rm(temporary, { recursive: true, force: true });
      }
    },
  };
}