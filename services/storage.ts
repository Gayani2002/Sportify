import { AuthResponse } from '@/types/auth.types';
import { FavoriteItem } from '@/types/sport.types';
import AsyncStorage from '@react-native-async-storage/async-storage';

const AUTH_KEY = '@sportify_auth';
const TOKEN_KEY = '@sportify_token';
const REFRESH_TOKEN_KEY = '@sportify_refreshToken';
const USER_KEY = '@sportify_user';
const FAVOURITES_KEY = '@sportify_favourites';

// Authentication Storage
export const storeAuthData = async (authData: AuthResponse): Promise<void> => {
  try {
    const operations: [string, string][] = [
      [AUTH_KEY, JSON.stringify(authData)],
      [TOKEN_KEY, authData.token],
      [USER_KEY, JSON.stringify(authData.user)],
    ];

    if (authData.refreshToken) {
      operations.push([REFRESH_TOKEN_KEY, authData.refreshToken]);
    }

    await AsyncStorage.multiSet(operations);

    if (!authData.refreshToken) {
      await AsyncStorage.removeItem(REFRESH_TOKEN_KEY);
    }
  } catch (error) {
    console.error('Error storing auth data:', error);
    throw error;
  }
};

export const getAuthData = async (): Promise<AuthResponse | null> => {
  try {
    const [[, token], [, refreshToken], [, user]] = await AsyncStorage.multiGet([
      TOKEN_KEY,
      REFRESH_TOKEN_KEY,
      USER_KEY,
    ]);

    if (token && user) {
      const parsedUser = JSON.parse(user);
      return {
        user: parsedUser,
        token,
        refreshToken: refreshToken || undefined,
      };
    }

    const legacyData = await AsyncStorage.getItem(AUTH_KEY);
    return legacyData ? JSON.parse(legacyData) : null;
  } catch (error) {
    console.error('Error getting auth data:', error);
    return null;
  }
};

export const clearAuthData = async (): Promise<void> => {
  try {
    await AsyncStorage.multiRemove([AUTH_KEY, TOKEN_KEY, REFRESH_TOKEN_KEY, USER_KEY]);
  } catch (error) {
    console.error('Error clearing auth data:', error);
    throw error;
  }
};

// Favourites Storage
export const storeFavourites = async (favourites: FavoriteItem[]): Promise<void> => {
  try {
    await AsyncStorage.setItem(FAVOURITES_KEY, JSON.stringify(favourites));
  } catch (error) {
    console.error('Error storing favourites:', error);
    throw error;
  }
};

export const getFavourites = async (): Promise<FavoriteItem[]> => {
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