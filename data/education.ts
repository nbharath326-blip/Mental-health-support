export type Article = {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: 'basics' | 'symptoms' | 'treatments';
};

export type VideoResource = {
  id: string;
  title: string;
  description: string;
  youtubeId: string;
  duration: string;
  category: 'basics' | 'coping' | 'stories';
};

export const articles: Article[] = [
  {
    id: 'art-1',
    title: 'What is depression?',
    category: 'basics',
    summary: 'Depression is a common mental health condition that affects mood, energy, and daily life.',
    content: 'Depression (major depressive disorder) is a medical condition that affects how you feel, think, and act. It can cause lasting sadness, loss of interest in activities, and physical symptoms. It is not a sign of weakness and can be treated. Causes can include genetics, brain chemistry, life events, and health conditions.',
  },
  {
    id: 'art-2',
    title: 'Common symptoms',
    category: 'symptoms',
    summary: 'Recognizing symptoms can help you seek support earlier.',
    content: 'Common symptoms include: persistent sadness or emptiness; loss of interest in hobbies; changes in sleep or appetite; low energy; difficulty concentrating; feelings of worthlessness or guilt; and sometimes thoughts of death or suicide. Symptoms vary from person to person. A healthcare provider can help with diagnosis.',
  },
  {
    id: 'art-3',
    title: 'Evidence-based treatments',
    category: 'treatments',
    summary: 'Effective treatments include therapy, lifestyle changes, and sometimes medication.',
    content: 'Treatments that are supported by research include: psychotherapy (e.g., cognitive behavioral therapy); medication (e.g., antidepressants, prescribed by a doctor); lifestyle changes (sleep, exercise, social support); and in some cases, combination approaches. Always discuss options with a qualified professional.',
  },
];

export const videoResources: VideoResource[] = [
  {
    id: 'vid-1',
    title: 'Understanding depression',
    description: 'A short, evidence-based overview of depression.',
    youtubeId: 'XiCrniLQGYc',
    duration: '~5 min',
    category: 'basics',
  },
  {
    id: 'vid-2',
    title: 'Coping with low mood',
    description: 'Practical coping strategies you can use daily.',
    youtubeId: 'B_tR0Q+2MSo',
    duration: '~6 min',
    category: 'coping',
  },
  {
    id: 'vid-3',
    title: 'Breathing for calm',
    description: 'Guided breathing exercise for stress and anxiety.',
    youtubeId: '4pLU7gP0OJU',
    duration: '~4 min',
    category: 'coping',
  },
];
