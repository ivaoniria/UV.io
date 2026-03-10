import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { APP_TITLE } from '../constants/strings';

export function Header() {
  const { theme, toggle } = useTheme();
  return (
    <View style={[styles.bar, { borderBottomColor: theme.chipBorder }]}>
      <Text style={[styles.title, { color: theme.text }]}>{APP_TITLE}</Text>
      <TouchableOpacity
        onPress={toggle}
        activeOpacity={0.7}
        style={[styles.toggle, { backgroundColor: theme.toggleBg, borderColor: theme.toggleBorder }]}
      >
        <Text style={styles.toggleIcon}>{theme.toggleIcon}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderBottomWidth: 1,
  },
  title: { fontSize: 20, fontWeight: '800', letterSpacing: 1 },
  toggle: {
    width: 38,
    height: 38,
    borderRadius: 19,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  toggleIcon: { fontSize: 17 },
});


