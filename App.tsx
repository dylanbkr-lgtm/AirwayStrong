// ============================================================
// App.tsx — AirwayStrong Root Component
// ============================================================

import React, { useEffect } from 'react';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import AppNavigator from './src/navigation/AppNavigator';
import { useStore } from './src/store';
import { StorageService } from './src/services/StorageService';

export default function App() {
  const { setUser, setStreak, addSession, setLoading } = useStore();

  useEffect(() => {
    async function hydrate() {
      setLoading(true);

      // Load persisted data
      const [user, sessions, streak] = await Promise.all([
        StorageService.loadUser(),
        StorageService.loadSessions(),
        StorageService.loadStreak(),
      ]);

      if (user) setUser(user);
      if (sessions) sessions.forEach((s) => addSession(s));
      if (streak) setStreak(streak);

      setLoading(false);
    }

    hydrate();
  }, []);

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <StatusBar style="light" />
      <AppNavigator />
    </GestureHandlerRootView>
  );
}