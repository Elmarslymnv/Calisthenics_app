import { EXERCISES } from '@/domain/exercises';
import { GOAL_PARAMETERS } from '@/domain/rules';

import { GLOSSARY, isTermId, t, term } from '..';

describe('i18n', () => {
  it('formats terms as Azerbaijani with English in brackets', () => {
    expect(term('pull_up')).toBe('Turnikdə dartınma (Pull-up)');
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
});
