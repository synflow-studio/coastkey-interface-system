import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { coastalSpots } from "../fixtures/coastal-spots.fixture";
import { toCoastalSpotCardViewModel } from "../adapters/coastal-spot-list-adapter";
import { CoastalSpotCardGrid } from "./CoastalSpotCardGrid";

describe("CoastalSpotCardGrid", () => {
  it("renders the explicit empty state", () => {
    render(<CoastalSpotCardGrid spots={[]} navigate={vi.fn()} />);
    expect(screen.getByRole("status")).toHaveTextContent("No coastal spots match this view.");
  });

  it("renders one and many records through the same component block", () => {
    const cards = coastalSpots.map((spot) => toCoastalSpotCardViewModel(spot));
    const { rerender } = render(
      <CoastalSpotCardGrid spots={cards.slice(0, 1)} navigate={vi.fn()} />,
    );
    expect(screen.getAllByTestId("coastal-spot-card")).toHaveLength(1);

    rerender(<CoastalSpotCardGrid spots={cards} navigate={vi.fn()} />);
    expect(screen.getAllByTestId("coastal-spot-card")).toHaveLength(cards.length);
  });
});
