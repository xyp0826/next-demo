import { useDashboardStore } from '@/stores/dashboard-store';

describe('useDashboardStore', () => {
  beforeEach(() => {
    useDashboardStore.getState().reset();
  });

  it('starts with the 7 day range and a closed dialog', () => {
    const state = useDashboardStore.getState();

    expect(state.range).toBe('7d');
    expect(state.architectureDialogOpen).toBe(false);
  });

  it('updates the selected range', () => {
    useDashboardStore.getState().setRange('90d');

    expect(useDashboardStore.getState().range).toBe('90d');
  });

  it('opens and closes the architecture dialog', () => {
    useDashboardStore.getState().openArchitectureDialog();
    expect(useDashboardStore.getState().architectureDialogOpen).toBe(true);

    useDashboardStore.getState().closeArchitectureDialog();
    expect(useDashboardStore.getState().architectureDialogOpen).toBe(false);
  });
});
