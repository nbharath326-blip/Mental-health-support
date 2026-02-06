import React from 'react';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { AppProvider } from '@/context/AppContext';
import { useTheme } from '@/hooks/useTheme';

function RootLayoutNav() {
  const { colors } = useTheme();
  return (
    <>
      <StatusBar style={colors.background === '#1A252F' ? 'light' : 'dark'} />
      <Stack
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
          contentStyle: { backgroundColor: colors.background },
          headerStyle: { backgroundColor: colors.surface },
          headerTintColor: colors.text,
          headerShadowVisible: false,
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="mood/add" options={{ headerShown: true, title: 'Log mood' }} />
        <Stack.Screen name="coping/[id]" options={{ headerShown: true, title: 'Strategy' }} />
        <Stack.Screen name="goals/add" options={{ headerShown: true, title: 'New goal' }} />
        <Stack.Screen name="community/[topicId]" options={{ headerShown: true, title: 'Community' }} />
        <Stack.Screen name="professional/index" options={{ headerShown: true, title: 'Professional support' }} />
        <Stack.Screen name="medication/index" options={{ headerShown: true, title: 'Medication reminders' }} />
        <Stack.Screen name="medication/add" options={{ headerShown: true, title: 'Add medication' }} />
        <Stack.Screen name="journal/index" options={{ headerShown: true, title: 'Journal' }} />
        <Stack.Screen name="journal/[date]" options={{ headerShown: true, title: 'Journal entry' }} />
        <Stack.Screen name="education/index" options={{ headerShown: true, title: 'Learn' }} />
        <Stack.Screen name="education/[articleId]" options={{ headerShown: true, title: 'Article' }} />
        <Stack.Screen name="settings" options={{ headerShown: true, title: 'Settings' }} />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  return (
    <AppProvider>
      <RootLayoutNav />
    </AppProvider>
  );
}
