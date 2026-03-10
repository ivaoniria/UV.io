import { Path } from 'react-native-svg';
import { UV_SCALE } from '../../constants/uvScale';
import { SEG_BREAKS, GCX, GCY, GR, GSW } from '../../constants/gaugeConfig';
import { buildArc, uvToAngle } from '../../utils/svgHelpers';

export function GaugeSegments({ uv }) {
  if (uv === null || uv === undefined || uv <= 0) return null;

  const glowLayers = [];
  const mainLayers = [];

  for (let i = 0; i < UV_SCALE.length; i++) {
    const segStart = SEG_BREAKS[i];
    const segEnd   = SEG_BREAKS[i + 1];

    if (uv <= segStart) break;

    const fillEnd = Math.min(uv, segEnd);
    const a1 = uvToAngle(segStart);
    const a2 = uvToAngle(fillEnd);

    if (Math.abs(a1 - a2) < 0.01) continue;

    const d     = buildArc(GCX, GCY, GR, a1, a2);
    const color = UV_SCALE[i].color;
    const key   = `seg-${i}`;

    glowLayers.push(
      <Path key={`${key}-g1`} d={d} stroke={color} strokeWidth={GSW + 18}
        fill="none" strokeLinecap="round" opacity={0.12} />,
      <Path key={`${key}-g2`} d={d} stroke={color} strokeWidth={GSW + 8}
        fill="none" strokeLinecap="round" opacity={0.22} />,
    );

    mainLayers.push(
      <Path key={key} d={d} stroke={color} strokeWidth={GSW}
        fill="none" strokeLinecap="round" />,
    );

    if (uv < segEnd) break;
  }

  return <>{glowLayers}{mainLayers}</>;
}
