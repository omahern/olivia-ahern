import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { assetUrl } from "./assets";
import chemostatFigure from "@/assets/chemostat-sip-figure.jpg.asset.json";

describe("portable media addresses", () => {
  const movie = { url: "/__l5e/assets-v1/example/movie.mp4", original_filename: "movie.mp4" };
  it("uses bundled media under the deployment base for exported sites", () => {
    expect(assetUrl(movie, true)).toBe(`${import.meta.env.BASE_URL}media/movie.mp4`);
  });
  it("preserves Lovable asset serving in preview", () => {
    expect(assetUrl(movie, false)).toBe(movie.url);
  });

  it("bundles the chemostat figure next to its pointer for exported sites", () => {
    expect(assetUrl(chemostatFigure, true)).toBe(`${import.meta.env.BASE_URL}media/chemostat-sip-figure.jpg`);
    expect(existsSync(resolve(process.cwd(), "public/media/chemostat-sip-figure.jpg"))).toBe(true);
    expect(assetUrl(chemostatFigure, false)).toBe(chemostatFigure.url);
  });
});