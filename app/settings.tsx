import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Switch } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/ui/Screen';
import { Card } from '@/components/ui/Card';
import { useApp } from '@/context/AppContext';
import { useTheme } from '@/hooks/useTheme';
import type { ColorScheme } from '@/constants/Theme';

export default function SettingsScreen() {
  const { accessibility, setColorScheme, setLargeText, setReduceMotion } = useApp();
  const { colors, spacing, fontSize } = useTheme();
  const router = useRouter();

  const schemes: { value: ColorScheme; label: string }[] = [
    { value: 'light', label: 'Light' },
    { value: 'dark', label: 'Dark' },
    { value: 'highContrast', label: 'High contrast' },
  ];

  return (
    <Screen>
      <Text style={[styles.title, { color: colors.text, fontSize: fontSize.titleLarge, marginBottom: spacing.sm }]}>
        Settings
      </Text>
      <Text style={[styles.sub, { color: colors.textSecondary, fontSize: fontSize.body, marginBottom: spacing.lg }]}>
        Accessibility and preferences.
      </Text>

      <Text style={[styles.section, { color: colors.text, fontSize: fontSize.title, marginBottom: spacing.sm }]}>
        Appearance
      </Text>
      <Card style={{ marginBottom: spacing.md }}>
        <Text style={[styles.label, { color: colors.text, fontSize: fontSize.body, marginBottom: 8 }]}>
          Color mode
        </Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          {schemes.map((s) => (
            <TouchableOpacity
              key={s.value}
              onPress={() => setColorScheme(s.value)}
              accessible
              accessibilityRole="button"
              accessibilityLabel={`Theme ${s.label}`}
              style={[
                styles.option,
                {
                  backgroundColor: accessibility.colorScheme === s.value ? colors.primaryMuted : colors.surfaceSecondary,
                  borderColor: accessibility.colorScheme === s.value ? colors.primary : colors.border,
                },
              ]}
            >
              <Text
                style={{
                  color: accessibility.colorScheme === s.value ? colors.primary : colors.text,
                  fontSize: fontSize.body,
                }}
              >
                {s.label}
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </Card>

      <Text style={[styles.section, { color: colors.text, fontSize: fontSize.title, marginBottom: spacing.sm }]}>
        Accessibility
      </Text>
      <Card style={{ marginBottom: spacing.md }}>
        <View style={[styles.row, { borderBottomColor: colors.border }]}>
          <Text style={{ color: colors.text, fontSize: fontSize.body, flex: 1 }}>Large text</Text>
          <Switch
            value={accessibility.largeText}
            onValueChange={setLargeText}
            trackColor={{ false: colors.border, true: colors.primaryMuted }}
            thumbColor={accessibility.largeText ? colors.primary : colors.textSecondary}
          />
        </View>
        <View style={[styles.row, { borderBottomWidth: 0 }]}>
          <Text style={{ color: colors.text, fontSize: fontSize.body, flex: 1 }}>Reduce motion</Text>
          <Switch
            value={accessibility.reduceMotion}
            onValueChange={setReduceMotion}
            trackColor={{ false: colors.border, true: colors.primaryMuted }}
            thumbColor={accessibility.reduceMotion ? colors.primary : colors.textSecondary}
          />
        </View>
      </Card>

      <Card style={{ marginTop: spacing.lg, backgroundColor: colors.surfaceSecondary }}>
        <Text style={{ color: colors.textSecondary, fontSize: fontSize.small }}>
          Text-to-speech is available in the Coping strategy detail screens. Tap "Read aloud" to hear the steps.
        </Text>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontWeight: '700' },
  sub: {},
  section: { fontWeight: '600' },
  label: {},
  option: { paddingVertical: 8, paddingHorizontal: 16, borderRadius: 8, borderWidth: 2 },
  row: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 12, borderBottomWidth: 1 },
});
