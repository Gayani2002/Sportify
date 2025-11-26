import { Colors } from '@/constants/Colors';
import { BorderRadius, FontSizes, Spacing } from '@/constants/Spacing';
import { useAppDispatch, useAppSelector } from '@/hooks/useAppDispatch';
import { useAuth } from '@/lib/auth';
import { clearAllFavourites } from '@/store/slices/favouritesSlice';
import { Feather } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    Alert,
    Image,
    ScrollView,
    StyleSheet,
    Switch,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

export default function ProfileScreen() {
  const dispatch = useAppDispatch();
  const { user, logout } = useAuth();
  const favourites = useAppSelector((state) => state.favourites.items);

  console.log('Profile Screen - User data:', user);
  console.log('Profile Screen - Favourites count:', favourites.length);

  const teamFavourites = favourites.filter(f => f.type === 'team');
  const eventFavourites = favourites.filter(f => f.type === 'event');

  const fullName = [user?.firstName, user?.lastName]
    .filter(Boolean)
    .join(' ')
    .trim();
  const displayName = fullName || user?.username || 'Sportify Fan';
  const displayEmail = user?.email || 'Email not available';
  const displayUsername = user?.username || 'Not set';
  const displayRole = user?.id ? `Member #${user.id}` : 'Sportify Member';
  const displayGender = user?.gender
    ? user.gender.charAt(0).toUpperCase() + user.gender.slice(1)
    : undefined;
  const avatarUri = user?.image;

  console.log('Profile Display Values:', {
    displayName,
    displayEmail,
    displayUsername,
    displayRole,
    displayGender,
    avatarUri
  });

  const profileDetails = [
    { label: 'Username', value: displayUsername },
    { label: 'Email', value: displayEmail },
    user?.firstName ? { label: 'First name', value: user.firstName } : null,
    user?.lastName ? { label: 'Last name', value: user.lastName } : null,
    user?.id ? { label: 'User ID', value: String(user.id) } : null,
    displayGender ? { label: 'Gender', value: displayGender } : null,
  ].filter(Boolean) as { label: string; value: string }[];

  // Preferences state
  const [darkMode, setDarkMode] = useState(false);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(false);
  const [matchReminders, setMatchReminders] = useState(true);
  const [selectedLanguage, setSelectedLanguage] = useState('English');

  const languages = ['English', 'Spanish', 'French', 'German', 'Portuguese', 'Chinese'];

  const handleLanguageChange = () => {
    Alert.alert(
      'Select Language',
      'Choose your preferred language',
      [
        ...languages.map(lang => ({
          text: lang,
          onPress: () => {
            setSelectedLanguage(lang);
            Alert.alert('Success', `Language changed to ${lang}`);
          },
        })),
        { text: 'Cancel', style: 'cancel' as const }
      ]
    );
  };

  const handleLogout = () => {
    console.log('Logout button pressed');
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            console.log('Logout confirmed, calling logout function...');
            try {
              await logout();
              console.log('Logout completed successfully');
            } catch (error) {
              console.error('Logout error:', error);
              Alert.alert('Error', 'Failed to logout. Please try again.');
            }
          },
        },
      ]
    );
  };

  const handleClearFavourites = () => {
    Alert.alert(
      'Clear Favourites',
      'Are you sure you want to remove all favourites?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Clear',
          style: 'destructive',
          onPress: () => {
            dispatch(clearAllFavourites());
          },
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      {/* Profile Header */}
      <View style={styles.header}>
        <View style={styles.avatarContainer}>
          <View style={styles.avatar}>
            {avatarUri ? (
              <Image source={{ uri: avatarUri }} style={styles.avatarImage} />
            ) : (
              <Feather name="user" size={48} color="#fff" />
            )}
          </View>
        </View>
        <Text style={styles.name}>{displayName}</Text>
        <Text style={styles.email}>{displayEmail}</Text>
        <Text style={styles.role}>{displayRole}</Text>
      </View>

      {/* Profile Details */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Profile Details</Text>
        {profileDetails.length > 0 ? (
          <View style={styles.detailsCard}>
            {profileDetails.map((detail, index) => (
              <View
                key={`${detail.label}-${index}`}
                style={[styles.detailRow, index < profileDetails.length - 1 && styles.detailDivider]}
              >
                <Text style={styles.detailLabel}>{detail.label}</Text>
                <Text style={styles.detailValue}>{detail.value}</Text>
              </View>
            ))}
          </View>
        ) : (
          <Text style={styles.emptyDetails}>Profile information will appear here after your next login.</Text>
        )}
      </View>

      {/* Stats Section */}
      <View style={styles.statsContainer}>
        <View style={styles.statBox}>
          <Feather name="heart" size={24} color={Colors.light.primary} />
          <Text style={styles.statNumber}>{favourites.length}</Text>
          <Text style={styles.statLabel}>Total Favourites</Text>
        </View>
        <View style={styles.statBox}>
          <Feather name="shield" size={24} color={Colors.light.primary} />
          <Text style={styles.statNumber}>{teamFavourites.length}</Text>
          <Text style={styles.statLabel}>Teams</Text>
        </View>
        <View style={styles.statBox}>
          <Feather name="calendar" size={24} color={Colors.light.primary} />
          <Text style={styles.statNumber}>{eventFavourites.length}</Text>
          <Text style={styles.statLabel}>Matches</Text>
        </View>
      </View>

      {/* Menu Section */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Notifications</Text>
        
        <View style={styles.menuItem}>
          <View style={styles.menuIconContainer}>
            <Feather name="bell" size={20} color={Colors.light.primary} />
          </View>
          <Text style={styles.menuText}>Push Notifications</Text>
          <Switch
            value={pushNotifications}
            onValueChange={setPushNotifications}
            trackColor={{ false: '#d1d5db', true: Colors.light.primary + '50' }}
            thumbColor={pushNotifications ? Colors.light.primary : '#f3f4f6'}
          />
        </View>

        <View style={styles.menuItem}>
          <View style={styles.menuIconContainer}>
            <Feather name="mail" size={20} color={Colors.light.primary} />
          </View>
          <Text style={styles.menuText}>Email Notifications</Text>
          <Switch
            value={emailNotifications}
            onValueChange={setEmailNotifications}
            trackColor={{ false: '#d1d5db', true: Colors.light.primary + '50' }}
            thumbColor={emailNotifications ? Colors.light.primary : '#f3f4f6'}
          />
        </View>

        <View style={styles.menuItem}>
          <View style={styles.menuIconContainer}>
            <Feather name="calendar" size={20} color={Colors.light.primary} />
          </View>
          <Text style={styles.menuText}>Match Reminders</Text>
          <Switch
            value={matchReminders}
            onValueChange={setMatchReminders}
            trackColor={{ false: '#d1d5db', true: Colors.light.primary + '50' }}
            thumbColor={matchReminders ? Colors.light.primary : '#f3f4f6'}
          />
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Preferences</Text>
        
        <TouchableOpacity style={styles.menuItem} onPress={handleLanguageChange}>
          <View style={styles.menuIconContainer}>
            <Feather name="globe" size={20} color={Colors.light.primary} />
          </View>
          <Text style={styles.menuText}>Language</Text>
          <View style={styles.menuRight}>
            <Text style={styles.menuValue}>{selectedLanguage}</Text>
            <Feather name="chevron-right" size={20} color={Colors.light.textSecondary} />
          </View>
        </TouchableOpacity>

        <View style={styles.menuItem}>
          <View style={styles.menuIconContainer}>
            <Feather name="moon" size={20} color={Colors.light.primary} />
          </View>
          <Text style={styles.menuText}>Dark Mode</Text>
          <Switch
            value={darkMode}
            onValueChange={setDarkMode}
            trackColor={{ false: '#d1d5db', true: Colors.light.primary + '50' }}
            thumbColor={darkMode ? Colors.light.primary : '#f3f4f6'}
          />
        </View>

        <TouchableOpacity 
          style={styles.menuItem}
          onPress={handleClearFavourites}
        >
          <View style={styles.menuIconContainer}>
            <Feather name="trash-2" size={20} color="#ef4444" />
          </View>
          <Text style={[styles.menuText, { color: '#ef4444' }]}>Clear All Favourites</Text>
          <Feather name="chevron-right" size={20} color={Colors.light.textSecondary} />
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>About</Text>
        
        <TouchableOpacity style={styles.menuItem} onPress={() => Alert.alert('About Sportify', 'Sportify v1.0.0\n\nYour ultimate sports companion app for teams, matches, and more!\n\nBuilt with React Native & Expo')}>
          <View style={styles.menuIconContainer}>
            <Feather name="info" size={20} color={Colors.light.primary} />
          </View>
          <Text style={styles.menuText}>About Sportify</Text>
          <Feather name="chevron-right" size={20} color={Colors.light.textSecondary} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem} onPress={() => Alert.alert('Coming Soon', 'Help & Support feature will be available in a future update!')}>
          <View style={styles.menuIconContainer}>
            <Feather name="help-circle" size={20} color={Colors.light.primary} />
          </View>
          <Text style={styles.menuText}>Help & Support</Text>
          <Feather name="chevron-right" size={20} color={Colors.light.textSecondary} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.menuItem} onPress={() => Alert.alert('Coming Soon', 'Terms & Privacy feature will be available in a future update!')}>
          <View style={styles.menuIconContainer}>
            <Feather name="file-text" size={20} color={Colors.light.primary} />
          </View>
          <Text style={styles.menuText}>Terms & Privacy</Text>
          <Feather name="chevron-right" size={20} color={Colors.light.textSecondary} />
        </TouchableOpacity>
      </View>

      {/* Logout Button */}
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Feather name="log-out" size={20} color="#fff" />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

      {/* App Version */}
      <Text style={styles.version}>Version 1.0.0</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  header: {
    alignItems: 'center',
    paddingVertical: Spacing.xl,
    backgroundColor: Colors.light.primary,
    borderBottomLeftRadius: BorderRadius.lg,
    borderBottomRightRadius: BorderRadius.lg,
  },
  avatarContainer: {
    marginBottom: Spacing.md,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: Colors.light.primary,
    borderWidth: 4,
    borderColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  avatarImage: {
    width: '100%',
    height: '100%',
    borderRadius: 50,
  },
  name: {
    fontSize: FontSizes.xl,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  email: {
    fontSize: FontSizes.sm,
    color: '#fff',
    opacity: 0.9,
  },
  role: {
    fontSize: FontSizes.xs,
    color: '#fff',
    opacity: 0.8,
    marginTop: Spacing.xs,
  },
  statsContainer: {
    flexDirection: 'row',
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  statBox: {
    flex: 1,
    backgroundColor: Colors.light.card,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  statNumber: {
    fontSize: FontSizes.xl,
    fontWeight: 'bold',
    color: Colors.light.text,
    marginTop: Spacing.xs,
  },
  statLabel: {
    fontSize: FontSizes.xs,
    color: Colors.light.textSecondary,
    marginTop: 4,
    textAlign: 'center',
  },
  section: {
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    fontSize: FontSizes.md,
    fontWeight: '600',
    color: Colors.light.text,
    marginBottom: Spacing.sm,
    paddingHorizontal: Spacing.xs,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.light.card,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.xs,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  menuIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: Colors.light.primary + '15',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  menuText: {
    flex: 1,
    fontSize: FontSizes.md,
    color: Colors.light.text,
    fontWeight: '500',
  },
  menuRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
  },
  detailsCard: {
    backgroundColor: Colors.light.card,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.light.border,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
  },
  detailDivider: {
    borderBottomWidth: 1,
    borderBottomColor: Colors.light.border,
  },
  detailLabel: {
    fontSize: FontSizes.sm,
    color: Colors.light.textSecondary,
    fontWeight: '500',
  },
  detailValue: {
    fontSize: FontSizes.sm,
    color: Colors.light.text,
    fontWeight: '600',
  },
  emptyDetails: {
    fontSize: FontSizes.sm,
    color: Colors.light.textSecondary,
    backgroundColor: Colors.light.card,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.light.border,
    padding: Spacing.md,
  },
  menuValue: {
    fontSize: FontSizes.sm,
    color: Colors.light.textSecondary,
  },
  logoutButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.sm,
    backgroundColor: '#ef4444',
    marginHorizontal: Spacing.md,
    marginVertical: Spacing.lg,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  logoutText: {
    fontSize: FontSizes.md,
    fontWeight: '600',
    color: '#fff',
  },
  version: {
    textAlign: 'center',
    fontSize: FontSizes.xs,
    color: Colors.light.textSecondary,
    marginBottom: Spacing.xl,
  },
});
