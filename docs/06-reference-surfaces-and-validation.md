# 06 — Reference Surfaces and Validation

The root route is both a usable miniature catalog and a component-family
inspection surface. It shows representative source-backed states without a
second implementation: full media and price, long content without card price,
media fallback, favorite toggling, empty grid, single card, and full collection.

Detail routes inspect the corresponding page-layout contract and keep the same
card implementation for recommendations.

## Evidence levels

| Evidence | Meaning in this repository |
| --- | --- |
| Source-declared | TypeScript contracts, owner files, fixtures, docs, and scripts are present. |
| Executed source-contract | Typecheck, unit/component tests, link checks, and safety checks pass. |
| Generated artifact | Vite produces a standalone `dist` output from tracked source. |
| Rendered behavior | A browser pass verifies responsive overview/detail routes and interactions. |
| Live target | Not claimed by this local repository task; the external public surfaces are separate consumers. |

## Commands

```shell
corepack pnpm typecheck
corepack pnpm test
corepack pnpm build
corepack pnpm verify:links
corepack pnpm verify:public-safety
corepack pnpm verify
```

The tests cover adapter projection, optional values, relationship resolution,
interactive nesting, favorite behavior, media fallback, empty/single/many grid
states, direct detail URLs, in-app card-to-detail navigation, and main-landmark
ownership.

The public-safety scripts include filename-level regression checks and reject
sensitive environment/registry/key files, local absolute paths, workspace
dependencies, private package or donor-repository references, private design
links, key material, conflict markers, unfinished markers, internal task paths,
and tracked build output. The TypeScript project also includes the retained
supplemental examples. These checks remain a focused repository guard, not a
substitute for review before publication.
