// ============================================================
// WorkoutScreen — Exercise session with AI camera tracking
// ============================================================

import React, { useEffect, useRef, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  SafeAreaView,
  Animated,
} from 'react-native';
import { useStore } from '../store';
import { ExerciseEngineState, processFormSnapshot } from '../engine/ExerciseEngine';
import { FormSnapshot } from '../models/types';

export default function WorkoutScreen({ navigation }: any) {
  const { engine, updateEngine, resetEngine, addSession, updateStreak } = useStore();
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const [displayTime, setDisplayTime] = useState(engine.timeRemaining);

  // Simulated form score (in production, this comes from camera tracking)
  const [liveScore, setLiveScore] = useState(85);

  // Timer countdown
  useEffect(() => {
    if (engine.currentState === 'countdown' || engine.currentState === 'exercising') {
      timerRef.current = setInterval(() => {
        setDisplayTime((t) => {
          if (t <= 1) {
            clearInterval(timerRef.current!);
            return 0;
          }
          return t - 1;
        });
      }, 1000);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [engine.currentState]);

  // Start countdown when entering screen
  useEffect(() => {
    if (engine.currentState === 'idle' && engine.exercises.length > 0) {
      updateEngine({ currentState: 'countdown' });
      setTimeout(() => updateEngine({ currentState: 'exercising' }), 3000);
    }
  }, []);

  const handleSkip = () => {
    // Skip current exercise
  };

  const handleFinish = () => {
    // Complete session
    if (timerRef.current) clearInterval(timerRef.current);
    updateStreak();
    resetEngine();
    navigation.goBack();
  };

  if (engine.exercises.length === 0) {
    return (
      <SafeAreaView style={styles.container}>
        <View style={styles.centerContent}>
          <Text style={styles.emptyText}>No exercises loaded.</Text>
          <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
            <Text style={styles.backButtonText}>Go Back</Text>
          </TouchableOpacity>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.exerciseCount}>
            Exercise {engine.currentExerciseIndex + 1} of {engine.exercises.length}
          </Text>
          <TouchableOpacity onPress={handleFinish}>
            <Text style={styles.exitText}>Exit</Text>
          </TouchableOpacity>
        </View>

        {/* Camera Preview Area (placeholder) */}
        <View style={styles.cameraPreview}>
          <View style={styles.cameraPlaceholder}>
            <Text style={styles.cameraIcon}>📷</Text>
            <Text style={styles.cameraText}>
              Camera Preview{'\n'}(AI tracking in Phase 1)
            </Text>
          </View>
        </View>

        {/* Exercise Info */}
        {engine.currentExercise && (
          <View style={styles.exerciseInfo}>
            <Text style={styles.exerciseName}>
              {engine.currentExercise.name}
            </Text>
            <Text style={styles.exerciseDesc}>
              {engine.currentExercise.description}
            </Text>
          </View>
        )}

        {/* Timer & Score */}
        <View style={styles.metricsRow}>
          <View style={styles.metricBox}>
            <Text style={styles.metricValue}>{displayTime}s</Text>
            <Text style={styles.metricLabel}>Remaining</Text>
          </View>
          <View style={styles.metricBox}>
            <Text style={[styles.metricValue, { color: liveScore > 70 ? '#4ADE80' : '#FBBF24' }]}>
              {liveScore}%
            </Text>
            <Text style={styles.metricLabel}>Form Score</Text>
          </View>
        </View>

        {/* Instructions */}
        {engine.currentExercise && (
          <View style={styles.instructionsBox}>
            <Text style={styles.instructionsTitle}>Instructions:</Text>
            {engine.currentExercise.instructions.map((step, i) => (
              <Text key={i} style={styles.instructionStep}>
                {i + 1}. {step}
              </Text>
            ))}
          </View>
        )}

        {/* Controls */}
        <View style={styles.controls}>
          <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
            <Text style={styles.skipButtonText}>Skip</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.finishButton} onPress={handleFinish}>
            <Text style={styles.finishButtonText}>Finish Workout</Text>
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0F172A',
  },
  content: {
    flex: 1,
    padding: 24,
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  emptyText: {
    color: '#94A3B8',
    fontSize: 18,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  exerciseCount: {
    color: '#94A3B8',
    fontSize: 16,
  },
  exitText: {
    color: '#EF4444',
    fontSize: 16,
    fontWeight: '600',
  },
  cameraPreview: {
    height: 240,
    backgroundColor: '#1E293B',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 16,
  },
  cameraPlaceholder: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  cameraIcon: {
    fontSize: 48,
    marginBottom: 8,
  },
  cameraText: {
    color: '#64748B',
    fontSize: 14,
    textAlign: 'center',
  },
  exerciseInfo: {
    marginBottom: 16,
  },
  exerciseName: {
    fontSize: 22,
    fontWeight: '700',
    color: '#F1F5F9',
    marginBottom: 4,
  },
  exerciseDesc: {
    fontSize: 14,
    color: '#94A3B8',
    lineHeight: 20,
  },
  metricsRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 16,
  },
  metricBox: {
    flex: 1,
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 16,
    alignItems: 'center',
  },
  metricValue: {
    fontSize: 32,
    fontWeight: '700',
    color: '#38BDF8',
  },
  metricLabel: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 4,
  },
  instructionsBox: {
    backgroundColor: '#1E293B',
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
  },
  instructionsTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#F1F5F9',
    marginBottom: 8,
  },
  instructionStep: {
    fontSize: 13,
    color: '#94A3B8',
    lineHeight: 20,
    marginBottom: 4,
  },
  controls: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 'auto',
  },
  skipButton: {
    flex: 1,
    backgroundColor: '#1E293B',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },
  skipButtonText: {
    color: '#94A3B8',
    fontSize: 16,
    fontWeight: '600',
  },
  finishButton: {
    flex: 2,
    backgroundColor: '#38BDF8',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },
  finishButtonText: {
    color: '#0F172A',
    fontSize: 16,
    fontWeight: '700',
  },
  backButton: {
    backgroundColor: '#38BDF8',
    borderRadius: 12,
    padding: 12,
    marginTop: 16,
  },
  backButtonText: {
    color: '#0F172A',
    fontWeight: '600',
  },
});