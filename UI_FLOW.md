# UI Flow & Component Structure

## Screen-by-Screen Flow

```
Home (/)
├── Log today's mood → /mood/add
├── Coping strategies → /coping (tab)
├── My goals → /goals (tab)
├── Community → /community (tab)
├── Professional support → /professional
├── Medication reminders → /medication
├── Private journal → /journal
├── Learn → /education
└── Settings → /settings

Mood tab (/mood)
├── Log today's mood → /mood/add
└── (if data) Weekly chart, Monthly activity

Mood add (/mood/add)
├── Select mood (1-5 emoji)
├── Optional note
└── Save → back

Coping tab (/coping)
└── List strategies → /coping/[id]

Coping detail (/coping/[id])
├── Title, description
├── Step-by-step guide
└── Read aloud (TTS) button

Goals tab (/goals)
├── Progress bar
├── Add goal → /goals/add
├── Active goals (tap to complete)
└── Completed goals

Goals add (/goals/add)
├── Goal title input
├── Daily / Weekly toggle
└── Save → back

Community tab (/community)
└── Topic list → /community/[topicId]

Community topic (/community/[topicId])
├── New post (modal)
├── Posts with Like, Comment, Report
└── Comments (modal)

Professional (/professional)
├── Crisis hotlines (call, text, website)
└── Talk to professional info

Medication (/medication)
├── Add medication → /medication/add
└── Medication list (toggle, remove)

Medication add (/medication/add)
├── Name, time, frequency
└── Save → back

Journal (/journal)
├── Write today's entry → /journal/[date]
└── Past entries list

Journal entry (/journal/[date])
├── Text area
└── Save → back

Education (/education)
├── Articles list → /education/[articleId]
└── Videos (YouTube links)

Article (/education/[articleId])
└── Full article content

Settings (/settings)
├── Color mode: Light / Dark / High contrast
├── Large text toggle
└── Reduce motion toggle
```

## Component Structure

```
components/
  ui/
    Button.tsx    - Primary, secondary, outline variants
    Card.tsx      - Surface card with border
    Input.tsx     - Text input with label
    Screen.tsx    - Scroll view + safe area wrapper
```

## Layout Structure

```
app/_layout.tsx       - Root Stack, AppProvider
app/(tabs)/_layout.tsx - Tab navigator (Home, Mood, Coping, Goals, Community)
```

## State (AppContext)

- accessibility: colorScheme, largeText, reduceMotion
- moodHistory: MoodEntry[]
- goals: Goal[]
- journalEntries: JournalEntry[]
- medications: Medication[]
- communityPosts: CommunityPost[]

## Data Sources (dummy/local)

- data/copingStrategies.ts
- data/professionalSupport.ts
- data/education.ts
- data/communityTopics.ts
