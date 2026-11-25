import { create } from 'zustand';

import type { RangeKey } from '@/types';

interface DashboardState {
  range: RangeKey;
  architectureDialogOpen: boolean;
  setRange: (range: RangeKey) => void;
  openArchitectureDialog: () => void;
  closeArchitectureDialog: () => void;
  reset: () => void;
}

const initialState = {
  range: '7d' as RangeKey,
  architectureDialogOpen: false,
};

export const useDashboardStore = create<DashboardState>((set) => ({
  ...initialState,
  setRange: (range) => set({ range }),
  openArchitectureDialog: () => set({ architectureDialogOpen: true }),
  closeArchitectureDialog: () => set({ architectureDialogOpen: false }),
  reset: () => set(initialState),
}));
