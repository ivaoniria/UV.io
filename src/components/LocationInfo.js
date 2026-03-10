import { Text, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';

export function LocationInfo({ coords, updatedAt }) {
  const { theme } = useTheme();
  if (!coords) return null;

  const time = updatedAt ? updatedAt.toLocaleTimeString() : '';

  return (
    <Text style={[styles.text, { color: theme.textFaint }]}>
      📍 {coords.latitude.toFixed(3)}°, {coords.longitude.toFixed(3)}°
      {time ? `  ·  ${time}` : ''}
    </Text>
  );
}

const styles = StyleSheet.create({
  text: { textAlign: 'center', fontSize: 11, marginTop: 10, marginBottom: 10 },
});
