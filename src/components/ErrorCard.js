import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';

export function ErrorCard({ message }) {
  const { theme } = useTheme();
  if (!message) return null;

  return (
    <View style={[styles.container, { backgroundColor: theme.errorBg, borderColor: theme.errorBorder }]}>
      <Text style={styles.icon}>⚠️</Text>
      <Text style={[styles.text, { color: theme.errorText }]}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
  },
  icon: { fontSize: 16, marginRight: 10, marginTop: 1 },
  text: { flex: 1, fontSize: 14, lineHeight: 21 },
});
