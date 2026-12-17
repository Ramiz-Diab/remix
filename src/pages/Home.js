import { Link } from 'react-router-dom';
import CatalogNotice from '../components/Notice/CatalogNotice';
import { AddToCartButton, PlayButton, useTrackState } from '../components/Track/Track';
import Cover from '../components/Pattern/Pattern';
import HexField from '../components/HexField/HexField';
import { useLanguage } from '../contexts/LanguageContext';
import { usePlayer } from '../contexts/PlayerContext';
import { useRemixes } from '../contexts/RemixesContext';
import { formatPrice } from '../lib/tracks';
import './Home.css';

const LATEST_COUNT = 4;

function RemixCard({ track }) {
  const { language } = useLanguage();
  const { isCurrent, isActive } = useTrackState(track);
  return (
    <li className={`remix-card ${isCurrent ? 'is-current' : ''}`}>
      <Link to={`/product/${track.id}`} className="remix-card-link">
        <Cover track={track} active={isActive} className="cover--arch" />
        <h3><bdi>{track.title}</bdi></h3>
        <p><bdi>{track.artist}</bdi></p>
      </Link>
      <div className="remix-card-buy">
        <span className="remix-card-price num">{formatPrice(track.price, language)}</span>
        <AddToCartButton track={track} />
        <PlayButton track={track} />
      </div>
    </li>
  );
}

function Home() {
  const { t } = useLanguage();
  const { current } = usePlayer();
  const { remixes, status } = useRemixes();
  const loading = status === 'loading';
  const featured = current ?? remixes[0];

  return (
    <div>
      <HexField track={current} seekable>
        <section className="wrap home-hero">
          <p className="home-badge">{t.home.badge}</p>
          <h1>{t.home.title}</h1>
          <p className="home-subtitle">{t.home.subtitle}</p>
          <div className="home-hero-actions">
            <Link to="/shop" className="btn btn-primary">{t.home.browse}</Link>
            {featured
              ? <PlayButton track={featured} showLabel />
              : <Link to="/project" className="btn">{t.nav.project}</Link>}
          </div>
        </section>
      </HexField>

      <section className="wrap home-latest">
        <div className="home-latest-head">
          <h2>{t.home.latest}</h2>
          <Link to="/shop" className="text-link">{t.home.viewAll}</Link>
        </div>
        {loading ? (
          <ul className="remix-grid" aria-label={t.catalog.loading} aria-busy="true">
            {Array.from({ length: LATEST_COUNT }, (_, i) => (
              <li key={i} className="skeleton" style={{ height: 380 }} />
            ))}
          </ul>
        ) : remixes.length === 0 ? (
          <CatalogNotice />
        ) : (
          <ul className="remix-grid">
            {remixes.slice(-LATEST_COUNT).map((track) => (
              <RemixCard key={track.id} track={track} />
            ))}
          </ul>
        )}
      </section>

      <div className="wrap">
        <ul className="home-facts">
          <li>
            <h2>{t.home.catalog}</h2>
            <p>{loading ? t.home.updating : t.home.tracks(remixes.length)}</p>
          </li>
          <li>
            <h2>{t.home.instant}</h2>
            <p>{t.home.instantDesc}</p>
          </li>
          <li>
            <h2>{t.home.quality}</h2>
            <p>{t.home.qualityDesc}</p>
          </li>
        </ul>
      </div>
    </div>
  );
}

export default Home;
