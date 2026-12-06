import { EXERCISES, getExercise } from './exercises';
import { clampRir } from './effort';
import {
  DELOAD_SET_FACTOR,
  GOAL_PARAMETERS,
  LEVEL_RIR_OFFSET,
  MIN_EXERCISES_PER_SESSION,
  PLAN_WEEKS,
  SECONDS_PER_REP_SET,
  SPLITS,
  WARM_UP_MINUTES,
  WEEK_RULES,
  startingDifficulty,
} from './rules';
import { pickExercise } from './selection';
import type { Exercise, Prescription, UserProfile, WorkoutDay, WorkoutPlan } from './types';

/**
 * Rule-based plan generator (brief section 7): goal + level + equipment +
 * schedule + risk flags → a 4-week plan with sets, reps, rest and target RIR.
 * Deterministic: the same profile always produces the same plan.
 */
export function generatePlan(profile: UserProfile, library: readonly Exercise[] = EXERCISES): WorkoutPlan {
  const ctx = { equipment: profile.equipment, riskFlags: profile.riskFlags, library };
  const split = SPLITS[profile.daysPerWeek];

  // Choose exercises once per session template so weeks repeat the same movements.
  const templates = split.map(({ focus, slots }) => {
    const chosen: Exercise[] = [];
    for (const pattern of slots) {
      const exercise = pickExercise(pattern, startingDifficulty(pattern, profile.fitnessTest), ctx);
      if (exercise && !chosen.some((c) => c.id === exercise.id)) chosen.push(exercise);
    }
    return { focus, exercises: chosen };
  });

  const days: WorkoutDay[] = [];
  for (let week = 1; week <= PLAN_WEEKS; week++) {
    const rule = WEEK_RULES[week - 1] ?? { extraSets: 0, deload: false };
    templates.forEach((template, index) => {
      const exercises = fitToSession(
        template.exercises.map((e) => prescribe(e, profile, rule.extraSets, rule.deload)),
        profile.sessionMinutes,
        library,
      );
      days.push({ week, day: index + 1, focus: template.focus, deload: rule.deload, exercises });
    });
  }

  return { weeks: PLAN_WEEKS, daysPerWeek: profile.daysPerWeek, days };
}

export function prescribe(
  exercise: Exercise,
  profile: Pick<UserProfile, 'primaryGoal' | 'level'>,
  extraSets = 0,
  deload = false,
): Prescription {
  const params = GOAL_PARAMETERS[profile.primaryGoal];
  const baseSets = params.sets + extraSets;
  const sets = deload ? Math.max(1, Math.round(baseSets * DELOAD_SET_FACTOR)) : baseSets;
  const rir = params.targetRir + LEVEL_RIR_OFFSET[profile.level] + (deload ? 1 : 0);
  return {
    exerciseId: exercise.id,
    sets,
    target: exercise.unit === 'seconds' ? { ...params.holdSeconds } : { ...params.reps },
    restSeconds: params.restSeconds,
    targetRir: clampRir(rir),
  };
}

export function estimateSessionMinutes(
  exercises: readonly Prescription[],
  library: readonly Exercise[] = EXERCISES,
): number {
  const seconds = exercises.reduce((total, p) => {
    const unit = getExercise(p.exerciseId, library).unit;
    const work = unit === 'seconds' ? p.target.max : SECONDS_PER_REP_SET;
    return total + p.sets * (work + p.restSeconds);
  }, 0);
  return WARM_UP_MINUTES + Math.ceil(seconds / 60);
}

/** Drops exercises from the end of the session until it fits the user's time. */
function fitToSession(exercises: Prescription[], minutes: number, library: readonly Exercise[]): Prescription[] {
  const result = [...exercises];
  while (result.length > MIN_EXERCISES_PER_SESSION && estimateSessionMinutes(result, library) > minutes) {
    // Keep the last slot (core) when possible; remove the one before it.
    result.splice(result.length - 2, 1);
  }
  return result;
}
