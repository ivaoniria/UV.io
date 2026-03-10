import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { NO_UV_MESSAGE } from '../constants/strings';

export function NoUvMessage() {
  const { theme } = useTheme();
  return (
    <View style={styles.row}>
      <Text style={styles.icon}>🌙</Text>
      <Text style={[styles.text, { color: theme.textSub }]} numberOfLines={2}>
        {NO_UV_MESSAGE}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 18,
    paddingHorizontal: 2,
  },
  icon: { fontSize: 18, marginRight: 10 },
  text: { flex: 1, fontSize: 13, lineHeight: 19 },
});
