export type CrisisResource = {
  id: string;
  name: string;
  description: string;
  phone?: string;
  text?: string;
  url?: string;
  available: string;
};

export const crisisHotlines: CrisisResource[] = [
  {
    id: 'crisis-1',
    name: 'Crisis Text Line',
    description: 'Free 24/7 support for any crisis. Connect with a trained crisis counselor.',
    text: 'Text HOME to 741741',
    url: 'https://www.crisistextline.org',
    available: '24/7',
  },
  {
    id: 'crisis-2',
    name: 'National Suicide Prevention Lifeline',
    description: 'Confidential support for people in distress.',
    phone: '988',
    url: 'https://988lifeline.org',
    available: '24/7',
  },
  {
    id: 'crisis-3',
    name: 'SAMHSA National Helpline',
    description: 'Treatment referral and information for mental health and substance use.',
    phone: '1-800-662-4357',
    url: 'https://www.samhsa.gov/find-help/national-helpline',
    available: '24/7',
  },
  {
    id: 'crisis-4',
    name: 'International Association for Suicide Prevention',
    description: 'Global directory of crisis centres.',
    url: 'https://www.iasp.info/resources/Crisis_Centres/',
    available: 'Varies by country',
  },
];

export const professionalInfo = {
  title: 'Talking to a Professional',
  sections: [
    {
      heading: 'Why it helps',
      body: 'Therapy and counseling can provide a safe space to explore feelings, learn coping skills, and work toward recovery. Evidence-based treatments for depression include cognitive behavioral therapy (CBT), interpersonal therapy, and sometimes medication managed by a doctor.',
    },
    {
      heading: 'Who can help',
      body: 'Psychologists, psychiatrists, licensed counselors, and clinical social workers can all provide mental health support. Your primary care doctor can often give a referral.',
    },
    {
      heading: 'How to get started',
      body: 'Call your insurance provider for a list of in-network therapists, or use local mental health directories. Many offer in-person and telehealth options. This app does not schedule real appointments; use the crisis resources above if you need immediate support.',
    },
  ],
};
