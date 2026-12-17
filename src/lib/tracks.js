// Names are stored as "Artist - Title"; some have a title only.
export function splitName(name) {
  const match = /^(.+?)\s+[-–—]\s+(.+)$/.exec(name);
  return match
    ? { artist: match[1].trim(), title: match[2].trim() }
    : { artist: '', title: name };
}

// Demo price for remixes that have none in the database.
const DEFAULT_PRICE = 4;

export function toTrack(id, data, index) {
  const name = data.name || 'Unknown';
  return {
    id,
    index,
    name,
    ...splitName(name),
    description: data.description || '',
    price: Number(data.price) || DEFAULT_PRICE,
    link: `/previews/${id}.mp3`, // a 30-second clip, never the full song
  };
}

export function formatPrice(value, language) {
  const amount = Number.isInteger(value) ? String(value) : value.toFixed(2);
  return language === 'ar' ? `${amount} $` : `$${amount}`;
}

export function formatTime(seconds) {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const whole = Math.floor(seconds);
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
}
