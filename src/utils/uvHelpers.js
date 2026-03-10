import { UV_SCALE } from '../constants/uvScale';
import { UV_PLACEHOLDER, LABEL_NO_UV, LABEL_NO_DATA, LABEL_WAITING } from '../constants/strings';

export function getCategory(uv) {
  if (uv === null || uv === undefined) return null;
  return (
    UV_SCALE.find((s) => uv >= s.from && uv < s.to) ||
    UV_SCALE[UV_SCALE.length - 1]
  );
}

export function getUvDisplayValues(uv, category) {
  const hasValue = uv !== null && uv !== undefined;
  const isZero   = uv === 0;
  const uvText   = hasValue ? uv.toFixed(1) : UV_PLACEHOLDER;
  const label    = isZero
    ? LABEL_NO_UV
    : (hasValue ? (category?.label ?? LABEL_NO_DATA) : LABEL_WAITING);
  return { hasValue, isZero, uvText, label };
}
