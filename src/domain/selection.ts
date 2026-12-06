import { EXERCISES } from './exercises';
import type { Equipment, Exercise, MovementPattern, RiskArea } from './types';

export interface SelectionContext {
  equipment: readonly Equipment[];
  riskFlags: readonly RiskArea[];
  library?: readonly Exercise[];
}

/** Exercises the user can do with their equipment and that avoid their risk areas. */
export function availableExercises(pattern: MovementPattern, ctx: SelectionContext): Exercise[] {
  const library = ctx.library ?? EXERCISES;
  return library
    .filter((e) => e.pattern === pattern)
    .filter((e) => e.equipment.every((item) => ctx.equipment.includes(item)))
    .filter((e) => !e.stressAreas.some((area) => ctx.riskFlags.includes(area)))
    .sort((a, b) => a.difficulty - b.difficulty);
}

/** Closest safe exercise to the target difficulty; ties go to the easier one. */
export function pickExercise(
  pattern: MovementPattern,
  targetDifficulty: number,
  ctx: SelectionContext,
): Exercise | undefined {
  const options = availableExercises(pattern, ctx);
  let best: Exercise | undefined;
  for (const e of options) {
    if (!best || Math.abs(e.difficulty - targetDifficulty) < Math.abs(best.difficulty - targetDifficulty)) {
      best = e;
    }
  }
  return best;
}

/** Next harder (direction 1) or easier (direction -1) safe variant in the same pattern. */
export function neighbourVariant(
  exercise: Exercise,
  direction: 1 | -1,
  ctx: SelectionContext,
): Exercise | undefined {
  const options = availableExercises(exercise.pattern, ctx);
  return direction === 1
    ? options.find((e) => e.difficulty > exercise.difficulty)
    : [...options].reverse().find((e) => e.difficulty < exercise.difficulty);
}
