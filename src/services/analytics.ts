/**
 * Analytics facade for the MVP success metrics in the brief. Screens call
 * track(); the provider (PostHog or Firebase) is plugged in behind it later.
 */
export type AnalyticsEvent =
  | { name: 'onboarding_started' }
  | { name: 'onboarding_completed'; durationSeconds: number }
  | { name: 'plan_generated'; daysPerWeek: number; goal: string }
  | { name: 'workout_started'; week: number; day: number; readiness: string }
  | { name: 'workout_completed'; week: number; day: number }
  | { name: 'restart_mode_entered'; daysAway: number }
  | { name: 'paywall_viewed' };

export interface AnalyticsProvider {
  track(event: AnalyticsEvent): void;
}

let provider: AnalyticsProvider = {
  track(event) {
    if (__DEV__) console.log('[analytics]', event);
  },
};

export function setAnalyticsProvider(next: AnalyticsProvider) {
  provider = next;
}

export function track(event: AnalyticsEvent) {
  provider.track(event);
}
