import { Link } from 'react-router-dom';
import CatalogNotice from '../components/Notice/CatalogNotice';
import Cover from '../components/Pattern/Pattern';
import { AddToCartButton, PlayButton, useTrackState } from '../components/Track/Track';
import HexField from '../components/HexField/HexField';
import { useLanguage } from '../contexts/LanguageContext';
import { usePlayer } from '../contexts/PlayerContext';
import { useRemixes } from '../contexts/RemixesContext';
import { formatPrice } from '../lib/tracks';
import './Shop.css';

function TrackRow({ track, number, showDescription }) {
  const { language } = useLanguage();
  const { isCurrent, isActive } = useTrackState(track);

  return (
    <tr className={isCurrent ? 'is-current' : ''}>
      <td className="cell-number num">{number}</td>
      <td className="cell-name">
        <Link to={`/product/${track.id}`}>
          <Cover track={track} active={isActive} thumb />
          <span>
            <strong><bdi>{track.title}</bdi></strong>
            {track.artist && <small><bdi>{track.artist}</bdi></small>}
          </span>
        </Link>
      </td>
      {showDescription && <td className="cell-description"><bdi>{track.description}</bdi></td>}
      <td className="cell-price num">{formatPrice(track.price, language)}</td>
      <td className="cell-preview"><PlayButton track={track} showLabel /></td>
      <td className="cell-action"><AddToCartButton track={track} /></td>
    </tr>
  );
}

function Shop() {
  const { t } = useLanguage();
  const { current } = usePlayer();
  const { remixes, status } = useRemixes();
  const showDescription = remixes.some((track) => track.description);
  const headers = t.shop.headers.filter((_, i) => i !== 2 || showDescription);

  return (
    <div className="wrap page">
      <div className="shop-head">
        <div>
          <h1>{t.shop.title}</h1>
          <p>{t.shop.subtitle}</p>
        </div>
        <HexField track={current} radius={10} rows={7} seekable />
      </div>

      {status === 'loading' ? (
        <div aria-label={t.catalog.loading} aria-busy="true">
          {Array.from({ length: 6 }, (_, i) => (
            <div key={i} className="skeleton" style={{ height: 76, marginBottom: 8 }} />
          ))}
        </div>
      ) : remixes.length === 0 ? (
        <CatalogNotice />
      ) : (
        <table className="remixes-table">
          <thead>
            <tr>{headers.map((header) => <th key={header} scope="col">{header}</th>)}</tr>
          </thead>
          <tbody>
            {remixes.map((track, index) => (
              <TrackRow key={track.id} track={track} number={index + 1} showDescription={showDescription} />
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default Shop;
