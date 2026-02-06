import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/ui/Screen';
import { Card } from '@/components/ui/Card';
import { useTheme } from '@/hooks/useTheme';

export default function HomeScreen() {
  const { colors, spacing, fontSize } = useTheme();
  const router = useRouter();

  const links = [
    { label: 'Log today’s mood', route: '/mood/add' as const },
    { label: 'Coping strategies', route: '/coping' as const },
    { label: 'My goals', route: '/goals' as const },
    { label: 'Community', route: '/community' as const },
    { label: 'Professional support', route: '/professional' as const },
    { label: 'Medication reminders', route: '/medication' as const },
    { label: 'Private journal', route: '/journal' as const },
    { label: 'Learn', route: '/education' as const },
    { label: 'Settings', route: '/settings' as const },
  ];

  return (
    <Screen>
      <Text style={[styles.title, { color: colors.text, fontSize: fontSize.headline, marginBottom: spacing.sm }]}>
        Mental Health Support
      </Text>
      <Text style={[styles.subtitle, { color: colors.textSecondary, fontSize: fontSize.body, marginBottom: spacing.lg }]}>
        A safe space to track mood, use coping tools, set goals, and find resources.
      </Text>

      {links.map((item) => (
        <TouchableOpacity
          key={item.label}
          onPress={() => router.push(item.route)}
          accessible
          accessibilityRole="button"
          accessibilityLabel={item.label}
          style={{ marginBottom: spacing.sm }}
        >
          <Card style={{ paddingVertical: spacing.md }}>
            <Text style={{ color: colors.text, fontSize: fontSize.body }}>{item.label}</Text>
          </Card>
        </TouchableOpacity>
      ))}

      <Card style={{ marginTop: spacing.lg, backgroundColor: colors.surfaceSecondary }}>
        <Text style={[styles.crisis, { color: colors.text, fontSize: fontSize.small }]}>
          In crisis? Reach out 24/7: Text HOME to 741741 or call 988.
        </Text>
        <TouchableOpacity onPress={() => Linking.openURL('tel:988')} style={{ marginTop: spacing.xs }}>
          <Text style={{ color: colors.primary, fontSize: fontSize.body, fontWeight: '600' }}>Call 988</Text>
        </TouchableOpacity>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontWeight: '700' },
  subtitle: {},
  crisis: {},
});
