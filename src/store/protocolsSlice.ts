import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Protocol } from '../types';

interface ProtocolsState {
  protocols: Protocol[];
  activeProtocols: Protocol[];
  loading: boolean;
  error: string | null;
}

const initialState: ProtocolsState = {
  protocols: [],
  activeProtocols: [],
  loading: false,
  error: null,
};

const protocolsSlice = createSlice({
  name: 'protocols',
  initialState,
  reducers: {
    setProtocols: (state, action: PayloadAction<Protocol[]>) => {
      state.protocols = action.payload;
      state.activeProtocols = action.payload.filter(p => p.isActive);
    },
    
    addProtocol: (state, action: PayloadAction<Protocol>) => {
      state.protocols.push(action.payload);
      if (action.payload.isActive) {
        state.activeProtocols.push(action.payload);
      }
    },
    
    updateProtocol: (state, action: PayloadAction<Protocol>) => {
      const index = state.protocols.findIndex(p => p.id === action.payload.id);
      if (index !== -1) {
        state.protocols[index] = action.payload;
      }
      
      const activeIndex = state.activeProtocols.findIndex(p => p.id === action.payload.id);
      if (action.payload.isActive) {
        if (activeIndex === -1) {
          state.activeProtocols.push(action.payload);
        } else {
          state.activeProtocols[activeIndex] = action.payload;
        }
      } else if (activeIndex !== -1) {
        state.activeProtocols.splice(activeIndex, 1);
      }
    },
    
    deleteProtocol: (state, action: PayloadAction<string>) => {
      state.protocols = state.protocols.filter(p => p.id !== action.payload);
      state.activeProtocols = state.activeProtocols.filter(p => p.id !== action.payload);
    },
    
    toggleProtocolActive: (state, action: PayloadAction<string>) => {
      const protocol = state.protocols.find(p => p.id === action.payload);
      if (protocol) {
        protocol.isActive = !protocol.isActive;
        protocol.updatedAt = new Date().toISOString();
        
        if (protocol.isActive) {
          state.activeProtocols.push(protocol);
        } else {
          state.activeProtocols = state.activeProtocols.filter(p => p.id !== action.payload);
        }
      }
    },
    
    updateCompoundInProtocol: (
      state,
      action: PayloadAction<{ protocolId: string; compoundId: string; updates: any }>
    ) => {
      const { protocolId, compoundId, updates } = action.payload;
      const protocol = state.protocols.find(p => p.id === protocolId);
      
      if (protocol) {
        const compound = protocol.compounds.find(c => c.id === compoundId);
        if (compound) {
          Object.assign(compound, updates);
          protocol.updatedAt = new Date().toISOString();
        }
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
  setProtocols,
  addProtocol,
  updateProtocol,
  deleteProtocol,
  toggleProtocolActive,
  updateCompoundInProtocol,
  setLoading,
  setError,
} = protocolsSlice.actions;

export default protocolsSlice.reducer;
