import { useContext, useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import CatalogNotice from '../components/Notice/CatalogNotice';
import Cover from '../components/Cover/Cover';
import Icon from '../components/Icon/Icon';
import Vinyl from '../components/Vinyl/Vinyl';
import { AddToCartButton, PlayButton, useTrackState } from '../components/Track/Track';
import { CartContext } from '../contexts/CartContext';
import { useLanguage } from '../contexts/LanguageContext';
import { useRemixes } from '../contexts/RemixesContext';
import { formatPrice, formatTime } from '../lib/tracks';
import './ProductDetails.css';

// Reads the length from the audio file itself.
function useDuration(link) {
  const [duration, setDuration] = useState(null);
  useEffect(() => {
    setDuration(null);
    if (!link) return undefined;
    const audio = new Audio();
    audio.preload = 'metadata';
    audio.onloadedmetadata = () => setDuration(audio.duration);
    audio.src = link;
    return () => {
      audio.onloadedmetadata = null;
      audio.removeAttribute('src');
      audio.load();
    };
  }, [link]);
  return duration;
}

function ProductDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { language, t } = useLanguage();
  const { remixes, status } = useRemixes();
  const { cartItems, addToCart } = useContext(CartContext);
  const track = remixes.find((item) => item.id === id);
  const { isActive } = useTrackState(track);
  const duration = useDuration(track?.link);

  const buyNow = () => {
    if (!cartItems.some((item) => item.id === track.id)) {
      addToCart({ id: track.id, name: track.name, price: track.price });
    }
    navigate('/checkout');
  };

  return (
    <div className="wrap page">
      <Link to="/shop" className="text-link product-back">
        <Icon name="arrow" className="product-back-arrow" />
        {t.product.back}
      </Link>

      {track ? (
        <div className="product">
          <div className={`product-art ${isActive ? 'is-out' : ''}`}>
            <Vinyl track={track} spinning={isActive} />
            <Cover track={track} />
          </div>

          <div className="product-info">
            <h1><bdi>{track.title}</bdi></h1>
            {track.artist && (
              <p className="product-artist">{t.product.by}: <bdi>{track.artist}</bdi></p>
            )}
            {track.description && <p className="product-description">{track.description}</p>}

            <dl className="product-facts">
              <div>
                <dt>{t.product.price}</dt>
                <dd className="num">{formatPrice(track.price, language)}</dd>
              </div>
              {duration && (
                <div>
                  <dt>{t.product.duration}</dt>
                  <dd className="num">{formatTime(duration)}</dd>
                </div>
              )}
            </dl>

            <PlayButton track={track} showLabel />
            <div className="product-actions">
              <AddToCartButton track={track} className="" />
              <button type="button" className="btn" onClick={buyNow}>{t.product.buyNow}</button>
            </div>
          </div>
        </div>
      ) : status === 'loading' ? (
        <div className="product" aria-label={t.catalog.loading} aria-busy="true">
          <div className="skeleton product-art-skeleton" />
          <div className="skeleton" style={{ height: 220 }} />
        </div>
      ) : status === 'error' ? (
        <CatalogNotice />
      ) : (
        <div className="notice">
          <h1>{t.product.missing}</h1>
          <p>{t.product.missingHint}</p>
        </div>
      )}
    </div>
  );
}

export default ProductDetails;
