import { parse as parseYaml } from "yaml";

// Read Markdown metadata using browser-safe string operations, not Node Buffer.
export const parseFrontmatter = (raw: string) => {
  const match = /^(?:\uFEFF)?---[ \t]*\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/.exec(raw);
  if (!match) return { data: {}, content: raw };

  const data = parseYaml(match[1]) ?? {};
  if (typeof data !== "object" || Array.isArray(data)) {
    throw new Error("Markdown frontmatter must be a YAML mapping.");
  }
  return { data: data as Record<string, any>, content: raw.slice(match[0].length) };
};