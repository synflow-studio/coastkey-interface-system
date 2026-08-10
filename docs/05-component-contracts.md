# 05 — Component Contracts

## Coastal Spot Card

The card receives one `CoastalSpotCardViewModel`, a navigation callback, and an
optional favorite-state callback. The view model exposes a stable public shape:

- identity, title, category, location, summary, rating, and review count;
- optional media and optional price;
- resolved local href;
- favorite presentation state.

The public slice exposes only the implemented primary presentation. It does not
advertise donor variants that are not rendered and tested in this repository.

The card owns visual anatomy, fallback rendering, content clamping, semantic
labels, and favorite affordance. It does not fetch records, inspect URL state,
resolve recommendation relationships, or decide offer availability.

## Card Grid block

`CoastalSpotCardGrid` accepts prepared cards and owns collection composition. An
empty collection renders a status message; one and many records use the same
grid and card contracts.

## Accessibility contract

- each card is an `article`;
- media/title/actions are real links with valid hrefs;
- the favorite control is a sibling button with `aria-pressed`;
- links never wrap the favorite control or another link;
- media has descriptive alternative text; fallback decoration is hidden;
- focus is visible and touch targets remain usable;
- one page creates one `main` landmark.

The exact contract is executable in
[`CoastalSpotCard.test.tsx`](../src/components/coastal-spot-card/CoastalSpotCard.test.tsx)
and [`CoastalSpotCardGrid.test.tsx`](../src/blocks/CoastalSpotCardGrid.test.tsx).
