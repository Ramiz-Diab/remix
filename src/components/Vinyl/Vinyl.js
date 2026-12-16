import { sleeveStyle } from '../Cover/Cover';
import './Vinyl.css';

// A dark sleeve would make the label vanish into the record, so its colours swap.
function labelStyle(index) {
  const style = sleeveStyle(index);
  return style['--paper'] === '#232327'
    ? { '--paper': style['--ink'], '--ink': style['--paper'] }
    : style;
}

export default function Vinyl({ track, spinning = false, className = '' }) {
  return (
    <div
      className={`vinyl ${spinning ? 'is-spinning' : ''} ${className}`}
      style={labelStyle(track?.index)}
      aria-hidden="true"
    >
      <div className="vinyl-disc">
        <div className="vinyl-label">
          {track && <b dir="auto">{track.title}</b>}
          <i />
          {track?.artist && <span dir="auto">{track.artist}</span>}
        </div>
      </div>
    </div>
  );
}
