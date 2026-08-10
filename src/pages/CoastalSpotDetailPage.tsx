import { useEffect, useState } from "react";
import { coastalSpots, findCoastalSpot } from "../fixtures/coastal-spots.fixture";
import { toCoastalSpotDetailViewModel } from "../adapters/coastal-spot-detail-adapter";
import type { Navigate } from "../routing/AppLink";
import { AppLink } from "../routing/AppLink";
import { CoastalSpotDetailPageLayout } from "../layouts/CoastalSpotDetailPageLayout";

type CoastalSpotDetailPageProps = {
  slug: string;
  favorites: Set<string>;
  navigate: Navigate;
  onFavoriteChange: (slug: string, nextValue: boolean) => void;
};

export function CoastalSpotDetailPage({
  slug,
  favorites,
  navigate,
  onFavoriteChange,
}: CoastalSpotDetailPageProps) {
  const [selectedOfferId, setSelectedOfferId] = useState<string | null>(null);
  const spot = findCoastalSpot(slug);

  useEffect(() => setSelectedOfferId(null), [slug]);

  if (!spot) {
    return (
      <main className="page-shell not-found">
        <span className="eyebrow">404</span>
        <h1>Coastal spot not found</h1>
        <p>The public fixture collection does not contain this route.</p>
        <AppLink className="button-link" href="/" navigate={navigate}>Return to examples</AppLink>
      </main>
    );
  }

  return (
    <main>
      <CoastalSpotDetailPageLayout
        spot={toCoastalSpotDetailViewModel(spot, coastalSpots, favorites)}
        navigate={navigate}
        selectedOfferId={selectedOfferId}
        onOfferSelect={setSelectedOfferId}
        onFavoriteChange={onFavoriteChange}
      />
    </main>
  );
}
