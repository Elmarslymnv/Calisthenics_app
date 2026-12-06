# Calisthenics App

Azərbaycan üçün calisthenics tətbiqi (Android + iOS): evdə, parkda və minimal avadanlıqla, istifadəçinin səviyyəsinə uyğun 4 həftəlik plan.
Bütün idman terminləri azərbaycanca və mötərizədə ingiliscə göstərilir, məsələn "Turnik (Pull-up)". Proqram belə oxunur: "Turnik: 3 yanaşma, hərəsində 8 təkrar (aralarında 60 saniyə istirahət)".

## Texnologiyalar (Stack)

- Expo + React Native + TypeScript, Expo Router
- Supabase (Postgres + Auth, Row Level Security)
- EAS Build / Submit: Play Store və App Store üçün
- Jest testləri, GitHub Actions CI

## Başlamaq

```bash
npm install
cp .env.example .env.local   # Supabase açarları (istəyə görə)
npm start                    # Expo Go ilə telefonda aç
```

Yoxlamalar:

```bash
npm run typecheck
npm run lint
npm test
```

## Struktur

```
src/
  app/          Ekranlar (Expo Router). Hər fayl bir ekrandır.
  components/   Ortaq UI hissələri və dizayn tokenləri (theme.ts). Dizaynlar buraya gəlir.
  domain/       Məşq məntiqi: generator, RPE/RIR, progression, readiness, Restart Mode. React-dan asılı deyil.
  i18n/         Azərbaycanca mətnlər və iki dilli terminlər lüğəti (glossary).
  services/     Supabase, analitika (analytics), abunə (subscriptions).
  state/        Tətbiq vəziyyəti.
supabase/migrations/  Verilənlər bazası sxemi və RLS qaydaları.
docs/ROADMAP.md       Mərhələlər və açıq qərarlar.
```

Məşq qaydalarının hamısı `src/domain/rules.ts` faylındadır: məqsədə görə set/təkrar/istirahət/RIR, həftəlik artım, yüngülləşdirmə həftəsi (deload) və split.

## Buraxılış (Release)

`eas.json` üç profil saxlayır: `development` (dev build), `preview` (daxili test APK) və `production` (mağaza). Mağaza hesabları açılandan sonra:

```bash
npx eas-cli@latest build --profile preview --platform android
npx eas-cli@latest build --profile production --platform all
npx eas-cli@latest submit --platform all
```
