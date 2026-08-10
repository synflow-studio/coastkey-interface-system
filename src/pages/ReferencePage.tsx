import { useMemo } from "react";
import { coastalSpots } from "../fixtures/coastal-spots.fixture";
import { toCoastalSpotCardViewModel } from "../adapters/coastal-spot-list-adapter";
import type { Navigate } from "../routing/AppLink";
import { CoastalSpotCardGrid } from "../blocks/CoastalSpotCardGrid";

type ReferencePageProps = {
  favorites: Set<string>;
  navigate: Navigate;
  onFavoriteChange: (slug: string, nextValue: boolean) => void;
};

export function ReferencePage({ favorites, navigate, onFavoriteChange }: ReferencePageProps) {
  const cards = useMemo(
    () =>
      coastalSpots.map((spot) =>
        toCoastalSpotCardViewModel(spot, {
          favoriteActive: favorites.has(spot.slug),
        }),
      ),
    [favorites],
  );

  return (
    <main>
      <section className="intro">
        <div className="page-shell intro__content">
          <div>
            <span className="eyebrow eyebrow--light">Runnable interface-system example</span>
            <h1>From a reusable discovery card to a focused detail decision.</h1>
            <p>
              A standalone, source-backed adaptation that makes component ownership, runtime
              mapping, and public-safe fixtures inspectable in one small React application.
            </p>
          </div>
          <dl className="intro__facts">
            <div><dt>Owner</dt><dd>Public example repository</dd></div>
            <div><dt>Flow</dt><dd>Card → detail</dd></div>
            <div><dt>Data</dt><dd>Fictional local fixtures</dd></div>
          </dl>
        </div>
      </section>

      <section className="page-shell reference-section" aria-labelledby="card-family-title">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Product component block</span>
            <h2 id="card-family-title">Coastal Spot Card family</h2>
          </div>
          <p>
            The same card anatomy handles media, no-media, long-content, optional price, and
            favorite state without importing runtime data directly.
          </p>
        </div>
        <CoastalSpotCardGrid
          spots={cards}
          navigate={navigate}
          onFavoriteChange={onFavoriteChange}
        />
      </section>

      <section className="architecture-strip">
        <div className="page-shell architecture-strip__inner">
          <div><span>01</span><strong>Fixture</strong><small>public-safe domain data</small></div>
          <div><span>02</span><strong>Adapter</strong><small>data → view model</small></div>
          <div><span>03</span><strong>Card block</strong><small>reusable discovery unit</small></div>
          <div><span>04</span><strong>Detail layout</strong><small>decision composition</small></div>
        </div>
      </section>

      <section className="page-shell state-proof" aria-labelledby="state-proof-title">
        <div className="section-heading">
          <div>
            <span className="eyebrow">Explicit composition behavior</span>
            <h2 id="state-proof-title">Grid state proof</h2>
          </div>
          <p>Empty and single-item states use the same block contract as the full collection.</p>
        </div>
        <div className="state-proof__grid">
          <div>
            <h3>Empty</h3>
            <CoastalSpotCardGrid spots={[]} navigate={navigate} />
          </div>
          <div>
            <h3>Single item</h3>
            <CoastalSpotCardGrid
              spots={cards.slice(0, 1)}
              navigate={navigate}
              onFavoriteChange={onFavoriteChange}
            />
          </div>
        </div>
      </section>
    </main>
  );
}
