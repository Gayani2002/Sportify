import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthResponse } from '@/types/auth.types';
import { Team } from '@/types/sport.types';

const AUTH_KEY = '@sportify_auth';
const FAVOURITES_KEY = '@sportify_favourites';

// Authentication Storage
export const storeAuthData = async (authData: AuthResponse): Promise<void> => {
  try {
    await AsyncStorage.setItem(AUTH_KEY, JSON.stringify(authData));
  } catch (error) {
    console.error('Error storing auth data:', error);
    throw error;
  }
};

export const getAuthData = async (): Promise<AuthResponse | null> => {
  try {
    const data = await AsyncStorage.getItem(AUTH_KEY);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('Error getting auth data:', error);
    return null;
  }
};

export const clearAuthData = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(AUTH_KEY);
  } catch (error) {
    console.error('Error clearing auth data:', error);
    throw error;
  }
};

// Favourites Storage
export const storeFavourites = async (favourites: Team[]): Promise<void> => {
  try {
    await AsyncStorage.setItem(FAVOURITES_KEY, JSON.stringify(favourites));
  } catch (error) {
    console.error('Error storing favourites:', error);
    throw error;
  }
};

export const getFavourites = async (): Promise<Team[]> => {
  try {
    const data = await AsyncStorage.getItem(FAVOURITES_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error getting favourites:', error);
    return [];
  }
};

export const clearFavourites = async (): Promise<void> => {
  try {
    await AsyncStorage.removeItem(FAVOURITES_KEY);
  } catch (error) {
    console.error('Error clearing favourites:', error);
    throw error;
  }
};