import type { Exercise } from './types';

/**
 * Starter exercise library (MVP target: 50-80 movements, see brief week 3).
 * Difficulty is ordered within each pattern so the generator can move one step
 * up (progression) or down (regression). Display names live in the i18n
 * glossary under the same id. Values here are a first draft and need the
 * fitness reviewer's sign-off before beta.
 */
export const EXERCISES: readonly Exercise[] = [
  // Horizontal push
  { id: 'wall_push_up', pattern: 'horizontal_push', difficulty: 1, equipment: [], stressAreas: [], unit: 'reps' },
  { id: 'incline_push_up', pattern: 'horizontal_push', difficulty: 2, equipment: ['chair'], stressAreas: ['wrist'], unit: 'reps' },
  { id: 'knee_push_up', pattern: 'horizontal_push', difficulty: 3, equipment: [], stressAreas: ['wrist'], unit: 'reps' },
  { id: 'push_up', pattern: 'horizontal_push', difficulty: 4, equipment: [], stressAreas: ['wrist'], unit: 'reps' },
  { id: 'diamond_push_up', pattern: 'horizontal_push', difficulty: 6, equipment: [], stressAreas: ['wrist', 'shoulder'], unit: 'reps' },
  { id: 'archer_push_up', pattern: 'horizontal_push', difficulty: 7, equipment: [], stressAreas: ['wrist', 'shoulder'], unit: 'reps' },

  // Vertical push
  { id: 'band_overhead_press', pattern: 'vertical_push', difficulty: 2, equipment: ['resistance_band'], stressAreas: ['shoulder'], unit: 'reps' },
  { id: 'bench_dip', pattern: 'vertical_push', difficulty: 3, equipment: ['chair'], stressAreas: ['shoulder', 'wrist'], unit: 'reps' },
  { id: 'pike_push_up', pattern: 'vertical_push', difficulty: 4, equipment: [], stressAreas: ['shoulder', 'wrist'], unit: 'reps' },
  { id: 'bar_dip', pattern: 'vertical_push', difficulty: 6, equipment: ['parallel_bars'], stressAreas: ['shoulder'], unit: 'reps' },
  { id: 'elevated_pike_push_up', pattern: 'vertical_push', difficulty: 7, equipment: ['chair'], stressAreas: ['shoulder', 'wrist'], unit: 'reps' },

  // Horizontal pull
  { id: 'prone_ytw_raise', pattern: 'horizontal_pull', difficulty: 1, equipment: [], stressAreas: [], unit: 'reps' },
  { id: 'band_row', pattern: 'horizontal_pull', difficulty: 2, equipment: ['resistance_band'], stressAreas: [], unit: 'reps' },
  { id: 'backpack_row', pattern: 'horizontal_pull', difficulty: 3, equipment: ['dumbbell_backpack'], stressAreas: ['lower_back'], unit: 'reps' },
  { id: 'australian_row', pattern: 'horizontal_pull', difficulty: 4, equipment: ['pull_up_bar'], stressAreas: [], unit: 'reps' },

  // Vertical pull
  { id: 'band_pulldown', pattern: 'vertical_pull', difficulty: 1, equipment: ['resistance_band'], stressAreas: [], unit: 'reps' },
  { id: 'dead_hang', pattern: 'vertical_pull', difficulty: 1, equipment: ['pull_up_bar'], stressAreas: ['shoulder'], unit: 'seconds' },
  { id: 'scapular_pull_up', pattern: 'vertical_pull', difficulty: 2, equipment: ['pull_up_bar'], stressAreas: ['shoulder'], unit: 'reps' },
  { id: 'band_assisted_pull_up', pattern: 'vertical_pull', difficulty: 3, equipment: ['pull_up_bar', 'resistance_band'], stressAreas: ['shoulder'], unit: 'reps' },
  { id: 'negative_pull_up', pattern: 'vertical_pull', difficulty: 4, equipment: ['pull_up_bar'], stressAreas: ['shoulder'], unit: 'reps' },
  { id: 'chin_up', pattern: 'vertical_pull', difficulty: 5, equipment: ['pull_up_bar'], stressAreas: ['shoulder'], unit: 'reps' },
  { id: 'pull_up', pattern: 'vertical_pull', difficulty: 6, equipment: ['pull_up_bar'], stressAreas: ['shoulder'], unit: 'reps' },

  // Squat
  { id: 'box_squat', pattern: 'squat', difficulty: 1, equipment: ['chair'], stressAreas: ['knee'], unit: 'reps' },
  { id: 'air_squat', pattern: 'squat', difficulty: 2, equipment: [], stressAreas: ['knee'], unit: 'reps' },
  { id: 'pause_squat', pattern: 'squat', difficulty: 3, equipment: [], stressAreas: ['knee'], unit: 'reps' },
  { id: 'backpack_squat', pattern: 'squat', difficulty: 4, equipment: ['dumbbell_backpack'], stressAreas: ['knee'], unit: 'reps' },
  { id: 'skater_squat', pattern: 'squat', difficulty: 6, equipment: [], stressAreas: ['knee'], unit: 'reps' },

  // Hinge
  { id: 'glute_bridge', pattern: 'hinge', difficulty: 1, equipment: [], stressAreas: [], unit: 'reps' },
  { id: 'single_leg_glute_bridge', pattern: 'hinge', difficulty: 3, equipment: [], stressAreas: [], unit: 'reps' },
  { id: 'backpack_good_morning', pattern: 'hinge', difficulty: 3, equipment: ['dumbbell_backpack'], stressAreas: ['lower_back'], unit: 'reps' },
  { id: 'single_leg_rdl', pattern: 'hinge', difficulty: 4, equipment: [], stressAreas: [], unit: 'reps' },

  // Lunge
  { id: 'split_squat', pattern: 'lunge', difficulty: 2, equipment: [], stressAreas: ['knee'], unit: 'reps' },
  { id: 'step_up', pattern: 'lunge', difficulty: 3, equipment: ['chair'], stressAreas: ['knee'], unit: 'reps' },
  { id: 'reverse_lunge', pattern: 'lunge', difficulty: 3, equipment: [], stressAreas: ['knee'], unit: 'reps' },
  { id: 'bulgarian_split_squat', pattern: 'lunge', difficulty: 5, equipment: ['chair'], stressAreas: ['knee'], unit: 'reps' },

  // Core
  { id: 'dead_bug', pattern: 'core', difficulty: 1, equipment: [], stressAreas: [], unit: 'reps' },
  { id: 'plank', pattern: 'core', difficulty: 2, equipment: [], stressAreas: [], unit: 'seconds' },
  { id: 'side_plank', pattern: 'core', difficulty: 3, equipment: [], stressAreas: ['shoulder'], unit: 'seconds' },
  { id: 'hollow_body_hold', pattern: 'core', difficulty: 4, equipment: [], stressAreas: ['lower_back'], unit: 'seconds' },
  { id: 'hanging_knee_raise', pattern: 'core', difficulty: 5, equipment: ['pull_up_bar'], stressAreas: ['shoulder'], unit: 'reps' },
];

export function getExercise(id: string, library: readonly Exercise[] = EXERCISES): Exercise {
  const exercise = library.find((e) => e.id === id);
  if (!exercise) throw new Error(`Unknown exercise: ${id}`);
  return exercise;
}
