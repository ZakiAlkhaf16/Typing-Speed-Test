import { useState, useEffect } from 'react';
import type { PassageData } from '../types';

export function usePassages() {
  const [data, setData] = useState<PassageData | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    // fetch('/data.json') works because it's served from the public/ root —
    // true for both CRA and Vite as long as the file sits directly in public/
    fetch('/data.json')
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Failed to load passages: ${res.status}`);
        }
        return res.json() as Promise<PassageData>;
      })
      .then((json) => {
        if (!cancelled) {
          setData(json);
          setLoading(false);
        }
      })
      .catch((err: Error) => {
        if (!cancelled) {
          setError(err.message);
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return { data, loading, error };
}