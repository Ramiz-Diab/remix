import { useContext, useEffect, useRef, useState } from 'react';
import { CartContext } from '../../contexts/CartContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { usePlayer } from '../../contexts/PlayerContext';
import Icon from '../Icon/Icon';
import './Track.css';

export function useTrackState(track) {
  const { current, isPlaying, isBuffering } = usePlayer();
  const isCurrent = Boolean(track) && current?.id === track.id;
  return {
    isCurrent,
    isActive: isCurrent && isPlaying,
    isLoading: isCurrent && isPlaying && isBuffering,
  };
}

export function PlayButton({ track, className = '', size = 22, showLabel = false }) {
  const { t } = useLanguage();
  const { toggle } = usePlayer();
  const { isActive, isLoading } = useTrackState(track);
  const action = !track.link ? t.player.noPreview : isActive ? t.player.pause : t.player.play;

  return (
    <button
      type="button"
      className={`play-button ${isActive ? 'is-active' : ''} ${isLoading ? 'is-loading' : ''} ${showLabel ? 'play-button--pill' : ''} ${className}`}
      disabled={!track.link}
      aria-label={`${action}: ${track.name}`}
      onClick={() => toggle(track)}
    >
      <Icon name={isActive ? 'pause' : 'play'} size={size} />
      {showLabel && <span>{action}</span>}
    </button>
  );
}

export function AddToCartButton({ track, className = 'btn-small', compact = false }) {
  const { t } = useLanguage();
  const { cartItems, addToCart } = useContext(CartContext);
  const [justAdded, setJustAdded] = useState(false);
  const timer = useRef();
  const quantity = cartItems.find((item) => item.id === track.id)?.quantity ?? 0;

  useEffect(() => () => clearTimeout(timer.current), []);

  const add = () => {
    addToCart({ id: track.id, name: track.name, price: track.price });
    setJustAdded(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setJustAdded(false), 1600);
  };

  return (
    <>
      <button
        type="button"
        className={`btn btn-primary add-button ${justAdded ? 'is-added' : ''} ${className}`}
        aria-label={`${t.addToCart}: ${track.name}`}
        onClick={add}
      >
        <Icon name={justAdded ? 'check' : 'plus'} />
        {!compact && (
          <span className="add-words">
            <span className={justAdded ? 'is-hidden' : ''}>{t.addToCart}</span>
            <span className={justAdded ? '' : 'is-hidden'}>{t.added}</span>
          </span>
        )}
      </button>
      <span className="sr-only" role="status">
        {justAdded ? `${t.added}. ${t.inCart(quantity)}` : ''}
      </span>
    </>
  );
}

export function Levels({ active, bars = 4 }) {
  return (
    <span className={`levels ${active ? 'is-active' : ''}`} aria-hidden="true">
      {Array.from({ length: bars }, (_, i) => <i key={i} />)}
    </span>
  );
}
