import { Pressable, StyleSheet, Text } from 'react-native';

import { theme } from './theme';

export function Button({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
    >
      <Text style={styles.label}>{label}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing.md,
    borderRadius: theme.radius,
    alignItems: 'center',
  },
  pressed: { opacity: 0.8 },
  label: { color: theme.colors.onPrimary, fontSize: 16, fontWeight: '600' },
});
