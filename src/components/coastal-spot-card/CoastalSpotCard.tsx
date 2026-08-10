import type { CoastalSpotCardViewModel } from "../../domain/coastal-spot";
import { AppLink, type Navigate } from "../../routing/AppLink";
import { Rating } from "../Rating";

type CoastalSpotCardProps = {
  spot: CoastalSpotCardViewModel;
  navigate: Navigate;
  onFavoriteChange?: (slug: string, nextValue: boolean) => void;
};

export function CoastalSpotCard({
  spot,
  navigate,
  onFavoriteChange,
}: CoastalSpotCardProps) {
  const favoriteLabel = spot.favoriteActive
    ? `Remove ${spot.name} from favorites`
    : `Add ${spot.name} to favorites`;

  return (
    <article className="spot-card" data-testid="coastal-spot-card">
      <div className="spot-card__media-shell">
        <AppLink
          className="spot-card__media-link"
          href={spot.href}
          navigate={navigate}
          aria-label={`View ${spot.name}`}
        >
          {spot.media ? (
            <img className="spot-card__media" src={spot.media.src} alt={spot.media.alt} />
          ) : (
            <span className="spot-card__media-fallback" aria-hidden="true">
              <span>Coastal spot</span>
            </span>
          )}
        </AppLink>
        <span className="spot-card__category">{spot.categoryLabel}</span>
        {onFavoriteChange ? (
          <button
            className="spot-card__favorite"
            type="button"
            aria-label={favoriteLabel}
            aria-pressed={spot.favoriteActive}
            onClick={() => onFavoriteChange(spot.slug, !spot.favoriteActive)}
          >
            <span aria-hidden="true">{spot.favoriteActive ? "♥" : "♡"}</span>
          </button>
        ) : null}
      </div>

      <div className="spot-card__body">
        <div className="spot-card__meta-row">
          <span className="spot-card__location">{spot.location}</span>
          <Rating rating={spot.rating} reviewCount={spot.reviewCount} />
        </div>
        <h3 className="spot-card__title">
          <AppLink href={spot.href} navigate={navigate}>
            {spot.name}
          </AppLink>
        </h3>
        <p className="spot-card__summary">{spot.summary}</p>
        <div className="spot-card__footer">
          <span className="spot-card__price">
            {spot.priceLabel ?? "Explore current options"}
          </span>
          <AppLink className="button-link button-link--compact" href={spot.href} navigate={navigate}>
            View details <span aria-hidden="true">→</span>
          </AppLink>
        </div>
      </div>
    </article>
  );
}
