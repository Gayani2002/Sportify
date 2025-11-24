import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { useAppSelector, useAppDispatch } from '@/hooks/useAppDispatch';
import { toggleFavourite } from '@/store/slices/favouritesSlice';
import { Team } from '@/types/sport.types';
import { Colors } from '@/constants/Colors';
import { Spacing, FontSizes, BorderRadius } from '@/constants/Spacing';

interface SportCardProps {
  team: Team;
  onPress: () => void;
}

export const SportCard: React.FC<SportCardProps> = ({ team, onPress }) => {
  const dispatch = useAppDispatch();
  const favourites = useAppSelector((state) => state.favourites.items);
  const isFavourite = favourites.some((fav) => fav.idTeam === team.idTeam);

  const handleFavouriteToggle = (e: any) => {
    e.stopPropagation();
    dispatch(toggleFavourite(team));
  };

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.7}>
      <View style={styles.imageContainer}>
        {team.strTeamBadge ? (
          <Image source={{ uri: team.strTeamBadge }} style={styles.image} />
        ) : (
          <View style={styles.imagePlaceholder}>
            <Feather name="shield" size={40} color={Colors.light.textSecondary} />
          </View>
        )}
      </View>

      <View style={styles.content}>
        <Text style={styles.title} numberOfLines={1}>
          {team.strTeam}
        </Text>

        <View style={styles.infoRow}>
          <Feather name="map-pin" size={14} color={Colors.light.textSecondary} />
          <Text style={styles.infoText}>{team.strCountry || 'Unknown'}</Text>
        </View>

        <View style={styles.infoRow}>
          <Feather name="award" size={14} color={Colors.light.textSecondary} />
          <Text style={styles.infoText}>{team.strLeague || 'No League'}</Text>
        </View>

        <View style={styles.statusBadge}>
          <Text style={styles.statusText}>Active</Text>
        </View>
      </View>

      <TouchableOpacity style={styles.favouriteButton} onPress={handleFavouriteToggle}>
        <Feather
          name="heart"
          size={24}
          color={isFavourite ? Colors.light.error : Colors.light.textSecondary}
          fill={isFavourite ? Colors.light.error : 'transparent'}
        />
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: Colors.light.card,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 3,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  imageContainer: {
    width: 80,
    height: 80,
    backgroundColor: Colors.light.background,
    borderRadius: BorderRadius.md,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.md,
  },
  image: {
    width: 70,
    height: 70,
    resizeMode: 'contain',
  },
  imagePlaceholder: {
    width: 70,
    height: 70,
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    flex: 1,
    justifyContent: 'space-between',
  },
  title: {
    fontSize: FontSizes.lg,
    fontWeight: 'bold',
    color: Colors.light.text,
    marginBottom: Spacing.xs,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: Spacing.xs,
  },
  infoText: {
    fontSize: FontSizes.sm,
    color: Colors.light.textSecondary,
    marginLeft: Spacing.xs,
  },
  statusBadge: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.light.success + '20',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.md,
    marginTop: Spacing.xs,
  },
  statusText: {
    fontSize: FontSizes.xs,
    color: Colors.light.success,
    fontWeight: '600',
  },
  favouriteButton: {
    padding: Spacing.xs,
  },
});