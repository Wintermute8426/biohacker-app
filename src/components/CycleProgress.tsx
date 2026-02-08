import React, { useEffect, useRef } from 'react';
import { View, StyleSheet, Animated } from 'react-native';
import { Compound } from '../types';
import { colors, spacing, borderRadius, fontFamily } from '../theme/colors';
import { getCycleStatus, getCycleSummaryText } from '../services/cycleManager';
import NeonText from './NeonText';
import GlowingCard from './GlowingCard';

interface CycleProgressProps {
  compound: Compound;
}

const CycleProgress: React.FC<CycleProgressProps> = ({ compound }) => {
  const cycleStatus = getCycleStatus(compound);
  const summaryText = getCycleSummaryText(compound);
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progressAnim, {
      toValue: cycleStatus.progress / 100,
      duration: 1000,
      useNativeDriver: false,
    }).start();
  }, [cycleStatus.progress]);

  const progressWidth = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ['0%', '100%'],
  });

  const progressColor =
    cycleStatus.isActive && cycleStatus.daysRemaining <= 3
      ? colors.warning
      : cycleStatus.isActive
      ? colors.primary
      : colors.textMuted;

  if (compound.cycleType === 'continuous') {
    return (
      <GlowingCard glowColor="green" style={styles.container}>
        <View style={styles.header}>
          <NeonText size="md" color="cyan" glow>
            {compound.name.toUpperCase()}
          </NeonText>
          <View style={styles.continuousBadge}>
            <NeonText size="xs" color="green" status>
              CONTINUOUS
            </NeonText>
          </View>
        </View>
      </GlowingCard>
    );
  }

  return (
    <GlowingCard
      glowColor={cycleStatus.isActive ? 'cyan' : 'magenta'}
      pulse={cycleStatus.isActive && cycleStatus.daysRemaining <= 3}
      style={styles.container}
    >
      {/* Header */}
      <View style={styles.header}>
        <NeonText size="md" color="cyan" glow>
          {compound.name.toUpperCase()}
        </NeonText>
        <NeonText
          size="sm"
          color={cycleStatus.isActive ? 'green' : 'red'}
          status
          glow
        >
          {cycleStatus.isActive ? 'ACTIVE' : 'OFFLINE'}
        </NeonText>
      </View>
      
      {/* Progress Bar */}
      <View style={styles.progressBarContainer}>
        <Animated.View
          style={[
            styles.progressBar,
            {
              width: progressWidth,
              backgroundColor: progressColor,
              shadowColor: progressColor,
            },
          ]}
        />
      </View>
      
      {/* Summary */}
      <NeonText
        size="sm"
        color="green"
        style={styles.summaryText}
        terminal
      >
        {summaryText.toUpperCase()}
      </NeonText>
    </GlowingCard>
  );
};

const styles = StyleSheet.create({
  container: {
    marginVertical: spacing.xs,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  continuousBadge: {
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: borderRadius.sm,
    borderWidth: 1,
    borderColor: colors.accent,
  },
  progressBarContainer: {
    height: 12,
    backgroundColor: colors.background,
    borderRadius: borderRadius.sm,
    marginBottom: spacing.sm,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.border,
  },
  progressBar: {
    height: '100%',
    borderRadius: borderRadius.sm,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.8,
    shadowRadius: 8,
  },
  summaryText: {
    fontFamily: fontFamily.mono,
    letterSpacing: 0.5,
  },
});

export default CycleProgress;
