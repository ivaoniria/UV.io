import { ThemeProvider } from './src/context/ThemeContext';
import { UvMeterScreen } from './src/screens/UvMeterScreen';
import { ErrorBoundary } from './src/components/ErrorBoundary';

export default function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <UvMeterScreen />
      </ThemeProvider>
    </ErrorBoundary>
  );
}

