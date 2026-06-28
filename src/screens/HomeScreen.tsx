// ============================================================
// HomeScreen — Dashboard with workout start, streak, progress
// ============================================================

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { useStore } from '../store';

export default function HomeScreen({ navigation }: any) {
  const { streak, user, subscription, sessionHistory, startWorkout } = useStore();

  const totalSessions = sessionHistory.length;
  const latestScore =
    sessionHistory.length > 0
      ? sessionHistory[0].overallScore
      : null;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.greeting}>
            Good {getTimeOfDay()}{user?.name ? `, ${user.name}` : ''}
          </Text>
          <Text style={styles.title}>AirwayStrong</Text>
          {subscription.tier === 'free' && (
            <TouchableOpacity
              style={styles.upgradeBadge}
              onPress={() => navigation.navigate('Settings')}
            >
              <Text style={styles.upgradeText}>Free — Tap to Upgrade</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Streak Card */}
        <View style={styles.streakCard}>
          <Text style={styles.streakCount}>{streak.currentStreak}</Text>
          <Text style={styles.streakLabel}>day streak</Text>
          <Text style={styles.streakSub}>
            Best: {streak.longestStreak} days
          </Text>
        </View>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>{totalSessions}</Text>
            <Text style={styles.statLabel}>Workouts</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>
              {latestScore !== null ? `${latestScore}%` : '--'}
            </Text>
            <Text style={styles.statLabel}>Last Score</Text>
          </View>
          <View style={styles.statBox}>
            <Text style={styles.statNumber}>
              {subscription.tier === 'free' ? '5' : '10'}
            </Text>
            <Text style={styles.statLabel}>Exercises</Text>
          </View>
        </View>

        {/* Start Workout Button */}
        <TouchableOpacity
          style={styles.startButton}
          onPress={() => {
            startWorkout();
            navigation.navigate('Workout');
          }}
          activeOpacity={0.8}
        >
          <Text style={styles.startButtonText}>Start Today's Workout</Text>
          <Text style={styles.startButtonSub}>
            {subscription.tier === 'free'
              ? '5 exercises · ~7 min'
              : '9 exercises · ~10 min'}
          </Text>
        </TouchableOpacity>

        {/* Quick Tips */}
        <View style={styles.tipsCard}>
          <Text style={styles.tipsTitle}>💡 Tip of the Day</Text>
          <Text style={styles.tipsText}>
            Consistency beats intensity. Doing 5 minutes daily is better than
            30 minutes once a week. Your airway muscles need daily training!
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

function getTimeOfDay(): string {
  const hour = new Date().getHours();
  if (hour < 12) return 'morning';
  if (hour < 17) return 'afternoon';
  return 'evening';
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  scrollContent: {
    padding: 24,
  },
  header: {
    marginBottom: 24,
  },
  greeting: {
    fontSize: 16,
    color: '#94A3B8',
    marginBottom: 4,
  },
  title: {
    fontSize: 32,
    fontWeight: '800',
    color: '#F1F5F9',
  },
  upgradeBadge: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    paddingHorizontal: 12,
    paddingVertical: 6,
    alignSelf: 'flex-start',
    marginTop: 8,
  },
  upgradeText: {
    color: '#38BDF8',
    fontSize: 13,
    fontWeight: '600',
  },
  streakCard: {
    backgroundColor: '#1E293B',
    borderRadius: 20,
    padding: 24,
    alignItems: 'center',
    marginBottom: 20,
  },
  streakCount: {
    fontSize: 56,
    fontWeight: '800',
    color: '#FBBF24',
  },
  streakLabel: {
    fontSize: 18,
    color: '#94A3B8',
    marginTop: -4,
  },
  streakSub: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 4,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  statBox: {
    flex: 1,
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 24,
    fontWeight: '700',
    color: '#F1F5F9',
  },
  statLabel: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 4,
  },
  startButton: {
    backgroundColor: '#38BDF8',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
    marginBottom: 20,
  },
  startButtonText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#0F172A',
  },
  startButtonSub: {
    fontSize: 14,
    color: '#0F172A',
    opacity: 0.7,
    marginTop: 4,
  },
  tipsCard: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 20,
  },
  tipsTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#F1F5F9',
    marginBottom: 8,
  },
  tipsText: {
    fontSize: 14,
    color: '#94A3B8',
    lineHeight: 22,
  },
});