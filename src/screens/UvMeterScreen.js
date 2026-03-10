import { useMemo } from 'react';
import { View, Text, StatusBar } from 'react-native';
import { SafeAreaView, SafeAreaProvider } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';

import { useUvMeasurement } from '../hooks/useUvMeasurement';
import { getCategory }      from '../utils/uvHelpers';
import { useTheme }         from '../context/ThemeContext';

import { Header }         from '../components/Header';
import { ErrorCard }      from '../components/ErrorCard';
import { UvAdviceCard }   from '../components/UvAdviceCard';
import { NoUvMessage }    from '../components/NoUvMessage';
import { UvScaleList }    from '../components/UvScaleList';
import { LocationInfo }   from '../components/LocationInfo';
import { MeasureButton }  from '../components/MeasureButton';
import { Gauge }          from '../components/Gauge/Gauge';
import { UvHero }         from '../components/UvHero';
import { NEUTRAL }        from '../constants/colors';

import { getStyles } from './uvMeterStyles';
import { FOOTER_ATTRIBUTION, FOOTER_BRAND } from '../constants/strings';

export function UvMeterScreen() {
  const { uvIndex, loading, error, coords, updatedAt, measure } =
    useUvMeasurement();
  const { theme } = useTheme();
  const styles    = useMemo(() => getStyles(theme), [theme]);
  const category   = getCategory(uvIndex);
  const uvColor    = category?.color ?? NEUTRAL.buttonDefault;
  const gaugeColor = category?.color ?? NEUTRAL.gaugeFallback;
  const isNight   = uvIndex !== null && uvIndex === 0;

  return (
    <SafeAreaProvider>
      <LinearGradient colors={theme.bgGradient} style={styles.root}>
        <SafeAreaView style={styles.safeArea}>
          <StatusBar barStyle={theme.statusBar} backgroundColor="transparent" translucent />

          <Header />

          <View style={styles.topSection}>
            <UvHero uv={uvIndex} category={category} loading={loading} />
            <Gauge uv={uvIndex} color={gaugeColor} />
          </View>

          <View style={styles.bottomSection}>
            <ErrorCard message={error} />
            {isNight && <NoUvMessage />}
            {!isNight && <UvAdviceCard category={category} />}
            <UvScaleList />
            <LocationInfo coords={coords} updatedAt={updatedAt} />
            <MeasureButton onPress={measure} loading={loading} uvColor={uvColor} />

            <Text style={styles.footer}>{FOOTER_ATTRIBUTION}</Text>
            <Text style={styles.brand}>{FOOTER_BRAND}</Text>
          </View>
        </SafeAreaView>
      </LinearGradient>
    </SafeAreaProvider>
  );
}
