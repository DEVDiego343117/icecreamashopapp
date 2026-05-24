import AsyncStorage from '@react-native-async-storage/async-storage';
import type { SessionUser } from '@src/database/types';

const SESSION_KEY = '@greenscoop/session';

export async function saveSession(user: SessionUser): Promise<void> {
  try {
    await AsyncStorage.setItem(SESSION_KEY, JSON.stringify(user));
  } catch (error) {
    console.warn('[session] No se pudo guardar la sesión:', error);
    throw error;
  }
}

export async function getSession(): Promise<SessionUser | null> {
  try {
    const raw = await AsyncStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as SessionUser;
  } catch (error) {
    console.warn('[session] No se pudo leer la sesión:', error);
    return null;
  }
}

export async function clearSession(): Promise<void> {
  try {
    await AsyncStorage.removeItem(SESSION_KEY);
  } catch (error) {
    console.warn('[session] No se pudo borrar la sesión:', error);
  }
}
