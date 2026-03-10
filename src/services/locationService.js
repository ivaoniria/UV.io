import * as Location from 'expo-location';
import { ERR_LOCATION_PERMISSION } from '../constants/strings';

export async function requestLocationPermission() {
  const { status: current } = await Location.getForegroundPermissionsAsync();
  if (current === 'granted') return;

  const { status } = await Location.requestForegroundPermissionsAsync();
  if (status !== 'granted') {
    throw new Error(ERR_LOCATION_PERMISSION);
  }
}

export async function getCurrentCoords() {
  const last = await Location.getLastKnownPositionAsync({
    maxAge: 5 * 60 * 1000,
    requiredAccuracy: 5000,
  });
  if (last) return last.coords;

  const loc = await Location.getCurrentPositionAsync({
    accuracy: Location.Accuracy.Low,
  });
  return loc.coords;
}
