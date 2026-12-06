import { EXERCISES, getExercise } from '../exercises';
import { estimateSessionMinutes, generatePlan } from '../generator';
import { SAMPLE_PROFILE } from '../sample-profile';
import type { UserProfile } from '../types';

const profile = (overrides: Partial<UserProfile> = {}): UserProfile => ({ ...SAMPLE_PROFILE, ...overrides });

describe('generatePlan', () => {
  it('builds 4 weeks of 3 full-body days', () => {
    const plan = generatePlan(profile({ daysPerWeek: 3 }));
    expect(plan.days).toHaveLength(12);
    expect(plan.days.every((d) => d.focus === 'full_body')).toBe(true);
  });

  it('builds 4 weeks of 4 upper/lower days', () => {
    const plan = generatePlan(profile({ daysPerWeek: 4 }));
    expect(plan.days).toHaveLength(16);
    expect(plan.days.slice(0, 4).map((d) => d.focus)).toEqual(['upper', 'lower', 'upper', 'lower']);
  });

  it('only uses exercises the user has equipment for', () => {
    const plan = generatePlan(profile({ equipment: [] }));
    for (const day of plan.days) {
      for (const p of day.exercises) expect(getExercise(p.exerciseId).equipment).toEqual([]);
    }
  });

  it('avoids exercises that load the user risk areas', () => {
    const plan = generatePlan(profile({ riskFlags: ['knee', 'wrist'] }));
    for (const day of plan.days) {
      for (const p of day.exercises) {
        const { stressAreas } = getExercise(p.exerciseId);
        expect(stressAreas).not.toContain('knee');
        expect(stressAreas).not.toContain('wrist');
      }
    }
  });

  it('adds a set in week 3 and deloads in week 4', () => {
    const plan = generatePlan(profile());
    const firstExercise = (week: number) => plan.days.find((d) => d.week === week && d.day === 1)!.exercises[0]!;
    expect(firstExercise(3).sets).toBe(firstExercise(1).sets + 1);
    expect(firstExercise(4).sets).toBeLessThan(firstExercise(1).sets);
    expect(plan.days.filter((d) => d.deload).every((d) => d.week === 4)).toBe(true);
  });

  it('gives beginners more reps in reserve than intermediates', () => {
    const beginner = generatePlan(profile({ level: 'beginner' })).days[0]!.exercises[0]!;
    const intermediate = generatePlan(profile({ level: 'intermediate' })).days[0]!.exercises[0]!;
    expect(beginner.targetRir).toBeGreaterThan(intermediate.targetRir);
  });

  it('picks harder variants for a stronger fitness test', () => {
    const weak = generatePlan(profile({ fitnessTest: { pushUps: 0, squats: 5, plankSeconds: 10 } }));
    const strong = generatePlan(
      profile({ fitnessTest: { pushUps: 30, squats: 50, plankSeconds: 100, pullUps: 10, deadHangSeconds: 60 } }),
    );
    const difficulty = (plan: typeof weak) =>
      plan.days[0]!.exercises.reduce((sum, p) => sum + getExercise(p.exerciseId).difficulty, 0);
    expect(difficulty(strong)).toBeGreaterThan(difficulty(weak));
  });

  it('shortens sessions to fit the available time', () => {
    const plan = generatePlan(profile({ sessionMinutes: 20, primaryGoal: 'strength' }));
    for (const day of plan.days) expect(day.exercises.length).toBeGreaterThanOrEqual(3);
    const long = generatePlan(profile({ sessionMinutes: 90, primaryGoal: 'strength' }));
    expect(plan.days[0]!.exercises.length).toBeLessThan(long.days[0]!.exercises.length);
  });

  it('is deterministic', () => {
    expect(generatePlan(profile())).toEqual(generatePlan(profile()));
  });

  it('estimates session time from sets, work and rest', () => {
    const minutes = estimateSessionMinutes([
      { exerciseId: 'push_up', sets: 3, target: { min: 8, max: 12 }, restSeconds: 60, targetRir: 2 },
    ]);
    expect(minutes).toBe(6 + 5);
  });

  it('has unique exercise ids', () => {
    expect(new Set(EXERCISES.map((e) => e.id)).size).toBe(EXERCISES.length);
  });
});
