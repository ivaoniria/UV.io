import { View, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { useTheme } from '../context/ThemeContext';
import { LOADING_MESSAGE } from '../constants/strings';

export function LoadingView() {
  const { theme } = useTheme();
  return (
    <View style={styles.container}>
      <ActivityIndicator size="large" color={theme.spinner} />
      <Text style={[styles.text, { color: theme.textSub }]}>
        {LOADING_MESSAGE}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { alignItems: 'center', paddingVertical: 48 },
  text: { marginTop: 16, fontSize: 14, textAlign: 'center', letterSpacing: 0.3 },
});
