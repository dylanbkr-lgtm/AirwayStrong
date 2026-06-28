// ============================================================
// AI Vision Module — Face & Jaw Position Tracking
// ============================================================
// Architecture Decision:
// We use react-native-vision-camera with a frame processor
// running MediaPipe Face Landmarker (via @mediapipe/tasks-vision).
// This gives us 468 face landmarks cross-platform.
//
// Alternative considered: ARKit (iOS-only), MLKit (requires Firebase)
// MediaPipe was chosen for:
//   - True cross-platform (iOS + Android)
//   - No cloud dependency (on-device inference)
//   - 468 face landmarks vs MLKit's ~460, ARKit's 1220 (iOS only)
//   - Frame processor integration with vision-camera

import { FaceLandmarks, FormCheck, FormSnapshot, FormStatus } from '../models/types';

/** Normalized face landmark indices useful for MFT tracking */
export const LANDMARK_INDICES = {
  // Lips
  UPPER_LIP_TOP: 13,
  UPPER_LIP_BOTTOM: 14,
  LOWER_LIP_TOP: 17,
  LOWER_LIP_BOTTOM: 18,
  MOUTH_LEFT: 61,
  MOUTH_RIGHT: 291,
  // Nose
  NOSE_TIP: 1,
  NOSE_BOTTOM: 2,
  // Jaw
  CHIN: 199,
  JAW_LEFT: 227,
  JAW_RIGHT: 447,
  // Eyes (for reference/gaze tracking)
  LEFT_EYE: 33,
  RIGHT_EYE: 263,
  // Tongue (approximate regions)
  UPPER_LIP_INNER: 0, // Upper lip inner contour
};

export interface FaceTrackingResult {
  landmarks: FaceLandmarks | null;
  isDetected: boolean;
  timestamp: number;
}

/**
 * Analyzes a frame from the camera and extracts face landmarks.
 * This runs inside a react-native-vision-camera frame processor.
 *
 * In Phase 1, we detect:
 * - Mouth opening (jaw position)
 * - Lip positioning
 * - Basic face presence
 *
 * Phase 2 adds:
 * - Tongue position detection
 * - Teeth visibility
 * - Fine-grained form analysis
 */
export function analyzeFrame(
  faceData: any // MediaPipe FaceLandmarkerResult
): FaceTrackingResult {
  const timestamp = Date.now();

  if (!faceData || !faceData.faceLandmarks || faceData.faceLandmarks.length === 0) {
    return { landmarks: null, isDetected: false, timestamp };
  }

  const landmarks = faceData.faceLandmarks[0]; // First face
  // landmarks is array of 468 normalized (x,y,z) coordinates

  if (!landmarks || landmarks.length < 468) {
    return { landmarks: null, isDetected: false, timestamp };
  }

  const lipOpening = calculateLipOpening(landmarks);
  const jawAngle = calculateJawAngle(landmarks);
  const mouthWidth = calculateMouthWidth(landmarks);
  const tongueVisibility = estimateTongueVisibility(landmarks);
  const upperLipRaise = calculateUpperLipRaise(landmarks);
  const teethVisible = estimateTeethVisibility(landmarks, lipOpening);

  return {
    landmarks: {
      lipOpening,
      upperLipRaise,
      tongueVisibility,
      jawAngle,
      mouthWidth,
      teethVisible,
      confidence: 0.85, // Placeholder — MediaPipe provides per-landmark confidence
    },
    isDetected: true,
    timestamp,
  };
}

/** Validate form against exercise criteria */
export function validateForm(
  tracking: FaceTrackingResult,
  checks: FormCheck[]
): FormSnapshot {
  const statuses: Record<string, FormStatus> = {};

  for (const check of checks) {
    statuses[check.name] = evaluateCheck(tracking, check);
  }

  // Calculate overall score based on how many checks pass
  const statusValues = Object.values(statuses);
  const passCount = statusValues.filter((s) => s === 'correct').length;
  const partialCount = statusValues.filter((s) => s === 'needs_adjustment').length;
  const overallScore =
    statusValues.length > 0
      ? Math.round(((passCount * 1 + partialCount * 0.5) / statusValues.length) * 100)
      : 0;

  return {
    timestamp: tracking.timestamp,
    landmarks: tracking.landmarks ?? {
      lipOpening: 0,
      upperLipRaise: 0,
      tongueVisibility: 0,
      jawAngle: 0,
      mouthWidth: 0,
      teethVisible: false,
      confidence: 0,
    },
    statuses,
    overallScore,
  };
}

function evaluateCheck(tracking: FaceTrackingResult, check: FormCheck): FormStatus {
  if (!tracking.landmarks || !tracking.isDetected) {
    return 'not_detected';
  }

  const { landmarks } = tracking;

  switch (check.type) {
    case 'lip_opening':
      return evaluateNumeric(
        landmarks.lipOpening,
        check.target,
        check.tolerance
      );
    case 'jaw_angle':
      return evaluateNumeric(
        landmarks.jawAngle,
        check.target,
        check.tolerance
      );
    case 'tongue_visibility':
      return evaluateNumeric(
        landmarks.tongueVisibility,
        check.target,
        check.tolerance
      );
    case 'mouth_width':
      return evaluateNumeric(
        landmarks.mouthWidth,
        check.target,
        check.tolerance
      );
    case 'teeth_visibility':
      return landmarks.teethVisible === (check.target > 0.5)
        ? 'correct'
        : 'incorrect';
    default:
      return 'not_detected';
  }
}

function evaluateNumeric(
  value: number,
  target: number,
  tolerance: number
): FormStatus {
  const diff = Math.abs(value - target);
  if (diff <= tolerance * 0.5) return 'correct';
  if (diff <= tolerance) return 'needs_adjustment';
  return 'incorrect';
}

// --- Landmark calculation helpers ---

function calculateLipOpening(landmarks: any[]): number {
  // Distance between upper lip bottom (14) and lower lip top (17)
  const upper = landmarks[14];
  const lower = landmarks[17];
  if (!upper || !lower) return 0;

  return distance3D(upper, lower);
}

function calculateUpperLipRaise(landmarks: any[]): number {
  // Distance between nose bottom (2) and upper lip top (13)
  const nose = landmarks[2];
  const upperLip = landmarks[13];
  if (!nose || !upperLip) return 0;

  return distance3D(nose, upperLip);
}

function calculateJawAngle(landmarks: any[]): number {
  // Angle at chin (199) between jaw left (227) and jaw right (447)
  const chin = landmarks[199];
  const left = landmarks[227];
  const right = landmarks[447];
  if (!chin || !left || !right) return 0;

  // Vectors from chin to left and right
  const v1 = { x: left.x - chin.x, y: left.y - chin.y, z: left.z - chin.z };
  const v2 = { x: right.x - chin.x, y: right.y - chin.y, z: right.z - chin.z };

  const dot = v1.x * v2.x + v1.y * v2.y + v1.z * v2.z;
  const mag1 = Math.sqrt(v1.x ** 2 + v1.y ** 2 + v1.z ** 2);
  const mag2 = Math.sqrt(v2.x ** 2 + v2.y ** 2 + v2.z ** 2);

  if (mag1 === 0 || mag2 === 0) return 0;
  const angleRad = Math.acos(Math.max(-1, Math.min(1, dot / (mag1 * mag2))));
  return (angleRad * 180) / Math.PI;
}

function calculateMouthWidth(landmarks: any[]): number {
  const left = landmarks[61]; // mouth left corner
  const right = landmarks[291]; // mouth right corner
  if (!left || !right) return 0;
  return distance3D(left, right);
}

function estimateTongueVisibility(landmarks: any[]): number {
  // Rough heuristic: if lip opening is > threshold AND
  // there's significant deviation in lower lip region,
  // tongue is likely visible
  const lowerLipOuter = landmarks[146];
  const chin = landmarks[199];
  if (!lowerLipOuter || !chin) return 0;

  const lipToChin = distance3D(lowerLipOuter, chin);
  // Normalize — if chin is far from lower lip, tongue may be out
  return Math.min(1, lipToChin * 3);
}

function estimateTeethVisibility(
  landmarks: any[],
  lipOpening: number
): boolean {
  // Heuristic: if lipOpening > certain threshold, teeth are likely visible
  return lipOpening > 15;
}

function distance3D(a: { x: number; y: number; z: number }, b: { x: number; y: number; z: number }): number {
  return Math.sqrt((a.x - b.x) ** 2 + (a.y - b.y) ** 2 + (a.z - b.z) ** 2);
}

/**
 * Get feedback message for the worst-performing form check
 */
export function getPriorityFeedback(
  snapshot: FormSnapshot,
  checks: FormCheck[]
): { message: string; status: FormStatus } | null {
  if (!checks || checks.length === 0) return null;

  // Find the worst check
  const statusOrder: FormStatus[] = ['not_detected', 'incorrect', 'needs_adjustment', 'correct'];
  let worstCheck: FormCheck | null = null;
  let worstStatus: FormStatus = 'correct';

  for (const check of checks) {
    const status = snapshot.statuses[check.name] ?? 'not_detected';
    const statusIdx = statusOrder.indexOf(status);
    const worstIdx = statusOrder.indexOf(worstStatus);

    if (statusIdx < worstIdx) {
      worstCheck = check;
      worstStatus = status;
    }
  }

  if (!worstCheck) return null;

  return {
    message:
      worstStatus === 'correct'
        ? worstCheck.feedbackPass
        : worstCheck.feedbackFail,
    status: worstStatus,
  };
}