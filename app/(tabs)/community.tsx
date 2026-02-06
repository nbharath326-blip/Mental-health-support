import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/ui/Screen';
import { Card } from '@/components/ui/Card';
import { communityTopics } from '@/data/communityTopics';
import { useTheme } from '@/hooks/useTheme';

export default function CommunityScreen() {
  const { colors, spacing, fontSize } = useTheme();
  const router = useRouter();

  return (
    <Screen>
      <Text style={[styles.title, { color: colors.text, fontSize: fontSize.titleLarge, marginBottom: spacing.sm }]}>
        Community
      </Text>
      <Text style={[styles.sub, { color: colors.textSecondary, fontSize: fontSize.body, marginBottom: spacing.lg }]}>
        Anonymous, supportive discussions. All posts are moderated.
      </Text>

      {communityTopics.map((topic) => (
        <TouchableOpacity
          key={topic.id}
          onPress={() => router.push(`/community/${topic.id}`)}
          accessible
          accessibilityRole="button"
          accessibilityLabel={`${topic.label}: ${topic.description}`}
        >
          <Card style={{ marginBottom: spacing.sm }}>
            <Text style={[styles.topicLabel, { color: colors.text, fontSize: fontSize.body }]}>{topic.label}</Text>
            <Text style={{ color: colors.textSecondary, fontSize: fontSize.small, marginTop: 4 }}>
              {topic.description}
            </Text>
          </Card>
        </TouchableOpacity>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontWeight: '700' },
  sub: {},
  topicLabel: { fontWeight: '600' },
});
