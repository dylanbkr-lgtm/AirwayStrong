// ============================================================
// Zustand Store — global state management
// ============================================================

import { create } from 'zustand';
import {
  UserProfile,
  ExerciseSession,
  Streak,
  SubscriptionInfo,
  Exercise,
} from '../models/types';
import { ExerciseEngineState, createInitialState } from '../engine/ExerciseEngine';
import { getDailyWorkout } from '../engine/exercises';

interface AppState {
  // User
  user: UserProfile | null;
  setUser: (user: UserProfile) => void;

  // Subscription
  subscription: SubscriptionInfo;
  setSubscription: (sub: SubscriptionInfo) => void;

  // Streak
  streak: Streak;
  setStreak: (streak: Streak) => void;
  updateStreak: () => void;

  // Sessions
  sessionHistory: ExerciseSession[];
  addSession: (session: ExerciseSession) => void;
  clearHistory: () => void;

  // Exercise Engine
  engine: ExerciseEngineState;
  startWorkout: () => void;
  updateEngine: (partial: Partial<ExerciseEngineState>) => void;
  resetEngine: () => void;

  // Settings
  cameraEnabled: boolean;
  setCameraEnabled: (enabled: boolean) => void;
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
  hapticEnabled: boolean;
  setHapticEnabled: (enabled: boolean) => void;

  // Loading
  isLoading: boolean;
  setLoading: (loading: boolean) => void;
}

const DEFAULT_SUBSCRIPTION: SubscriptionInfo = {
  tier: 'free',
  active: true,
  autoRenew: false,
};

const DEFAULT_STREAK: Streak = {
  currentStreak: 0,
  longestStreak: 0,
  lastWorkoutDate: null,
  streakHistory: [],
};

export const useStore = create<AppState>((set, get) => ({
  // User
  user: null,
  setUser: (user) => set({ user, subscription: { ...get().subscription, tier: user.tier } }),

  // Subscription
  subscription: DEFAULT_SUBSCRIPTION,
  setSubscription: (subscription) => set({ subscription }),

  // Streak
  streak: DEFAULT_STREAK,
  setStreak: (streak) => set({ streak }),
  updateStreak: () => {
    const { streak } = get();
    const today = new Date().toISOString().split('T')[0];
    const lastDate = streak.lastWorkoutDate;

    let newStreak = streak.currentStreak;
    if (lastDate === today) {
      // Already worked out today, no change
    } else if (lastDate === getYesterday()) {
      newStreak += 1;
    } else {
      newStreak = 1; // Reset streak
    }

    set({
      streak: {
        currentStreak: newStreak,
        longestStreak: Math.max(streak.longestStreak, newStreak),
        lastWorkoutDate: today,
        streakHistory: [
          { date: today, completed: true },
          ...streak.streakHistory.filter((d) => d.date !== today),
        ],
      },
    });
  },

  // Sessions
  sessionHistory: [],
  addSession: (session) =>
    set({ sessionHistory: [session, ...get().sessionHistory] }),
  clearHistory: () => set({ sessionHistory: [] }),

  // Exercise Engine
  engine: createInitialState([]),
  startWorkout: () => {
    const { subscription } = get();
    const exercises = getDailyWorkout(subscription.tier);
    set({ engine: createInitialState(exercises) });
  },
  updateEngine: (partial) =>
    set({ engine: { ...get().engine, ...partial } }),
  resetEngine: () =>
    set({ engine: createInitialState([]) }),

  // Settings
  cameraEnabled: true,
  setCameraEnabled: (cameraEnabled) => set({ cameraEnabled }),
  soundEnabled: true,
  setSoundEnabled: (soundEnabled) => set({ soundEnabled }),
  hapticEnabled: true,
  setHapticEnabled: (hapticEnabled) => set({ hapticEnabled }),

  // Loading
  isLoading: false,
  setLoading: (isLoading) => set({ isLoading }),
}));

function getYesterday(): string {
  const d = new Date();
  d.setDate(d.getDate() - 1);
  return d.toISOString().split('T')[0];
}