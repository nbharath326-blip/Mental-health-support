import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking, ScrollView } from 'react-native';
import { Screen } from '@/components/ui/Screen';
import { Card } from '@/components/ui/Card';
import { crisisHotlines, professionalInfo } from '@/data/professionalSupport';
import { useTheme } from '@/hooks/useTheme';

export default function ProfessionalSupportScreen() {
  const { colors, spacing, fontSize } = useTheme();

  return (
    <Screen>
      <Text style={[styles.title, { color: colors.text, fontSize: fontSize.titleLarge, marginBottom: spacing.sm }]}>
        Professional support
      </Text>
      <Text style={[styles.sub, { color: colors.textSecondary, fontSize: fontSize.body, marginBottom: spacing.lg }]}>
        Crisis hotlines and information about talking to a professional.
      </Text>

      <Text style={[styles.section, { color: colors.text, fontSize: fontSize.title, marginBottom: spacing.sm }]}>
        Crisis & emergency resources
      </Text>
      {crisisHotlines.map((r) => (
        <Card key={r.id} style={{ marginBottom: spacing.md }}>
          <Text style={[styles.name, { color: colors.text, fontSize: fontSize.body }]}>{r.name}</Text>
          <Text style={{ color: colors.textSecondary, fontSize: fontSize.small, marginTop: 4 }}>
            {r.description}
          </Text>
          <Text style={{ color: colors.textSecondary, fontSize: fontSize.small }}>Available: {r.available}</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginTop: 12 }}>
            {r.phone && (
              <TouchableOpacity onPress={() => Linking.openURL(`tel:${r.phone!.replace(/\D/g, '')}`)}>
                <Text style={{ color: colors.primary, fontSize: fontSize.body, fontWeight: '600' }}>
                  Call {r.phone}
                </Text>
              </TouchableOpacity>
            )}
            {r.text && (
              <Text style={{ color: colors.primary, fontSize: fontSize.body }}>{r.text}</Text>
            )}
            {r.url && (
              <TouchableOpacity onPress={() => Linking.openURL(r.url!)}>
                <Text style={{ color: colors.primary, fontSize: fontSize.body }}>Website</Text>
              </TouchableOpacity>
            )}
          </View>
        </Card>
      ))}

      <Text style={[styles.section, { color: colors.text, fontSize: fontSize.title, marginTop: spacing.lg, marginBottom: spacing.sm }]}>
        {professionalInfo.title}
      </Text>
      {professionalInfo.sections.map((s, i) => (
        <Card key={i} style={{ marginBottom: spacing.md }}>
          <Text style={[styles.name, { color: colors.text, fontSize: fontSize.body }]}>{s.heading}</Text>
          <Text style={{ color: colors.textSecondary, fontSize: fontSize.small, marginTop: 8 }}>{s.body}</Text>
        </Card>
      ))}

      <Card style={{ marginTop: spacing.lg, backgroundColor: colors.surfaceSecondary }}>
        <Text style={{ color: colors.text, fontSize: fontSize.small }}>
          This app does not schedule or provide real appointments. Use the crisis numbers above if you need immediate help.
        </Text>
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontWeight: '700' },
  sub: {},
  section: { fontWeight: '600' },
  name: { fontWeight: '600' },
});
