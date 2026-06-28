# AirwayStrong — App Architecture Document

**Version:** 1.0  
**Date:** 2026-06-28  
**Author:** Mobile Developer Team  

---

## 1. Tech Stack Decisions

| Layer | Choice | Rationale |
|-------|--------|-----------|
| **Framework** | React Native + Expo (SDK 52) | Cross-platform iOS/Android from a single codebase. Expo managed workflow handles native build tooling and OTA updates. |
| **Language** | TypeScript (strict mode) | Type safety reduces runtime errors, improves DX with autocomplete, and documents data shapes. |
| **Navigation** | `@react-navigation` v7 (native-stack + bottom-tabs) | Industry standard, performant transitions, deep linking support. |
| **State Management** | Zustand v5 | Lightweight (~1KB), no boilerplate, works outside React components (for AI/engine module). |
| **Camera** | `react-native-vision-camera` v4 | Supports frame processors (needed for real-time AI). More flexible than `expo-camera` for ML pipelines. |
| **AI/Machine Learning** | MediaPipe Face Landmarker (`@mediapipe/tasks-vision`) | **468 face landmarks** on-device, cross-platform, no cloud dependency. Chosen over ARKit (iOS-only) and MLKit (Firebase dependency). |
| **Persistence** | `@react-native-async-storage` | Simple key-value for MVP. Migrate to SQLite (expo-sqlite) in Phase 2 for complex queries. |
| **Audio Recording** | `expo-av` | For Phase 2 snoring recording. Works cross-platform with minimal config. |
| **Notifications** | `expo-notifications` | Local push notifications for daily workout reminders. |
| **Animations** | `react-native-reanimated` v3 | High-performance animations for countdown, transitions, form feedback. |

### Library Research Summary

**Face/Jaw Position Tracking (MVP):**

| Library | Platform | Landmarks | Real-time? | Expo Compat? | Verdict |
|---------|----------|-----------|------------|--------------|---------|
| **MediaPipe Face Landmarker** | iOS + Android | 468 | ✅ (on-device) | ✅ (via frame processor) | **✅ Selected** |
| ARKit Face Tracking | iOS only | 1220 | ✅ | ✅ (expo-arkit) | iOS only, too restrictive |
| Firebase MLKit Face Detection | iOS + Android | ~460 | ✅ | ✅ (via expo-mlkit) | Requires Firebase, heavier |
| Apple Vision Framework | iOS only | ~90 | ✅ | ❌ Native only | Too few landmarks |

**Snoring Recording (Phase 2):**

| Library | Platform | Features | Verdict |
|---------|----------|----------|---------|
| **expo-av** | iOS + Android | Audio recording, playback | **✅ Selected** — simple, Expo-native |
| react-native-audio-recorder | iOS + Android | WAV/MP4, real-time | Alternative if expo-av lacking |
| Voice Processing (native) | iOS + Android | Advanced audio analysis | Plan for Phase 3 |

---

## 2. Directory Structure

```
app/
├── App.tsx                          # Root component, hydration
├── package.json                     # Dependencies
├── app.json                         # Expo configuration
├── tsconfig.json                    # TypeScript config
├── babel.config.js                  # Babel + Reanimated plugin
├── assets/                          # Icons, splash, illustrations
│
└── src/
    ├── navigation/
    │   └── AppNavigator.tsx         # Tab navigator + workout stack
    │
    ├── screens/
    │   ├── HomeScreen.tsx           # Dashboard, streak, start workout
    │   ├── WorkoutScreen.tsx        # Exercise session with camera
    │   ├── ProgressScreen.tsx       # History, scores, trends
    │   └── SettingsScreen.tsx       # Profile, subscription, prefs
    │
    ├── components/
    │   ├── CameraView.tsx           # Camera feed + overlay (Phase 1)
    │   ├── ExerciseCard.tsx         # Exercise detail card
    │   ├── StreakBadge.tsx          # Streak indicator
    │   ├── FormFeedback.tsx         # Real-time form correction overlay
    │   └── CountdownOverlay.tsx     # 3-2-1 countdown animation
    │
    ├── engine/
    │   ├── ExerciseEngine.ts        # Session state machine
    │   ├── exercises.ts             # 10-exercise library with metadata
    │   └── scoring.ts               # Scoring algorithms (Phase 2)
    │
    ├── ai/
    │   ├── FaceTracker.ts           # MediaPipe integration + landmark analysis
    │   ├── FormValidator.ts         # Exercise-specific form validation
    │   └── SnoreAnalyzer.ts         # (Phase 2) Audio snore detection
    │
    ├── store/
    │   └── index.ts                 # Zustand global store
    │
    ├── models/
    │   └── types.ts                 # All TypeScript interfaces/types
    │
    ├── services/
    │   ├── StorageService.ts        # AsyncStorage persistence layer
    │   ├── NotificationService.ts   # Push notification scheduling
    │   └── PurchaseService.ts       # (Phase 2) In-app purchases
    │
    └── utils/
        ├── constants.ts             # Colors, pricing, timing config
        └── helpers.ts               # Date formatting, misc utilities
```

---

## 3. Component Tree

```
<App>
  <GestureHandlerRootView>
    <StatusBar />
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen "Main">
          <Tab.Navigator>
            <Tab "Home">
              <HomeScreen>
                <StreakCard />
                <StatsRow />
                <StartWorkoutButton />
                <TipOfTheDay />
              </HomeScreen>
            </Tab>
            <Tab "Progress">
              <ProgressScreen>
                <OverviewCards />
                <ChartPlaceholder />
                <SessionHistoryList />
              </ProgressScreen>
            </Tab>
            <Tab "Settings">
              <SettingsScreen>
                <ProfileCard />
                <SubscriptionSection>
                  <PricingCard * n />
                </SubscriptionSection>
                <Preferences />
                <LegalLinks />
                <Disclaimer />
              </SettingsScreen>
            </Tab>
          </Tab.Navigator>
        </Stack.Screen>
        <Stack.Screen "Workout" (modal)>
          <WorkoutScreen>
            <CameraPreview>
              <CameraView />            # vision-camera frame processor
              <FormFeedbackOverlay />   # Real-time AI feedback
            </CameraPreview>
            <ExerciseInfo />
            <TimerAndScore />
            <Instructions />
            <Controls />
          </WorkoutScreen>
        </Stack.Screen>
      </Stack.Navigator>
    </NavigationContainer>
  </GestureHandlerRootView>
</App>
```

---

## 4. Exercise Engine Design

The Exercise Engine is a **finite state machine** managing the workout session lifecycle:

### States

```
IDLE → COUNTDOWN → EXERCISING → RESTING → EXERCISING → ... → COMPLETED
                        ↓
                     PAUSED
```

### Flow

1. **IDLE** — App launches, engine initializes with empty state
2. **COUNTDOWN** — User taps "Start Workout"; 3-2-1 countdown plays
3. **EXERCISING** — Exercise in progress; camera tracking active; timer counts down
4. **RESTING** — 5-10 second rest between exercises
5. **COMPLETED** — All exercises done; summary shown; session saved
6. **PAUSED** — User can pause mid-exercise (UI toggle)

### Key Design Decisions

- **Time-based** (not rep-based): Each exercise runs for a fixed duration. Users focus on form, not counting reps.
- **Running average score**: Form score updates every frame during exercise, averaged for the final score.
- **Session results**: Every exercise produces an `ExerciseResult` with per-frame `FormSnapshot` history for post-session analysis.
- **Extensible**: New exercise types (e.g., breathing patterns) can be added by extending the `Exercise` type.

---

## 5. AI/Vision Module Plan

### Phase 1: Basic Face Detection (MVP)
**Goal:** Validate that the user's face is visible and positioned correctly  
**Tech:** MediaPipe Face Landmarker via `react-native-vision-camera` frame processor  
**Capabilities:**
- Face presence detection
- Mouth openness measurement (lip opening distance)
- Jaw angle estimation
- Basic form feedback ("Open your mouth wider")

### Phase 2: Advanced Tongue Detection
**Goal:** Track tongue position and movement  
**Tech:** MediaPipe face mesh + custom trained classifier for tongue tips  
**Capabilities:**
- Tongue visibility detection
- Tongue extension measurement
- Tongue lateralization (left/right tracking)
- Teeth visibility estimation

### Phase 3: Real-time Coaching
**Goal:** Personalized real-time feedback  
**Tech:** Machine learning model trained on expert MFT sessions  
**Capabilities:**
- Per-user form improvement tracking
- Personalized correction suggestions
- Fatigue detection and adaptive pacing
- Snoring signature integration for routine optimization

### Frame Processing Pipeline

```
Camera Frame
    ↓
Frame Processor (Native thread)
    ↓
MediaPipe Face Landmarker
    ↓
468 Landmarks (x,y,z normalized)
    ↓
JavaScript thread via worklet
    ↓
FaceTracker.analyzeFrame()
    ↓
FaceLandmarks (lipOpening, jawAngle, tongueVisibility...)
    ↓
FormValidator.validateForm(formCriteria)
    ↓
FormSnapshot (per-frame score + feedback)
    ↓
UI Update (real-time form feedback overlay)
```

---

## 6. Data Models

### Core Entities

```
UserProfile
├── id: string
├── name, email
├── tier: 'free' | 'premium' | 'annual'
├── onboardingCompleted: boolean
├── snoringBaseline?: number
├── goals: UserGoal[]
└── preferences: UserPreferences

Exercise
├── id: string (e.g. "tongue-slide")
├── name, description, instructions[]
├── durationSeconds: number
├── difficulty: 'beginner' | 'intermediate' | 'advanced'
├── muscleGroups: MuscleGroup[]
├── category: 'warmup' | 'core' | 'cooldown'
├── tier: 'free' | 'premium'
├── formCriteria: FormCriteria (expected ranges for AI validation)
├── scienceNote?: string
└── tips?: string[]

ExerciseSession
├── id: string
├── date: ISO string
├── durationSeconds: number
├── exercisesCompleted: ExerciseResult[]
├── overallScore: number
├── streakDay: number
└── notes?: string

FormSnapshot
├── timestamp: number
├── landmarks: FaceLandmarks
├── statuses: Record<string, FormStatus>
└── overallScore: number (0-100)
```

### Entity Relationships

```
UserProfile 1──* ExerciseSession
ExerciseSession 1──* ExerciseResult
ExerciseResult *──1 Exercise (via exerciseId)
ExerciseResult 1──* FormSnapshot
Exercise 1──* FormCriteria.checks (FormCheck[])
```

---

## 7. Screen & Route Map

| Route | Screen | Access | Description |
|-------|--------|--------|-------------|
| `Main/Home` | HomeScreen | All users | Dashboard with streak, stats, start workout CTA |
| `Main/Progress` | ProgressScreen | All users | Session history, scores, trends |
| `Main/Settings` | SettingsScreen | All users | Profile, subscription, preferences, legal |
| `Workout` | WorkoutScreen (modal) | All users | Full-screen exercise session with camera |
| Future: `Onboarding` | OnboardingScreen | First launch | Goal setting, camera permission, intro |
| Future: `SnoreRecord` | SnoreRecordScreen | Premium | (Phase 2) Snoring recording & analysis |
| Future: `HistoryDetail` | HistoryDetailScreen | All users | Deep dive into a single session |

### Navigation Architecture

```
Stack Navigator (root)
├── Main (Tab Navigator)
│   ├── Home (tab)
│   ├── Progress (tab)
│   └── Settings (tab)
├── Workout (full-screen modal)
├── Onboarding (first-launch only)
└── [Future screens in Phase 2/3]
```

---

## 8. Pricing & Gating Logic

### Tier Structure

| Feature | Free | Premium Monthly ($9.99) | Premium Annual ($49.99) |
|---------|------|------------------------|-------------------------|
| Core exercises (7) | ✅ | ✅ | ✅ |
| Premium exercises (3) | ❌ | ✅ | ✅ |
| Daily workout | ✅ | ✅ | ✅ |
| Basic progress tracking | ✅ | ✅ | ✅ |
| AI camera coaching | ❌ | ✅ | ✅ |
| Personalized routines | ❌ | ✅ | ✅ |
| Snoring recording (Phase 2) | ❌ | ✅ | ✅ |
| Priority support | ❌ | ❌ | ✅ |

### Gating Implementation

```typescript
// Check if user can access a feature
function canAccess(tier: string, requiredTier: 'free' | 'premium'): boolean {
  if (requiredTier === 'free') return true;
  return tier === 'premium' || tier === 'annual';
}

// Exercise filtering
function getAvailableExercises(tier: string): Exercise[] {
  return EXERCISE_LIBRARY.filter(e => e.tier === 'free' || tier !== 'free');
}
```

- Gating checks happen **at the store level** (Zustand selectors)
- Premium features show a "Upgrade to unlock" overlay with pricing cards
- 7-day free trial offered on first subscription attempt

---

## 9. State Management Architecture

```
Zustand Store
├── user: UserProfile | null
├── subscription: SubscriptionInfo
├── streak: Streak
├── sessionHistory: ExerciseSession[]
├── engine: ExerciseEngineState    # Active workout session
├── cameraEnabled: boolean
├── soundEnabled: boolean
├── hapticEnabled: boolean
└── isLoading: boolean
```

**Persistence Strategy:**
- User profile, sessions, and streak persisted to AsyncStorage
- On app launch, `App.tsx` hydrates Zustand store from AsyncStorage
- Zustand `subscribe` middleware writes changes back to storage

---

## 10. Security & Compliance

- **Camera data**: Processed on-device only, never uploaded to cloud
- **Audio recordings**: (Phase 2) Stored locally with option to delete
- **No accounts required**: Guest mode supported (anonymous user ID)
- **No health data sharing**: All data stays on device
- **GDPR/CCPA compliant**: No tracking, no analytics in MVP (add opt-in in Phase 3)

### Legal Disclaimers

The app displays this disclaimer in Settings and on first launch:

> *"This app is for wellness purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. Always consult your healthcare provider about any sleep or breathing concerns."*

---

## 11. Future Architecture (Phase 2+)

### HealthKit / Google Fit Integration
```
WorkoutSession → [Score + Duration] → HealthKit (iOS) / Google Fit (Android)
```

### Snoring Recording Pipeline
```
expo-av → AudioBuffer → FFT Analysis → Snore Events → Correlation with exercise data
```

### Personalized Routine Generation
```
User history → ML Model → Optimal exercise ordering/duration → Adaptive routines
```

### Snore Signature Integration
```
Snore recording → Audio fingerprint → Exercise optimization by snoring type → Custom routines
```

---

## 12. Performance Considerations

- **Frame processing** runs on a native thread (vision-camera frame processor) to avoid blocking JS thread
- **MediaPipe model** is loaded once at app start (~3-5MB download on first launch)
- **Minimal re-renders**: Zustand selectors prevent unnecessary component updates
- **Image assets** use WebP format for smaller bundle size
- **Code splitting**: Lazy-load exercise illustrations
- **Memory budget**: Keep in-memory session history to last 50 sessions; archive older ones

---

*Document maintained by the AirwayStrong mobile development team. Last updated: 2026-06-28.*