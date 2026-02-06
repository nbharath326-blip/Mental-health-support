import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import * as Speech from 'expo-speech';
import { Screen } from '@/components/ui/Screen';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { copingStrategies } from '@/data/copingStrategies';
import { useTheme } from '@/hooks/useTheme';

export default function CopingDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const strategy = copingStrategies.find((s) => s.id === id);
  const { colors, spacing, fontSize } = useTheme();
  const router = useRouter();
  const [speaking, setSpeaking] = useState(false);

  if (!strategy) {
    return (
      <Screen>
        <Text style={{ color: colors.text }}>Strategy not found.</Text>
        <Button title="Back" onPress={() => router.back()} />
      </Screen>
    );
  }

  const speak = () => {
    if (speaking) {
      Speech.stop();
      setSpeaking(false);
      return;
    }
    const fullText = [strategy.shortDescription, ...strategy.steps].join('. ');
    Speech.speak(fullText, {
      language: 'en',
      onDone: () => setSpeaking(false),
      onStopped: () => setSpeaking(false),
    });
    setSpeaking(true);
  };

  return (
    <Screen>
      <Text style={[styles.title, { color: colors.text, fontSize: fontSize.titleLarge, marginBottom: spacing.sm }]}>
        {strategy.title}
      </Text>
      <Text style={[styles.desc, { color: colors.textSecondary, fontSize: fontSize.body, marginBottom: spacing.lg }]}>
        {strategy.shortDescription}
      </Text>

      <Text style={[styles.stepLabel, { color: colors.text, fontSize: fontSize.title, marginBottom: spacing.sm }]}>
        Steps
      </Text>
      {strategy.steps.map((step, i) => (
        <Card key={i} style={{ marginBottom: spacing.sm }}>
          <Text style={[styles.stepNum, { color: colors.primary }]}>{i + 1}</Text>
          <Text style={{ color: colors.text, fontSize: fontSize.body }}>{step}</Text>
        </Card>
      ))}

      <Button
        title={speaking ? 'Stop reading aloud' : 'Read aloud (text-to-speech)'}
        onPress={speak}
        variant="outline"
        style={{ marginTop: spacing.lg }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontWeight: '700' },
  desc: {},
  stepLabel: { fontWeight: '600' },
  stepNum: { fontWeight: '700', fontSize: 18, marginBottom: 4 },
});
