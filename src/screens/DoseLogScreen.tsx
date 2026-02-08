import React, { useState } from 'react';
import { View, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import DatePicker from 'react-native-date-picker';
import { useAppDispatch, useAppSelector } from '../store';
import { addDoseLog } from '../store/dosesSlice';
import { colors, spacing, fontSize, fontFamily, borderRadius } from '../theme/colors';
import { DoseLog, ScheduledDose, Compound } from '../types';
import { injectionSiteOptions, sideEffectOptions } from '../data/protocolTemplates';
import { formatTime, getCurrentTimeString } from '../utils/dateHelpers';
import NeonText from '../components/NeonText';
import GlowingCard from '../components/GlowingCard';
import CyberpunkBackground from '../components/CyberpunkBackground';
import ScanlineOverlay from '../components/ScanlineOverlay';
import TerminalInput from '../components/TerminalInput';
import PulsingButton from '../components/PulsingButton';

interface DoseLogScreenProps {
  navigation: any;
  route: any;
}

const DoseLogScreen: React.FC<DoseLogScreenProps> = ({ navigation, route }) => {
  const dispatch = useAppDispatch();
  const { activeProtocols } = useAppSelector((state) => state.protocols);
  
  const scheduledDose: ScheduledDose | undefined = route.params?.dose;
  
  const [selectedCompound, setSelectedCompound] = useState<Compound | null>(
    scheduledDose ? 
      activeProtocols
        .flatMap(p => p.compounds)
        .find(c => c.id === scheduledDose.compoundId) || null 
      : null
  );
  const [dose, setDose] = useState(scheduledDose?.dose.toString() || '');
  const [unit, setUnit] = useState(scheduledDose?.unit || 'mg');
  const [actualTime, setActualTime] = useState(new Date());
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [injectionSite, setInjectionSite] = useState<string>('');
  const [notes, setNotes] = useState('');
  const [sideEffects, setSideEffects] = useState<string[]>([]);

  const allCompounds = activeProtocols.flatMap((p) =>
    p.compounds.map((c) => ({ ...c, protocolId: p.id }))
  );

  const handleSave = () => {
    if (!selectedCompound || !dose) {
      alert('Please select a compound and enter dose amount');
      return;
    }

    const doseLog: DoseLog = {
      id: `dose-${Date.now()}`,
      compoundId: selectedCompound.id,
      compoundName: selectedCompound.name,
      protocolId: (selectedCompound as any).protocolId,
      scheduledTime: scheduledDose?.scheduledTime || actualTime.toISOString(),
      actualTime: actualTime.toISOString(),
      dose: parseFloat(dose),
      unit: unit as any,
      injectionSite: injectionSite || undefined,
      notes: notes || undefined,
      sideEffects: sideEffects.length > 0 ? sideEffects : undefined,
      completed: true,
    };

    dispatch(addDoseLog(doseLog));
    navigation.goBack();
  };

  const toggleSideEffect = (effect: string) => {
    if (sideEffects.includes(effect)) {
      setSideEffects(sideEffects.filter((e) => e !== effect));
    } else {
      setSideEffects([...sideEffects, effect]);
    }
  };

  const getTimeString = () => {
    const hours = actualTime.getHours().toString().padStart(2, '0');
    const minutes = actualTime.getMinutes().toString().padStart(2, '0');
    const seconds = actualTime.getSeconds().toString().padStart(2, '0');
    return `[${hours}:${minutes}:${seconds}]`;
  };

  return (
    <View style={styles.container}>
      <CyberpunkBackground />
      <ScanlineOverlay />
      
      <View style={styles.header}>
        <NeonText size="xxl" color="cyan" glow terminal style={styles.title}>
          DOSE LOG
        </NeonText>
        <NeonText size="sm" color="green" style={styles.subtitle}>
          {getTimeString()} INJECTION.RECORDING
        </NeonText>
      </View>

      <ScrollView style={styles.content}>
        {/* Compound Selection */}
        <GlowingCard glowColor="cyan" style={styles.section}>
          <NeonText size="md" color="magenta" terminal style={styles.label}>
            SELECT COMPOUND
          </NeonText>
          <View style={styles.compoundsList}>
            {allCompounds.map((compound) => (
              <TouchableOpacity
                key={compound.id}
                onPress={() => setSelectedCompound(compound)}
                style={[
                  styles.compoundChip,
                  selectedCompound?.id === compound.id && styles.compoundChipSelected,
                ]}
              >
                <NeonText
                  size="sm"
                  color={selectedCompound?.id === compound.id ? 'cyan' : 'green'}
                  glow={selectedCompound?.id === compound.id}
                  status
                >
                  {compound.name}
                </NeonText>
              </TouchableOpacity>
            ))}
          </View>
        </GlowingCard>

        {/* Dose Amount */}
        <GlowingCard glowColor="magenta" style={styles.section}>
          <NeonText size="md" color="magenta" terminal style={styles.label}>
            DOSE AMOUNT
          </NeonText>
          
          <TerminalInput
            value={dose}
            onChangeText={setDose}
            placeholder="0.0"
            keyboardType="decimal-pad"
            style={styles.doseInput}
          />
          
          <View style={styles.unitSelector}>
            {['mg', 'mcg', 'ml', 'IU'].map((u) => (
              <TouchableOpacity
                key={u}
                style={[
                  styles.unitButton,
                  unit === u && styles.unitButtonSelected,
                ]}
                onPress={() => setUnit(u)}
              >
                <NeonText
                  size="md"
                  color={unit === u ? 'cyan' : 'green'}
                  glow={unit === u}
                  status
                >
                  {u}
                </NeonText>
              </TouchableOpacity>
            ))}
          </View>
        </GlowingCard>

        {/* Time */}
        <GlowingCard glowColor="green" style={styles.section}>
          <NeonText size="md" color="magenta" terminal style={styles.label}>
            INJECTION TIME
          </NeonText>
          
          <TouchableOpacity
            style={styles.timeButton}
            onPress={() => setShowTimePicker(true)}
          >
            <NeonText size="lg" color="cyan" glow>
              {getTimeString()}
            </NeonText>
          </TouchableOpacity>
          
          <DatePicker
            modal
            open={showTimePicker}
            date={actualTime}
            mode="time"
            onConfirm={(date) => {
              setActualTime(date);
              setShowTimePicker(false);
            }}
            onCancel={() => setShowTimePicker(false)}
          />
        </GlowingCard>

        {/* Injection Site */}
        <GlowingCard glowColor="cyan" style={styles.section}>
          <NeonText size="md" color="magenta" terminal style={styles.label}>
            INJECTION SITE
          </NeonText>
          
          <View style={styles.chipsList}>
            {injectionSiteOptions.map((site) => (
              <TouchableOpacity
                key={site}
                onPress={() => setInjectionSite(site)}
                style={[
                  styles.siteChip,
                  injectionSite === site && styles.siteChipSelected,
                ]}
              >
                <NeonText
                  size="xs"
                  color={injectionSite === site ? 'cyan' : 'green'}
                  glow={injectionSite === site}
                >
                  {site.toUpperCase()}
                </NeonText>
              </TouchableOpacity>
            ))}
          </View>
        </GlowingCard>

        {/* Notes */}
        <GlowingCard glowColor="magenta" style={styles.section}>
          <NeonText size="md" color="magenta" terminal style={styles.label}>
            OBSERVATIONS
          </NeonText>
          
          <TerminalInput
            value={notes}
            onChangeText={setNotes}
            placeholder="ENTER.OBSERVATIONS..."
            multiline
            numberOfLines={4}
            style={styles.notesInput}
          />
        </GlowingCard>

        {/* Side Effects */}
        <GlowingCard glowColor="red" style={styles.section}>
          <NeonText size="md" color="red" terminal style={styles.label}>
            ADVERSE EFFECTS
          </NeonText>
          
          <View style={styles.chipsList}>
            {sideEffectOptions.map((effect) => (
              <TouchableOpacity
                key={effect}
                onPress={() => toggleSideEffect(effect)}
                style={[
                  styles.effectChip,
                  sideEffects.includes(effect) && styles.effectChipSelected,
                ]}
              >
                <NeonText
                  size="xs"
                  color={sideEffects.includes(effect) ? 'red' : 'green'}
                  glow={sideEffects.includes(effect)}
                >
                  {effect.toUpperCase()}
                </NeonText>
              </TouchableOpacity>
            ))}
          </View>
        </GlowingCard>

        {/* Save Button */}
        <PulsingButton
          onPress={handleSave}
          color="cyan"
          style={styles.saveButton}
        >
          <NeonText size="lg" color="cyan" glow terminal>
            COMMIT TO LOG
          </NeonText>
        </PulsingButton>

        <View style={styles.bottomPadding} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    padding: spacing.lg,
    paddingBottom: spacing.md,
    zIndex: 10,
  },
  title: {
    marginBottom: spacing.xs,
    fontFamily: fontFamily.mono,
    letterSpacing: 2,
  },
  subtitle: {
    fontFamily: fontFamily.mono,
    letterSpacing: 1,
    opacity: 0.8,
  },
  content: {
    flex: 1,
    padding: spacing.lg,
    paddingTop: 0,
    zIndex: 1,
  },
  section: {
    marginBottom: spacing.lg,
  },
  label: {
    marginBottom: spacing.md,
    fontFamily: fontFamily.mono,
    letterSpacing: 1.5,
  },
  compoundsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  compoundChip: {
    backgroundColor: colors.surfaceGlow,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  compoundChipSelected: {
    backgroundColor: colors.surface,
    borderColor: colors.primary,
  },
  doseInput: {
    marginBottom: spacing.md,
  },
  unitSelector: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  unitButton: {
    flex: 1,
    backgroundColor: colors.surfaceGlow,
    padding: spacing.md,
    borderRadius: borderRadius.sm,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  unitButtonSelected: {
    backgroundColor: colors.surface,
    borderColor: colors.primary,
  },
  timeButton: {
    backgroundColor: colors.surface,
    padding: spacing.lg,
    borderRadius: borderRadius.sm,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  chipsList: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.sm,
  },
  siteChip: {
    backgroundColor: colors.surfaceGlow,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  siteChipSelected: {
    backgroundColor: colors.surface,
    borderColor: colors.primary,
  },
  effectChip: {
    backgroundColor: colors.surfaceGlow,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.sm,
    borderWidth: 1,
    borderColor: colors.border,
  },
  effectChipSelected: {
    backgroundColor: colors.surface,
    borderColor: colors.error,
  },
  notesInput: {
    minHeight: 100,
  },
  saveButton: {
    marginTop: spacing.md,
    alignSelf: 'stretch',
  },
  bottomPadding: {
    height: spacing.xxl,
  },
});

export default DoseLogScreen;
