// ============================================================
// Storage Service — AsyncStorage wrapper for persistence
// ============================================================

import AsyncStorage from '@react-native-async-storage/async-storage';
import { UserProfile, ExerciseSession, Streak } from '../models/types';

const KEYS = {
  USER: '@airwaystrong/user',
  SESSIONS: '@airwaystrong/sessions',
  STREAK: '@airwaystrong/streak',
  SETTINGS: '@airwaystrong/settings',
};

export const StorageService = {
  // User
  async saveUser(user: UserProfile): Promise<void> {
    await AsyncStorage.setItem(KEYS.USER, JSON.stringify(user));
  },

  async loadUser(): Promise<UserProfile | null> {
    const data = await AsyncStorage.getItem(KEYS.USER);
    return data ? JSON.parse(data) : null;
  },

  // Sessions
  async saveSessions(sessions: ExerciseSession[]): Promise<void> {
    await AsyncStorage.setItem(KEYS.SESSIONS, JSON.stringify(sessions));
  },

  async loadSessions(): Promise<ExerciseSession[]> {
    const data = await AsyncStorage.getItem(KEYS.SESSIONS);
    return data ? JSON.parse(data) : [];
  },

  // Streak
  async saveStreak(streak: Streak): Promise<void> {
    await AsyncStorage.setItem(KEYS.STREAK, JSON.stringify(streak));
  },

  async loadStreak(): Promise<Streak | null> {
    const data = await AsyncStorage.getItem(KEYS.STREAK);
    return data ? JSON.parse(data) : null;
  },

  async clearAll(): Promise<void> {
    await AsyncStorage.multiRemove(Object.values(KEYS));
  },
};