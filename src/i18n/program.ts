import type { Prescription, Range } from '@/domain/types';

import { azName, isTermId } from './glossary';

function formatRange({ min, max }: Range): string {
  return min === max ? `${min}` : `${min}-${max}`;
}

/**
 * Reads a prescription the way Azerbaijani athletes say it:
 * "Turnik: 3 yanaşma, hərəsində 8 təkrar (aralarında 60 saniyə istirahət)".
 */
export function formatPrescription(p: Prescription, unit: 'reps' | 'seconds' = 'reps'): string {
  const name = isTermId(p.exerciseId) ? azName(p.exerciseId) : p.exerciseId;
  const amount = `${formatRange(p.target)} ${unit === 'seconds' ? 'saniyə' : 'təkrar'}`;
  return `${name}: ${p.sets} yanaşma, hərəsində ${amount} (aralarında ${p.restSeconds} saniyə istirahət)`;
}
