import { useEffect, useRef } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { usePlayer } from '../../contexts/PlayerContext';
import { useRemixes } from '../../contexts/RemixesContext';
import Icon from '../Icon/Icon';
import Seek from '../Player/Seek';
import { Levels, useTrackState } from '../Track/Track';
import Vinyl from '../Vinyl/Vinyl';
import './Deck.css';

const TRACK_PADS = 6;

function Platter({ track, spinning, label, onPress }) {
  return (
    <button
      type="button"
      className={`platter ${spinning ? 'is-playing' : ''}`}
      disabled={!track}
      aria-label={track ? `${label}: ${track.name}` : label}
      onClick={onPress}
    >
      <Vinyl track={track} spinning={spinning} />
      <span className="tonearm" aria-hidden="true" />
    </button>
  );
}

function Pad({ track }) {
  const { t } = useLanguage();
  const { toggle } = usePlayer();
  const { isCurrent, isActive } = useTrackState(track);

  return (
    <button
      type="button"
      className={`pad ${isCurrent ? 'is-lit' : ''}`}
      aria-label={`${isActive ? t.player.pause : t.player.play}: ${track.name}`}
      disabled={!track.link}
      onClick={() => toggle(track)}
    >
      <span dir="auto">{track.title}</span>
    </button>
  );
}

function Screen({ track }) {
  const { t } = useLanguage();
  const { status } = useRemixes();
  const { current, isPlaying, failed } = usePlayer();

  let state = t.home.deckHint;
  if (status === 'loading') state = t.catalog.loading;
  else if (status === 'error') state = t.catalog.error;
  else if (failed) state = t.player.failed;
  else if (current) state = isPlaying ? t.home.nowPlaying : t.home.paused;

  return (
    <div className="deck-screen">
      <span className="deck-state" dir="auto" role="status">{state}</span>
      <strong dir="auto">{(current || track)?.title ?? t.brand}</strong>
      <Levels active={isPlaying} bars={48} />
      <Seek />
    </div>
  );
}

// The catalogue as a DJ deck: the pads, platters and fader all control the real preview player.
export default function Deck() {
  const { t } = useLanguage();
  const { remixes } = useRemixes();
  const { current, isPlaying, volume, setVolume, toggle, setDeckInView } = usePlayer();
  const deckRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setDeckInView(entry.isIntersecting),
      { threshold: 0.35 }
    );
    observer.observe(deckRef.current);
    return () => {
      observer.disconnect();
      setDeckInView(false);
    };
  }, [setDeckInView]);

  const playable = remixes.filter((track) => track.link);
  const pads = remixes.slice(-TRACK_PADS);
  const loaded = current || playable[0] || null;
  const at = playable.findIndex((track) => track.id === loaded?.id);
  const step = (by) =>
    playable.length > 1 ? playable[(at + by + playable.length) % playable.length] : null;
  const next = step(1);
  const previous = step(-1);
  const playLabel = isPlaying ? t.player.pause : t.player.play;

  return (
    <section className="deck" ref={deckRef} dir="ltr" aria-label={t.home.deck}>
      <Platter
        track={loaded}
        spinning={isPlaying}
        label={playLabel}
        onPress={() => toggle(loaded)}
      />

      <div className="mixer">
        <Screen track={loaded} />
        <div className="pads">
          {Array.from({ length: TRACK_PADS }, (_, i) =>
            pads[i]
              ? <Pad key={pads[i].id} track={pads[i]} />
              : <span key={`empty-${i}`} className="pad pad--empty" />
          )}
          <button
            type="button"
            className="pad pad--control"
            disabled={!previous}
            aria-label={t.player.previous}
            onClick={() => toggle(previous)}
          >
            <Icon name="previous" size={24} />
          </button>
          <button
            type="button"
            className="pad pad--control"
            disabled={!loaded}
            aria-label={playLabel}
            onClick={() => toggle(loaded)}
          >
            <Icon name={isPlaying ? 'pause' : 'play'} size={26} />
          </button>
          <button
            type="button"
            className="pad pad--control"
            disabled={!next}
            aria-label={t.player.next}
            onClick={() => toggle(next)}
          >
            <Icon name="next" size={24} />
          </button>
        </div>
        <label className="fader">
          <Icon name="volume" size={22} />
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
      </div>

      <Platter
        track={next}
        spinning={false}
        label={t.home.upNext}
        onPress={() => toggle(next)}
      />
    </section>
  );
}
