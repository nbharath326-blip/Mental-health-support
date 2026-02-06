export type CopingCategory = 'mindfulness' | 'breathing' | 'relaxation' | 'journaling';

export type CopingStrategy = {
  id: string;
  category: CopingCategory;
  title: string;
  shortDescription: string;
  steps: string[];
};

export const copingCategories: { id: CopingCategory; label: string }[] = [
  { id: 'mindfulness', label: 'Mindfulness' },
  { id: 'breathing', label: 'Breathing' },
  { id: 'relaxation', label: 'Relaxation' },
  { id: 'journaling', label: 'Journaling Prompts' },
];

export const copingStrategies: CopingStrategy[] = [
  {
    id: 'mind-1',
    category: 'mindfulness',
    title: '5-4-3-2-1 Grounding',
    shortDescription: 'Use your senses to anchor yourself in the present.',
    steps: [
      'Name 5 things you can see around you.',
      'Name 4 things you can touch.',
      'Name 3 things you can hear.',
      'Name 2 things you can smell.',
      'Name 1 thing you can taste.',
    ],
  },
  {
    id: 'mind-2',
    category: 'mindfulness',
    title: 'Body Scan',
    shortDescription: 'Notice sensations from head to toe without judgment.',
    steps: [
      'Sit or lie down comfortably. Close your eyes.',
      'Focus on your forehead, then jaw, then shoulders. Release tension.',
      'Move down: chest, stomach, arms, hands.',
      'Then hips, thighs, knees, calves, feet.',
      'Take a few deep breaths and open your eyes when ready.',
    ],
  },
  {
    id: 'breath-1',
    category: 'breathing',
    title: '4-7-8 Breathing',
    shortDescription: 'Calms the nervous system and promotes relaxation.',
    steps: [
      'Breathe in through your nose for 4 seconds.',
      'Hold your breath for 7 seconds.',
      'Exhale slowly through your mouth for 8 seconds.',
      'Repeat 3–4 times.',
    ],
  },
  {
    id: 'breath-2',
    category: 'breathing',
    title: 'Box Breathing',
    shortDescription: 'Equal-length phases help regulate stress.',
    steps: [
      'Inhale for 4 counts.',
      'Hold for 4 counts.',
      'Exhale for 4 counts.',
      'Hold for 4 counts. Repeat 4–5 times.',
    ],
  },
  {
    id: 'relax-1',
    category: 'relaxation',
    title: 'Progressive Muscle Relaxation',
    shortDescription: 'Tense and release muscle groups to reduce physical tension.',
    steps: [
      'Start with your feet: tense for 5 seconds, then release.',
      'Move to calves, thighs, stomach, chest.',
      'Then hands, arms, shoulders, neck, face.',
      'Notice the difference between tense and relaxed.',
    ],
  },
  {
    id: 'relax-2',
    category: 'relaxation',
    title: 'Safe Place Visualization',
    shortDescription: 'Imagine a calm, safe place in detail.',
    steps: [
      'Close your eyes and picture a place where you feel safe.',
      'Notice colors, sounds, temperature, and smells.',
      'Stay there for a few minutes.',
      'When ready, bring your awareness back slowly.',
    ],
  },
  {
    id: 'jour-1',
    category: 'journaling',
    title: 'Three Good Things',
    shortDescription: 'Write down three things that went well today.',
    steps: [
      'Set a timer for 5 minutes.',
      'Write one thing that went well and why it mattered.',
      'Write a second thing and why it mattered.',
      'Write a third thing and why it mattered.',
    ],
  },
  {
    id: 'jour-2',
    category: 'journaling',
    title: 'Thought Check',
    shortDescription: 'Challenge unhelpful thoughts with evidence.',
    steps: [
      'Write the thought that is bothering you.',
      'What evidence supports this thought?',
      'What evidence does not support it?',
      'Write a more balanced thought.',
    ],
  },
];
