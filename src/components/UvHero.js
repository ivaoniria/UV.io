import { useRef, useEffect, useState } from 'react';
import { View, StyleSheet, Animated, Easing } from 'react-native';
import Svg, { Circle, Line, Text as SvgText } from 'react-native-svg';
import { useTheme } from '../context/ThemeContext';
import { NEUTRAL } from '../constants/colors';
import { getUvDisplayValues } from '../utils/uvHelpers';
import { UV_ICON_LABEL } from '../constants/strings';
import { UV_SCALE } from '../constants/uvScale';

const CYCLE_COLORS = UV_SCALE.map(s => s.color);

export function UvHero({ uv, category, loading = false }) {
  const { theme } = useTheme();

  const { hasValue, uvText, label } = getUvDisplayValues(uv, category);
  const color = hasValue ? (category?.color ?? theme.text) : theme.textSub;

  const rotateAnim = useRef(new Animated.Value(0)).current;
  const moveAnim   = useRef(new Animated.Value(0)).current;
  const textAnim   = useRef(new Animated.Value(1)).current;
  const [colorIdx, setColorIdx] = useState(0);
  const rotationRef = useRef(null);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (loading) {
      Animated.timing(textAnim, {
        toValue: 0, duration: 180, useNativeDriver: true,
      }).start();
      Animated.timing(moveAnim, {
        toValue: 1, duration: 380, useNativeDriver: true,
      }).start();
      rotationRef.current = Animated.loop(
        Animated.timing(rotateAnim, {
          toValue: 1, duration: 1800, easing: Easing.linear, useNativeDriver: true,
        })
      );
      rotationRef.current.start();
      intervalRef.current = setInterval(() => {
        setColorIdx(i => (i + 1) % CYCLE_COLORS.length);
      }, 500);
    } else {
      if (rotationRef.current) { rotationRef.current.stop(); rotationRef.current = null; }
      rotateAnim.setValue(0);
      if (intervalRef.current) { clearInterval(intervalRef.current); intervalRef.current = null; }
      setColorIdx(0);
      Animated.timing(moveAnim, {
        toValue: 0, duration: 380, useNativeDriver: true,
      }).start();
      Animated.sequence([
        Animated.delay(250),
        Animated.timing(textAnim, {
          toValue: 1, duration: 300, useNativeDriver: true,
        }),
      ]).start();
    }
    return () => {
      if (rotationRef.current) rotationRef.current.stop();
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [loading]);

  const spin = rotateAnim.interpolate({
    inputRange: [0, 1], outputRange: ['0deg', '360deg'],
  });
  const translateY = moveAnim.interpolate({
    inputRange: [0, 1], outputRange: [0, 70],
  });
  const scale = moveAnim.interpolate({
    inputRange: [0, 1], outputRange: [1, 1.3],
  });

  const displayColor = loading ? CYCLE_COLORS[colorIdx] : color;

  const cx = 50, cy = 50, r = 17;
  const rays = Array.from({ length: 8 }, (_, i) => {
    const a = (i * 45 - 90) * Math.PI / 180;
    return {
      key: i,
      x1: cx + Math.cos(a) * (r + 5),
      y1: cy + Math.sin(a) * (r + 5),
      x2: cx + Math.cos(a) * (r + 15),
      y2: cy + Math.sin(a) * (r + 15),
    };
  });

  return (
    <View style={styles.wrapper}>
      <Animated.View style={{ transform: [{ translateY }, { scale }, { rotate: spin }] }}>
        <Svg width={82} height={82} viewBox="0 0 100 100">
          <Circle cx={cx} cy={cy} r={r + 20} fill={displayColor} opacity={0.06} />
          <Circle cx={cx} cy={cy} r={r + 12} fill={displayColor} opacity={0.12} />
          {rays.map(ray => (
            <Line
              key={ray.key}
              x1={ray.x1} y1={ray.y1}
              x2={ray.x2} y2={ray.y2}
              stroke={displayColor}
              strokeWidth={3}
              strokeLinecap="round"
              opacity={0.75}
            />
          ))}
          <Circle cx={cx} cy={cy} r={r} fill={displayColor} opacity={0.18} />
          <Circle cx={cx} cy={cy} r={r - 5} fill={displayColor} opacity={0.9} />
          <SvgText
            x={cx} y={cy + 4.5}
            textAnchor="middle"
            fontSize="11"
            fontWeight="800"
            fill={NEUTRAL.white}
            opacity={0.95}
          >{UV_ICON_LABEL}</SvgText>
        </Svg>
      </Animated.View>

      <Animated.Text style={[styles.number, { color, opacity: textAnim }]}>
        {uvText}
      </Animated.Text>

      <Animated.Text style={[styles.label, { color: theme.textSub, opacity: textAnim }]}>
        {label}
      </Animated.Text>
    </View>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    alignItems: 'center',
    paddingTop: 8,
    paddingBottom: 0,
  },
  number: {
    fontSize: 76,
    fontWeight: '900',
    lineHeight: 84,
    letterSpacing: -2,
    marginTop: 6,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    letterSpacing: 1.8,
    textTransform: 'uppercase',
    marginTop: 2,
  },
});
