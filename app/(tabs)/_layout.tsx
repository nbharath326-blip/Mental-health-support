import React from 'react';
import { Tabs } from 'expo-router';
import { useTheme } from '@/hooks/useTheme';
import { Text, View } from 'react-native';

type TabBarIconProps = { focused: boolean; color: string; size: number };

function TabIcon({ name, focused }: { name: string; focused: boolean }) {
  const { colors } = useTheme();
  return (
    <View style={{ alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ fontSize: 20, color: focused ? colors.primary : colors.textSecondary }}>
        {name === 'Home' ? '🏠' : name === 'Mood' ? '📊' : name === 'Coping' ? '🌿' : name === 'Goals' ? '✅' : '👥'}
      </Text>
    </View>
  );
}

export default function TabsLayout() {
  const { colors, fontSize } = useTheme();
  return (
    <Tabs
      screenOptions={{
        headerShown: true,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarLabelStyle: { fontSize: fontSize.small },
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Home',
          tabBarIcon: ({ focused }: TabBarIconProps) => <TabIcon name="Home" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="mood"
        options={{
          title: 'Mood',
          tabBarIcon: ({ focused }: TabBarIconProps) => <TabIcon name="Mood" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="coping"
        options={{
          title: 'Coping',
          tabBarIcon: ({ focused }: TabBarIconProps) => <TabIcon name="Coping" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="goals"
        options={{
          title: 'Goals',
          tabBarIcon: ({ focused }: TabBarIconProps) => <TabIcon name="Goals" focused={focused} />,
        }}
      />
      <Tabs.Screen
        name="community"
        options={{
          title: 'Community',
          tabBarIcon: ({ focused }: TabBarIconProps) => <TabIcon name="Community" focused={focused} />,
        }}
      />
    </Tabs>
  );
}
