import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Screen } from '@/components/ui/Screen';
import { articles } from '@/data/education';
import { useTheme } from '@/hooks/useTheme';

export default function ArticleScreen() {
  const { articleId } = useLocalSearchParams<{ articleId: string }>();
  const article = articles.find((a) => a.id === articleId);
  const { colors, spacing, fontSize } = useTheme();

  if (!article) {
    return (
      <Screen>
        <Text style={{ color: colors.text }}>Article not found.</Text>
      </Screen>
    );
  }

  return (
    <Screen>
      <Text style={[styles.title, { color: colors.text, fontSize: fontSize.titleLarge, marginBottom: spacing.sm }]}>
        {article.title}
      </Text>
      <Text style={[styles.summary, { color: colors.textSecondary, fontSize: fontSize.body, marginBottom: spacing.lg }]}>
        {article.summary}
      </Text>
      <Text style={{ color: colors.text, fontSize: fontSize.body, lineHeight: 26 }}>{article.content}</Text>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontWeight: '700' },
  summary: {},
});
