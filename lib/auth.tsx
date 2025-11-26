import AsyncStorage from '@react-native-async-storage/async-storage';
import axios from 'axios';
import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

type User = {
  id?: number;
  username?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  gender?: string;
  image?: string;
};

type AuthContextType = {
  user: User | null;
  token: string | null;
  refreshToken: string | null;
  loading: boolean;
  login: (username: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
};

const STORAGE_KEYS = {
  token: '@sportify_token',
  refreshToken: '@sportify_refreshToken',
  user: '@sportify_user',
} as const;

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const getProfileFromResponse = (data: any): User => ({
  id: data?.id,
  username: data?.username,
  firstName: data?.firstName,
  lastName: data?.lastName,
  email: data?.email,
  gender: data?.gender,
  image: data?.image,
});

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [refreshToken, setRefreshToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const restore = async () => {
      try {
        const storedToken = await AsyncStorage.getItem(STORAGE_KEYS.token);
        const storedRefresh = await AsyncStorage.getItem(STORAGE_KEYS.refreshToken);
        const storedUser = await AsyncStorage.getItem(STORAGE_KEYS.user);

        if (storedToken) {
          setToken(storedToken);
          setRefreshToken(storedRefresh);

          try {
            const profileResp = await axios.get('https://dummyjson.com/auth/me', {
              headers: { Authorization: `Bearer ${storedToken}` },
              withCredentials: true,
            });
            const profile = getProfileFromResponse(profileResp.data);
            setUser(profile);
            await AsyncStorage.setItem(STORAGE_KEYS.user, JSON.stringify(profile));
          } catch (profileError) {
            if (storedUser) {
              setUser(JSON.parse(storedUser));
            }
            console.warn('Failed to refresh profile, using cached data', profileError);
          }
        } else if (storedUser) {
          setUser(JSON.parse(storedUser));
        }
      } catch (e) {
        console.warn('Auth restore failed', e);
      } finally {
        setLoading(false);
      }
    };
    restore();
  }, []);

  const login = async (username: string, password: string) => {
    const url = 'https://dummyjson.com/auth/login';
    try {
      console.log('Starting login for:', username);
      const resp = await axios.post(
        url,
        { username, password, expiresInMins: 60 },
        { headers: { 'Content-Type': 'application/json' }, withCredentials: true }
      );
      const data = resp.data;
      console.log('Login response received:', data?.username);
      
      if (!data?.token) throw new Error('Invalid credentials');

      const authToken = data.token as string;
      const authRefresh = data.refreshToken as string | undefined;
      
      console.log('Token received, saving to storage...');
      await AsyncStorage.setItem(STORAGE_KEYS.token, authToken);
      if (authRefresh) {
        await AsyncStorage.setItem(STORAGE_KEYS.refreshToken, authRefresh);
      } else {
        await AsyncStorage.removeItem(STORAGE_KEYS.refreshToken);
      }

      try {
        console.log('Fetching profile from /auth/me...');
        const profileResp = await axios.get('https://dummyjson.com/auth/me', {
          headers: { Authorization: `Bearer ${authToken}` },
          withCredentials: true,
        });
        const profile = getProfileFromResponse(profileResp.data);
        console.log('Profile fetched:', profile.username);
        await AsyncStorage.setItem(STORAGE_KEYS.user, JSON.stringify(profile));
        
        // Set state AFTER storage is saved
        setToken(authToken);
        setRefreshToken(authRefresh ?? null);
        setUser(profile);
        console.log('Auth state updated successfully');
      } catch (profileError) {
        console.warn('Failed to fetch profile via /auth/me, using login payload', profileError);
        const fallbackProfile = getProfileFromResponse(data);
        await AsyncStorage.setItem(STORAGE_KEYS.user, JSON.stringify(fallbackProfile));
        
        // Set state AFTER storage is saved
        setToken(authToken);
        setRefreshToken(authRefresh ?? null);
        setUser(fallbackProfile);
        console.log('Auth state updated with fallback profile');
      }
    } catch (err) {
      console.error('Login error:', err);
      throw err;
    }
  };

  const logout = async () => {
    setToken(null);
    setRefreshToken(null);
    setUser(null);
    await AsyncStorage.multiRemove([
      STORAGE_KEYS.token,
      STORAGE_KEYS.refreshToken,
      STORAGE_KEYS.user,
    ]);
  };

  const contextValue = useMemo(
    () => ({ user, token, refreshToken, loading, login, logout }),
    [user, token, refreshToken, loading]
  );

  return <AuthContext.Provider value={contextValue}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
