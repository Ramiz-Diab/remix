import { useMemo } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { usePlayer, usePlayerTime } from '../../contexts/PlayerContext';
import { formatTime } from '../../lib/tracks';
import './Wave.css';

// A steady pattern per track, so each remix keeps the same bars everywhere on the site.
function barHeights(seed, count) {
  let state = [...seed].reduce((sum, ch) => (sum * 31 + ch.charCodeAt(0)) >>> 0, 7);
  const random = () => {
    state = (state * 1664525 + 1013904223) >>> 0;
    return state / 4294967296;
  };
  const beat = 5 + Math.floor(random() * 4);
  return Array.from({ length: count }, (_, i) => {
    const swell = 0.5 + 0.5 * Math.sin((i / count) * Math.PI * (3 + (beat % 3)) + beat);
    const hit = i % beat === 0 ? 0.3 : 0;
    return Math.min(1, 0.16 + swell * 0.36 + random() * 0.3 + hit);
  });
}

// Bars that dance while a remix plays and fill up as it goes on.
// With `seekable`, pressing anywhere on them jumps to that moment.
export default function Wave({ track, bars = 64, seekable = false, className = '' }) {
  const { t } = useLanguage();
  const { audio, current, isPlaying } = usePlayer();
  const { position, duration } = usePlayerTime();
  const heights = useMemo(() => barHeights(track?.id ?? 'remix', bars), [track?.id, bars]);
  const isCurrent = Boolean(track) && current?.id === track.id;
  const progress = isCurrent && duration ? position / duration : 0;

  return (
    <div className={`wave ${isCurrent && isPlaying ? 'is-playing' : ''} ${isCurrent ? 'is-current' : ''} ${className}`} dir="ltr">
      <div className="wave-bars" style={{ '--bars': bars }} aria-hidden="true">
        {heights.map((height, i) => (
          <i
            key={i}
            className={i / bars < progress ? 'is-played' : ''}
            style={{ height: `${Math.round(height * 100)}%` }}
          />
        ))}
      </div>
      {seekable && isCurrent && duration > 0 && (
        <input
          type="range"
          min="0"
          max={duration}
          step="1"
          value={Math.min(position, duration)}
          aria-label={t.player.seek}
          aria-valuetext={`${formatTime(position)} / ${formatTime(duration)}`}
          onChange={(event) => { audio.currentTime = Number(event.target.value); }}
        />
      )}
    </div>
  );
}
