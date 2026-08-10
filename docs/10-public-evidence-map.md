# 10 — Public Evidence Map

## Repository evidence

| Review question | Evidence |
| --- | --- |
| Is the example independently installable? | [`package.json`](../package.json), [`pnpm-lock.yaml`](../pnpm-lock.yaml), Node version files |
| Is the data public-safe and local? | [`coastal-spots.fixture.ts`](../src/fixtures/coastal-spots.fixture.ts) and original files in [`public/media`](../public/media) |
| Are runtime mapping and UI ownership separate? | [`src/adapters`](../src/adapters), [`CoastalSpotCard.tsx`](../src/components/coastal-spot-card/CoastalSpotCard.tsx), [`CoastalSpotDetailPageLayout.tsx`](../src/layouts/CoastalSpotDetailPageLayout.tsx) |
| Does the card open a matching detail route? | [`App.test.tsx`](../src/App.test.tsx) and `/spots/:slug` in the running app |
| Are edge states explicit? | Root route, card/grid tests, media-free and long-content fixtures |
| Is the repository boundary enforceable? | [`verify-public-safety.mjs`](../scripts/verify-public-safety.mjs), [`verify-links.mjs`](../scripts/verify-links.mjs), [`PUBLIC-SAFETY-AUDIT.md`](../PUBLIC-SAFETY-AUDIT.md) |

## Related public product surfaces

| Surface | Public evidence | Relationship to this repository |
| --- | --- | --- |
| Portfolio case | [Coastal Marketplace case](https://zemgraphics.com/cases/coastal-marketplace/) | Product story and selected visual evidence |
| Live Demo | [CoastKey Live Demo](https://coastkey.zemgraphics.com/) | Separate current runtime consumer; not a dependency |
| Showcase | [CoastKey Showcase](https://showcase.zemgraphics.com/) | Separate reference and inspection consumer; not a dependency |

The external sites may evolve independently. Their existence is live-target
evidence for those surfaces, not proof that this local example’s current source
was deployed there.
