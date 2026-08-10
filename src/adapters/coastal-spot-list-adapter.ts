import type {
  CoastalSpot,
  CoastalSpotCardViewModel,
} from "../domain/coastal-spot";

type CardPresentation = {
  favoriteActive?: boolean;
};

export function toCoastalSpotCardViewModel(
  spot: CoastalSpot,
  presentation: CardPresentation = {},
): CoastalSpotCardViewModel {
  return {
    slug: spot.slug,
    name: spot.name,
    location: spot.location,
    categoryLabel: spot.categoryLabel,
    summary: spot.summary,
    rating: spot.rating,
    reviewCount: spot.reviewCount,
    ...(spot.media ? { media: spot.media } : {}),
    ...(spot.priceLabel ? { priceLabel: spot.priceLabel } : {}),
    href: `/spots/${spot.slug}`,
    favoriteActive: presentation.favoriteActive ?? false,
  };
}
