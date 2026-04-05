import { create } from 'zustand';

export const useSolarStore = create((set) => ({
  // Camera / focus
  focusedPlanet: null,
  setFocusedPlanet: (planet) => set({ focusedPlanet: planet }),
  clearFocus: () => set({ focusedPlanet: null }),

  // Toggles
  showOrbits: true,
  setShowOrbits: (v) => set({ showOrbits: v }),

  showLabels: true,
  setShowLabels: (v) => set({ showLabels: v }),

  showAsteroidBelt: true,
  setShowAsteroidBelt: (v) => set({ showAsteroidBelt: v }),

  // Time
  timeMultiplier: 1,
  setTimeMultiplier: (v) => set({ timeMultiplier: v }),

  isPaused: false,
  setIsPaused: (v) => set({ isPaused: v }),

  // Loading
  isLoading: true,
  setIsLoading: (v) => set({ isLoading: v }),

  // Intro
  introComplete: false,
  setIntroComplete: (v) => set({ introComplete: v }),
}));
