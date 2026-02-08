import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated, ViewStyle } from 'react-native';
import { colors, glowShadow, borderRadius, spacing } from '../theme/colors';

interface GlowingCardProps {
  children: React.ReactNode;
  style?: ViewStyle | ViewStyle[];
  glowColor?: 'cyan' | 'magenta' | 'green' | 'red';
  pulse?: boolean;
  borderShift?: boolean;
}

const GlowingCard: React.FC<GlowingCardProps> = ({
  children,
  style,
  glowColor = 'cyan',
  pulse = false,
  borderShift = false,
}) => {
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const borderColorAnim = useRef(new Animated.Value(0)).current;

  const glowMap = {
    cyan: glowShadow.cyan,
    magenta: glowShadow.magenta,
    green: glowShadow.green,
    red: glowShadow.red,
  };

  useEffect(() => {
    if (pulse) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.05,
            duration: 1000,
            useNativeDriver: false,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: false,
          }),
        ])
      ).start();
    }

    if (borderShift) {
      Animated.loop(
        Animated.timing(borderColorAnim, {
          toValue: 3,
          duration: 6000,
          useNativeDriver: false,
        })
      ).start();
    }
  }, [pulse, borderShift]);

  const borderColor = borderShift
    ? borderColorAnim.interpolate({
        inputRange: [0, 1, 2, 3],
        outputRange: [
          colors.primary,
          colors.secondary,
          colors.accent,
          colors.primary,
        ],
      })
    : colors.border;

  const opacity = pulse
    ? pulseAnim.interpolate({
        inputRange: [1, 1.05],
        outputRange: [0.8, 1],
      })
    : 1;

  return (
    <Animated.View
      style={[
        styles.card,
        glowMap[glowColor],
        {
          borderColor,
          opacity,
          transform: [{ scale: pulse ? pulseAnim : 1 }],
        },
        style,
      ]}
    >
      {children}
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.surfaceGlow,
    borderWidth: 1,
    borderRadius: borderRadius.md,
    padding: spacing.md,
    backdropFilter: 'blur(10px)', // Won't work on RN, but kept for web
  },
});

export default GlowingCard;
