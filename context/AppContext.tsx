import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { ColorScheme } from '@/constants/Theme';
import { firebaseAuth, firestore } from '@/utils/firebase';
import { signInAnonymously } from 'firebase/auth';
import { doc, getDoc, setDoc } from 'firebase/firestore';

type AccessibilitySettings = {
  colorScheme: ColorScheme;
  largeText: boolean;
  reduceMotion: boolean;
};

type MoodEntry = {
  id: string;
  date: string; // YYYY-MM-DD
  mood: number; // 1-5
  note?: string;
};

type Goal = {
  id: string;
  title: string;
  type: 'daily' | 'weekly';
  completed: boolean;
  createdAt: string;
  completedAt?: string;
};

type JournalEntry = {
  id: string;
  date: string;
  content: string;
  createdAt: string;
};

type Medication = {
  id: string;
  name: string;
  time: string;
  frequency: string;
  enabled: boolean;
};

type CommunityPost = {
  id: string;
  topicId: string;
  authorId: string;
  content: string;
  likes: number;
  likedByUser: boolean;
  comments: { id: string; authorId: string; content: string; date: string }[];
  date: string;
  moderated: boolean;
};

type AppState = {
  accessibility: AccessibilitySettings;
  moodHistory: MoodEntry[];
  goals: Goal[];
  journalEntries: JournalEntry[];
  medications: Medication[];
  communityPosts: CommunityPost[];
};

type AppContextType = AppState & {
  setColorScheme: (scheme: ColorScheme) => void;
  setLargeText: (enabled: boolean) => void;
  setReduceMotion: (enabled: boolean) => void;
  addMood: (entry: Omit<MoodEntry, 'id'>) => void;
  addGoal: (goal: Omit<Goal, 'id' | 'completed' | 'createdAt'>) => void;
  toggleGoal: (id: string) => void;
  addJournalEntry: (entry: Omit<JournalEntry, 'id' | 'createdAt'>) => void;
  addMedication: (med: Omit<Medication, 'id' | 'enabled'>) => void;
  toggleMedication: (id: string) => void;
  removeMedication: (id: string) => void;
  addCommunityPost: (post: Omit<CommunityPost, 'id' | 'likes' | 'likedByUser' | 'comments' | 'moderated'>) => void;
  likePost: (postId: string) => void;
  addComment: (postId: string, content: string) => void;
  reportPost: (postId: string) => void;
};

const defaultAccessibility: AccessibilitySettings = {
  colorScheme: 'light',
  largeText: false,
  reduceMotion: true,
};

const STORAGE_KEYS = {
  accessibility: 'app_accessibility',
  moodHistory: 'app_mood_history',
  goals: 'app_goals',
  journal: 'app_journal',
  medications: 'app_medications',
  community: 'app_community',
};

const defaultState: AppState = {
  accessibility: defaultAccessibility,
  moodHistory: [],
  goals: [],
  journalEntries: [],
  medications: [],
  communityPosts: [],
};

const AppContext = createContext<AppContextType | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<AppState>(defaultState);
  const [hydrated, setHydrated] = useState(false);

  const [uid, setUid] = useState<string | null>(null);

  const ensureSignedIn = useCallback(async () => {
    const existing = firebaseAuth.currentUser;
    if (existing?.uid) return existing.uid;
    const cred = await signInAnonymously(firebaseAuth);
    return cred.user.uid;
  }, []);

  const stateDocRef = useCallback((userId: string) => doc(firestore, 'users', userId), []);

  const loadAll = useCallback(
    async (userId: string): Promise<AppState> => {
      try {
        const snap = await getDoc(stateDocRef(userId));
        if (!snap.exists()) return defaultState;
        const data = snap.data() as Partial<AppState> | undefined;
        return {
          accessibility: data?.accessibility ?? defaultAccessibility,
          moodHistory: data?.moodHistory ?? [],
          goals: data?.goals ?? [],
          journalEntries: data?.journalEntries ?? [],
          medications: data?.medications ?? [],
          communityPosts: (data?.communityPosts?.length ?? 0) > 0 ? (data!.communityPosts as any) : getDefaultCommunityPosts(),
        };
      } catch {
        return defaultState;
      }
    },
    [stateDocRef]
  );

  const saveAll = useCallback(
    async (userId: string, next: AppState) => {
      try {
        await setDoc(
          stateDocRef(userId),
          {
            ...next,
            // keep a small bit of metadata for debugging
            updatedAt: new Date().toISOString(),
          } as any,
          { merge: true }
        );
      } catch {
        // ignore (offline, permissions, etc.)
      }
    },
    [stateDocRef]
  );

  useEffect(() => {
    (async () => {
      const userId = await ensureSignedIn();
      setUid(userId);
      const loaded = await loadAll(userId);
      setState((s) => ({ ...s, ...loaded }));
      setHydrated(true);
    })();
  }, [ensureSignedIn, loadAll]);

  useEffect(() => {
    if (!hydrated || !uid) return;
    // Save the whole state together so Firestore stays consistent.
    saveAll(uid, state);
  }, [state, hydrated, uid, saveAll]);

  const setColorScheme = useCallback((colorScheme: ColorScheme) => {
    setState((s) => ({ ...s, accessibility: { ...s.accessibility, colorScheme } }));
  }, []);

  const setLargeText = useCallback((largeText: boolean) => {
    setState((s) => ({ ...s, accessibility: { ...s.accessibility, largeText } }));
  }, []);

  const setReduceMotion = useCallback((reduceMotion: boolean) => {
    setState((s) => ({ ...s, accessibility: { ...s.accessibility, reduceMotion } }));
  }, []);

  const addMood = useCallback((entry: Omit<MoodEntry, 'id'>) => {
    const id = `mood-${Date.now()}`;
    setState((s) => ({
      ...s,
      moodHistory: [...s.moodHistory.filter((m) => m.date !== entry.date), { ...entry, id }],
    }));
  }, []);

  const addGoal = useCallback((goal: Omit<Goal, 'id' | 'completed' | 'createdAt'>) => {
    const id = `goal-${Date.now()}`;
    setState((s) => ({
      ...s,
      goals: [...s.goals, { ...goal, id, completed: false, createdAt: new Date().toISOString() }],
    }));
  }, []);

  const toggleGoal = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      goals: s.goals.map((g) =>
        g.id === id
          ? {
              ...g,
              completed: !g.completed,
              completedAt: !g.completed ? new Date().toISOString() : undefined,
            }
          : g
      ),
    }));
  }, []);

  const addJournalEntry = useCallback((entry: Omit<JournalEntry, 'id' | 'createdAt'>) => {
    setState((s) => {
      const existing = s.journalEntries.find((e) => e.date === entry.date);
      const newEntry = existing
        ? { ...existing, content: entry.content }
        : { ...entry, id: `journal-${Date.now()}`, createdAt: new Date().toISOString() };
      const without = s.journalEntries.filter((e) => e.date !== entry.date);
      return { ...s, journalEntries: [...without, newEntry] };
    });
  }, []);

  const addMedication = useCallback((med: Omit<Medication, 'id' | 'enabled'>) => {
    const id = `med-${Date.now()}`;
    setState((s) => ({
      ...s,
      medications: [...s.medications, { ...med, id, enabled: true }],
    }));
  }, []);

  const toggleMedication = useCallback((id: string) => {
    setState((s) => ({
      ...s,
      medications: s.medications.map((m) => (m.id === id ? { ...m, enabled: !m.enabled } : m)),
    }));
  }, []);

  const removeMedication = useCallback((id: string) => {
    setState((s) => ({ ...s, medications: s.medications.filter((m) => m.id !== id) }));
  }, []);

  const addCommunityPost = useCallback(
    (post: Omit<CommunityPost, 'id' | 'likes' | 'likedByUser' | 'comments' | 'moderated'>) => {
      const id = `post-${Date.now()}`;
      setState((s) => ({
        ...s,
        communityPosts: [
          {
            ...post,
            id,
            likes: 0,
            likedByUser: false,
            comments: [],
            moderated: false,
          },
          ...s.communityPosts,
        ],
      }));
    },
    []
  );

  const likePost = useCallback((postId: string) => {
    setState((s) => ({
      ...s,
      communityPosts: s.communityPosts.map((p) =>
        p.id === postId
          ? {
              ...p,
              likes: p.likedByUser ? p.likes - 1 : p.likes + 1,
              likedByUser: !p.likedByUser,
            }
          : p
      ),
    }));
  }, []);

  const addComment = useCallback((postId: string, content: string) => {
    const comment = {
      id: `comment-${Date.now()}`,
      authorId: 'anonymous',
      content,
      date: new Date().toISOString(),
    };
    setState((s) => ({
      ...s,
      communityPosts: s.communityPosts.map((p) =>
        p.id === postId ? { ...p, comments: [...p.comments, comment] } : p
      ),
    }));
  }, []);

  const reportPost = useCallback((postId: string) => {
    setState((s) => ({
      ...s,
      communityPosts: s.communityPosts.map((p) =>
        p.id === postId ? { ...p, moderated: true } : p
      ),
    }));
  }, []);

  const value: AppContextType = {
    ...state,
    setColorScheme,
    setLargeText,
    setReduceMotion,
    addMood,
    addGoal,
    toggleGoal,
    addJournalEntry,
    addMedication,
    toggleMedication,
    removeMedication,
    addCommunityPost,
    likePost,
    addComment,
    reportPost,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

function getDefaultCommunityPosts(): CommunityPost[] {
  return [
    {
      id: 'post-1',
      topicId: 'general',
      authorId: 'anon1',
      content: 'Taking things one day at a time. Small wins count.',
      likes: 12,
      likedByUser: false,
      comments: [
        { id: 'c1', authorId: 'anon2', content: 'They really do. Proud of you.', date: new Date().toISOString() },
      ],
      date: new Date(Date.now() - 86400000).toISOString(),
      moderated: false,
    },
    {
      id: 'post-2',
      topicId: 'coping',
      authorId: 'anon3',
      content: 'Breathing exercises in the app helped me through a rough moment today.',
      likes: 8,
      likedByUser: false,
      comments: [],
      date: new Date(Date.now() - 172800000).toISOString(),
      moderated: false,
    },
  ];
}
