import AsyncStorage from '@react-native-async-storage/async-storage';

const KEY = 'mellow.favorite-ids.v1';
export async function getFavoriteIds(): Promise<string[]> {
  try {
    const stored = await AsyncStorage.getItem(KEY);
    const value: unknown = stored ? JSON.parse(stored) : [];
    return Array.isArray(value) ? value.filter((id): id is string => typeof id === 'string') : [];
  } catch { return []; }
}
export async function setFavoriteIds(ids: string[]): Promise<void> {
  await AsyncStorage.setItem(KEY, JSON.stringify(ids));
}
