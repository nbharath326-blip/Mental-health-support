import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking } from 'react-native';
import { useRouter } from 'expo-router';
import { Screen } from '@/components/ui/Screen';
import { Card } from '@/components/ui/Card';
import { articles, videoResources } from '@/data/education';
import { useTheme } from '@/hooks/useTheme';

const YOUTUBE_URL = 'https://www.youtube.com/watch?v=';

export default function EducationScreen() {
  const { colors, spacing, fontSize } = useTheme();
  const router = useRouter();

  return (
    <Screen>
      <Text style={[styles.title, { color: colors.text, fontSize: fontSize.titleLarge, marginBottom: spacing.sm }]}>
        Learn
      </Text>
      <Text style={[styles.sub, { color: colors.textSecondary, fontSize: fontSize.body, marginBottom: spacing.lg }]}>
        Evidence-based information about depression and coping.
      </Text>

      <Text style={[styles.section, { color: colors.text, fontSize: fontSize.title, marginBottom: spacing.sm }]}>
        Articles
      </Text>
      {articles.map((a) => (
        <TouchableOpacity
          key={a.id}
          onPress={() => router.push(`/education/${a.id}`)}
          accessible
          accessibilityRole="button"
          accessibilityLabel={a.title}
        >
          <Card style={{ marginBottom: spacing.sm }}>
            <Text style={[styles.artTitle, { color: colors.text, fontSize: fontSize.body }]}>{a.title}</Text>
            <Text style={{ color: colors.textSecondary, fontSize: fontSize.small }} numberOfLines={2}>
              {a.summary}
            </Text>
          </Card>
        </TouchableOpacity>
      ))}

      <Text style={[styles.section, { color: colors.text, fontSize: fontSize.title, marginTop: spacing.lg, marginBottom: spacing.sm }]}>
        Videos
      </Text>
      {videoResources.map((v) => (
        <Card key={v.id} style={{ marginBottom: spacing.sm }}>
          <Text style={[styles.artTitle, { color: colors.text, fontSize: fontSize.body }]}>{v.title}</Text>
          <Text style={{ color: colors.textSecondary, fontSize: fontSize.small, marginTop: 4 }}>{v.description}</Text>
          <Text style={{ color: colors.textSecondary, fontSize: fontSize.small }}>{v.duration}</Text>
          <TouchableOpacity
            onPress={() => Linking.openURL(YOUTUBE_URL + v.youtubeId)}
            style={{ marginTop: 8 }}
          >
            <Text style={{ color: colors.primary, fontSize: fontSize.body, fontWeight: '600' }}>Watch on YouTube</Text>
          </TouchableOpacity>
        </Card>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontWeight: '700' },
  sub: {},
  section: { fontWeight: '600' },
  artTitle: { fontWeight: '600' },
});
