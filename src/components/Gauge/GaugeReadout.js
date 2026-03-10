import { Text as SvgText } from 'react-native-svg';
import { GCX, GCY } from '../../constants/gaugeConfig';
import { useTheme } from '../../context/ThemeContext';
import { getUvDisplayValues } from '../../utils/uvHelpers';

export function GaugeReadout({ uv, category }) {
  const { theme } = useTheme();

  const { hasValue, uvText, label } = getUvDisplayValues(uv, category);
  const fillColor  = hasValue ? (category?.color ?? theme.text) : theme.text;
  const labelColor = fillColor;

  return (
    <>
      <SvgText
        x={GCX}
        y={GCY - 12}
        textAnchor="middle"
        fontSize="60"
        fontWeight="800"
        fill={fillColor}
      >
        {uvText}
      </SvgText>

      <SvgText
        x={GCX}
        y={GCY + 22}
        textAnchor="middle"
        fontSize="15"
        fontWeight="600"
        fill={labelColor}
        opacity={0.85}
      >
        {label}
      </SvgText>
    </>
  );
}
