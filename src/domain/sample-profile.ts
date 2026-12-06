import type { UserProfile } from './types';

/** Demo profile used until the onboarding screens are designed. */
export const SAMPLE_PROFILE: UserProfile = {
  age: 22,
  level: 'beginner',
  primaryGoal: 'general_fitness',
  equipment: ['pull_up_bar', 'chair'],
  daysPerWeek: 3,
  sessionMinutes: 45,
  riskFlags: [],
  fitnessTest: { pushUps: 10, squats: 25, plankSeconds: 40, deadHangSeconds: 25, pullUps: 0 },
};
