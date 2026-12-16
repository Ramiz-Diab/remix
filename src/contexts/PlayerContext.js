import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';

const PlayerContext = createContext(null);

// One shared <audio>: only one preview can ever play, and it keeps going between pages.
export function PlayerProvider({ children }) {
  const [audio] = useState(() => {
    const element = new Audio();
    element.preload = 'metadata';
    return element;
  });
  const [current, setCurrent] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isBuffering, setIsBuffering] = useState(false);
  const [failed, setFailed] = useState(false);
  const [volume, setVolume] = useState(1);
  // The home deck is a full player itself, so the bottom bar hides while it is visible.
  const [deckInView, setDeckInView] = useState(false);

  useEffect(() => {
    const handlers = {
      play: () => setIsPlaying(true),
      pause: () => setIsPlaying(false),
      ended: () => setIsPlaying(false),
      waiting: () => setIsBuffering(true),
      playing: () => {
        setIsBuffering(false);
        setFailed(false);
      },
      error: () => {
        if (!audio.getAttribute('src')) return;
        setIsBuffering(false);
        setIsPlaying(false);
        setFailed(true);
      },
    };
    Object.entries(handlers).forEach(([name, fn]) => audio.addEventListener(name, fn));
    return () => {
      Object.entries(handlers).forEach(([name, fn]) => audio.removeEventListener(name, fn));
      audio.pause();
    };
  }, [audio]);

  useEffect(() => {
    audio.volume = volume;
  }, [audio, volume]);

  const start = useCallback(() => {
    const promise = audio.play();
    if (promise) {
      promise.catch((error) => {
        if (error.name === 'AbortError') return; // another track was chosen meanwhile
        setIsBuffering(false);
        setIsPlaying(false);
        if (error.name !== 'NotAllowedError') setFailed(true);
      });
    }
  }, [audio]);

  const toggle = useCallback(
    (track) => {
      if (!track?.link) return;
      if (current?.id === track.id && !failed) {
        if (audio.paused) start();
        else audio.pause();
        return;
      }
      setCurrent(track);
      setFailed(false);
      setIsBuffering(true);
      audio.src = track.link;
      start();
    },
    [audio, current, failed, start]
  );

  const close = useCallback(() => {
    audio.pause();
    audio.removeAttribute('src');
    audio.load();
    setCurrent(null);
    setFailed(false);
    setIsBuffering(false);
  }, [audio]);

  const value = useMemo(
    () => ({ audio, current, isPlaying, isBuffering, failed, volume, setVolume, toggle, close, deckInView, setDeckInView }),
    [audio, current, isPlaying, isBuffering, failed, volume, toggle, close, deckInView]
  );

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>;
}

export const usePlayer = () => useContext(PlayerContext);

// Kept out of the context so only the clocks re-render several times a second.
export function usePlayerTime() {
  const { audio, current } = usePlayer();
  const [time, setTime] = useState({ position: 0, duration: 0 });

  useEffect(() => {
    const update = () =>
      setTime({
        position: audio.currentTime,
        duration: Number.isFinite(audio.duration) ? audio.duration : 0,
      });
    const events = ['timeupdate', 'durationchange', 'seeked', 'emptied'];
    update();
    events.forEach((name) => audio.addEventListener(name, update));
    return () => events.forEach((name) => audio.removeEventListener(name, update));
  }, [audio, current]);

  return time;
}
