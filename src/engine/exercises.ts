// ============================================================
// Exercise Library — 10 proven myofunctional therapy exercises
// Based on Camacho 2015 meta-analysis and clinical MFT protocols
// ============================================================

import { Exercise } from '../models/types';

export const EXERCISE_LIBRARY: Record<string, Exercise> = {
  'tongue-slide': {
    id: 'tongue-slide',
    name: 'Tongue Slide',
    description: 'Slide the tip of your tongue along the roof of your mouth from front to back. Strengthens the genioglossus muscle to prevent tongue collapse during sleep.',
    instructions: [
      'Place the tip of your tongue against the roof of your mouth, just behind your front teeth.',
      'Slowly slide your tongue backward along the roof of your mouth.',
      'Stop when you feel the stretch at the back of your tongue.',
      'Hold for 5 seconds, then relax.',
      'Repeat for the duration.',
    ],
    durationSeconds: 60,
    difficulty: 'beginner',
    muscleGroups: ['tongue', 'throat'],
    category: 'core',
    tier: 'free',
    illustrationKey: 'tongue-slide',
    formCriteria: {
      expectedLipOpening: { min: 2, max: 10 },
      expectedJawAngle: { min: 5, max: 15 },
      tongueRequired: true,
      teethRequired: false,
      checks: [
        {
          name: 'mouth-closed',
          description: 'Mouth should be slightly open to see tongue movement',
          type: 'lip_opening',
          target: 5,
          tolerance: 3,
          feedbackPass: 'Good mouth position',
          feedbackFail: 'Open your mouth slightly so we can see your tongue',
        },
        {
          name: 'tongue-visible',
          description: 'Tongue should be visible on the roof of the mouth',
          type: 'tongue_visibility',
          target: 1,
          tolerance: 0.3,
          feedbackPass: 'Tongue visible — great form!',
          feedbackFail: 'Stick your tongue out slightly so we can track it',
        },
      ],
    },
    scienceNote: 'Strengthens the genioglossus, the primary tongue protrusor muscle. Weakness here is a leading cause of obstructive sleep apnea (Camacho 2015).',
    tips: ['Imagine you are licking ice cream off the roof of your mouth.', 'Breathe through your nose throughout the exercise.'],
  },

  'tongue-press': {
    id: 'tongue-press',
    name: 'Tongue Press',
    description: 'Press your entire tongue flat against the roof of your mouth. This strengthens the palatoglossus and improves suction force.',
    instructions: [
      'Open your mouth slightly.',
      'Press your entire tongue flat against the roof of your mouth.',
      'Hold the suction for 10 seconds.',
      'Release with a "pop" sound.',
      'Rest for 3 seconds and repeat.',
    ],
    durationSeconds: 60,
    difficulty: 'beginner',
    muscleGroups: ['tongue', 'soft_palate'],
    category: 'core',
    tier: 'free',
    illustrationKey: 'tongue-press',
    formCriteria: {
      expectedLipOpening: { min: 5, max: 25 },
      expectedJawAngle: { min: 10, max: 20 },
      tongueRequired: true,
      teethRequired: false,
      checks: [
        {
          name: 'tongue-flat',
          description: 'Tongue should be flat against palate',
          type: 'tongue_visibility',
          target: 0.8,
          tolerance: 0.2,
          feedbackPass: 'Tongue pressed firmly — excellent!',
          feedbackFail: 'Try pressing your whole tongue flat against the roof',
        },
      ],
    },
    scienceNote: 'Improves oropharyngeal muscle tone. The suction pressure generated is a key metric of tongue strength.',
    tips: ['Listen for the "pop" when you release — if you hear it, you did it right!'],
  },

  'soft-palate-lift': {
    id: 'soft-palate-lift',
    name: 'Soft Palate Lift',
    description: 'Lift your soft palate while keeping your tongue relaxed. Reduces snoring caused by soft palate vibration.',
    instructions: [
      'Look in a mirror or at the camera.',
      'Say "ahh" and watch your soft palate rise.',
      'Hold the raised position without making sound.',
      'Keep your tongue relaxed on the floor of your mouth.',
      'Hold for 5 seconds, then release.',
    ],
    durationSeconds: 60,
    difficulty: 'intermediate',
    muscleGroups: ['soft_palate', 'throat'],
    category: 'core',
    tier: 'free',
    illustrationKey: 'soft-palate-lift',
    formCriteria: {
      expectedLipOpening: { min: 10, max: 30 },
      expectedJawAngle: { min: 15, max: 30 },
      tongueRequired: false,
      teethRequired: true,
      checks: [
        {
          name: 'mouth-open',
          description: 'Mouth must be open to see the palate',
          type: 'lip_opening',
          target: 20,
          tolerance: 10,
          feedbackPass: 'Mouth open — good',
          feedbackFail: 'Open your mouth wider so we can see inside',
        },
        {
          name: 'jaw-drop',
          description: 'Jaw should be lowered',
          type: 'jaw_angle',
          target: 20,
          tolerance: 10,
          feedbackPass: 'Good jaw position',
          feedbackFail: 'Drop your jaw a bit more',
        },
      ],
    },
    scienceNote: 'The soft palate is a primary source of snoring vibration. Strengthening the levator veli palatini muscle reduces palatal flutter during sleep.',
    tips: ['Practice in front of a mirror or use the camera to watch your palate rise.'],
  },

  'tiger-yell': {
    id: 'tiger-yell',
    name: 'Tiger Yell',
    description: 'Open your mouth wide and stick your tongue out as far as possible while making a "yell" sound. Stretches the entire tongue and throat.',
    instructions: [
      'Open your mouth as wide as you can.',
      'Stick your tongue out as far as possible, pointing downward.',
      'Make a soft "yell" or "ahh" sound from your throat.',
      'Hold for 5 seconds.',
      'Relax and repeat.',
    ],
    durationSeconds: 45,
    difficulty: 'beginner',
    muscleGroups: ['tongue', 'jaw', 'throat'],
    category: 'warmup',
    tier: 'free',
    illustrationKey: 'tiger-yell',
    formCriteria: {
      expectedLipOpening: { min: 20, max: 50 },
      expectedJawAngle: { min: 25, max: 45 },
      tongueRequired: true,
      teethRequired: true,
      checks: [
        {
          name: 'wide-open',
          description: 'Mouth should be wide open',
          type: 'lip_opening',
          target: 35,
          tolerance: 15,
          feedbackPass: 'Great wide opening!',
          feedbackFail: 'Open your mouth wider',
        },
        {
          name: 'tongue-out',
          description: 'Tongue should be extended out',
          type: 'tongue_visibility',
          target: 1,
          tolerance: 0.2,
          feedbackPass: 'Tongue extended — perfect!',
          feedbackFail: 'Stick your tongue out further',
        },
      ],
    },
    scienceNote: 'Dynamic stretching of the genioglossus and hyoid muscles. Improves range of motion and muscle activation.',
    tips: ['Really exaggerate the movement — more stretch = better results!'],
  },

  'lip-pucker': {
    id: 'lip-pucker',
    name: 'Lip Pucker',
    description: 'Pucker your lips as if kissing, then hold. Strengthens the orbicularis oris muscle for better mouth closure during sleep.',
    instructions: [
      'Pucker your lips tightly as if giving a kiss.',
      'Hold the pucker for 5 seconds.',
      'Relax and repeat.',
      'Try to keep your jaw relaxed.',
    ],
    durationSeconds: 45,
    difficulty: 'beginner',
    muscleGroups: ['lips'],
    category: 'warmup',
    tier: 'free',
    illustrationKey: 'lip-pucker',
    formCriteria: {
      expectedLipOpening: { min: 0, max: 2 },
      expectedJawAngle: { min: 0, max: 5 },
      tongueRequired: false,
      teethRequired: false,
      checks: [
        {
          name: 'lips-pursed',
          description: 'Lips should be tightly pursed',
          type: 'mouth_width',
          target: 10,
          tolerance: 5,
          feedbackPass: 'Nice pucker!',
          feedbackFail: 'Purse your lips tighter',
        },
      ],
    },
    scienceNote: 'Strengthens the orbicularis oris. Mouth breathing during sleep worsens snoring — strong lip closure promotes nasal breathing.',
    tips: ['Imagine you are trying to whistle or blow out a candle.'],
  },

  'cheek-puff': {
    id: 'cheek-puff',
    name: 'Cheek Puff',
    description: 'Puff your cheeks with air and hold. Strengthens buccinator muscles and improves oral seal.',
    instructions: [
      'Take a deep breath in through your nose.',
      'Seal your lips and puff your cheeks with air.',
      'Hold the air for 10 seconds without letting any escape.',
      'Release slowly through your nose.',
      'Repeat.',
    ],
    durationSeconds: 60,
    difficulty: 'beginner',
    muscleGroups: ['cheeks', 'lips'],
    category: 'core',
    tier: 'free',
    illustrationKey: 'cheek-puff',
    formCriteria: {
      expectedLipOpening: { min: 0, max: 1 },
      expectedJawAngle: { min: 0, max: 5 },
      tongueRequired: false,
      teethRequired: false,
      checks: [
        {
          name: 'lips-sealed',
          description: 'Lips must be sealed',
          type: 'lip_opening',
          target: 0,
          tolerance: 1,
          feedbackPass: 'Lips sealed tight!',
          feedbackFail: 'Keep your lips completely closed',
        },
      ],
    },
    scienceNote: 'Strengthens the buccinator muscles which are important for oral phase swallowing and maintaining lip seal.',
    tips: ['Try to keep the air from escaping — your cheeks should feel tight.'],
  },

  'tongue-stretch': {
    id: 'tongue-stretch',
    name: 'Tongue Stretch (Up & Down)',
    description: 'Stretch your tongue up toward your nose and down toward your chin. Improves tongue flexibility and range of motion.',
    instructions: [
      'Open your mouth slightly.',
      'Stretch your tongue upward toward your nose.',
      'Hold for 5 seconds.',
      'Then stretch your tongue downward toward your chin.',
      'Hold for 5 seconds.',
      'Alternate up and down.',
    ],
    durationSeconds: 60,
    difficulty: 'beginner',
    muscleGroups: ['tongue', 'jaw'],
    category: 'warmup',
    tier: 'free',
    illustrationKey: 'tongue-stretch',
    formCriteria: {
      expectedLipOpening: { min: 5, max: 25 },
      expectedJawAngle: { min: 10, max: 20 },
      tongueRequired: true,
      teethRequired: false,
      checks: [
        {
          name: 'tongue-moving',
          description: 'Tongue should move up and down',
          type: 'tongue_visibility',
          target: 1,
          tolerance: 0.3,
          feedbackPass: 'Good tongue movement!',
          feedbackFail: 'Stick your tongue out more so we can track it',
        },
      ],
    },
    scienceNote: 'Improves tongue mobility and strength across full range of motion — important for maintaining airway patency.',
    tips: ['Try to touch your nose with your tongue (up) and your chin (down).'],
  },

  'jaw-resistance': {
    id: 'jaw-resistance',
    name: 'Jaw Resistance (Push)',
    description: 'Push your jaw forward against resistance. Strengthens the pterygoid and masseter muscles.',
    instructions: [
      'Place your fist under your chin.',
      'Open your mouth slightly against the resistance of your fist.',
      'Hold for 5 seconds.',
      'Rest.',
      'Now push your lower jaw forward against your fist.',
      'Hold for 5 seconds.',
    ],
    durationSeconds: 60,
    difficulty: 'intermediate',
    muscleGroups: ['jaw'],
    category: 'core',
    tier: 'premium',
    illustrationKey: 'jaw-resistance',
    formCriteria: {
      expectedLipOpening: { min: 10, max: 30 },
      expectedJawAngle: { min: 5, max: 20 },
      tongueRequired: false,
      teethRequired: true,
      checks: [
        {
          name: 'jaw-forward',
          description: 'Jaw should be pushed forward',
          type: 'jaw_angle',
          target: 15,
          tolerance: 10,
          feedbackPass: 'Good jaw protrusion!',
          feedbackFail: 'Push your jaw forward more',
        },
      ],
    },
    scienceNote: 'Strengthens the lateral pterygoid muscles involved in jaw protrusion. Improves jaw stability during sleep.',
    tips: ['Be gentle — you are building endurance, not max strength.'],
  },

  'swallow-hold': {
    id: 'swallow-hold',
    name: 'Swallow Hold',
    description: 'Swallow and hold the final position. Trains the correct swallowing pattern that keeps the airway open.',
    instructions: [
      'Gather saliva in your mouth.',
      'Swallow normally.',
      'At the peak of the swallow, hold all muscles tight.',
      'Keep holding for 5 seconds.',
      'Relax and repeat.',
    ],
    durationSeconds: 60,
    difficulty: 'advanced',
    muscleGroups: ['tongue', 'throat', 'soft_palate'],
    category: 'core',
    tier: 'premium',
    illustrationKey: 'swallow-hold',
    formCriteria: {
      expectedLipOpening: { min: 0, max: 5 },
      expectedJawAngle: { min: 0, max: 10 },
      tongueRequired: true,
      teethRequired: false,
      checks: [
        {
          name: 'throat-engaged',
          description: 'Throat muscles should be engaged during hold',
          type: 'lip_opening',
          target: 2,
          tolerance: 2,
          feedbackPass: 'Good hold — muscles engaged!',
          feedbackFail: 'Try to feel the throat muscles tightening during the swallow',
        },
      ],
    },
    scienceNote: 'Trains the correct oropharyngeal swallowing pattern. Many snorers have an abnormal tongue-thrust swallow that contributes to airway collapse.',
    tips: ['This is subtle — focus on the feeling of throat muscles lifting.'],
  },

  'breathing-nasal': {
    id: 'breathing-nasal',
    name: 'Nasal Breathing with Lip Seal',
    description: 'Practice keeping lips sealed while breathing only through the nose. Retrains your breathing pattern for sleep.',
    instructions: [
      'Close your mouth and seal your lips.',
      'Breathe in slowly through your nose for 4 counts.',
      'Hold for 4 counts.',
      'Breathe out slowly through your nose for 6 counts.',
      'Keep your lips sealed the entire time.',
      'Repeat 5 times.',
    ],
    durationSeconds: 90,
    difficulty: 'beginner',
    muscleGroups: ['lips', 'throat'],
    category: 'cooldown',
    tier: 'free',
    illustrationKey: 'breathing-nasal',
    formCriteria: {
      expectedLipOpening: { min: 0, max: 1 },
      expectedJawAngle: { min: 0, max: 5 },
      tongueRequired: false,
      teethRequired: false,
      checks: [
        {
          name: 'lips-sealed',
          description: 'Lips must remain sealed throughout',
          type: 'lip_opening',
          target: 0,
          tolerance: 1,
          feedbackPass: 'Lips sealed — excellent nasal breathing!',
          feedbackFail: 'Keep your lips closed and breathe through your nose',
        },
      ],
    },
    scienceNote: 'Mouth breathing during sleep dries out the throat and worsens snoring. Nasal breathing promotes nitric oxide production and better oxygen uptake.',
    tips: ['Longer exhales (4 in, 6 out) activate the parasympathetic nervous system.'],
  },
};

export const FREE_EXERCISE_IDS = Object.values(EXERCISE_LIBRARY)
  .filter((e) => e.tier === 'free')
  .map((e) => e.id);

export const PREMIUM_EXERCISE_IDS = Object.values(EXERCISE_LIBRARY)
  .filter((e) => e.tier === 'premium')
  .map((e) => e.id);

/** Get the recommended daily workout based on user tier */
export function getDailyWorkout(tier: 'free' | 'premium' | 'annual'): Exercise[] {
  const warmup = ['tiger-yell', 'lip-pucker', 'tongue-stretch'];
  const core = ['tongue-slide', 'tongue-press', 'soft-palate-lift', 'cheek-puff'];
  const premium = ['jaw-resistance', 'swallow-hold'];
  const cooldown = ['breathing-nasal'];

  const all = [...warmup, ...core, ...cooldown];
  const allWithPremium = [...all, ...premium];

  const ids = tier === 'free' ? all : allWithPremium;
  return ids.map((id) => EXERCISE_LIBRARY[id]);
}

/** Estimate total duration of a routine in minutes */
export function estimateRoutineDuration(exercises: Exercise[]): number {
  const totalSeconds = exercises.reduce((sum, e) => sum + e.durationSeconds, 0);
  return Math.ceil(totalSeconds / 60);
}