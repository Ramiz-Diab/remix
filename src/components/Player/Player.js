import { Link } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import { usePlayer } from '../../contexts/PlayerContext';
import { formatPrice } from '../../lib/tracks';
import Icon from '../Icon/Icon';
import Cover from '../Pattern/Pattern';
import { AddToCartButton, PlayButton } from '../Track/Track';
import Seek from './Seek';
import './Player.css';

export default function Player() {
  const { language, t } = useLanguage();
  const { current, isPlaying, failed, volume, setVolume, close } = usePlayer();
  if (!current) return null;

  return (
    <section className="player" aria-label={t.player.label}>
      <div className="player-row">
        <Link to={`/product/${current.id}`} className="player-track">
          <Cover track={current} active={isPlaying && !failed} thumb />
          <span>
            <strong><bdi>{current.title}</bdi></strong>
            {failed
              ? <em role="alert">{t.player.failed}</em>
              : current.artist && <small><bdi>{current.artist}</bdi></small>}
          </span>
        </Link>
        <PlayButton track={current} />
        <Seek className="player-seek" />
        <label className="player-volume" dir="ltr">
          <Icon name="volume" />
          <span className="sr-only">{t.player.volume}</span>
          <input
            type="range"
            min="0"
            max="100"
            value={Math.round(volume * 100)}
            style={{ '--played': `${volume * 100}%` }}
            onChange={(event) => setVolume(Number(event.target.value) / 100)}
          />
        </label>
        <span className="player-price num">{formatPrice(current.price, language)}</span>
        <AddToCartButton track={current} className="btn-small player-add" />
        <button
          type="button"
          className="btn btn-icon player-close"
          aria-label={t.player.close}
          onClick={close}
        >
          <Icon name="close" />
        </button>
      </div>
    </section>
  );
}
