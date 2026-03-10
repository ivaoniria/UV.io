import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';

export function UvAdviceCard({ category }) {
  const { theme } = useTheme();
  if (!category) return null;

  return (
    <View style={styles.row}>
      <View style={[styles.dot, { backgroundColor: category.color }]} />
      <Text style={[styles.text, { color: theme.textSub }]} numberOfLines={2}>
        <Text style={{ color: category.color, fontWeight: '700' }}>{category.label}  </Text>
        {category.advice}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 18,
    paddingHorizontal: 2,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginTop: 5,
    marginRight: 10,
    flexShrink: 0,
  },
  text: { flex: 1, fontSize: 13, lineHeight: 19 },
});
