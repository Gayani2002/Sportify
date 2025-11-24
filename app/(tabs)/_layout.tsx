import { Colors } from '@/constants/Colors';
import { useAppDispatch, useAppSelector } from '@/hooks/useAppDispatch';
import { store } from '@/store';
import { loadStoredAuth } from '@/store/slices/authSlice';
import { loadFavourites } from '@/store/slices/favouritesSlice';
import { Stack, useRouter, useSegments } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { Provider } from 'react-redux';

function RootLayoutNav() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const segments = useSegments();
  const { user, token } = useAppSelector((state) => state.auth);

  useEffect(() => {
    // Load stored authentication on app start
    const initAuth = async () => {
      await dispatch(loadStoredAuth());
      await dispatch(loadFavourites());
    };
    initAuth();
  }, [dispatch]);

  useEffect(() => {
    const inAuthGroup = segments[0] === '(auth)';
    const isAuthenticated = user && token;

    if (!isAuthenticated && !inAuthGroup) {
      // Redirect to login if not authenticated
      router.replace('/(auth)/login');
    } else if (isAuthenticated && inAuthGroup) {
      // Redirect to main app if authenticated
      router.replace('/(tabs)');
    }
  }, [user, token, segments]);

  return (
    <>
      <StatusBar style="auto" />
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: Colors.light.primary,
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}
      >
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen 
          name="details/[id]" 
          options={{ 
            title: 'Team Details',
            presentation: 'card',
          }} 
        />
      </Stack>
    </>
  );
}

export default function RootLayout() {
  return (
    <Provider store={store}>
      <RootLayoutNav />
    </Provider>
  );
}
