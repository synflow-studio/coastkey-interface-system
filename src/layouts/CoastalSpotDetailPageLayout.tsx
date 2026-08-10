import type { CoastalSpotDetailViewModel } from "../domain/coastal-spot";
import type { Navigate } from "../routing/AppLink";
import { AppLink } from "../routing/AppLink";
import { Rating } from "../components/Rating";
import { CoastalSpotCardGrid } from "../blocks/CoastalSpotCardGrid";

type CoastalSpotDetailPageLayoutProps = {
  spot: CoastalSpotDetailViewModel;
  navigate: Navigate;
  selectedOfferId: string | null;
  onOfferSelect: (offerId: string) => void;
  onFavoriteChange: (slug: string, nextValue: boolean) => void;
};

export function CoastalSpotDetailPageLayout({
  spot,
  navigate,
  selectedOfferId,
  onOfferSelect,
  onFavoriteChange,
}: CoastalSpotDetailPageLayoutProps) {
  const hasAmenities = Boolean(spot.amenities?.length);
  const hasTrustSignals = Boolean(spot.trustSignals?.length);
  const hasOffers = Boolean(spot.offers?.length);

  return (
    <div className="detail-layout">
      <div className="detail-layout__hero">
        {spot.media ? (
          <img src={spot.media.src} alt={spot.media.alt} />
        ) : (
          <div className="detail-layout__hero-fallback" aria-hidden="true">
            <span>Coastal spot</span>
          </div>
        )}
        <div className="detail-layout__hero-overlay" />
        <div className="detail-layout__hero-content page-shell">
          <AppLink className="back-link" href="/" navigate={navigate}>
            <span aria-hidden="true">←</span> All examples
          </AppLink>
          <div>
            <span className="eyebrow eyebrow--light">{spot.categoryLabel}</span>
            <h1>{spot.name}</h1>
            <div className="detail-layout__lead-meta">
              <span>{spot.location}</span>
              <Rating rating={spot.rating} reviewCount={spot.reviewCount} />
            </div>
          </div>
        </div>
      </div>

      <nav className="local-nav" aria-label="On this page">
        <div className="page-shell local-nav__inner">
          <a href="#overview">Overview</a>
          {hasOffers ? <a href="#offers">Offers</a> : null}
          <a href="#location">Location</a>
          <a href="#related">Related</a>
        </div>
      </nav>

      <div className="page-shell detail-layout__content">
        <div className="detail-layout__main-column">
          <section id="overview" className="content-section">
            <span className="eyebrow">Overview</span>
            <h2>A clear route from discovery to decision</h2>
            <p className="detail-layout__description">{spot.description}</p>

            {hasAmenities || hasTrustSignals ? (
              <div className="feature-columns">
                {hasAmenities ? (
                  <div>
                    <h3>Amenities in this fixture</h3>
                    <ul className="check-list">
                      {spot.amenities?.map((amenity) => <li key={amenity}>{amenity}</li>)}
                    </ul>
                  </div>
                ) : null}
                {hasTrustSignals ? (
                  <div>
                    <h3>Trust signals in this fixture</h3>
                    <ul className="check-list check-list--trust">
                      {spot.trustSignals?.map((signal) => <li key={signal}>{signal}</li>)}
                    </ul>
                  </div>
                ) : null}
              </div>
            ) : null}
          </section>

          {hasOffers ? (
            <section id="offers" className="content-section">
              <span className="eyebrow">Offers</span>
              <h2>Choose an available option</h2>
              <div className="offer-list">
                {spot.offers?.map((offer) => (
                <article className="offer-card" key={offer.id}>
                  <div>
                    <div className="offer-card__heading">
                      <h3>{offer.name}</h3>
                      <span className={`status status--${offer.availability}`}>
                        {offer.availability === "available" ? "Available" : "Sold out"}
                      </span>
                    </div>
                    <p>{offer.description}</p>
                  </div>
                  <div className="offer-card__action">
                    <strong>{offer.priceLabel}</strong>
                    <button
                      type="button"
                      disabled={offer.availability === "sold-out"}
                      aria-pressed={selectedOfferId === offer.id}
                      onClick={() => onOfferSelect(offer.id)}
                    >
                      {offer.availability === "sold-out"
                        ? "Unavailable"
                        : selectedOfferId === offer.id
                          ? "Selected"
                          : "Select offer"}
                    </button>
                  </div>
                </article>
                ))}
              </div>
            </section>
          ) : null}

          <section id="location" className="content-section">
            <span className="eyebrow">Location</span>
            <h2>Enough context without a production map</h2>
            <div className="location-panel">
              <div className="location-panel__map" aria-hidden="true">
                <span className="location-panel__water" />
                <span className="location-panel__land" />
                <span className="location-panel__pin">●</span>
              </div>
              <div className="location-panel__copy">
                <strong>{spot.location.split(" · ")[0]}</strong>
                <p>
                  This public example deliberately uses a static illustration. It does not expose a
                  production map provider, coordinates, or location service.
                </p>
              </div>
            </div>
          </section>
        </div>

        <aside className="decision-panel" aria-label="Current option summary">
          <span className="eyebrow">Current options</span>
          <strong className="decision-panel__price">
            {spot.priceLabel ?? "See offers"}
          </strong>
          <p>
            {hasOffers
              ? "Availability belongs to each offer, not to the discovery card."
              : "No current offers are declared for this public fixture."}
          </p>
          {hasOffers ? (
            <a className="button-link button-link--block" href="#offers">Review offers</a>
          ) : null}
          <small>Fictional content. No booking or payment is performed.</small>
        </aside>
      </div>

      <section id="related" className="related-section">
        <div className="page-shell">
          <span className="eyebrow">Same-family recommendations</span>
          <h2>Continue exploring coastal spots</h2>
          <CoastalSpotCardGrid
            spots={spot.recommendationCards}
            navigate={navigate}
            onFavoriteChange={onFavoriteChange}
          />
        </div>
      </section>
    </div>
  );
}
