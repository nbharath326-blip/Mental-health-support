# Mental Health Support App

A mobile-first mental health support application for managing depression through mood tracking, coping tools, goal setting, peer support, professional resources, and education. Built for hackathon demos as a non-commercial, open-source project.

## Features

### 1. Mood Tracking
- Daily mood selection (1–5 scale with emoji)
- Optional notes
- History stored locally
- Weekly mood chart
- Monthly trend summary

### 2. Coping Strategies Library
- **Categories:** Mindfulness, Breathing, Relaxation, Journaling
- Each strategy: title, short description, step-by-step guide
- Text-to-speech for steps (accessibility)

### 3. Goal Setting
- Create daily or weekly goals
- Mark goals as completed
- Progress tracking
- Random motivation messages

### 4. Peer Support Community
- Anonymous posts
- Like / support button
- Comment system
- Topic-based boards (General, Coping, Goals, Resources)
- Basic content moderation (report → hide)

### 5. Professional Support
- Crisis hotlines (988, Crisis Text Line, SAMHSA, etc.)
- “Talk to a professional” info page
- No real appointments (hackathon-safe)

### 6. Medication Reminders
- Add medicine name
- Time and frequency
- Mock push notifications (local storage only for demo)

### 7. Private Journaling
- Secure personal journal
- Date-wise entries
- Lock/privacy disclaimer (local storage)

### 8. Educational Resources
- Articles: depression basics, symptoms, treatments
- Videos: YouTube links for coping and education
- Evidence-based language

### Accessibility
- Dark mode
- High-contrast mode
- Large text support
- Text-to-speech (Coping strategies)
- Simple icons and labels
- Accessibility labels on interactive elements

## Tech Stack

- **React Native** + **Expo**
- **Expo Router** (file-based routing)
- **TypeScript**
- **Expo Secure Store** (local persistence)
- **react-native-chart-kit** (mood charts)
- **Expo Speech** (text-to-speech)

## Project Structure

```
├── app/
│   ├── _layout.tsx          # Root layout, AppProvider
│   ├── (tabs)/
│   │   ├── _layout.tsx      # Tab navigator
│   │   ├── index.tsx        # Home
│   │   ├── mood.tsx
│   │   ├── coping.tsx
│   │   ├── goals.tsx
│   │   └── community.tsx
│   ├── mood/add.tsx         # Log mood
│   ├── coping/[id].tsx      # Strategy detail
│   ├── goals/add.tsx
│   ├── community/[topicId].tsx
│   ├── professional/index.tsx
│   ├── medication/
│   ├── journal/
│   ├── education/
│   └── settings.tsx
├── components/ui/           # Card, Button, Input, Screen
├── constants/Theme.ts
├── context/AppContext.tsx   # State management
├── data/                    # Dummy data, strategies, resources
├── hooks/useTheme.ts
└── assets/
```

## Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the app**
   ```bash
   npx expo start
   ```

3. **Run on device/simulator**
   - Press `i` for iOS simulator
   - Press `a` for Android emulator
   - Scan QR code with Expo Go on your phone

## Sample Data

- **Community:** Two sample posts in General and Coping
- **Coping strategies:** 8 strategies across 4 categories
- **Crisis resources:** 4 hotlines with phone/text/URL
- **Articles:** 3 evidence-based articles
- **Videos:** 3 YouTube links (coping, breathing, understanding depression)

All user data (mood, goals, journal, medications, community posts) persists locally via Secure Store.

## UI Flow

1. **Home** → Links to all features + crisis banner
2. **Mood** → Log mood → Weekly chart + monthly activity
3. **Coping** → List strategies → Tap for step-by-step guide → Optional TTS
4. **Goals** → Add goal (daily/weekly) → Toggle complete → See progress
5. **Community** → Pick topic → View posts → New post / Like / Comment / Report
6. **Professional** → Crisis hotlines + info about therapy
7. **Medication** → Add meds with time/frequency → Toggle reminders
8. **Journal** → Pick date → Write entry → Save
9. **Learn** → Articles (tap to read) + Videos (open YouTube)
10. **Settings** → Light / Dark / High contrast, Large text, Reduce motion

## Hackathon Notes

- **No backend:** All data stored locally
- **No real appointments:** Professional support is informational only
- **Mock notifications:** Medication reminders stored but not sent
- **Anonymous community:** Author IDs are placeholders
- **Crisis resources:** Real numbers (988, 741741) for demo; verify locally before production use

## License

MIT (non-commercial, open-source)
