import React, { useEffect, useState } from 'react';
import { View, StyleSheet, ScrollView, RefreshControl } from 'react-native';
import { useAppSelector, useAppDispatch } from '../store';
import { colors, spacing, fontSize, fontFamily } from '../theme/colors';
import { formatDate, getTodayString, combineDateAndTime, getMinutesUntil } from '../utils/dateHelpers';
import { isDoseScheduledToday } from '../services/cycleManager';
import DoseCard from '../components/DoseCard';
import CycleProgress from '../components/CycleProgress';
import QuickActionButton from '../components/QuickActionButton';
import NeonText from '../components/NeonText';
import CyberpunkBackground from '../components/CyberpunkBackground';
import ScanlineOverlay from '../components/ScanlineOverlay';
import { ScheduledDose } from '../types';

const HomeScreen = ({ navigation }: any) => {
  const dispatch = useAppDispatch();
  const { activeProtocols } = useAppSelector((state) => state.protocols);
  const { todayDoses } = useAppSelector((state) => state.doses);
  const [refreshing, setRefreshing] = useState(false);
  const [nextDose, setNextDose] = useState<ScheduledDose | null>(null);
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    generateTodaySchedule();
    
    // Update time every second for countdown
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    
    return () => clearInterval(interval);
  }, [activeProtocols]);

  useEffect(() => {
    findNextDose();
  }, [todayDoses, currentTime]);

  const generateTodaySchedule = () => {
    const today = getTodayString();
    const scheduledDoses: ScheduledDose[] = [];

    activeProtocols.forEach((protocol) => {
      protocol.compounds.forEach((compound) => {
        if (isDoseScheduledToday(compound)) {
          compound.times.forEach((time) => {
            const scheduledTime = combineDateAndTime(today, time);
            scheduledDoses.push({
              id: `${compound.id}-${time}`,
              compoundId: compound.id,
              compoundName: compound.name,
              protocolId: protocol.id,
              scheduledTime,
              dose: compound.dose,
              unit: compound.unit,
              completed: false,
            });
          });
        }
      });
    });

    scheduledDoses.sort((a, b) => 
      new Date(a.scheduledTime).getTime() - new Date(b.scheduledTime).getTime()
    );
  };

  const findNextDose = () => {
    const upcomingDoses = todayDoses.filter((dose) => {
      const minutes = getMinutesUntil(dose.scheduledTime);
      return !dose.completed && minutes >= 0;
    });

    if (upcomingDoses.length > 0) {
      setNextDose(upcomingDoses[0]);
    } else {
      setNextDose(null);
    }
  };

  const handleRefresh = async () => {
    setRefreshing(true);
    generateTodaySchedule();
    setTimeout(() => setRefreshing(false), 500);
  };

  const handleLogDose = (dose: ScheduledDose) => {
    navigation.navigate('DoseLog', { dose });
  };

  const completedCount = todayDoses.filter((d) => d.completed).length;
  const totalCount = todayDoses.length;

  const getTimeString = () => {
    const hours = currentTime.getHours().toString().padStart(2, '0');
    const minutes = currentTime.getMinutes().toString().padStart(2, '0');
    const seconds = currentTime.getSeconds().toString().padStart(2, '0');
    return `[${hours}:${minutes}:${seconds}]`;
  };

  return (
    <View style={styles.container}>
      <CyberpunkBackground />
      <ScanlineOverlay />
      
      <ScrollView
        style={styles.scrollView}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={colors.primary}
          />
        }
      >
        {/* Header */}
        <View style={styles.header}>
          <NeonText size="display" color="cyan" glow terminal>
            BIOHACKER
          </NeonText>
          <NeonText size="sm" color="green" style={styles.systemStatus}>
            {getTimeString()} SYSTEM.STATUS: ONLINE
          </NeonText>
          <NeonText size="md" color="magenta" style={styles.date} terminal>
            {formatDate(new Date().toISOString()).toUpperCase()}
          </NeonText>
        </View>

        {/* Next Dose Card */}
        {nextDose && (
          <View style={styles.section}>
            <NeonText size="lg" color="cyan" style={styles.sectionTitle} terminal>
              NEXT DOSE
            </NeonText>
            <DoseCard
              dose={nextDose}
              onLog={() => handleLogDose(nextDose)}
            />
          </View>
        )}

        {/* Today's Schedule */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <NeonText size="lg" color="cyan" style={styles.sectionTitle} terminal>
              TODAY.SCHEDULE
            </NeonText>
            <NeonText size="sm" color="green" status>
              {completedCount}/{totalCount} COMPLETE
            </NeonText>
          </View>
          
          {todayDoses.length === 0 ? (
            <View style={styles.emptyState}>
              <NeonText size="md" color="magenta" terminal>
                NO DOSES SCHEDULED
              </NeonText>
              <NeonText size="sm" color="green" style={styles.emptySubtext}>
                System idle. Awaiting protocol activation.
              </NeonText>
            </View>
          ) : (
            todayDoses.map((dose) => (
              <DoseCard
                key={dose.id}
                dose={dose}
                onLog={() => handleLogDose(dose)}
              />
            ))
          )}
        </View>

        {/* Active Cycles */}
        {activeProtocols.length > 0 && (
          <View style={styles.section}>
            <NeonText size="lg" color="cyan" style={styles.sectionTitle} terminal>
              ACTIVE.CYCLES
            </NeonText>
            {activeProtocols.map((protocol) =>
              protocol.compounds.map((compound) => (
                <CycleProgress key={compound.id} compound={compound} />
              ))
            )}
          </View>
        )}

        {/* Quick Actions */}
        <View style={styles.section}>
          <NeonText size="lg" color="cyan" style={styles.sectionTitle} terminal>
            QUICK.ACCESS
          </NeonText>
          <View style={styles.quickActions}>
            <QuickActionButton
              icon="💉"
              label="LOG DOSE"
              onPress={() => navigation.navigate('DoseLog')}
              color="cyan"
            />
            <QuickActionButton
              icon="📊"
              label="PROGRESS"
              onPress={() => navigation.navigate('Progress')}
              color="magenta"
            />
            <QuickActionButton
              icon="🧪"
              label="CALC"
              onPress={() => navigation.navigate('Calculator')}
              color="green"
            />
          </View>
        </View>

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
  scrollView: {
    flex: 1,
  },
  header: {
    padding: spacing.lg,
    paddingTop: spacing.xl,
  },
  systemStatus: {
    marginTop: spacing.xs,
    fontFamily: fontFamily.mono,
    letterSpacing: 1,
  },
  date: {
    marginTop: spacing.sm,
    letterSpacing: 1.5,
  },
  section: {
    padding: spacing.lg,
    paddingTop: 0,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  sectionTitle: {
    marginBottom: spacing.md,
    fontFamily: fontFamily.mono,
    letterSpacing: 2,
  },
  emptyState: {
    backgroundColor: colors.surfaceGlow,
    padding: spacing.xl,
    borderRadius: 4,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  emptySubtext: {
    marginTop: spacing.sm,
    fontFamily: fontFamily.mono,
    textAlign: 'center',
  },
  quickActions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: spacing.md,
  },
  bottomPadding: {
    height: spacing.xxl,
  },
});

export default HomeScreen;
