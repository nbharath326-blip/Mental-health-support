import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/ui/Screen';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useApp } from '@/context/AppContext';
import { useTheme } from '@/hooks/useTheme';

export default function AddGoalScreen() {
  const [title, setTitle] = useState('');
  const [type, setType] = useState<'daily' | 'weekly'>('daily');
  const { addGoal } = useApp();
  const { colors, spacing, fontSize } = useTheme();
  const router = useRouter();

  const handleSave = () => {
    const t = title.trim();
    if (!t) return;
    addGoal({ title: t, type });
    router.back();
  };

  return (
    <Screen>
      <Text style={[styles.title, { color: colors.text, fontSize: fontSize.titleLarge, marginBottom: spacing.sm }]}>
        New goal
      </Text>
      <Text style={[styles.sub, { color: colors.textSecondary, fontSize: fontSize.body, marginBottom: spacing.lg }]}>
        Set a small, achievable goal.
      </Text>

      <Input
        label="Goal"
        placeholder="e.g. Take a 10-minute walk"
        value={title}
        onChangeText={setTitle}
        style={{ marginBottom: spacing.md }}
      />

      <Text style={[styles.label, { color: colors.textSecondary, fontSize: fontSize.small, marginBottom: spacing.xs }]}>
        Type
      </Text>
      <View style={{ flexDirection: 'row', gap: 12, marginBottom: spacing.lg }}>
        <Button
          title="Daily"
          onPress={() => setType('daily')}
          variant={type === 'daily' ? 'primary' : 'outline'}
          style={{ flex: 1 }}
        />
        <Button
          title="Weekly"
          onPress={() => setType('weekly')}
          variant={type === 'weekly' ? 'primary' : 'outline'}
          style={{ flex: 1 }}
        />
      </View>

      <Button title="Save" onPress={handleSave} disabled={!title.trim()} />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontWeight: '700' },
  sub: {},
  label: {},
});
