import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { UserProfile, ProgressData } from '../types';

interface UserState {
  profile: UserProfile | null;
  progressData: ProgressData[];
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

const initialState: UserState = {
  profile: null,
  progressData: [],
  isAuthenticated: false,
  loading: false,
  error: null,
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setProfile: (state, action: PayloadAction<UserProfile>) => {
      state.profile = action.payload;
      state.isAuthenticated = true;
    },
    
    updateProfile: (state, action: PayloadAction<Partial<UserProfile>>) => {
      if (state.profile) {
        state.profile = { ...state.profile, ...action.payload };
      }
    },
    
    setProgressData: (state, action: PayloadAction<ProgressData[]>) => {
      state.progressData = action.payload;
    },
    
    addProgressData: (state, action: PayloadAction<ProgressData>) => {
      const index = state.progressData.findIndex(p => p.date === action.payload.date);
      if (index !== -1) {
        state.progressData[index] = action.payload;
      } else {
        state.progressData.push(action.payload);
        state.progressData.sort((a, b) => b.date.localeCompare(a.date));
      }
    },
    
    updateProgressData: (state, action: PayloadAction<ProgressData>) => {
      const index = state.progressData.findIndex(p => p.date === action.payload.date);
      if (index !== -1) {
        state.progressData[index] = action.payload;
      }
    },
    
    signOut: (state) => {
      state.profile = null;
      state.progressData = [];
      state.isAuthenticated = false;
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
  setProfile,
  updateProfile,
  setProgressData,
  addProgressData,
  updateProgressData,
  signOut,
  setLoading,
  setError,
} = userSlice.actions;

export default userSlice.reducer;
