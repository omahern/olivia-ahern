import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ResearchMedia } from "./ResearchMedia";
import { getProjects } from "../lib/content";

afterEach(cleanup);

const sip = getProjects().find((project) => project.slug === "sip-methods");

describe("research figure", () => {
  it("offers the experimental design figure as a full-size control", () => {
    render(<ResearchMedia project={sip!} natural />);
    expect(
      screen.getByRole("button", {
        name: "Open the Stable isotope probing methods development figure full size",
      }),
    ).toBeInTheDocument();
  });

  it("opens the figure full size when clicked", () => {
    render(<ResearchMedia project={sip!} natural />);
    fireEvent.click(
      screen.getByRole("button", { name: /full size/ }),
    );
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(
      screen.getAllByAltText("Stable isotope probing methods development figure"),
    ).toHaveLength(2);
  });
});
