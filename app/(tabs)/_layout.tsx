import { Tabs } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { useAppSelector } from '@/hooks/useAppDispatch';
import { Colors } from '@/constants/Colors';

export default function TabLayout() {
  const user = useAppSelector((state) => state.auth.user);

  return (
    <Tabs
      screenOptions={{
        tabBarActiveTintColor: Colors.light.primary,
        tabBarInactiveTintColor: Colors.light.tabIconDefault,
        headerStyle: {
          backgroundColor: Colors.light.primary,
        },
        headerTintColor: '#fff',
        headerTitleStyle: {
          fontWeight: 'bold',
        },
        tabBarStyle: {
          paddingBottom: 5,
          paddingTop: 5,
          height: 60,
        },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: `Welcome, ${user?.firstName || 'User'}`,
          tabBarIcon: ({ color, size }) => <Feather name="home" size={size} color={color} />,
          tabBarLabel: 'Home',
        }}
      />
      <Tabs.Screen
        name="favourites"
        options={{
          title: 'My Favourites',
          tabBarIcon: ({ color, size }) => <Feather name="heart" size={size} color={color} />,
          tabBarLabel: 'Favourites',
        }}
      />
      <Tabs.Screen
        name="profile"
        options={{
          title: 'Profile',
          tabBarIcon: ({ color, size }) => <Feather name="user" size={size} color={color} />,
          tabBarLabel: 'Profile',
        }}
      />
    </Tabs>
  );
}