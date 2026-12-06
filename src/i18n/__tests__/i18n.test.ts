import { EXERCISES } from '@/domain/exercises';
import { GOAL_PARAMETERS } from '@/domain/rules';

import { formatPrescription, GLOSSARY, isTermId, t, term } from '..';

describe('i18n', () => {
  it('formats terms as Azerbaijani with English in brackets', () => {
    expect(term('pull_up')).toBe('Turnik (Pull-up)');
    expect(term('push_up')).toBe('Jim (Push-up)');
    expect(term('bar_dip')).toBe('Brus (Dip)');
  });

  it('has a bilingual term for every exercise and goal', () => {
    const ids = [...EXERCISES.map((e) => e.id), ...Object.keys(GOAL_PARAMETERS)];
    for (const id of ids) {
      expect(isTermId(id)).toBe(true);
      if (isTermId(id)) {
        expect(GLOSSARY[id].az.length).toBeGreaterThan(0);
        expect(GLOSSARY[id].en.length).toBeGreaterThan(0);
      }
    }
  });

  it('fills placeholders in UI strings', () => {
    expect(t('plan.week', { week: 2 })).toBe('Həftə 2');
  });

  it('reads a prescription the Azerbaijani way', () => {
    const pullUps = { exerciseId: 'pull_up', sets: 3, target: { min: 8, max: 8 }, restSeconds: 60, targetRir: 2 };
    expect(formatPrescription(pullUps)).toBe('Turnik: 3 yanaşma, hərəsində 8 təkrar (aralarında 60 saniyə istirahət)');
    const plank = { exerciseId: 'plank', sets: 2, target: { min: 20, max: 40 }, restSeconds: 45, targetRir: 3 };
    expect(formatPrescription(plank, 'seconds')).toBe(
      'Planka: 2 yanaşma, hərəsində 20-40 saniyə (aralarında 45 saniyə istirahət)',
    );
  });
});
