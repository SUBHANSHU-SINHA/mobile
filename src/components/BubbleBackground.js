import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, Dimensions } from 'react-native';
import { colors } from '../constants/theme';

const { width, height } = Dimensions.get('window');

export default function BubbleBackground() {
  const floatAnim1 = useRef(new Animated.Value(0)).current;
  const floatAnim2 = useRef(new Animated.Value(0)).current;
  const floatAnim3 = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const createLoop = (anim, duration, delay = 0) => {
      return Animated.loop(
        Animated.sequence([
          Animated.timing(anim, {
            toValue: 1,
            duration: duration,
            delay: delay,
            useNativeDriver: true,
          }),
          Animated.timing(anim, {
            toValue: 0,
            duration: duration,
            useNativeDriver: true,
          }),
        ])
      );
    };

    const l1 = createLoop(floatAnim1, 9000, 0);
    const l2 = createLoop(floatAnim2, 13000, 1500);
    const l3 = createLoop(floatAnim3, 11000, 800);

    l1.start();
    l2.start();
    l3.start();

    return () => {
      l1.stop();
      l2.stop();
      l3.stop();
    };
  }, []);

  const trans1 = floatAnim1.interpolate({
    inputRange: [0, 1],
    outputRange: [-18, 18],
  });
  const scale1 = floatAnim1.interpolate({
    inputRange: [0, 1],
    outputRange: [0.96, 1.04],
  });

  const trans2 = floatAnim2.interpolate({
    inputRange: [0, 1],
    outputRange: [20, -22],
  });
  const scale2 = floatAnim2.interpolate({
    inputRange: [0, 1],
    outputRange: [1.03, 0.97],
  });

  const trans3 = floatAnim3.interpolate({
    inputRange: [0, 1],
    outputRange: [-15, 15],
  });

  return (
    <View style={StyleSheet.absoluteFillObject} pointerEvents="none">
      {/* Bubble 1: Large top-left orb */}
      <Animated.View
        style={[
          styles.bubble,
          styles.bubble1,
          {
            transform: [{ translateY: trans1 }, { scale: scale1 }],
          },
        ]}
      />

      {/* Bubble 2: Mid-right orb */}
      <Animated.View
        style={[
          styles.bubble,
          styles.bubble2,
          {
            transform: [{ translateY: trans2 }, { scale: scale2 }],
          },
        ]}
      />

      {/* Bubble 3: Bottom orb */}
      <Animated.View
        style={[
          styles.bubble,
          styles.bubble3,
          {
            transform: [{ translateY: trans3 }],
          },
        ]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  bubble: {
    position: 'absolute',
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.18)',
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.25,
    shadowRadius: 20,
  },
  bubble1: {
    width: 260,
    height: 260,
    top: -60,
    left: -50,
    backgroundColor: 'rgba(168, 213, 186, 0.08)',
  },
  bubble2: {
    width: 220,
    height: 220,
    top: height * 0.42,
    right: -40,
    backgroundColor: 'rgba(127, 182, 158, 0.09)',
  },
  bubble3: {
    width: 320,
    height: 320,
    bottom: -90,
    left: 10,
    backgroundColor: 'rgba(81, 123, 112, 0.12)',
  },
});
