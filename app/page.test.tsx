import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import Home from "./page";

describe("Home", () => {
  it("renders the heading", () => {
    render(<Home />);
    expect(
      screen.getByRole("heading", {
        name: /to get started, edit the page\.tsx file\./i,
      })
    ).toBeInTheDocument();
  });

  it("renders the Next.js logo", () => {
    render(<Home />);
    expect(screen.getByAltText("Next.js logo")).toBeInTheDocument();
  });

  it("renders the Deploy Now link", () => {
    render(<Home />);
    const deployLink = screen.getByRole("link", { name: /deploy now/i });
    expect(deployLink).toBeInTheDocument();
    expect(deployLink).toHaveAttribute("target", "_blank");
    expect(deployLink).toHaveAttribute("rel", "noopener noreferrer");
  });

  it("renders the Documentation link", () => {
    render(<Home />);
    const docsLink = screen.getByRole("link", { name: /documentation/i });
    expect(docsLink).toBeInTheDocument();
    expect(docsLink).toHaveAttribute("target", "_blank");
  });

  it("renders the Templates and Learning links", () => {
    render(<Home />);
    expect(screen.getByRole("link", { name: /templates/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /learning/i })).toBeInTheDocument();
  });
});
