import React from 'react';
import { View, FlatList, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { useAppSelector } from '@/hooks/useAppDispatch';
import { SportCard } from '@/components/SportCard';
import { EmptyState } from '@/components/EmptyState';
import { Colors } from '@/constants/Colors';
import { Spacing } from '@/constants/Spacing';

export default function FavouritesScreen() {
  const router = useRouter();
  const favourites = useAppSelector((state) => state.favourites.items);

  const handleCardPress = (teamId: string) => {
    router.push(`/details/${teamId}`);
  };

  return (
    <View style={styles.container}>
      <FlatList
        data={favourites}
        keyExtractor={(item) => item.idTeam}
        renderItem={({ item }) => (
          <SportCard team={item} onPress={() => handleCardPress(item.idTeam)} />
        )}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptyState
            icon="heart"
            title="No Favourites Yet"
            subtitle="Add teams to your favourites by tapping the heart icon"
          />
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  listContent: {
    padding: Spacing.md,
    flexGrow: 1,
  },
});