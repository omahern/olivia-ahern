import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ResourceLinks } from "./ResourceLinks";

afterEach(cleanup);
describe("research resources", () => {
  it("hides placeholder URLs entirely", () => {
    render(<ResourceLinks code="#code-url" data="#data-url" />);
    expect(screen.queryByRole("button")).not.toBeInTheDocument();
    expect(screen.queryByRole("link")).not.toBeInTheDocument();
  });
  it("opens supplied Code and Data destinations as links", () => {
    render(<ResourceLinks code="https://github.com/omahern" data="https://example.org/dataset" />);
    expect(screen.getByRole("link", { name: "Code" })).toHaveAttribute("href", "https://github.com/omahern");
    expect(screen.getByRole("link", { name: "Data" })).toHaveAttribute("href", "https://example.org/dataset");
  });
});
