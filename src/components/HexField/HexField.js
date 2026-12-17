import { useEffect, useRef, useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { usePlayer, usePlayerTime } from '../../contexts/PlayerContext';
import { formatTime } from '../../lib/tracks';
import { BRAND_LIGHTS, useDesign } from '../Pattern/Pattern';
import './HexField.css';

const SQRT3 = Math.sqrt(3);
const DOT_FILL = '#24325c';
const DOT_SIZE = 0.15;

const HEXAGON = new Path2D();
for (let i = 0; i < 6; i += 1) {
  const angle = ((i * 60 + 30) * Math.PI) / 180;
  HEXAGON.lineTo(Math.cos(angle), Math.sin(angle));
}
HEXAGON.closePath();

const channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const mix = (from, to, amount) =>
  `rgb(${from.map((value, i) => Math.round(value + (to[i] - value) * amount)).join(' ')})`;

// Sound levels measured from the clip by scripts/make_preview.py.
function useLevels(track) {
  const [levels, setLevels] = useState(null);
  const id = track?.id;
  useEffect(() => {
    setLevels(null);
    if (!id) return undefined;
    const request = new AbortController();
    fetch(`/previews/${id}.json`, { signal: request.signal })
      .then((response) => response.json())
      .then(setLevels)
      .catch(() => {}); // without them the field keeps its resting wave
    return () => request.abort();
  }, [id]);
  return levels;
}

// The slow wave shown when nothing is playing.
const restLevel = (x, seconds) =>
  0.4 + 0.17 * Math.sin(x * 9 + 0.4 - seconds * 0.9) + 0.13 * Math.sin(x * 21 + 2 + seconds * 0.6);

// How loud the sound is at `x` (0 bass to 1 treble) at `time` seconds.
function levelAt({ fps, frames }, time, x) {
  const frame = frames[Math.min(frames.length - 1, Math.max(0, Math.floor(time * fps)))];
  const place = x * (frame.length - 1);
  const left = Math.floor(place);
  const a = Number(frame[left]);
  const b = Number(frame[Math.min(left + 1, frame.length - 1)]);
  return (a + (b - a) * (place - left)) / 9;
}

// A field of small hexagons. In the strip along its lower edge they grow with the sound, from
// the bass on the left to the treble on the right, in the colours of the remix. With `seekable`,
// pressing the strip jumps to that moment. `children` sit on top of the field.
// For visitors who ask for less motion, the resting wave stands still and the sound moves the
// hexagons more softly: that motion only starts when they press play.
export default function HexField({ track, radius = 13, rows = 9, seekable = false, className = '', children }) {
  const { t } = useLanguage();
  const { audio, current, isPlaying } = usePlayer();
  const { position, duration } = usePlayerTime();
  const canvasRef = useRef(null);
  const glow = useRef(new Map());
  const levels = useLevels(track);
  const design = useDesign(track);
  const isCurrent = Boolean(track) && current?.id === track.id;
  const playing = isCurrent && isPlaying;
  const lights = design?.lights ?? BRAND_LIGHTS;
  const strip = rows * radius * 1.5 + radius * 0.5;

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const [from, to] = lights.map(channels);
    const middle = (rows - 1) / 2;
    const columnWidth = radius * SQRT3;
    const moves = playing || !calm;
    const [rise, fall] = calm ? [0.25, 0.08] : [0.55, 0.12];
    let frame = 0;

    const draw = () => {
      const { clientWidth: width, clientHeight: height } = canvas;
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== Math.round(width * scale) || canvas.height !== Math.round(height * scale)) {
        canvas.width = Math.round(width * scale);
        canvas.height = Math.round(height * scale);
      }
      context.setTransform(1, 0, 0, 1, 0, 0);
      context.clearRect(0, 0, canvas.width, canvas.height);

      const time = audio.currentTime;
      const seconds = moves ? performance.now() / 1000 : 0;
      const lines = Math.ceil(height / (radius * 1.5)) + 1;
      const columns = Math.ceil(width / columnWidth) + 1;

      for (let row = 0; row < lines; row += 1) {
        const y = height - radius - row * radius * 1.5;
        for (let column = 0; column <= columns; column += 1) {
          const x = column * columnWidth + (row % 2 ? columnWidth / 2 : 0);
          const across = Math.min(1, x / width);
          let light = 0;
          if (row < rows) {
            const level = playing && levels ? levelAt(levels, time, across) ** 1.4 : restLevel(across, seconds);
            const reach = level * 1.3 - Math.abs(row - middle) / (middle + 1);
            const target = Math.min(1, Math.max(0, reach * 1.8));
            const key = row * 1000 + column;
            const before = glow.current.get(key) ?? target;
            // Grow at once, shrink slowly.
            light = moves ? before + (target - before) * (target > before ? rise : fall) : target;
            glow.current.set(key, light);
          }

          const size = radius * (DOT_SIZE + light * (0.94 - DOT_SIZE));
          context.setTransform(scale * size, 0, 0, scale * size, scale * x, scale * y);
          context.fillStyle = light > 0.03 ? mix(from, to, across) : DOT_FILL;
          context.fill(HEXAGON);
        }
      }
    };

    const loop = () => {
      draw();
      frame = requestAnimationFrame(loop);
    };

    draw();
    const resize = new ResizeObserver(draw);
    resize.observe(canvas);
    // Only animate while the field is on screen.
    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (moves && entry.isIntersecting) loop();
    });
    visibility.observe(canvas);
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      visibility.disconnect();
    };
  }, [audio, lights, levels, playing, radius, rows]);

  return (
    <div
      className={`hex-field ${playing ? 'is-playing' : ''} ${className}`}
      style={{ '--strip': `${strip}px` }}
    >
      <canvas ref={canvasRef} aria-hidden="true" />
      {children}
      <div className="hex-strip" dir="ltr">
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
    </div>
  );
}
