# 03 — Runtime Data Flow

The public app owns only two pieces of session behavior: the current browser
path and a local set of favorite slugs. Domain data remains immutable.

## Discovery flow

```text
coastalSpots fixture
  -> toCoastalSpotCardViewModel(record, presentation)
    -> CoastalSpotCardViewModel
      -> CoastalSpotCardGrid
        -> CoastalSpotCard
```

The adapter adds the local detail href and presentation state. It forwards
optional media and price only when the source record declares them. It does not
add card availability because availability belongs to offers on the detail
surface.

## Detail flow

```text
route slug
  -> findCoastalSpot(slug)
    -> toCoastalSpotDetailViewModel(record, collection)
      -> declared same-family recommendation cards
        -> CoastalSpotDetailPageLayout
```

An unknown slug produces a local not-found page. A known slug resolves only the
record and related slugs present in the public fixture. No API, map provider,
auth state, payment, or booking backend is implied.

## Interaction flow

Internal links use normal `href` values and progressively enhance same-window
clicks with the History API. Modified clicks remain browser-native. The favorite
button updates app-owned state independently of navigation, and the card avoids
a clickable container so interactive elements are never nested.
