import { useId } from 'react';
import { useRemixes } from '../../contexts/RemixesContext';
import './Pattern.css';

// Each remix gets its own tile: ground, outer star, middle star, small shapes,
// the two colours its sound lights up in, how many tiles fit across the cover, and how
// sharp the star's points are.
const DESIGNS = [
  { ground: '#5b1420', colors: ['#f0a23b', '#b3263a', '#fff1d6'], lights: ['#ffb03b', '#f0435a'], across: 3, depth: 0.765 },
  { ground: '#14524f', colors: ['#f4ead2', '#1f8a80', '#ffc63d'], lights: ['#2fc4b2', '#ffd466'], across: 4, depth: 0.62 },
  { ground: '#7a1f2b', colors: ['#e8643c', '#ffd9a0', '#7a1f2b'], lights: ['#ff7043', '#ffc98a'], across: 4, depth: 0.765 },
  { ground: '#0d5c63', colors: ['#37b3a2', '#f4efd9', '#0d5c63'], lights: ['#2fc4b2', '#b4f0c8'], across: 6, depth: 0.765 },
  { ground: '#1f3fa8', colors: ['#ffc63d', '#1f3fa8', '#f7f1e3'], lights: ['#5c8dff', '#9be0ff'], across: 3, depth: 0.765 },
  { ground: '#3b2166', colors: ['#c792ff', '#3b2166', '#ffc63d'], lights: ['#b07cff', '#ff8fc7'], across: 5, depth: 0.68 },
];

export const BRAND_COLORS = ['#ffc63d', '#d9482b', '#fff3d0'];
export const BRAND_LIGHTS = ['#ffc63d', '#ff7a45'];

export function useDesign(track) {
  const { remixes } = useRemixes();
  if (!track) return null;
  const index = remixes.findIndex((item) => item.id === track.id);
  return DESIGNS[Math.max(0, index) % DESIGNS.length];
}

// An eight-pointed star centred on 0,0. A depth of 0.765 makes the stars lock together into crosses.
export function starPath(radius, depth = 0.765, turn = 0) {
  const points = Array.from({ length: 16 }, (_, i) => {
    const angle = ((i * 22.5 + turn) * Math.PI) / 180;
    const r = i % 2 ? radius * depth : radius;
    return `${(r * Math.cos(angle)).toFixed(2)} ${(r * Math.sin(angle)).toFixed(2)}`;
  });
  return `M${points.join('L')}Z`;
}

const DIAMOND = 'M0-17 17 0 0 17-17 0Z';

// One 100 x 100 star with its rings, centred on 0,0.
export function Star({ colors, depth }) {
  return (
    <>
      <path d={starPath(54.2, depth)} fill={colors[0]} />
      <path d={starPath(36, depth)} fill={colors[1]} />
      <path className="pattern-core" d={starPath(17, 0.6, 22.5)} fill={colors[2]} />
    </>
  );
}

export function TileDefs({ id, colors, ground, depth, size = 100 }) {
  return (
    <pattern id={id} width={size} height={size} patternUnits="userSpaceOnUse" viewBox="0 0 100 100">
      <rect width="100" height="100" fill={ground} />
      <g transform="translate(50 50)"><Star colors={colors} depth={depth} /></g>
      {[[0, 0], [100, 0], [0, 100], [100, 100]].map(([x, y]) => (
        <path key={`${x}-${y}`} d={DIAMOND} transform={`translate(${x} ${y})`} fill={colors[2]} />
      ))}
    </pattern>
  );
}

// The remix's cover art. Its small stars turn while it plays.
export default function Cover({ track, active = false, thumb = false, className = '' }) {
  const id = useId();
  const { ground, colors, across, depth } = useDesign(track);
  return (
    <svg
      className={`cover ${active ? 'is-active' : ''} ${thumb ? 'cover--thumb' : ''} ${className}`}
      viewBox={thumb ? '0 0 300 300' : '0 0 600 600'}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      <defs><TileDefs id={id} ground={ground} colors={colors} depth={depth} size={600 / across} /></defs>
      <rect width="600" height="600" fill={`url(#${id})`} />
    </svg>
  );
}

export function StarMark({ size = 28 }) {
  return (
    <svg className="star-mark" width={size} height={size} viewBox="-55 -55 110 110" aria-hidden="true" focusable="false">
      <Star colors={BRAND_COLORS} />
    </svg>
  );
}

// A still strip of the pattern, for edges.
export function PatternStrip() {
  const id = useId();
  return (
    <svg className="pattern-strip" width="100%" height="36" aria-hidden="true" focusable="false">
      <defs><TileDefs id={id} ground="#101a33" colors={['#2c3c6e', '#182444', '#2c3c6e']} size={36} /></defs>
      <rect width="100%" height="36" fill={`url(#${id})`} />
    </svg>
  );
}
