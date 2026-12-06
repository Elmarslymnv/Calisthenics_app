import { Redirect } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';

import { Screen } from '@/components/Screen';
import { theme } from '@/components/theme';
import { getExercise } from '@/domain/exercises';
import { formatPrescription, GLOSSARY, isTermId, t, term } from '@/i18n';
import { usePlanState } from '@/state/plan-store';

export default function Plan() {
  const { plan } = usePlanState();
  if (!plan) return <Redirect href="/onboarding" />;

  return (
    <Screen title={t('plan.title')}>
      {plan.days.map((day) => (
        <View key={`${day.week}-${day.day}`} style={styles.card}>
          <Text style={styles.heading}>
            {t('plan.week', { week: day.week })} · {t('plan.day', { day: day.day })} · {t(`focus.${day.focus}`)}
            {day.deload ? ` · ${term('deload')}` : ''}
          </Text>
          {day.exercises.map((p) => (
            <View key={p.exerciseId}>
              <Text>{formatPrescription(p, getExercise(p.exerciseId).unit)}</Text>
              <Text style={styles.muted}>
                {isTermId(p.exerciseId) ? GLOSSARY[p.exerciseId].en : ''} · {term('rir')}: {p.targetRir}
              </Text>
            </View>
          ))}
        </View>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radius,
    padding: theme.spacing.md,
    gap: 4,
  },
  heading: { fontWeight: '600', marginBottom: 4 },
  muted: { color: theme.colors.muted, fontSize: 13 },
});
