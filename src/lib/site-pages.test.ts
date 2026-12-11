import { describe, expect, it } from "vitest";
import { pagePaths, sitemapXml } from "../../scripts/site-pages";

describe("public search pages", () => {
  it("includes the homepage, research index and each Markdown project, not redirects", () => {
    expect(pagePaths(["sip-methods.md", "notes.txt", "jgi-genes-to-models.md"])).toEqual([
      "/", "/projects", "/projects/jgi-genes-to-models", "/projects/sip-methods",
    ]);
  });
  it("uses the canonical GitHub Pages address and does not invent modification dates", () => {
    const xml = sitemapXml(["/", "/projects/sip-methods"]);
    expect(xml).toContain("<loc>https://omahern.github.io/olivia-ahern/</loc>");
    expect(xml).toContain("<loc>https://omahern.github.io/olivia-ahern/projects/sip-methods</loc>");
    expect(xml).not.toContain("lastmod");
  });
});