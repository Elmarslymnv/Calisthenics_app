/** Azerbaijani UI strings. Azerbaijani is the app's main language. */
export const az = {
  welcome: {
    title: 'Öz bədəninlə güclən',
    subtitle: 'Evdə, parkda və minimal avadanlıqla sənə uyğun məşq planı.',
    start: 'Başla',
  },
  onboarding: {
    title: 'Səni tanıyaq',
    placeholder: 'Sorğu ekranları dizayn hazır olduqdan sonra əlavə olunacaq.',
    createPlan: 'Nümunə plan yarat',
  },
  plan: {
    title: '4 həftəlik plan',
    week: 'Həftə {week}',
    day: 'Gün {day}',
  },
  workout: { title: 'Məşq' },
  progress: { title: 'İnkişaf' },
  premium: {
    title: 'Premium',
    monthly: 'Aylıq',
    yearly: 'İllik',
    comingSoon: 'Ödəniş sistemi tezliklə əlavə olunacaq.',
  },
  focus: {
    full_body: 'Bütün bədən',
    upper: 'Üst bədən',
    lower: 'Alt bədən',
  },
} as const;

export type Strings = typeof az;
