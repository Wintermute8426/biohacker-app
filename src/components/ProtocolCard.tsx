import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { Protocol } from '../types';
import { colors, spacing, borderRadius, fontFamily, fontSize } from '../theme/colors';
import NeonText from './NeonText';
import GlowingCard from './GlowingCard';

interface ProtocolCardProps {
  protocol: Protocol;
  onPress?: () => void;
  onToggle?: () => void;
  showActions?: boolean;
}

const ProtocolCard: React.FC<ProtocolCardProps> = ({
  protocol,
  onPress,
  onToggle,
  showActions = true,
}) => {
  return (
    <TouchableOpacity onPress={onPress} disabled={!onPress} activeOpacity={0.8}>
      <GlowingCard
        glowColor={protocol.isActive ? 'cyan' : 'magenta'}
        borderShift={protocol.isActive}
        pulse={protocol.isActive}
        style={[styles.card, !protocol.isActive && styles.inactiveCard]}
      >
        <View style={styles.content}>
          {/* Header */}
          <View style={styles.header}>
            <View style={styles.titleSection}>
              <NeonText
                size="lg"
                color="cyan"
                style={styles.protocolName}
                glow
              >
                {protocol.name.toUpperCase()}
              </NeonText>
              {protocol.isCustom && (
                <View style={styles.customBadge}>
                  <NeonText size="xs" color="magenta" status>
                    CUSTOM
                  </NeonText>
                </View>
              )}
            </View>
            {showActions && onToggle && (
              <TouchableOpacity onPress={onToggle}>
                <NeonText
                  size="xl"
                  color={protocol.isActive ? 'green' : 'red'}
                  glow
                >
                  {protocol.isActive ? '▶' : '⏸'}
                </NeonText>
              </TouchableOpacity>
            )}
          </View>
          
          {/* Description */}
          <NeonText
            size="sm"
            color="green"
            style={styles.description}
          >
            {protocol.description}
          </NeonText>
          
          {/* Compounds */}
          <View style={styles.compoundsSection}>
            <NeonText
              size="xs"
              color="magenta"
              style={styles.compoundsLabel}
              terminal
            >
              COMPOUNDS: {protocol.compounds.length}
            </NeonText>
            <View style={styles.compoundsList}>
              {protocol.compounds.slice(0, 3).map((compound, index) => (
                <View key={compound.id} style={styles.compoundChip}>
                  <NeonText size="xs" color="green">
                    {compound.name.toUpperCase()}
                  </NeonText>
                </View>
              ))}
              {protocol.compounds.length > 3 && (
                <NeonText size="xs" color="cyan" style={styles.moreText}>
                  +{protocol.compounds.length - 3} MORE
                </NeonText>
              )}
            </View>
          </View>
          
          {/* Status */}
          {protocol.isActive && (
            <View style={styles.statusBadge}>
              <View style={styles.statusDot} />
              <NeonText size="sm" color="green" glow>
                SYSTEM ACTIVE
              </NeonText>
            </View>
          )}
        </View>
      </GlowingCard>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    marginVertical: spacing.xs,
  },
  inactiveCard: {
    opacity: 0.6,
  },
  content: {
    gap: spacing.sm,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  titleSection: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  protocolName: {
    fontFamily: fontFamily.mono,
    letterSpacing: 1.5,
  },
  customBadge: {
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.xs,
    paddingVertical: 2,
    borderRadius: borderRadius.sm,
    borderWidth: 1,
    borderColor: colors.secondary,
  },
  description: {
    lineHeight: 18,
    fontFamily: fontFamily.mono,
  },
  compoundsSection: {
    gap: spacing.xs,
  },
  compoundsLabel: {
    letterSpacing: 1,
  },
  compoundsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    alignItems: 'center',
  },
  compoundChip: {
    backgroundColor: colors.surface,
    paddingHorizontal: spacing.sm,
    paddingVertical: 4,
    borderRadius: borderRadius.sm,
    borderWidth: 1,
    borderColor: colors.accent,
  },
  moreText: {
    fontFamily: fontFamily.mono,
    fontStyle: 'italic',
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.accent,
    shadowColor: colors.accent,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 1,
    shadowRadius: 5,
  },
});

export default ProtocolCard;
