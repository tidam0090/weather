import { useEffect, useState } from 'react';
import { getCurrentWeather } from '../services/weatherApi';

export function useWeather(city, refreshKey = 0) {
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();
    setLoading(true);
    setError('');
    getCurrentWeather(city, controller.signal)
      .then(data => setWeather(data))
      .catch(err => {
        if (err.name !== 'AbortError') setError(err.message || 'Unable to load weather right now.');
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });
    return () => controller.abort();
  }, [city, refreshKey]);

  return { weather, loading, error };
}
