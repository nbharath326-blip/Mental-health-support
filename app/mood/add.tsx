import React, { useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/ui/Screen';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useApp } from '@/context/AppContext';
import { useTheme } from '@/hooks/useTheme';

const MOOD_EMOJIS = ['😔', '😕', '😐', '🙂', '😊'];
const MOOD_LABELS = ['Very low', 'Low', 'Okay', 'Good', 'Great'];

export default function AddMoodScreen() {
  const [mood, setMood] = useState<number | null>(null);
  const [note, setNote] = useState('');
  const { addMood } = useApp();
  const { colors, spacing, fontSize } = useTheme();
  const router = useRouter();

  const today = new Date().toISOString().slice(0, 10);

  const handleSave = () => {
    if (mood === null) return;
    addMood({ date: today, mood: mood + 1, note: note.trim() || undefined });
    router.back();
  };

  return (
    <Screen>
      <Text style={[styles.title, { color: colors.text, fontSize: fontSize.titleLarge, marginBottom: spacing.sm }]}>
        How are you feeling?
      </Text>
      <Text style={[styles.sub, { color: colors.textSecondary, fontSize: fontSize.body, marginBottom: spacing.lg }]}>
        Select your mood for today ({today})
      </Text>

      <View style={[styles.moodRow, { marginBottom: spacing.lg }]}>
        {MOOD_EMOJIS.map((emoji, i) => (
          <TouchableOpacity
            key={i}
            onPress={() => setMood(i)}
            accessible
            accessibilityRole="button"
            accessibilityLabel={`Mood ${MOOD_LABELS[i]}`}
            style={[
              styles.moodBtn,
              {
                backgroundColor: mood === i ? colors.primaryMuted : colors.surfaceSecondary,
                borderColor: mood === i ? colors.primary : colors.border,
                marginHorizontal: spacing.xs,
              },
            ]}
          >
            <Text style={{ fontSize: 28 }}>{emoji}</Text>
          </TouchableOpacity>
        ))}
      </View>

      <Input
        label="Optional note"
        placeholder="Add a brief note (optional)"
        value={note}
        onChangeText={setNote}
        multiline
        numberOfLines={3}
        style={{ marginBottom: spacing.lg }}
      />

      <Button title="Save" onPress={handleSave} disabled={mood === null} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontWeight: '700' },
  sub: {},
  moodRow: { flexDirection: 'row', justifyContent: 'center', flexWrap: 'wrap' },
  moodBtn: { padding: 12, borderRadius: 12, borderWidth: 2 },
});
