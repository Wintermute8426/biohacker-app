import React, { useState, useEffect } from 'react';
import { View, StyleSheet, ScrollView, Dimensions, TouchableOpacity } from 'react-native';
import { LineChart } from 'react-native-chart-kit';
import { useAppSelector } from '../store';
import { colors, spacing, fontSize, fontFamily, borderRadius } from '../theme/colors';
import { getTodayString, addDays, formatDate } from '../utils/dateHelpers';
import { ProgressData } from '../types';
import NeonText from '../components/NeonText';
import GlowingCard from '../components/GlowingCard';
import CyberpunkBackground from '../components/CyberpunkBackground';
import ScanlineOverlay from '../components/ScanlineOverlay';

const ProgressScreen = () => {
  const { progressData } = useAppSelector((state) => state.user);
  const { activeProtocols } = useAppSelector((state) => state.protocols);
  const { doseLogs } = useAppSelector((state) => state.doses);
  
  const [timeRange, setTimeRange] = useState('30');
  const [chartData, setChartData] = useState<any>(null);

  useEffect(() => {
    generateChartData();
  }, [timeRange, progressData]);

  const generateChartData = () => {
    const days = parseInt(timeRange);
    const today = new Date();
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const labels: string[] = [];
    const energyData: number[] = [];
    const weightData: number[] = [];

    for (let i = 0; i < days; i++) {
      const date = new Date(startDate);
      date.setDate(date.getDate() + i);
      const dateString = date.toISOString().split('T')[0];
      
      const progress = progressData.find((p) => p.date === dateString);
      
      // Add every 5th day to labels (or adjust based on range)
      if (i % Math.ceil(days / 6) === 0) {
        labels.push(date.getDate().toString());
      }
      
      energyData.push(progress?.energyLevel || 0);
      weightData.push(progress?.weight || 0);
    }

    setChartData({
      labels,
      energyData: energyData.filter(v => v > 0),
      weightData: weightData.filter(v => v > 0),
    });
  };

  const screenWidth = Dimensions.get('window').width;

  // Cyberpunk neon chart configs
  const energyChartConfig = {
    backgroundColor: colors.background,
    backgroundGradientFrom: colors.background,
    backgroundGradientTo: colors.surface,
    decimalPlaces: 1,
    color: (opacity = 1) => `rgba(0, 255, 255, ${opacity})`, // Cyan
    labelColor: (opacity = 1) => `rgba(0, 255, 255, ${opacity})`,
    style: {
      borderRadius: borderRadius.sm,
    },
    propsForDots: {
      r: '5',
      strokeWidth: '3',
      stroke: colors.primary,
      fill: colors.background,
    },
    propsForBackgroundLines: {
      stroke: colors.border,
      strokeWidth: 0.5,
      strokeDasharray: '5, 5',
    },
  };

  const weightChartConfig = {
    ...energyChartConfig,
    color: (opacity = 1) => `rgba(255, 0, 255, ${opacity})`, // Magenta
    labelColor: (opacity = 1) => `rgba(255, 0, 255, ${opacity})`,
    propsForDots: {
      r: '5',
      strokeWidth: '3',
      stroke: colors.secondary,
      fill: colors.background,
    },
  };

  const activeCompoundsList = activeProtocols.flatMap((p) => p.compounds);
  
  const recentDoses = doseLogs
    .filter((log) => log.completed)
    .slice(0, 5);

  return (
    <View style={styles.container}>
      <CyberpunkBackground />
      <ScanlineOverlay />
      
      <View style={styles.header}>
        <NeonText size="xxl" color="cyan" glow terminal style={styles.title}>
          PROGRESS METRICS
        </NeonText>
        <NeonText size="sm" color="green" style={styles.subtitle}>
          SYSTEM.ANALYTICS.MODULE
        </NeonText>
      </View>

      <ScrollView style={styles.content}>
        {/* Time Range Selector */}
        <View style={styles.timeRangeContainer}>
          {[
            { value: '7', label: '7D' },
            { value: '30', label: '30D' },
            { value: '90', label: '90D' },
          ].map((option) => (
            <TouchableOpacity
              key={option.value}
              onPress={() => setTimeRange(option.value)}
              style={[
                styles.timeRangeButton,
                timeRange === option.value && styles.timeRangeButtonActive,
              ]}
            >
              <NeonText
                size="md"
                color={timeRange === option.value ? 'cyan' : 'green'}
                glow={timeRange === option.value}
                status
              >
                {option.label}
              </NeonText>
            </TouchableOpacity>
          ))}
        </View>

        {/* Energy Level Chart */}
        {chartData && chartData.energyData.length > 0 && (
          <GlowingCard glowColor="cyan" pulse style={styles.chartCard}>
            <NeonText size="lg" color="cyan" terminal style={styles.chartTitle}>
              ENERGY.LEVEL
            </NeonText>
            <NeonText size="xs" color="green" style={styles.chartSubtitle}>
              [SCALE: 1-10] [RANGE: {timeRange}D]
            </NeonText>
            
            <View style={styles.chartWrapper}>
              <LineChart
                data={{
                  labels: chartData.labels,
                  datasets: [{ data: chartData.energyData.length > 0 ? chartData.energyData : [0] }],
                }}
                width={screenWidth - spacing.lg * 4}
                height={200}
                chartConfig={energyChartConfig}
                bezier
                style={styles.chart}
                withInnerLines={true}
                withOuterLines={false}
                withShadow={false}
              />
            </View>
          </GlowingCard>
        )}

        {/* Weight Chart */}
        {chartData && chartData.weightData.length > 0 && (
          <GlowingCard glowColor="magenta" pulse style={styles.chartCard}>
            <NeonText size="lg" color="magenta" terminal style={styles.chartTitle}>
              WEIGHT.TREND
            </NeonText>
            <NeonText size="xs" color="green" style={styles.chartSubtitle}>
              [UNIT: KG] [RANGE: {timeRange}D]
            </NeonText>
            
            <View style={styles.chartWrapper}>
              <LineChart
                data={{
                  labels: chartData.labels,
                  datasets: [{ data: chartData.weightData.length > 0 ? chartData.weightData : [0] }],
                }}
                width={screenWidth - spacing.lg * 4}
                height={200}
                chartConfig={weightChartConfig}
                bezier
                style={styles.chart}
                withInnerLines={true}
                withOuterLines={false}
                withShadow={false}
              />
            </View>
          </GlowingCard>
        )}

        {/* Stats Summary */}
        <View style={styles.statsContainer}>
          <GlowingCard glowColor="cyan" style={styles.statCard}>
            <NeonText size="xxxl" color="cyan" glow style={styles.statValue}>
              {doseLogs.length}
            </NeonText>
            <NeonText size="xs" color="green" status style={styles.statLabel}>
              DOSES
            </NeonText>
          </GlowingCard>
          
          <GlowingCard glowColor="magenta" style={styles.statCard}>
            <NeonText size="xxxl" color="magenta" glow style={styles.statValue}>
              {activeProtocols.length}
            </NeonText>
            <NeonText size="xs" color="green" status style={styles.statLabel}>
              PROTOCOLS
            </NeonText>
          </GlowingCard>
          
          <GlowingCard glowColor="green" style={styles.statCard}>
            <NeonText size="xxxl" color="green" glow style={styles.statValue}>
              {activeCompoundsList.length}
            </NeonText>
            <NeonText size="xs" color="green" status style={styles.statLabel}>
              COMPOUNDS
            </NeonText>
          </GlowingCard>
        </View>

        {/* Active Compounds - Terminal Table */}
        <View style={styles.section}>
          <NeonText size="lg" color="magenta" terminal style={styles.sectionTitle}>
            ACTIVE COMPOUNDS
          </NeonText>
          
          {activeCompoundsList.length === 0 ? (
            <GlowingCard glowColor="cyan">
              <NeonText size="sm" color="green" style={styles.emptyText}>
                [NO ACTIVE COMPOUNDS]
              </NeonText>
            </GlowingCard>
          ) : (
            activeCompoundsList.map((compound, index) => (
              <GlowingCard key={compound.id} glowColor="cyan" style={styles.compoundCard}>
                <View style={styles.terminalRow}>
                  <NeonText size="xs" color="green">
                    [{(index + 1).toString().padStart(2, '0')}]
                  </NeonText>
                  <NeonText size="sm" color="cyan" glow>
                    {compound.name}
                  </NeonText>
                </View>
                <NeonText size="xs" color="green" style={styles.compoundDetail}>
                  {compound.dose} {compound.unit} • {compound.frequency.toUpperCase()}
                </NeonText>
              </GlowingCard>
            ))
          )}
        </View>

        {/* Recent Activity - Terminal Log */}
        <View style={styles.section}>
          <NeonText size="lg" color="magenta" terminal style={styles.sectionTitle}>
            RECENT ACTIVITY
          </NeonText>
          
          {recentDoses.length === 0 ? (
            <GlowingCard glowColor="cyan">
              <NeonText size="sm" color="green" style={styles.emptyText}>
                [NO ACTIVITY LOGGED]
              </NeonText>
            </GlowingCard>
          ) : (
            recentDoses.map((log, index) => (
              <GlowingCard key={log.id} glowColor="green" style={styles.activityCard}>
                <View style={styles.activityRow}>
                  <View style={styles.activityLeft}>
                    <View style={styles.terminalRow}>
                      <NeonText size="xs" color="green">
                        [{(index + 1).toString().padStart(2, '0')}]
                      </NeonText>
                      <NeonText size="sm" color="cyan" glow>
                        {log.compoundName}
                      </NeonText>
                    </View>
                    <NeonText size="xs" color="green" style={styles.activityDetail}>
                      {log.dose} {log.unit}
                    </NeonText>
                  </View>
                  <NeonText size="xs" color="magenta" status>
                    {formatDate(log.actualTime).toUpperCase()}
                  </NeonText>
                </View>
              </GlowingCard>
            ))
          )}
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
  timeRangeContainer: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.lg,
  },
  timeRangeButton: {
    flex: 1,
    backgroundColor: colors.surfaceGlow,
    paddingVertical: spacing.md,
    borderRadius: borderRadius.sm,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  timeRangeButtonActive: {
    backgroundColor: colors.surface,
    borderColor: colors.primary,
  },
  chartCard: {
    marginBottom: spacing.lg,
    padding: spacing.md,
  },
  chartTitle: {
    marginBottom: spacing.xs,
    fontFamily: fontFamily.mono,
    letterSpacing: 1.5,
  },
  chartSubtitle: {
    marginBottom: spacing.md,
    fontFamily: fontFamily.mono,
    letterSpacing: 1,
    opacity: 0.7,
  },
  chartWrapper: {
    alignItems: 'center',
    overflow: 'hidden',
  },
  chart: {
    borderRadius: borderRadius.sm,
  },
  statsContainer: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  statCard: {
    flex: 1,
    padding: spacing.md,
    alignItems: 'center',
  },
  statValue: {
    marginBottom: spacing.xs,
    fontFamily: fontFamily.mono,
  },
  statLabel: {
    fontFamily: fontFamily.mono,
    letterSpacing: 1,
  },
  section: {
    marginBottom: spacing.lg,
  },
  sectionTitle: {
    marginBottom: spacing.md,
    fontFamily: fontFamily.mono,
    letterSpacing: 1.5,
  },
  compoundCard: {
    marginBottom: spacing.sm,
    padding: spacing.md,
  },
  terminalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.xs,
  },
  compoundDetail: {
    marginLeft: spacing.lg + spacing.sm,
    fontFamily: fontFamily.mono,
    opacity: 0.8,
  },
  activityCard: {
    marginBottom: spacing.sm,
    padding: spacing.md,
  },
  activityRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  activityLeft: {
    flex: 1,
  },
  activityDetail: {
    marginLeft: spacing.lg + spacing.sm,
    fontFamily: fontFamily.mono,
    opacity: 0.8,
    marginTop: spacing.xs,
  },
  emptyText: {
    fontFamily: fontFamily.mono,
    textAlign: 'center',
    padding: spacing.md,
  },
  bottomPadding: {
    height: spacing.xxl,
  },
});

export default ProgressScreen;
