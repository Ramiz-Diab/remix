import { Link } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import { usePlayer } from '../../contexts/PlayerContext';
import { formatPrice } from '../../lib/tracks';
import Cover from '../Cover/Cover';
import Icon from '../Icon/Icon';
import { AddToCartButton, PlayButton } from '../Track/Track';
import Seek from './Seek';
import './Player.css';

export default function Player() {
  const { language, t } = useLanguage();
  const { current, failed, close, deckInView } = usePlayer();
  if (!current || deckInView) return null;

  return (
    <section className="player" aria-label={t.player.label}>
      <div className="player-row">
        <Link to={`/product/${current.id}`} className="player-track">
          <Cover track={current} mini />
          <span>
            <strong><bdi>{current.title}</bdi></strong>
            {failed
              ? <em role="alert">{t.player.failed}</em>
              : current.artist && <small><bdi>{current.artist}</bdi></small>}
          </span>
        </Link>
        <PlayButton track={current} />
        <Seek className="player-seek" />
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
