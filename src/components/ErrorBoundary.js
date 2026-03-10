import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { DARK } from '../constants/colors';
import { ERROR_BOUNDARY_TITLE, ERROR_BOUNDARY_FALLBACK } from '../constants/strings';

export class ErrorBoundary extends React.Component {
  state = { hasError: false, message: '' };

  static getDerivedStateFromError(error) {
    return { hasError: true, message: error?.message ?? ERROR_BOUNDARY_FALLBACK };
  }

  render() {
    if (this.state.hasError) {
      return (
        <View style={styles.container}>
          <Text style={styles.title}>{ERROR_BOUNDARY_TITLE}</Text>
          <Text style={styles.message}>{this.state.message}</Text>
        </View>
      );
    }
    return this.props.children;
  }
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    backgroundColor: DARK.bgGradient[0],
  },
  title:   { color: DARK.errorText,  fontSize: 20, fontWeight: '700', marginBottom: 8 },
  message: { color: DARK.textSub,    fontSize: 14, textAlign: 'center' },
});
