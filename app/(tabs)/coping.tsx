import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, FlatList } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/ui/Screen';
import { Card } from '@/components/ui/Card';
import { copingStrategies, copingCategories } from '@/data/copingStrategies';
import { useTheme } from '@/hooks/useTheme';

export default function CopingScreen() {
  const { colors, spacing, fontSize } = useTheme();
  const router = useRouter();

  return (
    <Screen>
      <Text style={[styles.title, { color: colors.text, fontSize: fontSize.titleLarge, marginBottom: spacing.sm }]}>
        Coping strategies
      </Text>
      <Text style={[styles.sub, { color: colors.textSecondary, fontSize: fontSize.body, marginBottom: spacing.lg }]}>
        Step-by-step tools for mindfulness, breathing, relaxation, and journaling.
      </Text>

      <FlatList
        data={copingStrategies}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const cat = copingCategories.find((c) => c.id === item.category);
          return (
            <TouchableOpacity
              onPress={() => router.push(`/coping/${item.id}`)}
              accessible
              accessibilityRole="button"
              accessibilityLabel={`${item.title}, ${item.shortDescription}`}
            >
              <Card style={{ marginBottom: spacing.sm }}>
                <Text style={[styles.cat, { color: colors.primary, fontSize: fontSize.small }]}>
                  {cat?.label ?? item.category}
                </Text>
                <Text style={[styles.stratTitle, { color: colors.text, fontSize: fontSize.body, marginTop: 4 }]}>
                  {item.title}
                </Text>
                <Text style={{ color: colors.textSecondary, fontSize: fontSize.small, marginTop: 4 }} numberOfLines={2}>
                  {item.shortDescription}
                </Text>
              </Card>
            </TouchableOpacity>
          );
        }}
        contentContainerStyle={{ paddingBottom: spacing.xl }}
      />
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontWeight: '700' },
  sub: {},
  cat: { fontWeight: '600' },
  stratTitle: { fontWeight: '600' },
});
