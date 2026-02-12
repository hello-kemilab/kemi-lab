import "@testing-library/jest-dom";
import { render, screen } from "@testing-library/react";
import Home from "./page";

describe("Home", () => {
  it("renders the slogan heading", () => {
    render(<Home />);
    expect(
      screen.getByRole("heading", {
        name: /don't guess, calculate/i,
      })
    ).toBeInTheDocument();
  });

  it("renders all four feature cards", () => {
    render(<Home />);
    expect(screen.getByRole("link", { name: /chemi-check/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /barrier score/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /layering guide/i })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: /kemi recipes/i })).toBeInTheDocument();
  });

  it("renders the CTA link to chemi-check", () => {
    render(<Home />);
    const cta = screen.getByRole("link", { name: /성분 궁합 확인하기/i });
    expect(cta).toBeInTheDocument();
    expect(cta).toHaveAttribute("href", "/chemi-check");
  });
});
