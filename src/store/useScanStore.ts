import { create } from 'zustand';
import AsyncStorage from '@react-native-async-storage/async-storage';
import type { ScanRecord } from '@/types';

const STORAGE_KEY = '@deepdragonfruit/recent_scans';
const MAX_RECENT = 10;

interface ScanState {
  recentScans: ScanRecord[];
  currentScan: ScanRecord | null;
  isLoaded: boolean;

  setCurrentScan: (scan: ScanRecord) => void;
  addScan: (scan: ScanRecord) => Promise<void>;
  loadScans: () => Promise<void>;
  clearScans: () => Promise<void>;
  getScanById: (id: string) => ScanRecord | undefined;
}

export const useScanStore = create<ScanState>((set, get) => ({
  recentScans: [],
  currentScan: null,
  isLoaded: false,

  setCurrentScan: (scan) => set({ currentScan: scan }),

  addScan: async (scan) => {
    const current = get().recentScans;
    const updated = [scan, ...current.filter((s) => s.id !== scan.id)].slice(0, MAX_RECENT);
    set({ recentScans: updated, currentScan: scan });
    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Storage failure is non-critical
    }
  },

  loadScans: async () => {
    try {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as ScanRecord[];
        set({ recentScans: parsed, isLoaded: true });
      } else {
        set({ isLoaded: true });
      }
    } catch {
      set({ isLoaded: true });
    }
  },

  clearScans: async () => {
    set({ recentScans: [], currentScan: null });
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
    } catch {
      // non-critical
    }
  },

  getScanById: (id) => get().recentScans.find((s) => s.id === id),
}));
