import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { ScheduledDose } from '../types';
import { colors, spacing, borderRadius, fontFamily, fontSize, glowShadow } from '../theme/colors';
import { formatTime, formatCountdown } from '../utils/dateHelpers';
import NeonText from './NeonText';
import GlowingCard from './GlowingCard';
import PulsingButton from './PulsingButton';

interface DoseCardProps {
  dose: ScheduledDose;
  onPress?: () => void;
  onLog?: () => void;
}

const DoseCard: React.FC<DoseCardProps> = ({ dose, onPress, onLog }) => {
  const isOverdue = new Date(dose.scheduledTime) < new Date();
  const countdown = formatCountdown(dose.scheduledTime);
  const glowColor = dose.completed ? 'green' : isOverdue ? 'red' : 'cyan';

  return (
    <TouchableOpacity onPress={onPress} disabled={!onPress} activeOpacity={0.8}>
      <GlowingCard
        glowColor={glowColor}
        pulse={!dose.completed && !isOverdue}
        style={[styles.card, dose.completed && styles.completedCard]}
      >
        <View style={styles.content}>
          {/* Left Section */}
          <View style={styles.leftSection}>
            <View style={styles.statusIndicator}>
              <NeonText
                size="lg"
                color={glowColor}
                glow
              >
                {dose.completed ? '✓' : isOverdue ? '!' : '⏰'}
              </NeonText>
            </View>
            <View style={styles.textSection}>
              <NeonText
                size="md"
                color="cyan"
                style={styles.compoundName}
                glow
              >
                {dose.compoundName.toUpperCase()}
              </NeonText>
              <NeonText
                size="sm"
                color="green"
                style={styles.doseAmount}
              >
                {dose.dose} {dose.unit}
              </NeonText>
              <NeonText
                size="xs"
                color="magenta"
                style={styles.time}
              >
                [{formatTime(dose.scheduledTime)}]
              </NeonText>
            </View>
          </View>
          
          {/* Right Section */}
          <View style={styles.rightSection}>
            {!dose.completed && (
              <>
                <NeonText
                  size="md"
                  color={isOverdue ? 'red' : 'cyan'}
                  style={styles.countdown}
                  glow
                >
                  T-{countdown}
                </NeonText>
                <PulsingButton
                  onPress={() => onLog && onLog()}
                  glowColor="green"
                  style={styles.logButton}
                >
                  LOG &gt;&gt;
                </PulsingButton>
              </>
            )}
            {dose.completed && (
              <View style={styles.completedBadge}>
                <NeonText
                  size="sm"
                  color="green"
                  status
                  glow
                >
                  COMPLETE
                </NeonText>
              </View>
            )}
          </View>
        </View>
      </GlowingCard>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    marginVertical: spacing.xs,
  },
  completedCard: {
    opacity: 0.6,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  statusIndicator: {
    marginRight: spacing.md,
    width: 32,
    alignItems: 'center',
  },
  textSection: {
    flex: 1,
  },
  compoundName: {
    marginBottom: 4,
    fontFamily: fontFamily.mono,
    letterSpacing: 1,
  },
  doseAmount: {
    marginBottom: 4,
  },
  time: {
    fontFamily: fontFamily.mono,
  },
  rightSection: {
    alignItems: 'flex-end',
    marginLeft: spacing.md,
  },
  countdown: {
    marginBottom: spacing.xs,
    fontFamily: fontFamily.mono,
  },
  logButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
  },
  completedBadge: {
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.sm,
    borderWidth: 1,
    borderColor: colors.accent,
    ...glowShadow.green,
  },
});

export default DoseCard;
