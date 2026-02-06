import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Dimensions } from 'react-native';
import { useRouter } from 'expo-router';
import { LineChart } from 'react-native-chart-kit';
import { Screen } from '@/components/ui/Screen';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useApp } from '@/context/AppContext';
import { useTheme } from '@/hooks/useTheme';

const MOOD_LABELS = ['', 'Very low', 'Low', 'Okay', 'Good', 'Great'];
const chartWidth = Dimensions.get('window').width - 64;

export default function MoodScreen() {
  const { moodHistory, addMood } = useApp();
  const { colors, spacing, fontSize } = useTheme();
  const router = useRouter();

  const today = new Date().toISOString().slice(0, 10);
  const last7 = moodHistory
    .filter((m) => {
      const d = new Date(m.date);
      const now = new Date();
      return (now.getTime() - d.getTime()) / (1000 * 60 * 60 * 24) <= 7;
    })
    .sort((a, b) => a.date.localeCompare(b.date));

  const chartData = last7.slice(-7);
  const weeklyData = {
    labels: chartData.length > 0 ? chartData.map((m) => m.date.slice(5)) : [''],
    datasets: [{ data: chartData.length > 0 ? chartData.map((m) => m.mood) : [0] }],
  };

  const monthlyCounts: Record<string, number> = {};
  moodHistory.forEach((m) => {
    const month = m.date.slice(0, 7);
    monthlyCounts[month] = (monthlyCounts[month] ?? 0) + 1;
  });
  const hasData = last7.length > 0;

  const chartConfig = {
    backgroundColor: colors.surface,
    backgroundGradientFrom: colors.surface,
    backgroundGradientTo: colors.surface,
    decimalPlaces: 0,
    color: (opacity = 1) => `rgba(91,155,213,${opacity})`,
    labelColor: () => colors.textSecondary,
  };

  return (
    <Screen>
      <Text style={[styles.title, { color: colors.text, fontSize: fontSize.titleLarge, marginBottom: spacing.sm }]}>
        Mood tracking
      </Text>
      <Text style={[styles.sub, { color: colors.textSecondary, fontSize: fontSize.body, marginBottom: spacing.md }]}>
        Track how you feel over time.
      </Text>

      <Button
        title="Log today's mood"
        onPress={() => router.push('/mood/add')}
        style={{ marginBottom: spacing.lg }}
      />

      {hasData && (
        <>
          <Card style={{ marginBottom: spacing.md }}>
            <Text style={[styles.section, { color: colors.text, fontSize: fontSize.title, marginBottom: spacing.sm }]}>
              Weekly trend
            </Text>
            <LineChart
              data={weeklyData}
              width={chartWidth}
              height={160}
              chartConfig={chartConfig}
              bezier
              style={{ borderRadius: 8 }}
              withDots
              withInnerLines
              yAxisLabel=""
              yAxisSuffix=""
              fromZero
              yAxisInterval={1}
            />
          </Card>

          <Card>
            <Text style={[styles.section, { color: colors.text, fontSize: fontSize.title, marginBottom: spacing.sm }]}>
              Monthly activity
            </Text>
            {Object.entries(monthlyCounts)
              .sort((a, b) => b[0].localeCompare(a[0]))
              .slice(0, 6)
              .map(([month, count]) => (
                <View key={month} style={[styles.row, { borderBottomColor: colors.border }]}>
                  <Text style={{ color: colors.text, fontSize: fontSize.body }}>{month}</Text>
                  <Text style={{ color: colors.textSecondary, fontSize: fontSize.body }}>{count} entries</Text>
                </View>
              ))}
          </Card>
        </>
      )}

      {!hasData && (
        <Card style={{ backgroundColor: colors.surfaceSecondary }}>
          <Text style={{ color: colors.textSecondary, fontSize: fontSize.body }}>
            Log your first mood to see charts and trends here.
          </Text>
        </Card>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontWeight: '700' },
  sub: {},
  section: { fontWeight: '600' },
  row: { flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8, borderBottomWidth: 1 },
});
