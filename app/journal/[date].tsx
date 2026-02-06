import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Screen } from '@/components/ui/Screen';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useApp } from '@/context/AppContext';
import { useTheme } from '@/hooks/useTheme';

export default function JournalEntryScreen() {
  const { date } = useLocalSearchParams<{ date: string }>();
  const { journalEntries, addJournalEntry } = useApp();
  const existing = journalEntries.find((e) => e.date === date);
  const [content, setContent] = useState(existing?.content ?? '');
  const { colors, spacing, fontSize } = useTheme();
  const router = useRouter();

  useEffect(() => {
    if (existing) setContent(existing.content);
  }, [existing?.id]);

  const handleSave = () => {
    const c = content.trim();
    if (!c) return;
    if (existing) {
      addJournalEntry({ date: date!, content: c });
    } else {
      addJournalEntry({ date: date!, content: c });
    }
    router.back();
  };

  return (
    <Screen>
      <Text style={[styles.title, { color: colors.text, fontSize: fontSize.titleLarge, marginBottom: spacing.sm }]}>
        Journal — {date}
      </Text>
      <Text style={[styles.sub, { color: colors.textSecondary, fontSize: fontSize.body, marginBottom: spacing.lg }]}>
        Write freely. This is private and stored on your device.
      </Text>

      <Input
        placeholder="What's on your mind?"
        value={content}
        onChangeText={setContent}
        multiline
        numberOfLines={8}
        style={{ minHeight: 160, marginBottom: spacing.lg, textAlignVertical: 'top' }}
      />

      <Button title="Save" onPress={handleSave} disabled={!content.trim()} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontWeight: '700' },
  sub: {},
});
