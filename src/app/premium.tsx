import { useEffect } from 'react';
import { Text } from 'react-native';

import { Screen } from '@/components/Screen';
import { t } from '@/i18n';
import { track } from '@/services/analytics';

export default function Premium() {
  useEffect(() => track({ name: 'paywall_viewed' }), []);
  return (
    <Screen title={t('premium.title')}>
      <Text>{t('premium.comingSoon')}</Text>
    </Screen>
  );
}
