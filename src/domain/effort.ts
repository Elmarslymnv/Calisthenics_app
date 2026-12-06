/**
 * RPE / RIR effort scale (approved by Elmar).
 * RIR (Reps in Reserve) = how many more good reps you could have done.
 * RPE (Rate of Perceived Exertion) on the 1-10 scale; for sets near failure RPE = 10 - RIR.
 */
export const MIN_RIR = 0;
export const MAX_RIR = 5;

export function rirToRpe(rir: number): number {
  return 10 - clampRir(rir);
}

export function rpeToRir(rpe: number): number {
  return clampRir(10 - rpe);
}

export function clampRir(rir: number): number {
  return Math.min(MAX_RIR, Math.max(MIN_RIR, Math.round(rir)));
}

/** The values the RIR picker shows after each exercise, hardest first. */
export const RIR_SCALE = [0, 1, 2, 3, 4, 5] as const;
