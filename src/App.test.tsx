import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import App from "./App";

describe("App", () => {
  it("renders the heading", () => {
    render(<App />);
    expect(
      screen.getByRole("heading", { name: /qc viewer/i }),
    ).toBeInTheDocument();
  });

  it("renders the description", () => {
    render(<App />);
    expect(screen.getByText(/neural dsp quad cortex/i)).toBeInTheDocument();
  });
});
