import { Link } from 'react-router-dom';
import CatalogNotice from '../components/Notice/CatalogNotice';
import { AddToCartButton, PlayButton, useTrackState } from '../components/Track/Track';
import Wave from '../components/Wave/Wave';
import { useLanguage } from '../contexts/LanguageContext';
import { usePlayer } from '../contexts/PlayerContext';
import { useRemixes } from '../contexts/RemixesContext';
import { formatPrice } from '../lib/tracks';
import './Home.css';

const LATEST_COUNT = 4;

function RemixCard({ track }) {
  const { language } = useLanguage();
  const { isCurrent } = useTrackState(track);
  return (
    <li className={`remix-card ${isCurrent ? 'is-current' : ''}`}>
      <Wave track={track} bars={28} />
      <Link to={`/product/${track.id}`} className="remix-card-link">
        <h3><bdi>{track.title}</bdi></h3>
        <p><bdi>{track.artist}</bdi></p>
      </Link>
      <span className="remix-card-price num">{formatPrice(track.price, language)}</span>
      <PlayButton track={track} showLabel />
      <AddToCartButton track={track} className="btn-small btn-wide" />
    </li>
  );
}

function Home() {
  const { t } = useLanguage();
  const { current } = usePlayer();
  const { remixes, status } = useRemixes();
  const loading = status === 'loading';

  return (
    <div className="wrap home">
      <section className="home-hero">
        <div className="home-hero-copy">
          <p className="home-badge">{t.home.badge}</p>
          <h1>{t.home.title}</h1>
          <p className="home-subtitle">{t.home.subtitle}</p>
          <div className="home-hero-actions">
            <Link to="/shop" className="btn btn-primary">{t.home.browse}</Link>
            <Link to="/about" className="btn">{t.home.learn}</Link>
          </div>
        </div>
        <Wave track={current} bars={96} seekable className="home-hero-wave" />
      </section>

      <ul className="home-stats">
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

      <section>
        <div className="home-latest-head">
          <h2>{t.home.latest}</h2>
          <Link to="/shop" className="text-link">{t.home.viewAll}</Link>
        </div>
        {loading ? (
          <ul className="remix-grid" aria-label={t.catalog.loading} aria-busy="true">
            {Array.from({ length: LATEST_COUNT }, (_, i) => (
              <li key={i} className="skeleton" style={{ height: 320 }} />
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
    </div>
  );
}

export default Home;
