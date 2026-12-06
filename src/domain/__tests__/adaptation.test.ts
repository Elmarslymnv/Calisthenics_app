import {
  adjustForReadiness,
  applyProgression,
  applyRestartMode,
  decideProgression,
  needsRestart,
} from '../adaptation';
import { rirToRpe, rpeToRir } from '../effort';
import { SAMPLE_PROFILE } from '../sample-profile';
import type { ExerciseResult, Prescription, WorkoutDay } from '../types';

const pushUps: Prescription = {
  exerciseId: 'push_up',
  sets: 3,
  target: { min: 8, max: 12 },
  restSeconds: 75,
  targetRir: 2,
};
const day: WorkoutDay = { week: 1, day: 1, focus: 'full_body', deload: false, exercises: [pushUps] };
const result = (r: Partial<ExerciseResult>): ExerciseResult => ({
  exerciseId: 'push_up',
  completed: true,
  reportedRir: 2,
  pain: false,
  ...r,
});

describe('effort scale', () => {
  it('converts RIR to RPE and back', () => {
    expect(rirToRpe(2)).toBe(8);
    expect(rpeToRir(9)).toBe(1);
    expect(rirToRpe(-3)).toBe(10);
  });
});

describe('readiness', () => {
  it('keeps the session for normal readiness', () => {
    expect(adjustForReadiness(day, 'normal')).toEqual(day);
  });

  it('lightens the session when tired or in pain', () => {
    const tired = adjustForReadiness(day, 'tired').exercises[0]!;
    const pain = adjustForReadiness(day, 'pain').exercises[0]!;
    expect(tired.sets).toBeLessThanOrEqual(pushUps.sets);
    expect(tired.targetRir).toBe(3);
    expect(pain.sets).toBe(2);
    expect(pain.targetRir).toBe(4);
  });
});

describe('restart mode', () => {
  const now = new Date('2026-12-20T10:00:00Z');

  it('starts after 10 days away', () => {
    expect(needsRestart(new Date('2026-12-10T10:00:00Z'), now)).toBe(true);
    expect(needsRestart(new Date('2026-12-15T10:00:00Z'), now)).toBe(false);
    expect(needsRestart(undefined, now)).toBe(false);
  });

  it('lowers volume and swaps to an easier variant', () => {
    const restarted = applyRestartMode(day, { equipment: [], riskFlags: [] }).exercises[0]!;
    expect(restarted.exerciseId).toBe('knee_push_up');
    expect(restarted.sets).toBe(2);
  });
});

describe('progression', () => {
  it('holds without enough history', () => {
    expect(decideProgression([], 2)).toBe('hold');
    expect(decideProgression([result({ reportedRir: 5 })], 2)).toBe('hold');
  });

  it('progresses after two easy sessions', () => {
    expect(decideProgression([result({ reportedRir: 4 }), result({ reportedRir: 5 })], 2)).toBe('progress');
  });

  it('regresses after two failed sessions or any pain', () => {
    expect(decideProgression([result({ completed: false }), result({ completed: false })], 2)).toBe('regress');
    expect(decideProgression([result({ pain: true })], 2)).toBe('regress');
  });

  it('holds on mixed results', () => {
    expect(decideProgression([result({ completed: false }), result({ reportedRir: 4 })], 2)).toBe('hold');
  });

  const profile = { ...SAMPLE_PROFILE, equipment: [], riskFlags: [] };

  it('adds reps before moving to a harder variant', () => {
    const next = applyProgression(pushUps, 'progress', profile);
    expect(next.exerciseId).toBe('push_up');
    expect(next.target).toEqual({ min: 10, max: 14 });
  });

  it('moves to a harder variant at the top of the rep range', () => {
    const next = applyProgression({ ...pushUps, target: { min: 12, max: 16 } }, 'progress', profile);
    expect(next.exerciseId).toBe('diamond_push_up');
    expect(next.sets).toBe(pushUps.sets);
  });

  it('regresses to an easier variant', () => {
    expect(applyProgression(pushUps, 'regress', profile).exerciseId).toBe('knee_push_up');
  });

  it('drops a set when there is no easier variant', () => {
    const wall = { ...pushUps, exerciseId: 'wall_push_up' };
    expect(applyProgression(wall, 'regress', profile)).toMatchObject({ exerciseId: 'wall_push_up', sets: 2 });
  });
});
