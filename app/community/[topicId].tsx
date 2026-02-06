import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Modal,
  TextInput,
  Alert,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Screen } from '@/components/ui/Screen';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { useApp } from '@/context/AppContext';
import { communityTopics } from '@/data/communityTopics';
import { useTheme } from '@/hooks/useTheme';

export default function CommunityTopicScreen() {
  const { topicId } = useLocalSearchParams<{ topicId: string }>();
  const topic = communityTopics.find((t) => t.id === topicId);
  const { communityPosts, addCommunityPost, likePost, addComment, reportPost } = useApp();
  const posts = communityPosts.filter((p) => p.topicId === topicId && !p.moderated);
  const { colors, spacing, fontSize } = useTheme();
  const router = useRouter();
  const [showNewPost, setShowNewPost] = useState(false);
  const [newPostContent, setNewPostContent] = useState('');
  const [commentingPostId, setCommentingPostId] = useState<string | null>(null);
  const [commentText, setCommentText] = useState('');

  if (!topic) {
    return (
      <Screen>
        <Text style={{ color: colors.text }}>Topic not found.</Text>
        <Button title="Back" onPress={() => router.back()} />
      </Screen>
    );
  }

  const handleNewPost = () => {
    const c = newPostContent.trim();
    if (!c) return;
    addCommunityPost({ topicId, authorId: 'anonymous', content: c, date: new Date().toISOString() });
    setNewPostContent('');
    setShowNewPost(false);
  };

  const handleAddComment = () => {
    const c = commentText.trim();
    if (!c || !commentingPostId) return;
    addComment(commentingPostId, c);
    setCommentText('');
    setCommentingPostId(null);
  };

  const handleReport = (postId: string) => {
    Alert.alert(
      'Report post',
      'This will hide the post. Only use for content that violates community guidelines.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Report', style: 'destructive', onPress: () => reportPost(postId) },
      ]
    );
  };

  return (
    <Screen>
      <Text style={[styles.title, { color: colors.text, fontSize: fontSize.titleLarge, marginBottom: spacing.sm }]}>
        {topic.label}
      </Text>
      <Text style={[styles.sub, { color: colors.textSecondary, fontSize: fontSize.body, marginBottom: spacing.md }]}>
        {topic.description}
      </Text>

      <Button title="New post" onPress={() => setShowNewPost(true)} style={{ marginBottom: spacing.lg }} />

      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Card style={{ marginBottom: spacing.md }}>
            <Text style={{ color: colors.text, fontSize: fontSize.body }}>{item.content}</Text>
            <Text style={{ color: colors.textSecondary, fontSize: fontSize.small, marginTop: 8 }}>
              {new Date(item.date).toLocaleDateString()} · Anonymous
            </Text>
            <View style={[styles.actions, { marginTop: 12, borderTopColor: colors.border }]}>
              <TouchableOpacity
                onPress={() => likePost(item.id)}
                accessible
                accessibilityRole="button"
                accessibilityLabel={item.likedByUser ? 'Unlike' : 'Like'}
                style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}
              >
                <Text style={{ fontSize: 16 }}>{item.likedByUser ? '♥' : '♡'}</Text>
                <Text style={{ color: colors.textSecondary, fontSize: fontSize.small }}>{item.likes}</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => setCommentingPostId(item.id)}
                accessible
                accessibilityRole="button"
                accessibilityLabel="Add comment"
              >
                <Text style={{ color: colors.primary, fontSize: fontSize.small }}>Comment</Text>
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => handleReport(item.id)}
                accessible
                accessibilityRole="button"
                accessibilityLabel="Report post"
              >
                <Text style={{ color: colors.textSecondary, fontSize: fontSize.small }}>Report</Text>
              </TouchableOpacity>
            </View>
            {item.comments.length > 0 && (
              <View style={[styles.comments, { borderTopColor: colors.border, marginTop: 8, paddingTop: 8 }]}>
                {item.comments.map((c) => (
                  <View key={c.id} style={{ marginBottom: 4 }}>
                    <Text style={{ color: colors.text, fontSize: fontSize.small }}>{c.content}</Text>
                    <Text style={{ color: colors.textSecondary, fontSize: 12 }}>— Anonymous</Text>
                  </View>
                ))}
              </View>
            )}
          </Card>
        )}
        contentContainerStyle={{ paddingBottom: spacing.xl }}
      />

      <Modal visible={showNewPost} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: colors.surface }]}>
            <Text style={[styles.modalTitle, { color: colors.text, fontSize: fontSize.title }]}>New post</Text>
            <Input
              placeholder="Share something... (anonymous)"
              value={newPostContent}
              onChangeText={setNewPostContent}
              multiline
              numberOfLines={4}
              style={{ marginBottom: spacing.md }}
            />
            <View style={{ flexDirection: 'row', gap: 12 }}>
              <Button title="Cancel" variant="outline" onPress={() => setShowNewPost(false)} style={{ flex: 1 }} />
              <Button title="Post" onPress={handleNewPost} disabled={!newPostContent.trim()} style={{ flex: 1 }} />
            </View>
          </View>
        </View>
      </Modal>

      <Modal visible={!!commentingPostId} animationType="slide" transparent>
        <View style={styles.modalOverlay}>
          <View style={[styles.modalContent, { backgroundColor: colors.surface }]}>
            <Text style={[styles.modalTitle, { color: colors.text, fontSize: fontSize.title }]}>Add comment</Text>
            <Input
              placeholder="Your comment (anonymous)"
              value={commentText}
              onChangeText={setCommentText}
              style={{ marginBottom: spacing.md }}
            />
            <View style={{ flexDirection: 'row', gap: 12 }}>
              <Button
                title="Cancel"
                variant="outline"
                onPress={() => {
                  setCommentingPostId(null);
                  setCommentText('');
                }}
                style={{ flex: 1 }}
              />
              <Button title="Comment" onPress={handleAddComment} disabled={!commentText.trim()} style={{ flex: 1 }} />
            </View>
          </View>
        </View>
      </Modal>
    </Screen>
  );
}

const styles = StyleSheet.create({
  title: { fontWeight: '700' },
  sub: {},
  actions: { flexDirection: 'row', gap: 16, paddingTop: 8, borderTopWidth: 1 },
  comments: { borderTopWidth: 1 },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: { padding: 24, borderTopLeftRadius: 16, borderTopRightRadius: 16 },
  modalTitle: { fontWeight: '600', marginBottom: 16 },
});
