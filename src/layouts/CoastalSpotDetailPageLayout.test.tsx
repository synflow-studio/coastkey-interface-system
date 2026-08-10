import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { toCoastalSpotDetailViewModel } from "../adapters/coastal-spot-detail-adapter";
import { coastalSpots } from "../fixtures/coastal-spots.fixture";
import { CoastalSpotDetailPageLayout } from "./CoastalSpotDetailPageLayout";

describe("CoastalSpotDetailPageLayout", () => {
  it("omits optional amenities, trust, and offers sections when they are not declared", () => {
    const model = {
      ...toCoastalSpotDetailViewModel(coastalSpots[0], coastalSpots),
      amenities: [],
      trustSignals: [],
      offers: [],
    };

    render(
      <CoastalSpotDetailPageLayout
        spot={model}
        navigate={vi.fn()}
        selectedOfferId={null}
        onOfferSelect={vi.fn()}
        onFavoriteChange={vi.fn()}
      />,
    );

    expect(screen.queryByRole("heading", { name: "Amenities in this fixture" })).not.toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Trust signals in this fixture" })).not.toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Choose an available option" })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Offers" })).not.toBeInTheDocument();
    expect(screen.queryByRole("link", { name: "Review offers" })).not.toBeInTheDocument();
    expect(screen.getByText("No current offers are declared for this public fixture.")).toBeInTheDocument();
  });
});
