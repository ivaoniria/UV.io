import { useState, useEffect, useCallback, useRef } from 'react';
import {
  requestLocationPermission,
  getCurrentCoords,
} from '../services/locationService';
import { fetchUvIndex } from '../services/uvApiService';
import { ERR_UNKNOWN } from '../constants/strings';

export function useUvMeasurement() {
  const [uvIndex,   setUvIndex]   = useState(null);
  const [loading,   setLoading]   = useState(false);
  const [error,     setError]     = useState(null);
  const [coords,    setCoords]    = useState(null);
  const [updatedAt, setUpdatedAt] = useState(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => { mountedRef.current = false; };
  }, []);

  const measure = useCallback(async () => {
    setLoading(true);

    try {
      await requestLocationPermission();

      const { latitude, longitude } = await getCurrentCoords();
      if (!mountedRef.current) return;
      setCoords({ latitude, longitude });

      const uv = await fetchUvIndex(latitude, longitude);
      if (!mountedRef.current) return;
      setUvIndex(uv);
      setUpdatedAt(new Date());
      setError(null);
    } catch (e) {
      if (!mountedRef.current) return;
      setError(e.message ?? ERR_UNKNOWN);
    } finally {
      if (mountedRef.current) setLoading(false);
    }
  }, []);

  useEffect(() => {
    measure();
  }, [measure]);

  return { uvIndex, loading, error, coords, updatedAt, measure };
}
