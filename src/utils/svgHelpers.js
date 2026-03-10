import { MAX_UV } from '../constants/uvScale';

export function polar(cx, cy, r, deg) {
  const rad = (deg * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy - r * Math.sin(rad) };
}

export function buildArc(cx, cy, r, a1, a2) {
  const p1 = polar(cx, cy, r, a1);
  const p2 = polar(cx, cy, r, a2);
  const large = a1 - a2 > 180 ? 1 : 0;
  return (
    `M ${p1.x.toFixed(3)} ${p1.y.toFixed(3)} ` +
    `A ${r} ${r} 0 ${large} 1 ${p2.x.toFixed(3)} ${p2.y.toFixed(3)}`
  );
}

export function uvToAngle(uv) {
  return 180 - (Math.min(Math.max(uv, 0), MAX_UV) / MAX_UV) * 180;
}
