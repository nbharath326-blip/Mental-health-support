import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Switch, Alert } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/ui/Screen';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useApp } from '@/context/AppContext';
import { useTheme } from '@/hooks/useTheme';

export default function MedicationScreen() {
  const { medications, toggleMedication, removeMedication } = useApp();
  const { colors, spacing, fontSize } = useTheme();
  const router = useRouter();

  const handleRemove = (id: string, name: string) => {
    Alert.alert('Remove medication', `Remove ${name}?`, [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: () => removeMedication(id) },
    ]);
  };

  return (
    <Screen>
      <Text style={[styles.title, { color: colors.text, fontSize: fontSize.titleLarge, marginBottom: spacing.sm }]}>
        Medication reminders
      </Text>
      <Text style={[styles.sub, { color: colors.textSecondary, fontSize: fontSize.body, marginBottom: spacing.lg }]}>
        Set reminders for your medications. Notifications are mocked for this hackathon demo.
      </Text>

      <Button title="Add medication" onPress={() => router.push('/medication/add')} style={{ marginBottom: spacing.lg }} />

      {medications.length === 0 ? (
        <Card style={{ backgroundColor: colors.surfaceSecondary }}>
          <Text style={{ color: colors.textSecondary, fontSize: fontSize.body }}>
            No medications added yet. Add one to get reminders.
          </Text>
        </Card>
      ) : (
        medications.map((m) => (
          <Card key={m.id} style={{ marginBottom: spacing.sm }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
              <View style={{ flex: 1 }}>
                <Text style={[styles.medName, { color: colors.text, fontSize: fontSize.body }]}>{m.name}</Text>
                <Text style={{ color: colors.textSecondary, fontSize: fontSize.small }}>
                  {m.time} · {m.frequency}
                </Text>
              </View>
              <Switch
                value={m.enabled}
                onValueChange={() => toggleMedication(m.id)}
                trackColor={{ false: colors.border, true: colors.primaryMuted }}
                thumbColor={m.enabled ? colors.primary : colors.textSecondary}
              />
            </View>
            <TouchableOpacity
              onPress={() => handleRemove(m.id, m.name)}
              style={{ marginTop: 8 }}
            >
              <Text style={{ color: colors.error, fontSize: fontSize.small }}>Remove</Text>
            </TouchableOpacity>
          </Card>
        ))
      )}

      <Card style={{ marginTop: spacing.lg, backgroundColor: colors.surfaceSecondary }}>
        <Text style={{ color: colors.textSecondary, fontSize: fontSize.small }}>
          Push notifications: In a full app, reminders would trigger at the set times. For this demo, the schedule is stored locally only.
        </Text>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontWeight: '700' },
  sub: {},
  medName: { fontWeight: '600' },
});
