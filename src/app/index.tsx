import { router } from 'expo-router';
import { StyleSheet, Text } from 'react-native';

import { Button } from '@/components/Button';
import { Screen } from '@/components/Screen';
import { theme } from '@/components/theme';
import { t } from '@/i18n';

export default function Welcome() {
  return (
    <Screen title={t('welcome.title')}>
      <Text style={styles.subtitle}>{t('welcome.subtitle')}</Text>
      <Button label={t('welcome.start')} onPress={() => router.push('/onboarding')} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  subtitle: { fontSize: 16, color: theme.colors.muted },
});
