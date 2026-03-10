import { MAX_UV } from '../constants/uvScale';
import {
  ERR_INVALID_COORDS,
  ERR_NO_UV_DATA,
  ERR_INVALID_UV,
  ERR_TIMEOUT,
  errHttp,
} from '../constants/strings';

const BASE_URL = 'https://api.open-meteo.com/v1/forecast';

export async function fetchUvIndex(latitude, longitude) {
  if (
    !Number.isFinite(latitude) || !Number.isFinite(longitude) ||
    latitude < -90 || latitude > 90 ||
    longitude < -180 || longitude > 180
  ) {
    throw new Error(ERR_INVALID_COORDS);
  }

  const url =
    `${BASE_URL}` +
    `?latitude=${latitude.toFixed(4)}` +
    `&longitude=${longitude.toFixed(4)}` +
    `&current=uv_index` +
    `&timezone=auto` +
    `&forecast_days=1`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10_000);

  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) {
      throw new Error(errHttp(res.status));
    }

    const json = await res.json();
    const uv = json?.current?.uv_index;

    if (uv == null) {
      throw new Error(ERR_NO_UV_DATA);
    }

    if (typeof uv !== 'number' || !isFinite(uv) || uv < 0 || uv > MAX_UV * 2) {
      throw new Error(ERR_INVALID_UV);
    }

    return uv;
  } catch (err) {
    if (err.name === 'AbortError') throw new Error(ERR_TIMEOUT);
    throw err;
  } finally {
    clearTimeout(timer);
  }
}
