import { create } from "zustand";

interface PortfolioState {
  // Navigation History Stack
  history: string[];
  pushHistory: (path: string) => void;
  popHistory: () => string | null;

  // Active Waypoint on the 3D Cobe Globe
  activeWaypointId: string | null;
  setActiveWaypoint: (id: string | null) => void;

  // ⌘K Command Palette
  commandPaletteOpen: boolean;
  setCommandPaletteOpen: (open: boolean) => void;
  toggleCommandPalette: () => void;

  // Ambient Audio
  audioPlaying: boolean;
  setAudioPlaying: (playing: boolean) => void;

  // Selected Works Filter
  workFilter: string;
  setWorkFilter: (filter: string) => void;

  // Full-screen Projects Stage Active (Controls navbar slide-up behavior)
  isProjectsStageActive: boolean;
  setIsProjectsStageActive: (active: boolean) => void;
}

export const usePortfolioStore = create<PortfolioState>()((set, get) => ({
  history: [],
  pushHistory: (path) => {
    const currentHistory = get().history;
    // Don't duplicate consecutive paths
    if (currentHistory[currentHistory.length - 1] === path) return;
    set({ history: [...currentHistory, path] });
  },
  popHistory: () => {
    const currentHistory = get().history;
    if (currentHistory.length <= 1) return null;
    const newHistory = [...currentHistory];
    newHistory.pop(); // remove current
    const prev = newHistory[newHistory.length - 1] || "/";
    set({ history: newHistory });
    return prev;
  },

  activeWaypointId: null,
  setActiveWaypoint: (id) => set({ activeWaypointId: id }),

  commandPaletteOpen: false,
  setCommandPaletteOpen: (open) => set({ commandPaletteOpen: open }),
  toggleCommandPalette: () => set((state) => ({ commandPaletteOpen: !state.commandPaletteOpen })),

  audioPlaying: false,
  setAudioPlaying: (playing) => set({ audioPlaying: playing }),

  workFilter: "all",
  setWorkFilter: (filter) => set({ workFilter: filter }),

  isProjectsStageActive: false,
  setIsProjectsStageActive: (active) => set({ isProjectsStageActive: active }),
}));
