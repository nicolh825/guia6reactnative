import { Tabs } from 'expo-router';
import React from 'react';
import { Text } from 'react-native';

import { Colors } from '@/constants/theme';
import { useColorScheme } from '@/hooks/use-color-scheme';

export default function TabLayout() {
  const colorScheme = useColorScheme();

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors[colorScheme ?? 'light'].tint,
        headerShown: false,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Bienvenido',
          tabBarIcon: () => (
            <Text style={{ fontSize: 24 }}>👋</Text>
          ),
        }}
      />

      <Tabs.Screen
        name="explore"
        options={{
          title: 'Usuarios',
          tabBarIcon: () => (
            <Text style={{ fontSize: 24 }}>👥</Text>
          ),
        }}
      />
    </Tabs>
  );
}