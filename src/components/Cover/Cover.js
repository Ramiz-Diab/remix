import './Cover.css';

// Every remix gets a sleeve drawn from its place in the catalogue: one colour pair, one motif.
export const SLEEVES = [
  { paper: '#f7c9d4', ink: '#8c1d3f' },
  { paper: '#0f5a4c', ink: '#f2e2ae' },
  { paper: '#f27a3f', ink: '#3a1204' },
  { paper: '#3550c4', ink: '#cfdcff' },
  { paper: '#c3e4d1', ink: '#0d4534' },
  { paper: '#232327', ink: '#ffcb3d' },
];

const range = (n) => Array.from({ length: n }, (_, i) => i);

// Motifs stay in the lower half so they never run behind the title.
const MOTIFS = [
  // Grooves
  () => range(6).map((i) => (
    <circle key={i} cx="66" cy="98" r={5 + i * 7.5} fill="none" stroke="currentColor" strokeWidth="3.4" />
  )),
  // Eight-pointed stars
  () => range(5).map((i) => {
    const side = 58 - i * 11.5;
    const box = { x: 62 - side / 2, y: 95 - side / 2, width: side, height: side };
    return (
      <g key={i} fill={i % 2 ? 'var(--paper)' : 'currentColor'}>
        <rect {...box} />
        <rect {...box} transform="rotate(45 62 95)" />
      </g>
    );
  }),
  // Equaliser
  () => [22, 40, 31, 50, 37, 46, 26, 34].map((h, i) => (
    <rect key={i} x={8 + i * 10.8} y={94 - h} width="7.6" height={h} fill="currentColor" />
  )),
  // Half discs
  () => range(8).map((i) => {
    const x = 8 + (i % 4) * 21;
    const y = i < 4 ? 71 : 94;
    return <path key={i} d={`M${x} ${y}a10.5 10.5 0 0 1 21 0Z`} fill="currentColor" opacity={(i + (i < 4 ? 0 : 1)) % 2 ? 0.45 : 1} />;
  }),
  // Rays
  () => range(11).map((i) => {
    const point = (angle) => `${50 + 46 * Math.cos(angle)},${100 - 46 * Math.sin(angle)}`;
    const start = (i / 11) * Math.PI;
    return <polygon key={i} points={`50,100 ${point(start + 0.07)} ${point(start + 0.215)}`} fill="currentColor" />;
  }),
  // Waves
  () => range(6).map((i) => (
    <path
      key={i}
      d={`M-4 ${50 + i * 9}q13.5 -14 27 0t27 0 27 0 27 0`}
      fill="none"
      stroke="currentColor"
      strokeWidth="3.4"
    />
  )),
];

export function sleeveStyle(index = 0) {
  const { paper, ink } = SLEEVES[index % SLEEVES.length];
  return { '--paper': paper, '--ink': ink };
}

export default function Cover({ track, mini = false, className = '' }) {
  const index = track.index ?? 0;
  return (
    <div
      className={`cover ${mini ? 'cover--mini' : ''} ${className}`}
      style={sleeveStyle(index)}
      aria-hidden="true"
    >
      <svg viewBox={mini ? '36 56 40 40' : '0 0 100 100'} preserveAspectRatio="xMidYMid slice">
        {MOTIFS[index % MOTIFS.length]()}
      </svg>
      {!mini && (
        <div className="cover-text" dir="auto">
          <strong>{track.title}</strong>
          {track.artist && <span>{track.artist}</span>}
        </div>
      )}
    </div>
  );
}
