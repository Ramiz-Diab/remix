import { useLanguage } from '../../contexts/LanguageContext';
import { usePlayer, usePlayerTime } from '../../contexts/PlayerContext';
import { formatTime } from '../../lib/tracks';
import './Seek.css';

export default function Seek({ className = '' }) {
  const { t } = useLanguage();
  const { audio } = usePlayer();
  const { position, duration } = usePlayerTime();
  const played = duration ? (position / duration) * 100 : 0;

  return (
    <div className={`seek ${className}`} dir="ltr">
      <span className="num">{formatTime(position)}</span>
      <input
        type="range"
        min="0"
        max={duration || 1}
        step="1"
        value={Math.min(position, duration || 1)}
        disabled={!duration}
        aria-label={t.player.seek}
        aria-valuetext={`${formatTime(position)} / ${formatTime(duration)}`}
        style={{ '--played': `${played}%` }}
        onChange={(event) => { audio.currentTime = Number(event.target.value); }}
      />
      <span className="num">{formatTime(duration)}</span>
    </div>
  );
}
