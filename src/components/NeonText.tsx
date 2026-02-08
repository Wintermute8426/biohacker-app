import React from 'react';
import { Text, StyleSheet, TextStyle } from 'react-native';
import { colors, textGlow, fontFamily, fontSize } from '../theme/colors';

interface NeonTextProps {
  children: React.ReactNode;
  style?: TextStyle | TextStyle[];
  color?: 'cyan' | 'magenta' | 'green' | 'gold' | 'red';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'xxl' | 'display';
  terminal?: boolean; // Add >> prefix
  status?: boolean;    // Add [STATUS] wrapper
  glow?: boolean;      // Enable glow effect
}

const NeonText: React.FC<NeonTextProps> = ({
  children,
  style,
  color = 'cyan',
  size = 'md',
  terminal = false,
  status = false,
  glow = true,
}) => {
  const colorMap = {
    cyan: colors.primary,
    magenta: colors.secondary,
    green: colors.accent,
    gold: colors.warning,
    red: colors.error,
  };

  const glowMap = {
    cyan: textGlow.cyan,
    magenta: textGlow.magenta,
    green: textGlow.green,
    gold: textGlow.gold,
    red: textGlow.cyan, // Fallback
  };

  const text = terminal 
    ? `>> ${children}`
    : status 
    ? `[${children}]`
    : children;

  return (
    <Text
      style={[
        styles.base,
        {
          color: colorMap[color],
          fontSize: fontSize[size],
          fontFamily: fontFamily.mono,
        },
        glow && glowMap[color],
        style,
      ]}
    >
      {text}
    </Text>
  );
};

const styles = StyleSheet.create({
  base: {
    fontFamily: fontFamily.mono,
    letterSpacing: 0.5,
  },
});

export default NeonText;
