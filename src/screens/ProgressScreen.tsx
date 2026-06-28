// ============================================================
// ProgressScreen — Track exercise history, scores, trends
// ============================================================

import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  SafeAreaView,
  ScrollView,
} from 'react-native';
import { useStore } from '../store';

export default function ProgressScreen() {
  const { sessionHistory, streak } = useStore();

  const recentSessions = sessionHistory.slice(0, 20);
  const avgScore =
    sessionHistory.length > 0
      ? Math.round(
          sessionHistory.reduce((s, session) => s + session.overallScore, 0) /
            sessionHistory.length
        )
      : 0;

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Text style={styles.title}>Your Progress</Text>

        {/* Overview */}
        <View style={styles.overviewRow}>
          <View style={styles.overviewCard}>
            <Text style={styles.overviewValue}>{sessionHistory.length}</Text>
            <Text style={styles.overviewLabel}>Total Workouts</Text>
          </View>
          <View style={styles.overviewCard}>
            <Text style={styles.overviewValue}>{streak.longestStreak}</Text>
            <Text style={styles.overviewLabel}>Best Streak</Text>
          </View>
          <View style={styles.overviewCard}>
            <Text style={styles.overviewValue}>{avgScore}%</Text>
            <Text style={styles.overviewLabel}>Avg Score</Text>
          </View>
        </View>

        {/* Progress placeholder */}
        <View style={styles.chartPlaceholder}>
          <Text style={styles.chartIcon}>📈</Text>
          <Text style={styles.chartText}>
            Progress chart coming soon{'\n'}(Weekly score trend visualization)
          </Text>
        </View>

        {/* Recent Sessions */}
        <Text style={styles.sectionTitle}>Recent Sessions</Text>
        {recentSessions.length === 0 ? (
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>🏋️</Text>
            <Text style={styles.emptyText}>
              No workouts yet. Start your first session!
            </Text>
          </View>
        ) : (
          recentSessions.map((session, i) => (
            <View key={session.id} style={styles.sessionRow}>
              <View style={styles.sessionDate}>
                <Text style={styles.sessionDay}>
                  {formatDate(session.date)}
                </Text>
                <Text style={styles.sessionTime}>
                  {Math.round(session.durationSeconds / 60)} min
                </Text>
              </View>
              <View style={styles.sessionStats}>
                <Text style={styles.sessionScore}>
                  {session.overallScore}%
                </Text>
                <Text style={styles.sessionExCount}>
                  {session.exercisesCompleted.length} exercises
                </Text>
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

function formatDate(iso: string): string {
  const date = new Date(iso);
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  scrollContent: {
    padding: 24,
  },
  title: {
    fontSize: 28,
    fontWeight: '800',
    color: '#F1F5F9',
    marginBottom: 20,
  },
  overviewRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 20,
  },
  overviewCard: {
    flex: 1,
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },
  overviewValue: {
    fontSize: 24,
    fontWeight: '700',
    color: '#38BDF8',
  },
  overviewLabel: {
    fontSize: 11,
    color: '#64748B',
    marginTop: 4,
  },
  chartPlaceholder: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
    marginBottom: 24,
  },
  chartIcon: {
    fontSize: 40,
    marginBottom: 12,
  },
  chartText: {
    color: '#64748B',
    fontSize: 14,
    textAlign: 'center',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#F1F5F9',
    marginBottom: 12,
  },
  emptyState: {
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 32,
    alignItems: 'center',
  },
  emptyIcon: {
    fontSize: 40,
    marginBottom: 12,
  },
  emptyText: {
    color: '#64748B',
    fontSize: 14,
    textAlign: 'center',
  },
  sessionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 16,
    marginBottom: 8,
  },
  sessionDate: {
    flex: 1,
  },
  sessionDay: {
    fontSize: 15,
    fontWeight: '600',
    color: '#F1F5F9',
  },
  sessionTime: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
  sessionStats: {
    alignItems: 'flex-end',
  },
  sessionScore: {
    fontSize: 18,
    fontWeight: '700',
    color: '#4ADE80',
  },
  sessionExCount: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 2,
  },
});