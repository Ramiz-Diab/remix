import { Link } from 'react-router-dom';
import CatalogNotice from '../components/Notice/CatalogNotice';
import Cover from '../components/Cover/Cover';
import Deck from '../components/Deck/Deck';
import Icon from '../components/Icon/Icon';
import { AddToCartButton, PlayButton } from '../components/Track/Track';
import { useLanguage } from '../contexts/LanguageContext';
import { useRemixes } from '../contexts/RemixesContext';
import { formatPrice } from '../lib/tracks';
import './Home.css';

const LATEST_COUNT = 4;

function RemixCard({ track }) {
  const { language } = useLanguage();
  return (
    <li className="remix-card">
      <Link to={`/product/${track.id}`} className="remix-card-link">
        <Cover track={track} />
        <h3><bdi>{track.title}</bdi></h3>
        <p><bdi>{track.artist}</bdi></p>
      </Link>
      <PlayButton track={track} className="remix-card-play" size={24} />
      <div className="remix-card-buy">
        <span className="num">{formatPrice(track.price, language)}</span>
        <AddToCartButton track={track} />
      </div>
    </li>
  );
}

function Home() {
  const { t } = useLanguage();
  const { remixes, status } = useRemixes();
  const loading = status === 'loading';

  return (
    <>
      <section className="wrap home-hero">
        <div className="home-hero-copy">
          <h1>{t.home.title}</h1>
          <div>
            <p>{t.home.subtitle}</p>
            <div className="home-hero-actions">
              <Link to="/shop" className="btn btn-primary">{t.home.browse}</Link>
              <Link to="/about" className="btn">{t.home.learn}</Link>
            </div>
          </div>
        </div>
        <Deck />
      </section>

      <section className="wrap">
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
      </section>

      <section className="wrap home-latest">
        <div className="home-latest-head">
          <h2>{t.home.latest}</h2>
          <Link to="/shop" className="text-link">
            {t.home.viewAll}
            <Icon name="arrow" className="icon--flip" />
          </Link>
        </div>
        {loading ? (
          <ul className="remix-grid" aria-label={t.catalog.loading} aria-busy="true">
            {Array.from({ length: LATEST_COUNT }, (_, i) => (
              <li key={i} className="remix-card">
                <div className="skeleton" style={{ aspectRatio: 1 }} />
                <div className="skeleton" style={{ height: 22, width: '70%', marginTop: 16 }} />
              </li>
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
    </>
  );
}

export default Home;
