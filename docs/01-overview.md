# 01 — Overview

This repository turns one representative marketplace journey into an
inspectable public implementation: a Coastal Spot Card opens a matching detail
page. The slice is deliberately narrow enough to understand in one sitting and
complete enough to install, test, build, and review in a browser.

## Included behavior

- three fictional coastal-spot fixtures;
- full-media, no-media, long-content, optional-price, and favorite states;
- empty, single-item, and multi-item grid composition;
- direct and in-app navigation to `/spots/:slug`;
- responsive detail hero, local navigation, overview, amenities, trust signals,
  offer availability, static location context, and related cards;
- disabled unavailable offer action without pretending to perform booking;
- typed boundary between fixture data, adapters, components, and layouts.

## What is source-backed here

The ownership model and component-to-layout flow were derived from an existing
interface system. The code in this repository is an independent public-safe
adaptation: it uses fictional fixtures, original illustrations, local routing,
and no private packages.

“Source-backed” describes the reviewed contract and ownership lineage. It does
not mean that private source, production data, or a full product runtime was
copied here.

## Reading order

Start at [`src/App.tsx`](../src/App.tsx), follow the adapter inputs into the
card grid, and then inspect the detail layout. The architecture documents explain
why each responsibility lives where it does; the tests prove key behavioral
contracts.
