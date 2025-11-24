import React, { useEffect } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Linking,
  ActivityIndicator,
} from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { Feather } from '@expo/vector-icons';
import { useAppDispatch, useAppSelector } from '@/hooks/useAppDispatch';
import { getTeamDetails } from '@/store/slices/sportsSlice';
import { toggleFavourite } from '@/store/slices/favouritesSlice';
import { Colors } from '@/constants/Colors';
import { Spacing, FontSizes, BorderRadius } from '@/constants/Spacing';

interface InfoCardProps {
  icon: keyof typeof Feather.glyphMap;
  title: string;
  value: string | undefined;
}

function InfoCard({ icon, title, value }: InfoCardProps) {
  return (
    <View style={styles.infoCard}>
      <Feather name={icon} size={24} color={Colors.light.primary} />
      <Text style={styles.infoTitle}>{title}</Text>
      <Text style={styles.infoValue} numberOfLines={2}>
        {value || 'N/A'}
      </Text>
    </View>
  );
}

export default function DetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const { selectedTeam, loading } = useAppSelector((state) => state.sports);
  const favourites = useAppSelector((state) => state.favourites.items);

  const isFavourite = selectedTeam && favourites.some((fav) => fav.idTeam === selectedTeam.idTeam);

  useEffect(() => {
    if (id) {
      dispatch(getTeamDetails(id));
    }
  }, [id]);

  const handleFavouriteToggle = () => {
    if (selectedTeam) {
      dispatch(toggleFavourite(selectedTeam));
    }
  };

  const openWebsite = (url: string | undefined) => {
    if (url) {
      const formattedUrl = url.startsWith('http') ? url : `https://${url}`;
      Linking.openURL(formattedUrl);
    }
  };

  if (loading || !selectedTeam) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.light.primary} />
        <Text style={styles.loadingText}>Loading team details...</Text>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <View style={styles.header}>
        <View style={styles.imageContainer}>
          {selectedTeam.strTeamBadge ? (
            <Image source={{ uri: selectedTeam.strTeamBadge }} style={styles.teamImage} />
          ) : (
            <Feather name="shield" size={100} color={Colors.light.textSecondary} />
          )}
        </View>

        <TouchableOpacity style={styles.favouriteButton} onPress={handleFavouriteToggle}>
          <Feather
            name="heart"
            size={28}
            color={isFavourite ? Colors.light.error : '#fff'}
            fill={isFavourite ? Colors.light.error : 'transparent'}
          />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <Text style={styles.teamName}>{selectedTeam.strTeam}</Text>
        {selectedTeam.strAlternate && (
          <Text style={styles.alternativeName}>{selectedTeam.strAlternate}</Text>
        )}

        <View style={styles.infoGrid}>
          <InfoCard icon="award" title="League" value={selectedTeam.strLeague} />
          <InfoCard icon="map-pin" title="Country" value={selectedTeam.strCountry} />
          <InfoCard icon="calendar" title="Founded" value={selectedTeam.intFormedYear} />
          <InfoCard icon="home" title="Stadium" value={selectedTeam.strStadium} />
        </View>

        {selectedTeam.strDescriptionEN && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>About</Text>
            <Text style={styles.description}>{selectedTeam.strDescriptionEN}</Text>
          </View>
        )}

        {selectedTeam.strStadiumThumb && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Stadium</Text>
            <Image source={{ uri: selectedTeam.strStadiumThumb }} style={styles.stadiumImage} />
            <Text style={styles.stadiumInfo}>
              {selectedTeam.strStadium} • Capacity: {selectedTeam.intStadiumCapacity || 'N/A'}
            </Text>
            {selectedTeam.strStadiumLocation && (
              <Text style={styles.stadiumLocation}>{selectedTeam.strStadiumLocation}</Text>
            )}
          </View>
        )}

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Links</Text>
          {selectedTeam.strWebsite && (
            <TouchableOpacity
              style={styles.linkButton}
              onPress={() => openWebsite(selectedTeam.strWebsite)}
            >
              <Feather name="globe" size={20} color={Colors.light.primary} />
              <Text style={styles.linkText}>Official Website</Text>
              <Feather name="external-link" size={16} color={Colors.light.textSecondary} />
            </TouchableOpacity>
          )}

          {selectedTeam.strFacebook && (
            <TouchableOpacity
              style={styles.linkButton}
              onPress={() => openWebsite(`https://facebook.com/${selectedTeam.strFacebook}`)}
            >
              <Feather name="facebook" size={20} color={Colors.light.primary} />
              <Text style={styles.linkText}>Facebook</Text>
              <Feather name="external-link" size={16} color={Colors.light.textSecondary} />
            </TouchableOpacity>
          )}

          {selectedTeam.strTwitter && (
            <TouchableOpacity
              style={styles.linkButton}
              onPress={() => openWebsite(`https://twitter.com/${selectedTeam.strTwitter}`)}
            >
              <Feather name="twitter" size={20} color={Colors.light.primary} />
              <Text style={styles.linkText}>Twitter</Text>
              <Feather name="external-link" size={16} color={Colors.light.textSecondary} />
            </TouchableOpacity>
          )}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.light.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.light.background,
  },
  loadingText: {
    marginTop: Spacing.md,
    fontSize: FontSizes.md,
    color: Colors.light.textSecondary,
  },
  header: {
    backgroundColor: Colors.light.primary,
    alignItems: 'center',
    paddingVertical: Spacing.xl,
    position: 'relative',
  },
  imageContainer: {
    width: 150,
    height: 150,
    backgroundColor: '#fff',
    borderRadius: 75,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 5,
  },
  teamImage: {
    width: 130,
    height: 130,
    resizeMode: 'contain',
  },
  favouriteButton: {
    position: 'absolute',
    top: Spacing.md,
    right: Spacing.md,
    backgroundColor: 'rgba(0,0,0,0.3)',
    borderRadius: 25,
    padding: Spacing.sm,
  },
  content: {
    padding: Spacing.lg,
  },
  teamName: {
    fontSize: FontSizes.xxl,
    fontWeight: 'bold',
    color: Colors.light.text,
    textAlign: 'center',
  },
  alternativeName: {
    fontSize: FontSizes.md,
    color: Colors.light.textSecondary,
    textAlign: 'center',
    marginTop: Spacing.xs,
  },
  infoGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: Spacing.lg,
  },
  infoCard: {
    width: '48%',
    backgroundColor: Colors.light.card,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  infoTitle: {
    fontSize: FontSizes.sm,
    color: Colors.light.textSecondary,
    marginTop: Spacing.sm,
  },
  infoValue: {
    fontSize: FontSizes.md,
    fontWeight: '600',
    color: Colors.light.text,
    marginTop: Spacing.xs,
    textAlign: 'center',
  },
  section: {
    marginTop: Spacing.lg,
  },
  sectionTitle: {
    fontSize: FontSizes.lg,
    fontWeight: 'bold',
    color: Colors.light.text,
    marginBottom: Spacing.md,
  },
  description: {
    fontSize: FontSizes.md,
    color: Colors.light.text,
    lineHeight: 24,
  },
  stadiumImage: {
    width: '100%',
    height: 200,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.md,
  },
  stadiumInfo: {
    fontSize: FontSizes.md,
    fontWeight: '600',
    color: Colors.light.text,
  },
  stadiumLocation: {
    fontSize: FontSizes.sm,
    color: Colors.light.textSecondary,
    marginTop: Spacing.xs,
  },
  linkButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.light.card,
    padding: Spacing.md,
    borderRadius: BorderRadius.md,
    marginBottom: Spacing.sm,
    gap: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  linkText: {
    flex: 1,
    fontSize: FontSizes.md,
    color: Colors.light.text,
    fontWeight: '500',
  },
});