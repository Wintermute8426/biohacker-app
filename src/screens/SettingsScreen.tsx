import React from 'react';
import { View, StyleSheet, ScrollView, Alert, TouchableOpacity } from 'react-native';
import { Switch } from 'react-native-paper';
import { useAppSelector, useAppDispatch } from '../store';
import {
  toggleNotifications,
  setReminderMinutes,
  setUnits,
} from '../store/settingsSlice';
import { signOut } from '../store/userSlice';
import { colors, spacing, fontSize, fontFamily, borderRadius } from '../theme/colors';
import { exportUserData, authService } from '../services/firebaseService';
import NeonText from '../components/NeonText';
import GlowingCard from '../components/GlowingCard';
import CyberpunkBackground from '../components/CyberpunkBackground';
import ScanlineOverlay from '../components/ScanlineOverlay';
import PulsingButton from '../components/PulsingButton';

const SettingsScreen = ({ navigation }: any) => {
  const dispatch = useAppDispatch();
  const settings = useAppSelector((state) => state.settings);
  const user = useAppSelector((state) => state.user);

  const handleToggleNotifications = () => {
    dispatch(toggleNotifications());
  };

  const handleReminderChange = (minutes: number) => {
    dispatch(setReminderMinutes(minutes));
  };

  const handleUnitsChange = () => {
    const newUnits = settings.units === 'metric' ? 'imperial' : 'metric';
    dispatch(setUnits(newUnits));
  };

  const handleExportData = async () => {
    try {
      const currentUser = authService.getCurrentUser();
      if (!currentUser) {
        Alert.alert('Error', 'Not authenticated');
        return;
      }

      const data = await exportUserData(currentUser.uid);
      Alert.alert('Success', 'Data exported successfully');
      console.log('Export data:', data);
    } catch (error: any) {
      Alert.alert('Export Failed', error.message);
    }
  };

  const handleSignOut = () => {
    Alert.alert(
      'Sign Out',
      'Are you sure you want to sign out?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Sign Out',
          style: 'destructive',
          onPress: async () => {
            try {
              await authService.signOut();
              dispatch(signOut());
              navigation.reset({
                index: 0,
                routes: [{ name: 'Auth' }],
              });
            } catch (error: any) {
              Alert.alert('Error', error.message);
            }
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>
      <CyberpunkBackground />
      <ScanlineOverlay />
      
      <View style={styles.header}>
        <NeonText size="xxl" color="cyan" glow terminal style={styles.title}>
          SYSTEM CONFIG
        </NeonText>
        <NeonText size="sm" color="green" style={styles.subtitle}>
          CONFIGURATION.INTERFACE.v1.0
        </NeonText>
      </View>

      <ScrollView style={styles.content}>
        {/* Account Section */}
        <View style={styles.section}>
          <NeonText size="lg" color="magenta" terminal style={styles.sectionTitle}>
            ACCOUNT
          </NeonText>
          
          <GlowingCard glowColor="cyan">
            <View style={styles.settingRow}>
              <NeonText size="xs" color="green" terminal>
                USER.EMAIL
              </NeonText>
              <NeonText size="sm" color="cyan" glow>
                {user.profile?.email || 'ANONYMOUS'}
              </NeonText>
            </View>
          </GlowingCard>
        </View>

        {/* Notifications Section */}
        <View style={styles.section}>
          <NeonText size="lg" color="magenta" terminal style={styles.sectionTitle}>
            NOTIFICATIONS
          </NeonText>
          
          <GlowingCard glowColor={settings.notificationsEnabled ? 'green' : 'cyan'}>
            <View style={styles.settingRow}>
              <View>
                <NeonText size="sm" color="cyan" glow terminal>
                  DOSE REMINDERS
                </NeonText>
                <NeonText size="xs" color="green" style={styles.settingDescription}>
                  Scheduled notification alerts
                </NeonText>
              </View>
              <View style={styles.statusRow}>
                <NeonText
                  size="xs"
                  color={settings.notificationsEnabled ? 'green' : 'red'}
                  glow={settings.notificationsEnabled}
                  status
                  style={styles.statusText}
                >
                  {settings.notificationsEnabled ? 'ENABLED' : 'DISABLED'}
                </NeonText>
                <Switch
                  value={settings.notificationsEnabled}
                  onValueChange={handleToggleNotifications}
                  trackColor={{ false: colors.surface, true: colors.accentGlow }}
                  thumbColor={settings.notificationsEnabled ? colors.accent : colors.textMuted}
                />
              </View>
            </View>
          </GlowingCard>
          
          <GlowingCard glowColor="green" style={styles.reminderCard}>
            <NeonText size="xs" color="magenta" terminal style={styles.subSectionTitle}>
              REMINDER.TIME
            </NeonText>
            <View style={styles.reminderOptions}>
              {[5, 10, 15, 30].map((minutes) => (
                <TouchableOpacity
                  key={minutes}
                  onPress={() => handleReminderChange(minutes)}
                  style={[
                    styles.reminderButton,
                    settings.reminderMinutes === minutes && styles.reminderButtonActive,
                  ]}
                >
                  <NeonText
                    size="sm"
                    color={settings.reminderMinutes === minutes ? 'cyan' : 'green'}
                    glow={settings.reminderMinutes === minutes}
                    status
                  >
                    {minutes}M
                  </NeonText>
                </TouchableOpacity>
              ))}
            </View>
          </GlowingCard>
        </View>

        {/* Preferences Section */}
        <View style={styles.section}>
          <NeonText size="lg" color="magenta" terminal style={styles.sectionTitle}>
            PREFERENCES
          </NeonText>
          
          <GlowingCard glowColor="cyan">
            <View style={styles.settingRow}>
              <View>
                <NeonText size="sm" color="cyan" glow terminal>
                  UNITS.SYSTEM
                </NeonText>
                <NeonText size="xs" color="green" style={styles.settingDescription}>
                  Current: {settings.units === 'metric' ? 'METRIC (KG)' : 'IMPERIAL (LBS)'}
                </NeonText>
              </View>
              <TouchableOpacity
                onPress={handleUnitsChange}
                style={styles.toggleButton}
              >
                <NeonText size="xs" color="cyan" glow status>
                  TOGGLE
                </NeonText>
              </TouchableOpacity>
            </View>
          </GlowingCard>
          
          <GlowingCard glowColor="green">
            <View style={styles.settingRow}>
              <View>
                <NeonText size="sm" color="cyan" glow terminal>
                  TIMEZONE
                </NeonText>
                <NeonText size="xs" color="green" style={styles.settingDescription}>
                  {settings.timezone}
                </NeonText>
              </View>
              <NeonText size="xs" color="magenta" status>
                AUTO
              </NeonText>
            </View>
          </GlowingCard>
        </View>

        {/* Data Section */}
        <View style={styles.section}>
          <NeonText size="lg" color="magenta" terminal style={styles.sectionTitle}>
            DATA MANAGEMENT
          </NeonText>
          
          <TouchableOpacity onPress={handleExportData}>
            <GlowingCard glowColor="cyan" borderShift>
              <View style={styles.settingRow}>
                <View>
                  <NeonText size="sm" color="cyan" glow terminal>
                    EXPORT DATA
                  </NeonText>
                  <NeonText size="xs" color="green" style={styles.settingDescription}>
                    Download protocols and logs
                  </NeonText>
                </View>
                <NeonText size="lg" color="cyan" glow>
                  ↓
                </NeonText>
              </View>
            </GlowingCard>
          </TouchableOpacity>
          
          <TouchableOpacity onPress={() => Alert.alert('Coming Soon', 'Cloud backup feature coming soon')}>
            <GlowingCard glowColor="magenta">
              <View style={styles.settingRow}>
                <View>
                  <NeonText size="sm" color="magenta" glow terminal>
                    CLOUD BACKUP
                  </NeonText>
                  <NeonText size="xs" color="green" style={styles.settingDescription}>
                    Last sync: NEVER
                  </NeonText>
                </View>
                <NeonText size="lg" color="magenta" glow>
                  ☁
                </NeonText>
              </View>
            </GlowingCard>
          </TouchableOpacity>
        </View>

        {/* About Section */}
        <View style={styles.section}>
          <NeonText size="lg" color="magenta" terminal style={styles.sectionTitle}>
            SYSTEM INFO
          </NeonText>
          
          <GlowingCard glowColor="green">
            <View style={styles.settingRow}>
              <NeonText size="xs" color="green" terminal>
                VERSION
              </NeonText>
              <NeonText size="sm" color="cyan" glow status>
                0.1.0-MVP
              </NeonText>
            </View>
          </GlowingCard>
          
          <TouchableOpacity onPress={() => Alert.alert('Privacy Policy', 'Privacy policy details')}>
            <GlowingCard glowColor="cyan">
              <NeonText size="sm" color="cyan" glow terminal>
                PRIVACY POLICY
              </NeonText>
            </GlowingCard>
          </TouchableOpacity>
          
          <TouchableOpacity onPress={() => Alert.alert('Terms', 'Terms of service details')}>
            <GlowingCard glowColor="cyan">
              <NeonText size="sm" color="cyan" glow terminal>
                TERMS OF SERVICE
              </NeonText>
            </GlowingCard>
          </TouchableOpacity>
        </View>

        {/* Sign Out Button */}
        <PulsingButton
          onPress={handleSignOut}
          color="red"
          style={styles.signOutButton}
        >
          <NeonText size="lg" color="red" glow terminal>
            SIGN OUT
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
  sectionTitle: {
    marginBottom: spacing.md,
    fontFamily: fontFamily.mono,
    letterSpacing: 1.5,
  },
  subSectionTitle: {
    marginBottom: spacing.sm,
    fontFamily: fontFamily.mono,
    letterSpacing: 1,
  },
  settingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: spacing.md,
  },
  settingDescription: {
    marginTop: spacing.xs,
    fontFamily: fontFamily.mono,
    opacity: 0.7,
  },
  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  statusText: {
    fontFamily: fontFamily.mono,
  },
  reminderCard: {
    marginTop: spacing.sm,
  },
  reminderOptions: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginTop: spacing.sm,
  },
  reminderButton: {
    flex: 1,
    backgroundColor: colors.surfaceGlow,
    padding: spacing.md,
    borderRadius: borderRadius.sm,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.border,
  },
  reminderButtonActive: {
    backgroundColor: colors.surface,
    borderColor: colors.primary,
  },
  toggleButton: {
    backgroundColor: colors.surfaceGlow,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.sm,
    borderWidth: 1,
    borderColor: colors.primary,
  },
  signOutButton: {
    marginTop: spacing.md,
    alignSelf: 'stretch',
  },
  bottomPadding: {
    height: spacing.xxl,
  },
});

export default SettingsScreen;
