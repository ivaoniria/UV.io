import { StyleSheet } from 'react-native';

export function getStyles(theme) {
  return StyleSheet.create({
    root:     { flex: 1 },
    safeArea: { flex: 1 },
    topSection: {
      flex: 1,
      alignItems: 'center',
      justifyContent: 'center',
      paddingHorizontal: 16,
    },
    bottomSection: {
      paddingHorizontal: 20,
      paddingTop: 4,
      paddingBottom: 20,
    },
    footer: {
      textAlign: 'center',
      fontSize: 11,
      color: theme.textFaint,
      letterSpacing: 0.3,
      marginTop: 8,
    },
    brand: {
      textAlign: 'center',
      fontSize: 11,
      color: theme.textFaint,
      letterSpacing: 0.8,
      marginTop: 2,
      marginBottom: 4,
      fontStyle: 'italic',
    },
  });
}
