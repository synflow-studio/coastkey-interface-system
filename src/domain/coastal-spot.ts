export type CoastalSpotMedia = {
  src: string;
  alt: string;
};

export type CoastalSpotOffer = {
  id: string;
  name: string;
  description: string;
  priceLabel: string;
  availability: "available" | "sold-out";
};

export type CoastalSpot = {
  slug: string;
  name: string;
  location: string;
  categoryLabel: string;
  summary: string;
  description: string;
  rating: number;
  reviewCount: number;
  media?: CoastalSpotMedia;
  priceLabel?: string;
  amenities?: string[];
  trustSignals?: string[];
  offers?: CoastalSpotOffer[];
  relatedSlugs: string[];
};

export type CoastalSpotCardViewModel = Pick<
  CoastalSpot,
  | "slug"
  | "name"
  | "location"
  | "categoryLabel"
  | "summary"
  | "rating"
  | "reviewCount"
  | "media"
  | "priceLabel"
> & {
  href: string;
  favoriteActive: boolean;
};

export type CoastalSpotDetailViewModel = CoastalSpot & {
  href: string;
  recommendationCards: CoastalSpotCardViewModel[];
};
