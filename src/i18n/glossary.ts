/**
 * Bilingual training glossary: every sports term is shown in Azerbaijani with
 * the English original in brackets, e.g. "Turnik (Pull-up)".
 * This is the single source for terms, so the learning goal of the app
 * (teaching both names) stays consistent across screens.
 *
 * Base exercise names were given by Elmar; variant names are built from them.
 */
export interface Term {
  /** Azerbaijani name, as used in Azerbaijani training language (e.g. "Turnik"). */
  az: string;
  /** English original, shown in brackets. */
  en: string;
  /** Short Azerbaijani explanation for the learning content. */
  hint?: string;
}

export const GLOSSARY = {
  // Exercises. Base names follow Elmar's terminology list (6 Dec 2026).
  wall_push_up: { az: 'Divara dayaqla jim', en: 'Wall push-up' },
  incline_push_up: { az: 'Hündürlüyə dayaqla jim', en: 'Incline push-up' },
  knee_push_up: { az: 'Dizlər üstə jim', en: 'Knee push-up' },
  push_up: { az: 'Jim', en: 'Push-up', hint: 'yerdən qalxma' },
  diamond_push_up: { az: 'Almaz jim', en: 'Diamond push-up' },
  archer_push_up: { az: 'Oxatan jim', en: 'Archer push-up' },
  band_overhead_press: { az: 'Rezinlə başüstü sıxma', en: 'Band overhead press' },
  bench_dip: { az: 'Stulda brus', en: 'Bench dip' },
  pike_push_up: { az: 'Pike jim', en: 'Pike push-up' },
  bar_dip: { az: 'Brus', en: 'Dip', hint: 'paralel qollarda qalxıb-enmə' },
  elevated_pike_push_up: { az: 'Ayaqlar hündürdə pike jim', en: 'Elevated pike push-up' },
  prone_ytw_raise: { az: 'Üzüstə Y-T-W qaldırma', en: 'Prone Y-T-W raise' },
  band_row: { az: 'Rezinlə dartma', en: 'Band row' },
  backpack_row: { az: 'Çanta ilə əyilərək dartma', en: 'Backpack row' },
  australian_row: { az: 'Alçaq turnikdə dartınma', en: 'Australian row' },
  band_pulldown: { az: 'Rezinlə yuxarıdan dartma', en: 'Band pulldown' },
  dead_hang: { az: 'Turnikdə asılma', en: 'Dead hang' },
  scapular_pull_up: { az: 'Kürəklərlə turnik', en: 'Scapular pull-up' },
  band_assisted_pull_up: { az: 'Rezin köməyi ilə turnik', en: 'Band-assisted pull-up' },
  negative_pull_up: { az: 'Yavaş enməklə turnik', en: 'Negative pull-up' },
  chin_up: { az: 'Tərs tutuşla turnik', en: 'Chin-up', hint: 'ovuc içi üzə baxaraq dartınma' },
  pull_up: { az: 'Turnik', en: 'Pull-up', hint: 'ovuc içi irəli baxaraq dartınma' },
  box_squat: { az: 'Stula oturub-durma', en: 'Box squat' },
  air_squat: { az: 'Oturub-durma', en: 'Squat', hint: 'çömbəlmə' },
  pause_squat: { az: 'Fasiləli oturub-durma', en: 'Pause squat' },
  backpack_squat: { az: 'Çanta ilə oturub-durma', en: 'Backpack squat' },
  skater_squat: { az: 'Konkisürən oturub-durma', en: 'Skater squat' },
  glute_bridge: { az: 'Sağrı körpüsü', en: 'Glute bridge' },
  single_leg_glute_bridge: { az: 'Tək ayaqla sağrı körpüsü', en: 'Single-leg glute bridge' },
  backpack_good_morning: { az: 'Çanta ilə irəli əyilmə', en: 'Good morning' },
  single_leg_rdl: { az: 'Tək ayaqla rumın əyilməsi', en: 'Single-leg RDL' },
  split_squat: { az: 'Yerində addımlama', en: 'Split squat' },
  step_up: { az: 'Stula çıxma', en: 'Step-up' },
  reverse_lunge: { az: 'Geriyə addımlama', en: 'Reverse lunge' },
  bulgarian_split_squat: { az: 'Bolqar addımlaması', en: 'Bulgarian split squat' },
  dead_bug: { az: 'Ölü böcək', en: 'Dead bug' },
  plank: { az: 'Planka', en: 'Plank', hint: 'dirsəklər və ya əllər üzərində düz duruş' },
  side_plank: { az: 'Yan planka', en: 'Side plank' },
  hollow_body_hold: { az: 'Qayıq duruşu', en: 'Hollow body hold' },
  hanging_knee_raise: { az: 'Turnikdə diz qaldırma', en: 'Hanging knee raise' },

  // Skills and movements for the learning content (not in the generator yet)
  lunge: { az: 'İrəli addımlama', en: 'Lunge', hint: 'vıpad' },
  crunch: { az: 'Press', en: 'Crunch / Sit-up', hint: 'qarın əzələsi hərəkətləri' },
  muscle_up: { az: 'Çıxış', en: 'Muscle-up', hint: 'turnikdə dartınıb bədəni barın üstünə qaldırmaq' },
  handstand: { az: 'Əllər üzərində duruş', en: 'Handstand', hint: 'stoyka' },
  l_sit: {
    az: 'Bucaqlı duruş',
    en: 'L-sit',
    hint: 'oturaq vəziyyətdə ayaqları yerə vurmadan havada saxlamaq',
  },

  // Training concepts
  set: { az: 'Yanaşma', en: 'Set' },
  rep: { az: 'Təkrar', en: 'Rep' },
  rest: { az: 'İstirahət', en: 'Rest' },
  warm_up: { az: 'İsinmə', en: 'Warm-up' },
  deload: { az: 'Yüngülləşdirmə həftəsi', en: 'Deload' },
  progression: { az: 'Çətinləşdirmə', en: 'Progression' },
  regression: { az: 'Asanlaşdırma', en: 'Regression' },
  rir: { az: 'Ehtiyatda qalan təkrar', en: 'RIR, Reps in Reserve' },
  rpe: { az: 'Hiss olunan gərginlik dərəcəsi', en: 'RPE, Rate of Perceived Exertion' },
  restart_mode: { az: 'Yenidən başlama rejimi', en: 'Restart Mode' },

  // Goals
  strength: { az: 'Güc', en: 'Strength' },
  hypertrophy: { az: 'Əzələ kütləsi', en: 'Hypertrophy' },
  endurance: { az: 'Dözümlülük', en: 'Endurance' },
  skills: { az: 'Bacarıqlar', en: 'Skills' },
  mobility: { az: 'Hərəkətlilik', en: 'Mobility' },
  general_fitness: { az: 'Ümumi forma', en: 'General fitness' },
  weight_loss: { az: 'Arıqlama', en: 'Weight loss' },
} as const satisfies Record<string, Term>;

export type TermId = keyof typeof GLOSSARY;

/** "Azərbaycanca (English)", the format used everywhere a term is shown. */
export function term(id: TermId): string {
  const t: Term = GLOSSARY[id];
  return `${t.az} (${t.en})`;
}

export function isTermId(id: string): id is TermId {
  return id in GLOSSARY;
}

/** Azerbaijani name only, for places where the English is shown separately. */
export function azName(id: TermId): string {
  return GLOSSARY[id].az;
}
