import { clampRir } from './effort';
import { EXERCISES, getExercise } from './exercises';
import { prescribe } from './generator';
import { GOAL_PARAMETERS } from './rules';
import { neighbourVariant, type SelectionContext } from './selection';
import type { Exercise, ExerciseResult, Prescription, Readiness, UserProfile, WorkoutDay } from './types';

/** Brief section 5: days without training before Restart Mode starts. */
export const RESTART_AFTER_DAYS = 10;
/** First week back runs at 60-70% of normal volume. */
export const RESTART_VOLUME_FACTOR = 0.65;

const READINESS_RULES: Record<Readiness, { volume: number; extraRir: number }> = {
  energetic: { volume: 1, extraRir: 0 },
  normal: { volume: 1, extraRir: 0 },
  tired: { volume: 0.75, extraRir: 1 },
  pain: { volume: 0.6, extraRir: 2 },
};

function scaleSets(sets: number, factor: number): number {
  return Math.max(1, Math.round(sets * factor));
}

/** Lightens today's session from the pre-workout check. */
export function adjustForReadiness(day: WorkoutDay, readiness: Readiness): WorkoutDay {
  const rule = READINESS_RULES[readiness];
  return {
    ...day,
    exercises: day.exercises.map((p) => ({
      ...p,
      sets: scaleSets(p.sets, rule.volume),
      targetRir: clampRir(p.targetRir + rule.extraRir),
    })),
  };
}

export function needsRestart(lastWorkout: Date | undefined, now: Date): boolean {
  if (!lastWorkout) return false;
  const days = (now.getTime() - lastWorkout.getTime()) / 86_400_000;
  return days >= RESTART_AFTER_DAYS;
}

/** Restart Mode: lower volume and one step easier variants for the first week back. */
export function applyRestartMode(day: WorkoutDay, ctx: SelectionContext): WorkoutDay {
  const library = ctx.library ?? EXERCISES;
  return {
    ...day,
    exercises: day.exercises.map((p) => {
      const easier = neighbourVariant(getExercise(p.exerciseId, library), -1, ctx);
      return {
        ...p,
        exerciseId: easier?.id ?? p.exerciseId,
        sets: scaleSets(p.sets, RESTART_VOLUME_FACTOR),
      };
    }),
  };
}

export type ProgressionDecision = 'progress' | 'hold' | 'regress';

/**
 * Brief section 5: two easy sessions in a row → progress; two failed sessions
 * → regress. "Easy" means every set was completed with at least 2 more reps
 * in reserve than the target RIR. Any pain → regress straight away.
 */
export function decideProgression(history: readonly ExerciseResult[], targetRir: number): ProgressionDecision {
  const last = history.at(-1);
  if (!last) return 'hold';
  if (last.pain) return 'regress';
  const lastTwo = history.slice(-2);
  if (lastTwo.length < 2) return 'hold';
  if (lastTwo.every((r) => !r.completed)) return 'regress';
  if (lastTwo.every((r) => r.completed && r.reportedRir >= targetRir + 2)) return 'progress';
  return 'hold';
}

const REP_STEP = 2;
const HOLD_STEP = 5;

/** Applies a decision: more reps first, then a harder variant; fewer sets or an easier variant on regress. */
export function applyProgression(
  p: Prescription,
  decision: ProgressionDecision,
  profile: Pick<UserProfile, 'primaryGoal' | 'level' | 'equipment' | 'riskFlags'>,
  library: readonly Exercise[] = EXERCISES,
): Prescription {
  if (decision === 'hold') return p;
  const ctx = { equipment: profile.equipment, riskFlags: profile.riskFlags, library };
  const exercise = getExercise(p.exerciseId, library);
  const params = GOAL_PARAMETERS[profile.primaryGoal];
  const ceiling = exercise.unit === 'seconds' ? params.holdSeconds.max : params.reps.max;
  const stepSize = exercise.unit === 'seconds' ? HOLD_STEP : REP_STEP;

  if (decision === 'progress') {
    if (p.target.min + stepSize <= ceiling) {
      return { ...p, target: { min: p.target.min + stepSize, max: p.target.max + stepSize } };
    }
    const harder = neighbourVariant(exercise, 1, ctx);
    if (harder) return { ...prescribe(harder, profile), sets: p.sets };
    return { ...p, sets: p.sets + 1 };
  }

  const easier: Exercise | undefined = neighbourVariant(exercise, -1, ctx);
  if (easier) return { ...prescribe(easier, profile), sets: p.sets };
  return { ...p, sets: Math.max(1, p.sets - 1) };
}
