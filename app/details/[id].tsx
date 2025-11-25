import { Feather } from '@expo/vector-icons';
import { useLocalSearchParams } from 'expo-router';
import React, { useEffect } from 'react';
import { ActivityIndicator, Image, ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppDispatch';
import { toggleFavourite } from '../../store/slices/favouritesSlice';
import { getTeamDetails } from '../../store/slices/sportsSlice';

export default function DetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const { selectedTeam, loading } = useAppSelector((s) => s.sports);
  const favourites = useAppSelector((s) => s.favourites.items);

  useEffect(() => {
    if (id) dispatch(getTeamDetails(id));
  }, [id, dispatch]);

  if (loading) return (
    <View style={styles.center}><ActivityIndicator size="large" /></View>
  );

  if (!selectedTeam) return (
    <View style={styles.center}><Text>Team not found</Text></View>
  );

  const isFav = favourites.some((f: any) => f.idTeam === selectedTeam.idTeam);

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.header}>
        {selectedTeam.strTeamBadge ? <Image source={{ uri: selectedTeam.strTeamBadge }} style={styles.badge} /> : null}
        <Text style={styles.title}>{selectedTeam.strTeam}</Text>
        <TouchableOpacity onPress={() => dispatch(toggleFavourite(selectedTeam))} style={styles.favBtn}>
          <Feather name="heart" size={20} color={isFav ? 'red' : 'gray'} />
        </TouchableOpacity>
      </View>
      <View style={styles.body}>
        <Text style={styles.sectionTitle}>Stadium</Text>
        <Text>{selectedTeam.strStadium || 'N/A'}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 16 },
  center: { flex: 1, justifyContent: 'center', alignItems: 'center' },
  header: { alignItems: 'center', marginBottom: 16 },
  badge: { width: 100, height: 100, resizeMode: 'contain' },
  title: { fontSize: 20, fontWeight: '700', marginTop: 8 },
  favBtn: { position: 'absolute', right: 16, top: 16 },
  body: { marginTop: 8 },
  sectionTitle: { fontWeight: '700', marginBottom: 8 },
});