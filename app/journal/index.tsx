import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/ui/Screen';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useApp } from '@/context/AppContext';
import { useTheme } from '@/hooks/useTheme';

export default function JournalIndexScreen() {
  const { journalEntries } = useApp();
  const { colors, spacing, fontSize } = useTheme();
  const router = useRouter();

  const today = new Date().toISOString().slice(0, 10);
  const sorted = [...journalEntries].sort((a, b) => b.date.localeCompare(a.date));
  const dates = [...new Set(sorted.map((e) => e.date))];

  return (
    <Screen>
      <Text style={[styles.title, { color: colors.text, fontSize: fontSize.titleLarge, marginBottom: spacing.sm }]}>
        Private journal
      </Text>
      <Text style={[styles.sub, { color: colors.textSecondary, fontSize: fontSize.body, marginBottom: spacing.md }]}>
        Your entries are stored locally and privately.
      </Text>

      <Card style={{ marginBottom: spacing.lg, backgroundColor: colors.surfaceSecondary }}>
        <Text style={{ color: colors.text, fontSize: fontSize.small }}>
          🔒 Lock & privacy: Data stays on your device. No account or cloud sync in this demo.
        </Text>
      </Card>

      <Button
        title="Write today's entry"
        onPress={() => router.push(`/journal/${today}`)}
        style={{ marginBottom: spacing.lg }}
      />

      <Text style={[styles.section, { color: colors.text, fontSize: fontSize.title, marginBottom: spacing.sm }]}>
        Past entries
      </Text>
      {dates.length === 0 ? (
        <Card style={{ backgroundColor: colors.surfaceSecondary }}>
          <Text style={{ color: colors.textSecondary, fontSize: fontSize.body }}>No entries yet.</Text>
        </Card>
      ) : (
        dates.map((date) => {
          const entries = sorted.filter((e) => e.date === date);
          return (
            <TouchableOpacity
              key={date}
              onPress={() => router.push(`/journal/${date}`)}
              accessible
              accessibilityRole="button"
              accessibilityLabel={`Journal entry for ${date}`}
            >
              <Card style={{ marginBottom: spacing.sm }}>
                <Text style={[styles.date, { color: colors.text, fontSize: fontSize.body }]}>{date}</Text>
                <Text style={{ color: colors.textSecondary, fontSize: fontSize.small }} numberOfLines={1}>
                  {entries[0]?.content ?? '—'}
                </Text>
              </Card>
            </TouchableOpacity>
          );
        })
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontWeight: '700' },
  sub: {},
  section: { fontWeight: '600' },
  date: { fontWeight: '600' },
});
