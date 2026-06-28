// ============================================================
// Core Data Models for AirwayStrong
// ============================================================

/** Exercise difficulty level */
export type Difficulty = 'beginner' | 'intermediate' | 'advanced';

/** Which muscle group the exercise targets */
export type MuscleGroup = 'tongue' | 'soft_palate' | 'lips' | 'cheeks' | 'jaw' | 'throat';

/** Exercise category for filtering */
export type ExerciseCategory = 'warmup' | 'core' | 'cooldown';

/** Current state of the face during tracking */
export interface FaceLandmarks {
  /** Distance between upper and lower lip (mm) */
  lipOpening: number;
  /** Distance between upper lip and nose base */
  upperLipRaise: number;
  /** Tongue visibility (0 = hidden, 1 = fully visible) */
  tongueVisibility: number;
  /** Jaw opening angle (degrees) */
  jawAngle: number;
  /** Mouth width ratio */
  mouthWidth: number;
  /** Whether teeth are visible */
  teethVisible: boolean;
  /** Confidence score 0-1 */
  confidence: number;
}

/** A single exercise the user can perform */
export interface Exercise {
  id: string;
  name: string;
  description: string;
  instructions: string[];
  durationSeconds: number;
  difficulty: Difficulty;
  muscleGroups: MuscleGroup[];
  category: ExerciseCategory;
  /** Which tier this exercise is available in */
  tier: 'free' | 'premium';
  /** Animation/illustration reference */
  illustrationKey: string;
  /** Expected form parameters for AI validation */
  formCriteria: FormCriteria;
  /** Scientific citation or rationale */
  scienceNote?: string;
  /** Tips for proper form */
  tips?: string[];
}

/** Criteria the AI validator checks during an exercise */
export interface FormCriteria {
  /** Expected mouth openness range in mm */
  expectedLipOpening: { min: number; max: number };
  /** Expected jaw angle range in degrees */
  expectedJawAngle: { min: number; max: number };
  /** Whether tongue should be visible */
  tongueRequired: boolean;
  /** Whether teeth should be visible */
  teethRequired: boolean;
  /** Key landmark checks */
  checks: FormCheck[];
}

export interface FormCheck {
  name: string;
  description: string;
  type: 'lip_opening' | 'jaw_angle' | 'tongue_visibility' | 'mouth_width' | 'teeth_visibility';
  target: number;
  tolerance: number;
  feedbackPass: string;
  feedbackFail: string;
}

/** Status of the user's form on a single exercise */
export type FormStatus = 'correct' | 'needs_adjustment' | 'incorrect' | 'not_detected';

/** A single frame of form analysis */
export interface FormSnapshot {
  timestamp: number;
  landmarks: FaceLandmarks;
  statuses: Record<string, FormStatus>;
  overallScore: number; // 0-100
}

/** A completed exercise session */
export interface ExerciseSession {
  id: string;
  date: string; // ISO 8601
  durationSeconds: number;
  exercisesCompleted: ExerciseResult[];
  overallScore: number;
  streakDay: number;
  notes?: string;
}

/** Result of a single exercise within a session */
export interface ExerciseResult {
  exerciseId: string;
  completed: boolean;
  durationSeconds: number;
  averageScore: number;
  formSnapshots: FormSnapshot[];
  skipped: boolean;
}

/** User profile data */
export interface UserProfile {
  id: string;
  name: string;
  email: string;
  createdAt: string;
  /** Subscription tier */
  tier: 'free' | 'premium' | 'annual';
  /** Onboarding completion */
  onboardingCompleted: boolean;
  /** Snoring baseline score (self-reported or recorded) */
  snoringBaseline?: number;
  /** Goals */
  goals: UserGoal[];
  /** Notification preferences */
  preferences: UserPreferences;
}

export interface UserGoal {
  id: string;
  type: 'reduce_snoring' | 'improve_sleep' | 'strengthen_airway' | 'build_habit';
  target: string;
  achieved: boolean;
}

export interface UserPreferences {
  dailyReminderTime: string; // HH:mm
  notificationsEnabled: boolean;
  hapticFeedback: boolean;
  cameraTracking: boolean;
  weeklyProgressReport: boolean;
}

/** Streak information */
export interface Streak {
  currentStreak: number;
  longestStreak: number;
  lastWorkoutDate: string | null;
  streakHistory: StreakDay[];
}

export interface StreakDay {
  date: string;
  completed: boolean;
}

/** Subscription info */
export interface SubscriptionInfo {
  tier: 'free' | 'premium' | 'annual';
  active: boolean;
  expiryDate?: string;
  autoRenew: boolean;
}

/** Pricing tier */
export interface PricingTier {
  id: string;
  name: string;
  price: number;
  currency: string;
  period: 'monthly' | 'yearly';
  features: string[];
  isPopular?: boolean;
}