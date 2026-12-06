import { router } from 'expo-router';
import { Text } from 'react-native';

import { Button } from '@/components/Button';
import { Screen } from '@/components/Screen';
import { generatePlan } from '@/domain/generator';
import { SAMPLE_PROFILE } from '@/domain/sample-profile';
import { t } from '@/i18n';
import { track } from '@/services/analytics';
import { setPlanState } from '@/state/plan-store';

export default function Onboarding() {
  const createSamplePlan = () => {
    const plan = generatePlan(SAMPLE_PROFILE);
    setPlanState({ profile: SAMPLE_PROFILE, plan });
    track({ name: 'plan_generated', daysPerWeek: plan.daysPerWeek, goal: SAMPLE_PROFILE.primaryGoal });
    router.replace('/plan');
  };

  return (
    <Screen title={t('onboarding.title')}>
      <Text>{t('onboarding.placeholder')}</Text>
      <Button label={t('onboarding.createPlan')} onPress={createSamplePlan} />
    </Screen>
  );
}
