# 02 — Interface System Architecture

The example preserves the same responsibility split that makes a larger product
interface system maintainable, while keeping every dependency local.

```mermaid
flowchart TD
  A["Fictional domain fixtures"] --> B["List and detail adapters"]
  B --> C["Typed view models"]
  C --> D["Coastal Spot Card"]
  D --> E["Card Grid block"]
  C --> F["Detail Page Layout"]
  E --> G["Reference page consumer"]
  F --> H["Detail page consumer"]
  G --> I["Local app runtime"]
  H --> I
```

## Owner map

| Layer | Owns | Does not own |
| --- | --- | --- |
| Domain | Record and offer shape | Visual anatomy or route behavior |
| Fixture | Public-safe example values | Production or generated runtime data |
| Adapter | Projection into display-ready props and local hrefs | Card markup or page placement |
| Product component | Card anatomy, media fallback, price rendering, favorite affordance | Fixture lookup, History API state, offer availability |
| Component block | Empty and collection composition | Record transformation |
| Product page layout | Repeated detail grammar and responsive placement | Route matching or source lookup |
| App consumer | Navigation and favorite state | Reimplementation of reusable units |

## Dependency rule

Dependencies point from consumers toward reusable owners. The card and layout
never import `src/fixtures`; both receive prepared props. The two adapters may
read domain records, but they do not render React. The app selects pages but does
not duplicate card or layout internals.

This is the small-repository equivalent of keeping neutral UI, product UI,
non-visual runtime support, public runtime, and reference consumers separate.
