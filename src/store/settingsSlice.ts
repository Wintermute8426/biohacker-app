import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { UserSettings } from '../types';

const initialState: UserSettings = {
  notificationsEnabled: true,
  reminderMinutes: 15,
  timezone: 'America/Los_Angeles',
  units: 'metric',
  theme: 'dark',
};

const settingsSlice = createSlice({
  name: 'settings',
  initialState,
  reducers: {
    setSettings: (state, action: PayloadAction<UserSettings>) => {
      return action.payload;
    },
    
    updateSettings: (state, action: PayloadAction<Partial<UserSettings>>) => {
      return { ...state, ...action.payload };
    },
    
    toggleNotifications: (state) => {
      state.notificationsEnabled = !state.notificationsEnabled;
    },
    
    setReminderMinutes: (state, action: PayloadAction<number>) => {
      state.reminderMinutes = action.payload;
    },
    
    setTimezone: (state, action: PayloadAction<string>) => {
      state.timezone = action.payload;
    },
    
    setUnits: (state, action: PayloadAction<'metric' | 'imperial'>) => {
      state.units = action.payload;
    },
    
    setTheme: (state, action: PayloadAction<'dark' | 'light'>) => {
      state.theme = action.payload;
    },
  },
});

export const {
  setSettings,
  updateSettings,
  toggleNotifications,
  setReminderMinutes,
  setTimezone,
  setUnits,
  setTheme,
} = settingsSlice.actions;

export default settingsSlice.reducer;
