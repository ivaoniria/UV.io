import { Circle } from 'react-native-svg';
import { polar, uvToAngle } from '../../utils/svgHelpers';
import { GCX, GCY, GR, GSW } from '../../constants/gaugeConfig';
import { NEUTRAL } from '../../constants/colors';

export function GaugeIndicator({ uv, color }) {
  if (uv === null || uv === undefined) return null;

  const angle = uvToAngle(uv);
  const pt    = polar(GCX, GCY, GR, angle);
  const r     = GSW / 2;

  return (
    <>
      <Circle cx={pt.x} cy={pt.y} r={r + 11} fill={color} opacity={0.15} />
      <Circle cx={pt.x} cy={pt.y} r={r + 6}  fill={color} opacity={0.25} />
      <Circle cx={pt.x} cy={pt.y} r={r + 3}  fill={NEUTRAL.indicatorRing} />
      <Circle cx={pt.x} cy={pt.y} r={r - 1}  fill={color} />
    </>
  );
}
