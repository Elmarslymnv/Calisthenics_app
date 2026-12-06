import { useSyncExternalStore } from 'react';

import type { UserProfile, WorkoutPlan } from '@/domain/types';

/** Minimal in-memory app state; replaced by Supabase-backed storage in the alpha phase. */
interface PlanState {
  profile?: UserProfile;
  plan?: WorkoutPlan;
}

let state: PlanState = {};
const listeners = new Set<() => void>();

export function setPlanState(next: PlanState) {
  state = next;
  listeners.forEach((l) => l());
}

export function usePlanState(): PlanState {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => state,
  );
}
