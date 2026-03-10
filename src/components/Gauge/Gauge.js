import Svg from 'react-native-svg';
import { GaugeTrack } from './GaugeTrack';
import { GaugeSegments } from './GaugeSegments';
import { GaugeIndicator } from './GaugeIndicator';

export function Gauge({ uv, color }) {
  return (
    <Svg width="100%" viewBox="0 22 300 145" style={{ backgroundColor: 'transparent' }}>
      <GaugeTrack />
      <GaugeSegments uv={uv} />
      <GaugeIndicator uv={uv} color={color} />
    </Svg>
  );
}
