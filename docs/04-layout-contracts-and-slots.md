# 04 — Layout Contract

`CoastalSpotDetailPageLayout` owns repeated detail-page grammar rather than one
record’s values. Its single view model can render any fixture in this family.

## Owned placement

1. media or a deterministic no-media fallback;
2. title, category, location, and rating in the hero;
3. sticky local section navigation;
4. primary content and a desktop decision sidebar;
5. overview, amenities, and trust-signal groups;
6. offer cards with offer-level availability;
7. static public location context;
8. same-family recommendations.

At narrower widths the content becomes one column, the decision panel returns
to normal document flow, offer actions expand, and collection grids reduce from
three to two to one column. The component uses one outer `main` landmark owned by
the page; the layout itself does not introduce a nested `main`.

## Runtime slots without a generic slot API

This focused example uses typed fields instead of exposing arbitrary React
slots. The same architectural rule still applies: runtime supplies content and
callbacks; the layout supplies placement. If the public slice later needs
replaceable section bodies, those slots should be added to the layout contract
rather than assembled page-locally.

See [`src/layouts/CoastalSpotDetailPageLayout.tsx`](../src/layouts/CoastalSpotDetailPageLayout.tsx).
