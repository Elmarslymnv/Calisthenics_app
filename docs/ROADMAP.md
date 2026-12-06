# Yol xəritəsi (Roadmap)

Brifdəki mərhələlərə əsaslanır. Hər mərhələ test olunmadan növbətisinə keçilmir.

| Mərhələ | Nəticə | Elmardan lazım olan |
| --- | --- | --- |
| 0. Təməl (bu PR) | Expo + TypeScript layihəsi, qayda əsaslı generator (rule-based generator), RPE/RIR, Restart Mode, Supabase sxemi (RLS ilə), CI, testlər | PR-a baxış |
| 1. Texniki alpha | Supabase layihəsi, giriş (Sign in), onboarding sorğusu, 50-80 hərəkətlik baza (exercise database), məşq ekranı, taymer (rest timer), feedback | Supabase hesabı, hərəkət bazasının yoxlanması |
| 2. Dizaynın tətbiqi | Nurayın dizaynları `src/components` və ekranlara köçürülür | Figma faylları |
| 3. Daxili test (internal testing) | EAS build, TestFlight və Google Play Internal testing | Apple Developer (99 $/il) və Google Play Console (25 $ bir dəfəlik) hesabları |
| 4. Beta, 2-3 həftə | 10-20 test istifadəçisi, analitika (analytics), bug fix, security review | Test istifadəçiləri |
| 5. Premium | RevenueCat ilə aylıq/illik abunə (subscription), paywall | Qiymətlər, RevenueCat hesabı, şirkət/vergi məlumatları |
| 6. Public release | Play Store və App Store-da yayım | Mağaza səhifələri, gizlilik siyasəti (privacy policy) |

## Açıq qərarlar

- Tətbiqin adı və paket identifikatoru (bundle id): hazırda `az.calisthenics.app` müvəqqətidir. Mağazada dərc olunandan sonra dəyişmir.
- Premium nə vaxt: brifdə "ilk gündən ödəniş yoxdur" yazılıb; indiki plan onu beta-dan sonra əlavə etməkdir, amma struktur artıq hazırdır.
- Split: 3 gün = bütün bədən (full body), 4 gün = üst/alt (upper/lower). Metodologiya bölməsi təsdiqlənəndə `src/domain/rules.ts` yenilənəcək.
- Əsas hərəkət adları Elmarın siyahısındandır; variantların adları (məsələn "Dizlər üstə jim") ondan törədilib və yoxlana bilər.
