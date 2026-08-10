import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { coastalSpots } from "../../fixtures/coastal-spots.fixture";
import { toCoastalSpotCardViewModel } from "../../adapters/coastal-spot-list-adapter";
import { CoastalSpotCard } from "./CoastalSpotCard";

describe("CoastalSpotCard", () => {
  it("keeps favorite and navigation as sibling controls with no nested interactive elements", async () => {
    const user = userEvent.setup();
    const navigate = vi.fn();
    const onFavoriteChange = vi.fn();
    const { container } = render(
      <CoastalSpotCard
        spot={toCoastalSpotCardViewModel(coastalSpots[0])}
        navigate={navigate}
        onFavoriteChange={onFavoriteChange}
      />,
    );

    expect(container.querySelector("a a, a button, button a, button button")).toBeNull();
    await user.click(screen.getByRole("button", { name: /add blue harbor club to favorites/i }));
    expect(onFavoriteChange).toHaveBeenCalledWith("blue-harbor-club", true);
    expect(navigate).not.toHaveBeenCalled();
  });

  it("renders a meaningful fallback for a media-free source record", () => {
    const mediaFree = coastalSpots.find((spot) => spot.slug === "tide-and-table")!;
    const { container } = render(
      <CoastalSpotCard spot={toCoastalSpotCardViewModel(mediaFree)} navigate={vi.fn()} />,
    );

    expect(container.querySelector("img")).toBeNull();
    expect(screen.getByText("Tide & Table")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /tide & table.*favorites/i })).not.toBeInTheDocument();
  });

  it("follows a predictable keyboard order across primary and secondary actions", async () => {
    const user = userEvent.setup();
    render(
      <CoastalSpotCard
        spot={toCoastalSpotCardViewModel(coastalSpots[0])}
        navigate={vi.fn()}
        onFavoriteChange={vi.fn()}
      />,
    );

    await user.tab();
    expect(screen.getByRole("link", { name: "View Blue Harbor Club" })).toHaveFocus();
    await user.tab();
    expect(screen.getByRole("button", { name: /add blue harbor club to favorites/i })).toHaveFocus();
  });
});
