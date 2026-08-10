import { describe, expect, it } from "vitest";
import { coastalSpots } from "../fixtures/coastal-spots.fixture";
import { toCoastalSpotCardViewModel } from "./coastal-spot-list-adapter";
import { toCoastalSpotDetailViewModel } from "./coastal-spot-detail-adapter";

describe("coastal spot adapters", () => {
  it("maps domain data to a card contract without inventing optional price or media", () => {
    const mediaFreeSpot = coastalSpots.find((spot) => spot.slug === "tide-and-table");
    expect(mediaFreeSpot).toBeDefined();

    const card = toCoastalSpotCardViewModel(mediaFreeSpot!, { favoriteActive: true });

    expect(card.href).toBe("/spots/tide-and-table");
    expect(card.favoriteActive).toBe(true);
    expect(card.media).toBeUndefined();
    expect(card.priceLabel).toBe("Lunch from $22");
    expect(card).not.toHaveProperty("availability");
    expect(card).not.toHaveProperty("variant");
  });

  it("resolves only declared same-family recommendations", () => {
    const source = coastalSpots[0];
    const detail = toCoastalSpotDetailViewModel(
      source,
      coastalSpots,
      new Set(["solstice-beach-house"]),
    );

    expect(detail.recommendationCards.map((card) => card.slug)).toEqual(
      source.relatedSlugs,
    );
    expect(detail.recommendationCards.every((card) => card.href.startsWith("/spots/"))).toBe(true);
    expect(detail.recommendationCards[0].favoriteActive).toBe(true);
  });
});
