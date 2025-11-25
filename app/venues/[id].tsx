import { Colors } from '@/constants/Colors';
import { Spacing } from '@/constants/Spacing';
import { lookupVenue } from '@/lib/sportsApi';
import { Venue } from '@/types/sport.types';
import { Stack, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Image,
    Linking,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';

export default function VenueDetailScreen() {
  const { id } = useLocalSearchParams();
  const [venue, setVenue] = useState<Venue | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadVenue();
  }, [id]);

  const loadVenue = async () => {
    try {
      const venueData = await lookupVenue(id as string);
      setVenue(venueData);
    } catch (error) {
      console.error('Error loading venue:', error);
    } finally {
      setLoading(false);
    }
  };

  const openLink = (url?: string) => {
    if (url) Linking.openURL(url);
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color={Colors.light.tint} />
      </View>
    );
  }

  if (!venue) {
    return (
      <View style={styles.centered}>
        <Text>Venue not found</Text>
      </View>
    );
  }

  return (
    <>
      <Stack.Screen options={{ title: venue.strVenue }} />
      <ScrollView style={styles.container}>
        {/* Header */}
        {venue.strThumb && (
          <Image source={{ uri: venue.strThumb }} style={styles.venueImage} />
        )}

        <View style={styles.header}>
          {venue.strLogo && (
            <Image source={{ uri: venue.strLogo }} style={styles.logo} />
          )}
          <Text style={styles.venueName}>{venue.strVenue}</Text>
          {venue.strLocation && (
            <Text style={styles.location}>📍 {venue.strLocation}</Text>
          )}
          {venue.strCountry && (
            <Text style={styles.country}>{venue.strCountry}</Text>
          )}
        </View>

        {/* Details */}
        <View style={styles.content}>
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Venue Information</Text>
            <InfoRow label="Sport" value={venue.strSport} />
            <InfoRow label="Team" value={venue.strTeam} />
            <InfoRow label="Capacity" value={venue.intCapacity} />
            <InfoRow label="Opened" value={venue.intFormedYear} />
            <InfoRow label="Cost" value={venue.strCost} />
            <InfoRow label="Timezone" value={venue.strTimezone} />
          </View>

          {venue.strDescriptionEN && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Description</Text>
              <Text style={styles.description}>{venue.strDescriptionEN}</Text>
            </View>
          )}

          {/* Map Link */}
          {venue.strMap && (
            <TouchableOpacity
              style={styles.mapButton}
              onPress={() => openLink(venue.strMap)}
            >
              <Text style={styles.mapButtonText}>📍 View on Map</Text>
            </TouchableOpacity>
          )}

          {/* Social Media */}
          <View style={styles.socialContainer}>
            {venue.strWebsite && (
              <TouchableOpacity
                style={styles.socialButton}
                onPress={() => openLink(venue.strWebsite)}
              >
                <Text style={styles.socialText}>Website</Text>
              </TouchableOpacity>
            )}
            {venue.strFacebook && (
              <TouchableOpacity
                style={styles.socialButton}
                onPress={() => openLink(`https://facebook.com/${venue.strFacebook}`)}
              >
                <Text style={styles.socialText}>Facebook</Text>
              </TouchableOpacity>
            )}
            {venue.strTwitter && (
              <TouchableOpacity
                style={styles.socialButton}
                onPress={() => openLink(`https://twitter.com/${venue.strTwitter}`)}
              >
                <Text style={styles.socialText}>Twitter</Text>
              </TouchableOpacity>
            )}
          </View>

          {/* Gallery */}
          {(venue.strFanart1 || venue.strFanart2 || venue.strFanart3 || venue.strFanart4) && (
            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Gallery</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                {venue.strFanart1 && (
                  <Image source={{ uri: venue.strFanart1 }} style={styles.galleryImage} />
                )}
                {venue.strFanart2 && (
                  <Image source={{ uri: venue.strFanart2 }} style={styles.galleryImage} />
                )}
                {venue.strFanart3 && (
                  <Image source={{ uri: venue.strFanart3 }} style={styles.galleryImage} />
                )}
                {venue.strFanart4 && (
                  <Image source={{ uri: venue.strFanart4 }} style={styles.galleryImage} />
                )}
              </ScrollView>
            </View>
          )}
        </View>
      </ScrollView>
    </>
  );
}

const InfoRow = ({ label, value }: { label: string; value?: string }) => {
  if (!value) return null;
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}:</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  venueImage: {
    width: '100%',
    height: 250,
    backgroundColor: '#e0e0e0',
  },
  header: {
    alignItems: 'center',
    padding: Spacing.lg,
    backgroundColor: '#f9f9f9',
  },
  logo: {
    width: 80,
    height: 80,
    marginBottom: Spacing.md,
  },
  venueName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
    textAlign: 'center',
  },
  location: {
    fontSize: 16,
    color: '#666',
    marginBottom: 2,
  },
  country: {
    fontSize: 14,
    color: '#999',
  },
  content: {
    padding: Spacing.md,
  },
  section: {
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: Spacing.sm,
  },
  infoRow: {
    flexDirection: 'row',
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  infoLabel: {
    flex: 1,
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
  },
  infoValue: {
    flex: 2,
    fontSize: 14,
    color: '#333',
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    color: '#333',
  },
  mapButton: {
    backgroundColor: Colors.light.tint,
    padding: Spacing.md,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: Spacing.lg,
  },
  mapButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  socialContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginBottom: Spacing.lg,
  },
  socialButton: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: 8,
  },
  socialText: {
    color: '#333',
    fontWeight: '600',
  },
  galleryImage: {
    width: 200,
    height: 150,
    borderRadius: 8,
    marginRight: Spacing.sm,
    backgroundColor: '#e0e0e0',
  },
});
