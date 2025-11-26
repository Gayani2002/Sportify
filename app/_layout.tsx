import { AppDispatch, store } from '@/store';
import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';
import 'react-native-reanimated';
import { Provider, useDispatch } from 'react-redux';

import { AuthProvider, useAuth } from '@/lib/auth';
import { loadFavourites } from '@/store/slices/favouritesSlice';


import { useColorScheme } from '@/hooks/use-color-scheme';

export const unstable_settings = {
  anchor: '(tabs)',
};

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
      <Provider store={store}>
        <AuthProvider>
          <AuthGate />
        </AuthProvider>
      </Provider>
      <StatusBar style="auto" />
    </ThemeProvider>
  );
}

function AuthGate() {
  const { loading, user } = useAuth();
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    // Load favourites when app starts
    dispatch(loadFavourites());
  }, [dispatch]);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" color="#1e40af" />
      </View>
    );
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      {!user ? (
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      ) : (
        <>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="details/[id]" options={{ headerShown: false }} />
          <Stack.Screen name="events/[id]" options={{ headerShown: false }} />
          <Stack.Screen name="leagues/[id]" options={{ headerShown: false }} />
          <Stack.Screen name="players/[id]" options={{ headerShown: false }} />
          <Stack.Screen name="venues/[id]" options={{ headerShown: false }} />
          <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
        </>
      )}
    </Stack>
  );
}