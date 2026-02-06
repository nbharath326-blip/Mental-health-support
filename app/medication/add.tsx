import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/ui/Screen';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useApp } from '@/context/AppContext';
import { useTheme } from '@/hooks/useTheme';

const FREQUENCIES = ['Once daily', 'Twice daily', 'Three times daily', 'As needed'];

const styles = StyleSheet.create({
  title: { fontWeight: '700' },
  sub: {},
  label: { fontWeight: '600' },
});

export default function AddMedicationScreen() {
  const [name, setName] = useState('');
  const [time, setTime] = useState('09:00');
  const [frequency, setFrequency] = useState(FREQUENCIES[0]);
  const { addMedication } = useApp();
  const { colors, spacing, fontSize } = useTheme();
  const router = useRouter();

  const handleSave = () => {
    const n = name.trim();
    if (!n) return;
    addMedication({ name: n, time, frequency });
    router.back();
  };

  return (
    <Screen>
      <Text style={[styles.title, { color: colors.text, fontSize: fontSize.titleLarge, marginBottom: spacing.sm }]}>
        Add medication
      </Text>
      <Text style={[styles.sub, { color: colors.textSecondary, fontSize: fontSize.body, marginBottom: spacing.lg }]}>
        Set a reminder for your medication.
      </Text>

      <Input
        label="Medication name"
        placeholder="e.g. Sertraline"
        value={name}
        onChangeText={setName}
        style={{ marginBottom: spacing.md }}
      />

      <Input
        label="Time"
        placeholder="HH:MM (24h)"
        value={time}
        onChangeText={setTime}
        keyboardType="numeric"
        style={{ marginBottom: spacing.md }}
      />

      <Text style={[styles.label, { color: colors.textSecondary, fontSize: fontSize.small, marginBottom: spacing.xs }]}>
        Frequency
      </Text>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8, marginBottom: spacing.lg }}>
        {FREQUENCIES.map((f) => (
          <Button
            key={f}
            title={f}
            onPress={() => setFrequency(f)}
            variant={frequency === f ? 'primary' : 'outline'}
          />
        ))}
      </View>

      <Button title="Save" onPress={handleSave} disabled={!name.trim()} />
    </Screen>
  );
}
