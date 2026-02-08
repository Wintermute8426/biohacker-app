import React from 'react';
import { TouchableOpacity, StyleSheet, View } from 'react-native';
import { colors, spacing, borderRadius, glowShadow } from '../theme/colors';
import NeonText from './NeonText';

interface QuickActionButtonProps {
  icon: string;
  label: string;
  onPress: () => void;
  color?: 'cyan' | 'magenta' | 'green';
}

const QuickActionButton: React.FC<QuickActionButtonProps> = ({
  icon,
  label,
  onPress,
  color = 'cyan',
}) => {
  const glowMap = {
    cyan: glowShadow.cyan,
    magenta: glowShadow.magenta,
    green: glowShadow.green,
  };

  const colorMap = {
    cyan: colors.primary,
    magenta: colors.secondary,
    green: colors.accent,
  };

  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
      <View
        style={[
          styles.iconContainer,
          {
            borderColor: colorMap[color],
            ...glowMap[color],
          },
        ]}
      >
        <NeonText size="xxxl" color={color} glow>
          {icon}
        </NeonText>
      </View>
      <NeonText size="sm" color={color} style={styles.label}>
        {label.toUpperCase()}
      </NeonText>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 100,
  },
  iconContainer: {
    width: 64,
    height: 64,
    borderRadius: borderRadius.sm,
    borderWidth: 2,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: spacing.sm,
  },
  label: {
    textAlign: 'center',
    letterSpacing: 1,
  },
});

export default QuickActionButton;
