import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it } from "vitest";
import { App } from "./App";

describe("public card-to-detail route", () => {
  beforeEach(() => {
    window.history.replaceState({}, "", "/");
  });

  it("navigates from a card action to the matching source-backed detail fixture", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getAllByRole("link", { name: /view details/i })[0]);

    expect(window.location.pathname).toBe("/spots/blue-harbor-club");
    expect(screen.getByRole("heading", { level: 1, name: "Blue Harbor Club" })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Choose an available option" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Select offer" }));
    expect(screen.getByRole("button", { name: "Selected" })).toHaveAttribute("aria-pressed", "true");
  });

  it("supports a direct detail URL and one main landmark", () => {
    window.history.replaceState({}, "", "/spots/tide-and-table");
    const { container } = render(<App />);

    expect(screen.getByRole("heading", { level: 1, name: "Tide & Table" })).toBeInTheDocument();
    expect(container.querySelectorAll("main")).toHaveLength(1);
  });

  it("keeps the single-item reference favorite control connected to app state", async () => {
    const user = userEvent.setup();
    render(<App />);

    const favoriteControls = screen.getAllByRole("button", {
      name: "Add Blue Harbor Club to favorites",
    });
    expect(favoriteControls).toHaveLength(2);

    await user.click(favoriteControls[1]);
    expect(
      screen.getAllByRole("button", { name: "Remove Blue Harbor Club from favorites" }),
    ).toHaveLength(2);
  });
});
