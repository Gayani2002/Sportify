import { Colors } from '@/constants/Colors';
import { FontSizes, Spacing } from '@/constants/Spacing';
import { Feather } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppDispatch';
import { toggleFavouriteTeam } from '../../store/slices/favouritesSlice';
import { getTeamDetails } from '../../store/slices/sportsSlice';

export default function DetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { selectedTeam, loading } = useAppSelector((s) => s.sports);
  const favourites = useAppSelector((s) => s.favourites.items);

  useEffect(() => {
    if (id) dispatch(getTeamDetails(id));
  }, [id, dispatch]);

  if (loading) return (
    <View style={styles.loadingContainer}>
      <View style={styles.navbar}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Feather name="arrow-left" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.navTitle}>Team Details</Text>
        <View style={styles.placeholder} />
      </View>
      <View style={styles.center}>
        <ActivityIndicator size="large" color={Colors.light.primary} />
      </View>
    </View>
  );

  if (!selectedTeam) return (
    <View style={styles.loadingContainer}>
      <View style={styles.navbar}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Feather name="arrow-left" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.navTitle}>Team Details</Text>
        <View style={styles.placeholder} />
      </View>
      <View style={styles.center}>
        <Text>Team not found</Text>
      </View>
    </View>
  );

  const isFav = favourites.some((f) => f.type === 'team' && f.id === selectedTeam.idTeam);

  return (
    <View style={styles.container}>
      {/* Orange Navigation Bar */}
      <View style={styles.navbar}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Feather name="arrow-left" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.navTitle}>Team Details</Text>
        <TouchableOpacity 
          onPress={() => dispatch(toggleFavouriteTeam(selectedTeam))} 
          style={styles.navFavButton}
          activeOpacity={0.7}
        >
          <Feather name="heart" size={24} color="#fff" fill={isFav ? '#fff' : 'transparent'} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.header}>
          {selectedTeam.strTeamBadge ? <Image source={{ uri: selectedTeam.strTeamBadge }} style={styles.badge} /> : null}
          <Text style={styles.title}>{selectedTeam.strTeam}</Text>
        </View>
        <View style={styles.body}>
          <Text style={styles.sectionTitle}>Stadium</Text>
          <Text>{selectedTeam.strStadium || 'N/A'}</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  navbar: {
    backgroundColor: Colors.light.primary,
    paddingTop: 50,
    paddingBottom: 15,
    paddingHorizontal: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    padding: 8,
  },
  navTitle: {
    fontSize: FontSizes.lg,
    fontWeight: 'bold',
    color: '#fff',
    flex: 1,
    textAlign: 'center',
  },
  navFavButton: {
    padding: 8,
  },
  placeholder: {
    width: 40,
  },
  content: {
    flex: 1,
  },
  center: { 
    flex: 1, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  header: { 
    alignItems: 'center', 
    marginBottom: Spacing.lg,
    padding: Spacing.md,
  },
  badge: { 
    width: 120, 
    height: 120, 
    resizeMode: 'contain' 
  },
  title: { 
    fontSize: FontSizes.xl, 
    fontWeight: '700', 
    marginTop: Spacing.md,
    color: Colors.light.text,
  },
  favBtn: { 
    position: 'absolute', 
    right: Spacing.md, 
    top: Spacing.md,
    padding: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  body: { 
    marginTop: Spacing.md,
    padding: Spacing.md,
  },
  sectionTitle: { 
    fontWeight: '700', 
    marginBottom: Spacing.sm,
    fontSize: FontSizes.md,
    color: Colors.light.text,
  },
});