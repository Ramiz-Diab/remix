import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { collection, disableNetwork, enableNetwork, onSnapshot } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { toTrack } from '../lib/tracks';

const RemixesContext = createContext(null);
const SLOW_CONNECTION_MS = 12000;

export function RemixesProvider({ children }) {
  const [remixes, setRemixes] = useState([]);
  const [status, setStatus] = useState('loading'); // loading | ready | error
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    setStatus('loading');
    // While offline Firestore keeps waiting without reporting an error.
    const timer = setTimeout(
      () => setStatus((current) => (current === 'loading' ? 'error' : current)),
      SLOW_CONNECTION_MS
    );

    const unsubscribe = onSnapshot(
      collection(db, 'remix'),
      (snapshot) => {
        if (snapshot.empty && snapshot.metadata.fromCache) return;
        setRemixes(snapshot.docs.map((doc, index) => toTrack(doc.id, doc.data(), index)));
        setStatus('ready');
      },
      (error) => {
        console.error('Could not load remixes:', error.code);
        setStatus('error');
      }
    );

    return () => {
      clearTimeout(timer);
      unsubscribe();
    };
  }, [attempt]);

  // Restarting the connection skips Firestore's growing wait between its own attempts.
  const retry = useCallback(async () => {
    setStatus('loading');
    await disableNetwork(db);
    await enableNetwork(db);
    setAttempt((n) => n + 1);
  }, []);
  const value = useMemo(() => ({ remixes, status, retry }), [remixes, status, retry]);

  return <RemixesContext.Provider value={value}>{children}</RemixesContext.Provider>;
}

export const useRemixes = () => useContext(RemixesContext);
