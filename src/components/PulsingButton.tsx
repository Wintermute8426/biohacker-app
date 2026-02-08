import React, { useEffect, useRef } from 'react';
import { TouchableOpacity, StyleSheet, Animated, ViewStyle } from 'react-native';
import { colors, glowShadow, borderRadius, spacing } from '../theme/colors';
import NeonText from './NeonText';

interface PulsingButtonProps {
  onPress: () => void;
  children: React.ReactNode;
  style?: ViewStyle | ViewStyle[];
  glowColor?: 'cyan' | 'magenta' | 'green' | 'red';
  pulse?: boolean;
  fullWidth?: boolean;
  disabled?: boolean;
}

const PulsingButton: React.FC<PulsingButtonProps> = ({
  onPress,
  children,
  style,
  glowColor = 'cyan',
  pulse = true,
  fullWidth = false,
  disabled = false,
}) => {
  const pulseAnim = useRef(new Animated.Value(1)).current;
  const glowAnim = useRef(new Animated.Value(0.6)).current;

  const glowMap = {
    cyan: glowShadow.cyan,
    magenta: glowShadow.magenta,
    green: glowShadow.green,
    red: glowShadow.red,
  };

  const colorMap = {
    cyan: colors.primary,
    magenta: colors.secondary,
    green: colors.accent,
    red: colors.error,
  };

  useEffect(() => {
    if (pulse && !disabled) {
      Animated.loop(
        Animated.sequence([
          Animated.timing(glowAnim, {
            toValue: 1,
            duration: 1000,
            useNativeDriver: false,
          }),
          Animated.timing(glowAnim, {
            toValue: 0.6,
            duration: 1000,
            useNativeDriver: false,
          }),
        ])
      ).start();
    }
  }, [pulse, disabled]);

  const handlePressIn = () => {
    Animated.spring(pulseAnim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(pulseAnim, {
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  return (
    <TouchableOpacity
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      disabled={disabled}
      activeOpacity={0.8}
      style={[fullWidth && { width: '100%' }]}
    >
      <Animated.View
        style={[
          styles.button,
          {
            borderColor: colorMap[glowColor],
            opacity: disabled ? 0.5 : glowAnim,
            transform: [{ scale: pulseAnim }],
          },
          glowMap[glowColor],
          style,
        ]}
      >
        {typeof children === 'string' ? (
          <NeonText color={glowColor} size="md" glow>
            {children}
          </NeonText>
        ) : (
          children
        )}
      </Animated.View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: colors.surface,
    borderWidth: 2,
    borderRadius: borderRadius.md,
    paddingVertical: spacing.md,
    paddingHorizontal: spacing.lg,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default PulsingButton;
