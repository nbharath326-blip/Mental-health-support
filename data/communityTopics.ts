export type CommunityTopic = {
  id: string;
  label: string;
  description: string;
};

export const communityTopics: CommunityTopic[] = [
  { id: 'general', label: 'General support', description: 'Share and connect openly.' },
  { id: 'coping', label: 'Coping strategies', description: 'What works for you?' },
  { id: 'goals', label: 'Goals & wins', description: 'Celebrate progress.' },
  { id: 'resources', label: 'Resources', description: 'Articles, tools, and tips.' },
];
