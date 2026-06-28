// ============================================================
// Exercise Engine — manages exercise session lifecycle
// ============================================================

import { Exercise, ExerciseSession, ExerciseResult, FormSnapshot, FormStatus } from '../models/types';
import { EXERCISE_LIBRARY } from './exercises';

export type ExerciseState = 'idle' | 'countdown' | 'exercising' | 'resting' | 'completed' | 'paused';

export interface ExerciseEngineState {
  currentState: ExerciseState;
  currentExerciseIndex: number;
  exercises: Exercise[];
  currentExercise: Exercise | null;
  timeRemaining: number; // seconds
  totalElapsed: number;
  sessionResults: ExerciseResult[];
  formHistory: FormSnapshot[];
  overallScore: number;
  sessionStartTime: string | null;
}

export function createInitialState(exercises: Exercise[]): ExerciseEngineState {
  return {
    currentState: 'idle',
    currentExerciseIndex: 0,
    exercises,
    currentExercise: exercises[0] || null,
    timeRemaining: exercises[0]?.durationSeconds ?? 0,
    totalElapsed: 0,
    sessionResults: [],
    formHistory: [],
    overallScore: 0,
    sessionStartTime: null,
  };
}

/** Process a form snapshot and return updated state */
export function processFormSnapshot(
  state: ExerciseEngineState,
  snapshot: FormSnapshot
): ExerciseEngineState {
  return {
    ...state,
    formHistory: [...state.formHistory, snapshot],
  };
}

/** Advance to next exercise or complete session */
export function advanceExercise(state: ExerciseEngineState): ExerciseEngineState {
  const currentExercise = state.exercises[state.currentExerciseIndex];
  const avgScore = state.formHistory.length > 0
    ? state.formHistory.reduce((s, f) => s + f.overallScore, 0) / state.formHistory.length
    : 0;

  const result: ExerciseResult = {
    exerciseId: currentExercise.id,
    completed: true,
    durationSeconds: currentExercise.durationSeconds,
    averageScore: Math.round(avgScore),
    formSnapshots: [...state.formHistory],
    skipped: false,
  };

  const nextIndex = state.currentExerciseIndex + 1;
  const isLast = nextIndex >= state.exercises.length;

  return {
    ...state,
    currentExerciseIndex: nextIndex,
    currentExercise: isLast ? null : state.exercises[nextIndex],
    timeRemaining: isLast ? 0 : state.exercises[nextIndex].durationSeconds,
    sessionResults: [...state.sessionResults, result],
    formHistory: [],
    currentState: isLast ? 'completed' : 'resting',
    overallScore: state.exercises.length > 0
      ? [...state.sessionResults, result].reduce((s, r) => s + r.averageScore, 0) /
        (state.sessionResults.length + 1)
      : 0,
  };
}

/** Generate final session summary */
export function completeSession(state: ExerciseEngineState): ExerciseSession {
  const totalScore = state.sessionResults.length > 0
    ? Math.round(state.sessionResults.reduce((s, r) => s + r.averageScore, 0) / state.sessionResults.length)
    : 0;

  return {
    id: generateId(),
    date: new Date().toISOString(),
    durationSeconds: state.totalElapsed,
    exercisesCompleted: state.sessionResults,
    overallScore: totalScore,
    streakDay: 0, // computed by storage layer
  };
}

function generateId(): string {
  return `session-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}