import { describe, expect, it } from "vitest";
import { existsSync } from "node:fs";
import { resolve } from "node:path";
import { assetUrl } from "./assets";
import sipFigure from "@/assets/sip-methods-figure.svg.asset.json";
import banner from "@/assets/antarctic-banner-hawsehole.jpg.asset.json";
import bannerPhone from "@/assets/antarctic-banner-porthole-phone-tall.jpg.asset.json";

describe("portable media addresses", () => {
  const movie = { url: "/__l5e/assets-v1/example/movie.mp4", original_filename: "movie.mp4" };
  it("uses bundled media under the deployment base for exported sites", () => {
    expect(assetUrl(movie, true)).toBe(`${import.meta.env.BASE_URL}media/movie.mp4`);
  });
  it("preserves Lovable asset serving in preview", () => {
    expect(assetUrl(movie, false)).toBe(movie.url);
  });

  it("bundles the SIP figure next to its pointer for exported sites", () => {
    expect(assetUrl(sipFigure, true)).toBe(`${import.meta.env.BASE_URL}media/sip-methods-figure.svg`);
    expect(existsSync(resolve(process.cwd(), "public/media/sip-methods-figure.svg"))).toBe(true);
    expect(assetUrl(sipFigure, false)).toBe(sipFigure.url);
  });

  it("bundles the Antarctic banner next to its pointer for exported sites", () => {
    expect(assetUrl(banner, true)).toBe(`${import.meta.env.BASE_URL}media/antarctic-banner-hawsehole.jpg`);
    expect(existsSync(resolve(process.cwd(), "public/media/antarctic-banner-hawsehole.jpg"))).toBe(true);
    expect(assetUrl(banner, false)).toBe(banner.url);
  });

  it("bundles the phone banner next to its pointer for exported sites", () => {
    expect(assetUrl(bannerPhone, true)).toBe(`${import.meta.env.BASE_URL}media/antarctic-banner-porthole-phone-tall.jpg`);
    expect(existsSync(resolve(process.cwd(), "public/media/antarctic-banner-porthole-phone-tall.jpg"))).toBe(true);
    expect(assetUrl(bannerPhone, false)).toBe(bannerPhone.url);
  });
});