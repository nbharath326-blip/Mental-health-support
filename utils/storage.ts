import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';

const memoryStore: Record<string, string> = {};

async function getItem(key: string): Promise<string | null> {
  try {
    if (Platform.OS === 'web') {
      return memoryStore[key] ?? null;
    }
    return await SecureStore.getItemAsync(key);
  } catch {
    return memoryStore[key] ?? null;
  }
}

async function setItem(key: string, value: string): Promise<void> {
  try {
    memoryStore[key] = value;
    if (Platform.OS !== 'web') {
      await SecureStore.setItemAsync(key, value);
    }
  } catch {
    memoryStore[key] = value;
  }
}

export const storage = { getItem, setItem };
