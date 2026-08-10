import type { CoastalSpot, CoastalSpotDetailViewModel } from "../domain/coastal-spot";
import { toCoastalSpotCardViewModel } from "./coastal-spot-list-adapter";

export function toCoastalSpotDetailViewModel(
  spot: CoastalSpot,
  allSpots: CoastalSpot[],
  favoriteSlugs: ReadonlySet<string> = new Set(),
): CoastalSpotDetailViewModel {
  const recommendationCards = spot.relatedSlugs.flatMap((slug) => {
    const related = allSpots.find((candidate) => candidate.slug === slug);
    return related
      ? [
          toCoastalSpotCardViewModel(related, {
            favoriteActive: favoriteSlugs.has(related.slug),
          }),
        ]
      : [];
  });

  return {
    ...spot,
    href: `/spots/${spot.slug}`,
    recommendationCards,
  };
}
