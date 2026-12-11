import { writeFileSync } from "node:fs";
import { getPagePaths, sitemapXml } from "./site-pages";

const routes = getPagePaths();
writeFileSync("public/sitemap.xml", sitemapXml(routes));
console.log(`Sitemap generated for ${routes.length} public pages.`);