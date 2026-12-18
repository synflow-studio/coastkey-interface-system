# CoastKey Interface System

A standalone React and TypeScript example of a marketplace discovery card that
opens a matching detail experience. It is a public-safe adaptation of a real
interface-system pattern, not a copy of a production application.

The repository is intentionally small but complete: local fixtures pass through
typed adapters into a reusable Coastal Spot Card, a card-grid block, and a
responsive detail-page layout. The favorite interaction, empty and single-item
states, direct detail URLs, offer availability, and same-family recommendations
all run locally.

![Coastal Spot Card family](docs/media/coastal-spot-card-overview.png)

![Blue Harbor Club detail route](docs/media/coastal-spot-detail.png)

## Run it

Use the exact Node version in `.nvmrc` and the native pnpm release in
`package.json#packageManager`. Check both executable paths before installation.
Use the managed Node environment on macOS. Stop if a pin or a tool is missing.

```shell
nvm use
node scripts/check-runtime.mjs
command -v node pnpm
pnpm install --frozen-lockfile
pnpm verify
pnpm dev
```

Open `http://127.0.0.1:5173/` after the development server starts.

After a successful build, use `pnpm preview` and the loopback URL it prints
to inspect production output. Check direct navigation and page reloads.
Try a clean frozen install in an independent checkout for recovery. Neither
development nor preview requires deployment credentials.

Useful local routes:

- `/` — component-family overview and explicit grid states;
- `/spots/blue-harbor-club` — full media, price, available and sold-out offers;
- `/spots/solstice-beach-house` — long-content and no-card-price state;
- `/spots/tide-and-table` — media-free fallback state.

## What to inspect

```text
public-safe fixture
  -> list/detail adapter
    -> typed view model
      -> Coastal Spot Card / Card Grid
        -> Coastal Spot Detail Page Layout
```

| Owner | Responsibility | Entry point |
| --- | --- | --- |
| Domain and fixtures | Public-safe data contract and fictional records | [`src/domain/coastal-spot.ts`](src/domain/coastal-spot.ts), [`src/fixtures/coastal-spots.fixture.ts`](src/fixtures/coastal-spots.fixture.ts) |
| Runtime adaptation | Maps domain records to display-ready card and detail props | [`src/adapters/`](src/adapters) |
| Product component | Card anatomy, supported content states, favorite affordance, media fallback | [`src/components/coastal-spot-card/CoastalSpotCard.tsx`](src/components/coastal-spot-card/CoastalSpotCard.tsx) |
| Component block | Empty, single, and collection composition | [`src/blocks/CoastalSpotCardGrid.tsx`](src/blocks/CoastalSpotCardGrid.tsx) |
| Page layout | Hero, local navigation, content/decision split, offers, location, recommendations | [`src/layouts/CoastalSpotDetailPageLayout.tsx`](src/layouts/CoastalSpotDetailPageLayout.tsx) |
| App consumer | History routing, favorite state, page selection | [`src/App.tsx`](src/App.tsx) |

Reusable visible units do not import fixture data. Availability belongs to
individual offers on the detail page; the discovery card does not invent a
venue-wide status. Navigation links and the favorite button are siblings, so
the card contains no nested interactive controls.

## Validation

`pnpm verify` runs:

1. strict TypeScript checking;
2. component, adapter, grid-state, and card-to-detail route tests;
3. a production Vite build;
4. repository-relative Markdown link validation;
5. public-safety checks for sensitive filenames, local paths, workspace
   dependencies, private package/repository references, private design links,
   key material, conflict markers, internal task paths, and tracked build output.

The TypeScript project includes both the runnable `src` tree and retained
supplemental examples, so illustrative code cannot bypass type validation.

See [Reference Surfaces and Validation](docs/06-reference-surfaces-and-validation.md)
and the [Public Safety Audit](PUBLIC-SAFETY-AUDIT.md).

## Public evidence and boundaries

Last source-backed review: 2026-08-10.

- [Portfolio case](https://zemgraphics.com/cases/coastal-marketplace/) — product
  story and selected visual evidence.
- [Live Demo](https://coastkey.zemgraphics.com/) — historical product reference; it is not imported by this example.
- [Showcase](https://showcase.zemgraphics.com/) — historical component reference; it is not a dependency of this example.

The implementation contains original public-safe illustrations and fictional
fixtures. It excludes production source data, generated runtime data, private
assets, unpublished design links, internal task material, deployment details,
secrets, and local paths. See [Public / Private Boundary](docs/09-public-private-boundary.md)
and [Notice](NOTICE.md).

## Documentation tour

1. [Overview](docs/01-overview.md)
2. [Interface System Architecture](docs/02-interface-system-architecture.md)
3. [Runtime Data Flow](docs/03-runtime-data-flow.md)
4. [Layout Contracts](docs/04-layout-contracts-and-slots.md)
5. [Component Contracts](docs/05-component-contracts.md)
6. [Reference Surfaces and Validation](docs/06-reference-surfaces-and-validation.md)
7. [Public Evidence Map](docs/10-public-evidence-map.md)
