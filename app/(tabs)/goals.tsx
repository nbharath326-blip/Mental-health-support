import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/ui/Screen';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useApp } from '@/context/AppContext';
import { useTheme } from '@/hooks/useTheme';

const MOTIVATION_MESSAGES = [
  'Every step forward counts.',
  'You are making progress.',
  'Small wins add up.',
  'Be gentle with yourself.',
  'One day at a time.',
  'You can do this.',
];

function getRandomMotivation() {
  return MOTIVATION_MESSAGES[Math.floor(Math.random() * MOTIVATION_MESSAGES.length)];
}

export default function GoalsScreen() {
  const { goals, toggleGoal } = useApp();
  const { colors, spacing, fontSize } = useTheme();
  const router = useRouter();

  const activeGoals = goals.filter((g) => !g.completed);
  const completedGoals = goals.filter((g) => g.completed);
  const total = goals.length;
  const completed = completedGoals.length;
  const progress = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <Screen>
      <Text style={[styles.title, { color: colors.text, fontSize: fontSize.titleLarge, marginBottom: spacing.sm }]}>
        Goals
      </Text>
      <Text style={[styles.sub, { color: colors.textSecondary, fontSize: fontSize.body, marginBottom: spacing.md }]}>
        {getRandomMotivation()}
      </Text>

      {total > 0 && (
        <Card style={{ marginBottom: spacing.lg }}>
          <Text style={[styles.progressLabel, { color: colors.textSecondary, fontSize: fontSize.small }]}>
            Progress
          </Text>
          <Text style={[styles.progressVal, { color: colors.primary, fontSize: fontSize.headline }]}>{progress}%</Text>
          <View style={[styles.bar, { backgroundColor: colors.border }]}>
            <View
              style={[
                styles.barFill,
                { backgroundColor: colors.primary, width: `${progress}%` },
              ]}
            />
          </View>
          <Text style={{ color: colors.textSecondary, fontSize: fontSize.small, marginTop: 4 }}>
            {completed} of {total} completed
          </Text>
        </Card>
      )}

      <Button title="Add goal" onPress={() => router.push('/goals/add')} style={{ marginBottom: spacing.lg }} />

      {activeGoals.length > 0 && (
        <>
          <Text style={[styles.section, { color: colors.text, fontSize: fontSize.title, marginBottom: spacing.sm }]}>
            Active goals
          </Text>
          {activeGoals.map((g) => (
            <Card key={g.id} style={{ marginBottom: spacing.sm }}>
              <TouchableOpacity
                onPress={() => toggleGoal(g.id)}
                accessible
                accessibilityRole="checkbox"
                accessibilityLabel={`Mark ${g.title} as completed`}
                style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}
              >
                <View style={[styles.check, { borderColor: colors.primary }]} />
                <View style={{ flex: 1 }}>
                  <Text style={{ color: colors.text, fontSize: fontSize.body }}>{g.title}</Text>
                  <Text style={{ color: colors.textSecondary, fontSize: fontSize.small }}>{g.type}</Text>
                </View>
              </TouchableOpacity>
            </Card>
          ))}
        </>
      )}

      {completedGoals.length > 0 && (
        <>
          <Text style={[styles.section, { color: colors.text, fontSize: fontSize.title, marginTop: spacing.lg, marginBottom: spacing.sm }]}>
            Completed
          </Text>
          {completedGoals.slice(0, 5).map((g) => (
            <Card key={g.id} style={{ marginBottom: spacing.sm, opacity: 0.8 }}>
              <TouchableOpacity
                onPress={() => toggleGoal(g.id)}
                accessible
                accessibilityRole="checkbox"
                accessibilityLabel={`Unmark ${g.title}`}
                style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}
              >
                <Text style={{ fontSize: 18 }}>✓</Text>
                <Text style={{ color: colors.textSecondary, fontSize: fontSize.body, textDecorationLine: 'line-through' }}>
                  {g.title}
                </Text>
              </TouchableOpacity>
            </Card>
          ))}
        </>
      )}

      {total === 0 && (
        <Card style={{ backgroundColor: colors.surfaceSecondary }}>
          <Text style={{ color: colors.textSecondary, fontSize: fontSize.body }}>
            Add a daily or weekly goal to get started.
          </Text>
        </Card>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontWeight: '700' },
  sub: {},
  progressLabel: {},
  progressVal: { fontWeight: '700' },
  bar: { height: 8, borderRadius: 4, marginTop: 8, overflow: 'hidden' },
  barFill: { height: '100%', borderRadius: 4 },
  section: { fontWeight: '600' },
  check: { width: 24, height: 24, borderRadius: 12, borderWidth: 2 },
});
