import type { DaysPerWeek, FitnessTest, Goal, Level, MovementPattern, Range, SessionFocus } from './types';

/**
 * All tunable training rules live in this file so the methodology can be
 * changed without touching the generator. These are draft defaults, pending
 * the methodology section being added to the brief and the fitness reviewer.
 */

export interface GoalParameters {
  sets: number;
  reps: Range;
  holdSeconds: Range;
  restSeconds: number;
  targetRir: number;
}

export const GOAL_PARAMETERS: Record<Goal, GoalParameters> = {
  strength: { sets: 4, reps: { min: 4, max: 8 }, holdSeconds: { min: 20, max: 30 }, restSeconds: 150, targetRir: 2 },
  hypertrophy: { sets: 3, reps: { min: 8, max: 15 }, holdSeconds: { min: 30, max: 45 }, restSeconds: 90, targetRir: 1 },
  endurance: { sets: 3, reps: { min: 15, max: 25 }, holdSeconds: { min: 45, max: 60 }, restSeconds: 45, targetRir: 2 },
  skills: { sets: 4, reps: { min: 3, max: 6 }, holdSeconds: { min: 10, max: 20 }, restSeconds: 120, targetRir: 3 },
  mobility: { sets: 2, reps: { min: 10, max: 15 }, holdSeconds: { min: 30, max: 45 }, restSeconds: 45, targetRir: 3 },
  general_fitness: { sets: 3, reps: { min: 8, max: 12 }, holdSeconds: { min: 20, max: 40 }, restSeconds: 75, targetRir: 2 },
  weight_loss: { sets: 3, reps: { min: 12, max: 20 }, holdSeconds: { min: 30, max: 45 }, restSeconds: 45, targetRir: 2 },
};

/** Beginners stop further from failure. */
export const LEVEL_RIR_OFFSET: Record<Level, number> = { beginner: 1, intermediate: 0 };

export const PLAN_WEEKS = 4;

/** Week-by-week changes inside the 4-week block. Week 4 is a deload. */
export const WEEK_RULES: readonly { extraSets: number; deload: boolean }[] = [
  { extraSets: 0, deload: false },
  { extraSets: 0, deload: false },
  { extraSets: 1, deload: false },
  { extraSets: 0, deload: true },
];
export const DELOAD_SET_FACTOR = 0.6;

/** Split assumption (open question in the brief review): 3 days full body, 4 days upper/lower. */
export const SPLITS: Record<DaysPerWeek, { focus: SessionFocus; slots: MovementPattern[] }[]> = {
  3: [
    { focus: 'full_body', slots: ['squat', 'horizontal_push', 'vertical_pull', 'hinge', 'core'] },
    { focus: 'full_body', slots: ['lunge', 'vertical_push', 'horizontal_pull', 'hinge', 'core'] },
    { focus: 'full_body', slots: ['squat', 'horizontal_push', 'horizontal_pull', 'lunge', 'core'] },
  ],
  4: [
    { focus: 'upper', slots: ['horizontal_push', 'vertical_pull', 'vertical_push', 'horizontal_pull', 'core'] },
    { focus: 'lower', slots: ['squat', 'hinge', 'lunge', 'core'] },
    { focus: 'upper', slots: ['vertical_push', 'horizontal_pull', 'horizontal_push', 'vertical_pull', 'core'] },
    { focus: 'lower', slots: ['lunge', 'hinge', 'squat', 'core'] },
  ],
};

export const WARM_UP_MINUTES = 6;
/** Rough time under tension for one set of a reps-based exercise. */
export const SECONDS_PER_REP_SET = 40;
export const MIN_EXERCISES_PER_SESSION = 3;

/** Maps fitness test results to a starting difficulty (1-10) for each pattern. */
export function startingDifficulty(pattern: MovementPattern, t: FitnessTest): number {
  const pullUps = t.pullUps ?? 0;
  const hang = t.deadHangSeconds ?? 0;
  switch (pattern) {
    case 'horizontal_push':
      return step(t.pushUps, [[0, 1], [3, 2], [7, 3], [20, 4], [35, 6]], 7);
    case 'vertical_push':
      if ((t.dips ?? 0) >= 5) return 6;
      return step(t.pushUps, [[3, 2], [10, 3], [20, 4]], 6);
    case 'horizontal_pull':
      if (pullUps >= 3) return 4;
      return hang >= 20 ? 3 : 2;
    case 'vertical_pull':
      if (pullUps >= 8) return 6;
      if (pullUps >= 3) return 5;
      if (pullUps >= 1) return 4;
      return step(hang, [[9, 1], [29, 2]], 3);
    case 'squat':
      return step(t.squats, [[9, 1], [24, 2], [39, 3]], 4);
    case 'hinge':
      return step(t.squats, [[14, 1], [29, 3]], 4);
    case 'lunge':
      return step(t.squats, [[14, 2], [34, 3]], 5);
    case 'core':
      return step(t.plankSeconds, [[19, 1], [44, 2], [89, 3]], 4);
  }
}

/** Returns the difficulty of the first band whose upper bound is >= value. */
function step(value: number, bands: [upTo: number, difficulty: number][], above: number): number {
  for (const [upTo, difficulty] of bands) if (value <= upTo) return difficulty;
  return above;
}
