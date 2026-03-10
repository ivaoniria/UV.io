import { View, Text, StyleSheet } from 'react-native';
import { UV_SCALE, MAX_UV } from '../constants/uvScale';
import { useTheme } from '../context/ThemeContext';

export function UvScaleList() {
  const { theme } = useTheme();
  return (
    <View style={[styles.strip, { borderColor: theme.chipBorder }]}>
      {UV_SCALE.map((s) => {
        const rangeEnd = s.to > MAX_UV ? `${MAX_UV}+` : String(s.to);
        return (
          <View key={s.label} style={styles.item}>
            <View style={[styles.dot, { backgroundColor: s.color }]} />
            <View>
              <Text style={[styles.label, { color: s.color }]}>{s.label}</Text>
              <Text style={[styles.range, { color: theme.textFaint }]}>{s.from}–{rangeEnd}</Text>
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  strip: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 18,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderBottomWidth: 1,
  },
  item: { flexDirection: 'row', alignItems: 'center' },
  dot: { width: 8, height: 8, borderRadius: 4, marginRight: 5, flexShrink: 0 },
  label: { fontSize: 11, fontWeight: '700' },
  range: { fontSize: 10, marginTop: 1 },
});
