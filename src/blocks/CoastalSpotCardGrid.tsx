import type { CoastalSpotCardViewModel } from "../domain/coastal-spot";
import type { Navigate } from "../routing/AppLink";
import { CoastalSpotCard } from "../components/coastal-spot-card/CoastalSpotCard";

type CoastalSpotCardGridProps = {
  spots: CoastalSpotCardViewModel[];
  navigate: Navigate;
  onFavoriteChange?: (slug: string, nextValue: boolean) => void;
  emptyMessage?: string;
};

export function CoastalSpotCardGrid({
  spots,
  navigate,
  onFavoriteChange,
  emptyMessage = "No coastal spots match this view.",
}: CoastalSpotCardGridProps) {
  if (spots.length === 0) {
    return (
      <div className="empty-state" role="status">
        <span className="empty-state__mark" aria-hidden="true">∿</span>
        <p>{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="spot-grid">
      {spots.map((spot) => (
        <CoastalSpotCard
          key={spot.slug}
          spot={spot}
          navigate={navigate}
          onFavoriteChange={onFavoriteChange}
        />
      ))}
    </div>
  );
}
