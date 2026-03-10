import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useTheme } from '../context/ThemeContext';
import { NEUTRAL } from '../constants/colors';
import { BUTTON_MEASURE, BUTTON_MEASURING } from '../constants/strings';

export function MeasureButton({ onPress, loading, uvColor = NEUTRAL.buttonDefault }) {
  const { theme, isDark } = useTheme();

  if (loading) {
    return (
      <View style={[styles.base, styles.disabled, { backgroundColor: theme.disabledBg, borderColor: theme.disabledBorder }]}>
        <Text style={[styles.label, { color: theme.disabledText }]}>{BUTTON_MEASURING}</Text>
      </View>
    );
  }

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.85}
      style={[styles.base, styles.shadow, { shadowColor: uvColor }]}
    >
      <LinearGradient
        colors={isDark ? [uvColor + 'CC', uvColor + '88'] : [uvColor + 'FF', uvColor + 'EE']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={styles.gradient}
      >
        <Text style={styles.label}>{BUTTON_MEASURE}</Text>
      </LinearGradient>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    height: 46,
    borderRadius: 18,
    marginTop: 18,
    marginBottom: 18,
    justifyContent: 'center',
    overflow: 'hidden',
  },
  shadow: {
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.55,
    shadowRadius: 14,
    elevation: 0,
  },
  gradient: {
    flex: 1,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    color: NEUTRAL.white,
    fontSize: 15,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  disabled: {
    alignItems: 'center',
    borderWidth: 1,
  },
});
