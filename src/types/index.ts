// Core Types for Biohacker App

export type FrequencyType = 'daily' | 'custom' | 'weekly';
export type CycleType = 'continuous' | 'cycle';
export type UnitType = 'mg' | 'mcg' | 'ml' | 'IU';
export type DayOfWeek = 'Mon' | 'Tue' | 'Wed' | 'Thu' | 'Fri' | 'Sat' | 'Sun';

export interface Compound {
  id: string;
  name: string;
  dose: number;
  unit: UnitType;
  frequency: FrequencyType;
  times: string[]; // HH:MM format
  days?: DayOfWeek[]; // For custom frequency
  cycleType: CycleType;
  cycleDays?: number; // Days in active cycle
  offDays?: number; // Days between cycles
  currentCycleStart?: string; // ISO timestamp
  injectionSites?: string[];
}

export interface Protocol {
  id: string;
  name: string;
  description: string;
  compounds: Compound[];
  createdAt: string;
  updatedAt: string;
  isActive: boolean;
  isCustom: boolean;
}

export interface DoseLog {
  id: string;
  compoundId: string;
  compoundName: string;
  protocolId: string;
  scheduledTime: string; // ISO timestamp
  actualTime: string; // ISO timestamp
  dose: number;
  unit: UnitType;
  injectionSite?: string;
  notes?: string;
  sideEffects?: string[];
  completed: boolean;
}

export interface ProgressData {
  date: string; // YYYY-MM-DD
  energyLevel?: number; // 1-10
  weight?: number;
  notes?: string;
}

export interface UserSettings {
  notificationsEnabled: boolean;
  reminderMinutes: number; // Minutes before scheduled dose
  timezone: string;
  units: 'metric' | 'imperial';
  theme: 'dark' | 'light';
}

export interface UserProfile {
  id: string;
  email?: string;
  createdAt: string;
  settings: UserSettings;
}

export interface ScheduledDose {
  id: string;
  compoundId: string;
  compoundName: string;
  protocolId: string;
  scheduledTime: string;
  dose: number;
  unit: UnitType;
  completed: boolean;
}
