import { describe, expect, it } from "vitest";
import { getProjects, getPublications } from "./content";

describe("research project media", () => {
  it("shows the experimental design figure instead of the chemostat video", () => {
    const sip = getProjects().find((project) => project.slug === "sip-methods");
    expect(sip?.image).toBe("sip-figure");
    expect(sip?.video).toBeUndefined();
  });
});

describe("publication versions", () => {
  it("lists Interface Focus and its bioRxiv version as one entry", () => {
    const papers = getPublications();
    const versions = papers.filter((paper) => paper.title === "Deriving microbial food web structure by maximizing entropy production over variable timescales");
    expect(versions).toHaveLength(1);
    expect(versions[0].venue).toBe("Interface Focus");
    expect(versions[0].links.preprint).toBe("https://www.biorxiv.org/content/10.1101/2025.04.30.651452v1");
    expect(versions[0].links.pdfLabel).toBe("PDF (preprint)");
  });

  it("provides DOI and PDF links for every listed paper", () => {
    const papers = getPublications();
    expect(papers).toHaveLength(4);
    for (const paper of papers) {
      expect(paper.links.doi).toMatch(/^https:\/\//);
      expect(paper.links.pdf).toMatch(/^https:\/\//);
    }
  });
});
import { publicUrl } from "./content";
describe("publicUrl", () => {
  it("prefixes root-relative public files with the base URL", () => {
    expect(publicUrl("/trotula.png")).toBe(`${import.meta.env.BASE_URL}trotula.png`);
    expect(publicUrl("https://x.org/a.png")).toBe("https://x.org/a.png");
  });
});
