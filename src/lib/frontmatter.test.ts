import { afterEach, describe, expect, it, vi } from "vitest";
import { parseFrontmatter } from "./frontmatter";

afterEach(() => vi.unstubAllGlobals());

describe("browser-safe Markdown content", () => {
  it("reads nested metadata and preserves Markdown without Buffer", () => {
    vi.stubGlobal("Buffer", undefined);
    const raw = '---\nname: "Dr. Olivia Ahern"\ninterests:\n  - Microbial Ecology\nlinks:\n  scholar: https://scholar.google.com/\n---\n\n# About\n\nMarine microbes.\n';
    expect(parseFrontmatter(raw)).toEqual({
      data: {
        name: "Dr. Olivia Ahern",
        interests: ["Microbial Ecology"],
        links: { scholar: "https://scholar.google.com/" },
      },
      content: "\n# About\n\nMarine microbes.\n",
    });
  });

  it("reads every site content file without Buffer", () => {
    vi.stubGlobal("Buffer", undefined);
    const files = import.meta.glob("/src/content/**/*.md", {
      query: "?raw", import: "default", eager: true,
    }) as Record<string, string>;
    expect(Object.keys(files).length).toBeGreaterThan(0);
    for (const raw of Object.values(files)) {
      expect(Object.keys(parseFrontmatter(raw).data).length).toBeGreaterThan(0);
    }
  });

  it("supports Windows line endings", () => {
    expect(parseFrontmatter("---\r\nyear: 2026\r\n---\r\nBody")).toEqual({
      data: { year: 2026 }, content: "Body",
    });
  });

  it("preserves content without frontmatter", () => {
    expect(parseFrontmatter("# Heading\n\nText")).toEqual({ data: {}, content: "# Heading\n\nText" });
  });
});