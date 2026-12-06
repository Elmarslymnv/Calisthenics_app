/**
 * Core domain types. Pure TypeScript with no React or network code, so the
 * training logic can be unit-tested and reused by the admin panel later.
 * Field names follow the "Əsas data obyektləri" table of the MVP brief.
 */

export type Level = 'beginner' | 'intermediate';

export type Goal =
  | 'strength'
  | 'hypertrophy'
  | 'endurance'
  | 'skills'
  | 'mobility'
  | 'general_fitness'
  | 'weight_loss';

export type Equipment =
  | 'none'
  | 'mat'
  | 'chair'
  | 'pull_up_bar'
  | 'resistance_band'
  | 'parallel_bars'
  | 'dumbbell_backpack';

export type MovementPattern =
  | 'horizontal_push'
  | 'vertical_push'
  | 'horizontal_pull'
  | 'vertical_pull'
  | 'squat'
  | 'hinge'
  | 'lunge'
  | 'core';

/** Body areas asked about in the health and risk step of onboarding. */
export type RiskArea = 'lower_back' | 'knee' | 'shoulder' | 'wrist';

export type DaysPerWeek = 3 | 4;

export interface Exercise {
  id: string;
  pattern: MovementPattern;
  /** 1 (easiest) to 10 (hardest), comparable within one pattern. */
  difficulty: number;
  /** Every item listed is required to do the exercise. Empty means no equipment. */
  equipment: Equipment[];
  /** Areas this exercise loads noticeably; filtered out for matching risk flags. */
  stressAreas: RiskArea[];
  /** Measured in repetitions or in seconds (holds such as plank). */
  unit: 'reps' | 'seconds';
}

/** Results of the onboarding fitness test ("Səviyyə testi"). */
export interface FitnessTest {
  pushUps: number;
  squats: number;
  plankSeconds: number;
  deadHangSeconds?: number;
  pullUps?: number;
  dips?: number;
}

export interface UserProfile {
  age: number;
  level: Level;
  primaryGoal: Goal;
  secondaryGoal?: Goal;
  equipment: Equipment[];
  daysPerWeek: DaysPerWeek;
  sessionMinutes: number;
  riskFlags: RiskArea[];
  fitnessTest: FitnessTest;
}

export interface Range {
  min: number;
  max: number;
}

export interface Prescription {
  exerciseId: string;
  sets: number;
  /** Reps, or seconds when the exercise unit is 'seconds'. */
  target: Range;
  restSeconds: number;
  /** Reps in Reserve to stop at. RPE = 10 - RIR. */
  targetRir: number;
}

export type SessionFocus = 'full_body' | 'upper' | 'lower';

export interface WorkoutDay {
  week: number;
  day: number;
  focus: SessionFocus;
  deload: boolean;
  exercises: Prescription[];
}

export interface WorkoutPlan {
  weeks: number;
  daysPerWeek: DaysPerWeek;
  days: WorkoutDay[];
}

/** Pre-workout self check ("Workout öncəsi"). */
export type Readiness = 'energetic' | 'normal' | 'tired' | 'pain';

/** What the user logs for one exercise after a session. */
export interface ExerciseResult {
  exerciseId: string;
  /** True when every prescribed set reached at least target.min. */
  completed: boolean;
  /** Reps in Reserve the user reported on the last set. */
  reportedRir: number;
  pain: boolean;
}
