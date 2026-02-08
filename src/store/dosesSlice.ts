import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { DoseLog, ScheduledDose } from '../types';

interface DosesState {
  doseLogs: DoseLog[];
  scheduledDoses: ScheduledDose[];
  todayDoses: ScheduledDose[];
  loading: boolean;
  error: string | null;
}

const initialState: DosesState = {
  doseLogs: [],
  scheduledDoses: [],
  todayDoses: [],
  loading: false,
  error: null,
};

const dosesSlice = createSlice({
  name: 'doses',
  initialState,
  reducers: {
    setDoseLogs: (state, action: PayloadAction<DoseLog[]>) => {
      state.doseLogs = action.payload;
    },
    
    addDoseLog: (state, action: PayloadAction<DoseLog>) => {
      state.doseLogs.unshift(action.payload);
      
      // Mark scheduled dose as completed
      const scheduledDose = state.scheduledDoses.find(d => d.id === action.payload.id);
      if (scheduledDose) {
        scheduledDose.completed = true;
      }
      
      const todayDose = state.todayDoses.find(d => d.id === action.payload.id);
      if (todayDose) {
        todayDose.completed = true;
      }
    },
    
    updateDoseLog: (state, action: PayloadAction<DoseLog>) => {
      const index = state.doseLogs.findIndex(d => d.id === action.payload.id);
      if (index !== -1) {
        state.doseLogs[index] = action.payload;
      }
    },
    
    deleteDoseLog: (state, action: PayloadAction<string>) => {
      state.doseLogs = state.doseLogs.filter(d => d.id !== action.payload);
    },
    
    setScheduledDoses: (state, action: PayloadAction<ScheduledDose[]>) => {
      state.scheduledDoses = action.payload;
    },
    
    setTodayDoses: (state, action: PayloadAction<ScheduledDose[]>) => {
      state.todayDoses = action.payload;
    },
    
    markDoseCompleted: (state, action: PayloadAction<string>) => {
      const scheduledDose = state.scheduledDoses.find(d => d.id === action.payload);
      if (scheduledDose) {
        scheduledDose.completed = true;
      }
      
      const todayDose = state.todayDoses.find(d => d.id === action.payload);
      if (todayDose) {
        todayDose.completed = true;
      }
    },
    
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
    
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const {
  setDoseLogs,
  addDoseLog,
  updateDoseLog,
  deleteDoseLog,
  setScheduledDoses,
  setTodayDoses,
  markDoseCompleted,
  setLoading,
  setError,
} = dosesSlice.actions;

export default dosesSlice.reducer;
