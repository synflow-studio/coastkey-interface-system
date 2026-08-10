import type { CoastalSpot } from "../domain/coastal-spot";

export const coastalSpots: CoastalSpot[] = [
  {
    slug: "blue-harbor-club",
    name: "Blue Harbor Club",
    location: "North Quay · 1.2 km",
    categoryLabel: "Beach club",
    summary: "A calm waterfront base for swimming, lunch, and a full day by the bay.",
    description:
      "Blue Harbor Club pairs a sheltered swimming deck with relaxed all-day dining. The layout keeps family areas, quiet loungers, and waterside tables distinct without losing the open view across the bay.",
    rating: 4.9,
    reviewCount: 184,
    media: {
      src: "/media/blue-harbor.svg",
      alt: "Illustrated view of a blue harbor, sun deck, and distant headland",
    },
    priceLabel: "From $38",
    amenities: ["Swimming deck", "Shaded loungers", "All-day dining", "Accessible path"],
    trustSignals: ["Verified venue", "Flexible arrival", "Family-friendly zones"],
    offers: [
      {
        id: "day-pass",
        name: "Harbor day pass",
        description: "Reserved lounger, towel, and access from 09:00 to sunset.",
        priceLabel: "$38 per guest",
        availability: "available",
      },
      {
        id: "sunset-table",
        name: "Sunset table",
        description: "A waterside table with a set sharing menu for two.",
        priceLabel: "$92 for two",
        availability: "sold-out",
      },
    ],
    relatedSlugs: ["solstice-beach-house", "tide-and-table"],
  },
  {
    slug: "solstice-beach-house",
    name: "Solstice Beach House",
    location: "West Dunes · 4.8 km",
    categoryLabel: "Coastal retreat",
    summary:
      "A long-form fixture deliberately used to prove that descriptive content remains readable without pushing price, rating, or the primary action out of the card anatomy.",
    description:
      "Solstice Beach House is set behind low dunes and connected to the water by a timber path. Morning sessions stay deliberately quiet, while afternoon programming adds food, music, and guided shoreline activities.",
    rating: 4.7,
    reviewCount: 96,
    media: {
      src: "/media/solstice-house.svg",
      alt: "Illustrated beach house behind warm dunes at sunset",
    },
    amenities: ["Quiet mornings", "Changing rooms", "Cafe terrace"],
    trustSignals: ["Locally operated", "Step-free terrace"],
    offers: [
      {
        id: "morning-access",
        name: "Quiet morning access",
        description: "Early access with a shaded seat and breakfast drink.",
        priceLabel: "$24 per guest",
        availability: "available",
      },
    ],
    relatedSlugs: ["blue-harbor-club", "tide-and-table"],
  },
  {
    slug: "tide-and-table",
    name: "Tide & Table",
    location: "Old Marina · 2.6 km",
    categoryLabel: "Waterfront dining",
    summary: "An intentionally media-free fixture for fallback and compact-content states.",
    description:
      "Tide & Table is a small marina dining room with a short seasonal menu and a public viewing terrace. This fictional entry also demonstrates a complete detail experience when card media is absent.",
    rating: 4.6,
    reviewCount: 73,
    priceLabel: "Lunch from $22",
    amenities: ["Marina terrace", "Vegetarian menu", "Indoor seating"],
    trustSignals: ["Verified venue", "Seasonal sourcing"],
    offers: [
      {
        id: "lunch-menu",
        name: "Harbor lunch",
        description: "Two courses from the daily shoreline menu.",
        priceLabel: "$34 per guest",
        availability: "available",
      },
    ],
    relatedSlugs: ["blue-harbor-club", "solstice-beach-house"],
  },
];

export function findCoastalSpot(slug: string): CoastalSpot | undefined {
  return coastalSpots.find((spot) => spot.slug === slug);
}
