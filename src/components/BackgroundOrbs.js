import { View, StyleSheet } from 'react-native';

export function BackgroundOrbs({ color = '#6366F1' }) {
  return (
    <View style={StyleSheet.absoluteFill} pointerEvents="none">

      <View style={[styles.orbBase, styles.orbTopRight]}>
        <View style={[styles.ring, styles.ring1, { backgroundColor: color + '18' }]}>
          <View style={[styles.ring, styles.ring2, { backgroundColor: color + '22' }]}>
            <View style={[styles.ring, styles.ring3, { backgroundColor: color + '30' }]} />
          </View>
        </View>
      </View>

      <View style={[styles.orbBase, styles.orbBottomLeft]}>
        <View style={[styles.ring, styles.ring1, { backgroundColor: color + '18' }]}>
          <View style={[styles.ring, styles.ring2, { backgroundColor: color + '22' }]}>
            <View style={[styles.ring, styles.ring3, { backgroundColor: color + '30' }]} />
          </View>
        </View>
      </View>

      <View style={[styles.orbBase, styles.orbMidLeft]}>
        <View style={[styles.ringSmall, styles.ringS1, { backgroundColor: color + '14' }]}>
          <View style={[styles.ringSmall, styles.ringS2, { backgroundColor: color + '20' }]}>
            <View style={[styles.ringSmall, styles.ringS3, { backgroundColor: color + '2C' }]} />
          </View>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  orbBase: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },

  orbTopRight:   { top: -80,  right: -80  },
  orbBottomLeft: { bottom: 60, left: -100 },
  orbMidLeft:    { top: '40%', left: -40  },

  ring: { alignItems: 'center', justifyContent: 'center', borderRadius: 999 },
  ring1: { width: 300, height: 300 },
  ring2: { width: 220, height: 220 },
  ring3: { width: 140, height: 140 },

  ringSmall: { alignItems: 'center', justifyContent: 'center', borderRadius: 999 },
  ringS1: { width: 180, height: 180 },
  ringS2: { width: 130, height: 130 },
  ringS3: { width: 80,  height: 80  },
});
