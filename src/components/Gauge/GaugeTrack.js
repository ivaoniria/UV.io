import { Path } from 'react-native-svg';
import { buildArc } from '../../utils/svgHelpers';
import { GCX, GCY, GR, GSW } from '../../constants/gaugeConfig';
import { useTheme } from '../../context/ThemeContext';

export function GaugeTrack() {
  const { theme } = useTheme();
  return (
    <>
      <Path
        d={buildArc(GCX, GCY, GR, 180, 0)}
        stroke={theme.trackGlowColor}
        strokeWidth={GSW + 14}
        fill="none"
        strokeLinecap="round"
      />
      <Path
        d={buildArc(GCX, GCY, GR, 180, 0)}
        stroke={theme.trackColor}
        strokeWidth={GSW}
        fill="none"
        strokeLinecap="round"
      />
    </>
  );
}
