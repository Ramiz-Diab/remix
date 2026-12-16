import { Link } from 'react-router-dom';
import CatalogNotice from '../components/Notice/CatalogNotice';
import Cover from '../components/Cover/Cover';
import { AddToCartButton, Levels, PlayButton, useTrackState } from '../components/Track/Track';
import { useLanguage } from '../contexts/LanguageContext';
import { useRemixes } from '../contexts/RemixesContext';
import { formatPrice } from '../lib/tracks';
import './Shop.css';

function TrackRow({ track, number }) {
  const { language } = useLanguage();
  const { isCurrent, isActive } = useTrackState(track);

  return (
    <li className={`track-row ${isCurrent ? 'is-current' : ''}`}>
      <span className="track-number num">
        {isCurrent ? <Levels active={isActive} /> : number}
      </span>
      <PlayButton track={track} />
      <Link to={`/product/${track.id}`} className="track-main">
        <Cover track={track} mini />
        <span>
          <strong><bdi>{track.title}</bdi></strong>
          {track.artist && <small><bdi>{track.artist}</bdi></small>}
        </span>
      </Link>
      {track.description && <p className="track-description"><bdi>{track.description}</bdi></p>}
      <span className="track-price num">{formatPrice(track.price, language)}</span>
      <AddToCartButton track={track} className="btn-small track-add" />
    </li>
  );
}

function Shop() {
  const { t } = useLanguage();
  const { remixes, status } = useRemixes();

  return (
    <div className="wrap page">
      <div className="page-intro">
        <h1>{t.shop.title}</h1>
        <p>{t.shop.subtitle}</p>
      </div>

      {status === 'loading' ? (
        <div aria-label={t.catalog.loading} aria-busy="true">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="skeleton" style={{ height: 88, marginBottom: 12, borderRadius: 18 }} />
          ))}
        </div>
      ) : remixes.length === 0 ? (
        <CatalogNotice />
      ) : (
        <ol className="track-list">
          {remixes.map((track, index) => (
            <TrackRow key={track.id} track={track} number={index + 1} />
          ))}
        </ol>
      )}
    </div>
  );
}

export default Shop;
