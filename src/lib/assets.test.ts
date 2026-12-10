import { describe, expect, it } from "vitest";
import { assetUrl } from "./assets";

describe("portable media addresses", () => {
  const movie = { url: "/__l5e/assets-v1/example/movie.mp4", original_filename: "movie.mp4" };
  it("uses bundled media under the deployment base for exported sites", () => {
    expect(assetUrl(movie, true)).toBe(`${import.meta.env.BASE_URL}media/movie.mp4`);
  });
  it("preserves Lovable asset serving in preview", () => {
    expect(assetUrl(movie, false)).toBe(movie.url);
  });
});