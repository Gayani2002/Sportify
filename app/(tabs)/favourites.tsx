import { EmptyState } from '@/components/EmptyState';
import { SportCard } from '@/components/SportCard';
import { Colors } from '@/constants/Colors';
import { BorderRadius, FontSizes, Spacing } from '@/constants/Spacing';
import { useAppSelector } from '@/hooks/useAppDispatch';
import { Event, Team } from '@/types/sport.types';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import { FlatList, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

type TabType = 'all' | 'teams' | 'events';

export default function FavouritesScreen() {
  const router = useRouter();
  const favourites = useAppSelector((state) => state.favourites.items);
  const [activeTab, setActiveTab] = useState<TabType>('all');

  const filteredFavourites = favourites.filter(item => {
    if (activeTab === 'all') return true;
    if (activeTab === 'teams') return item.type === 'team';
    if (activeTab === 'events') return item.type === 'event';
    return true;
  });

  const handleCardPress = (item: typeof favourites[0]) => {
    if (item.type === 'team') {
      router.push(`/details/${item.id}`);
    } else {
      router.push(`/events/${item.id}`);
    }
  };

  const renderItem = ({ item }: { item: typeof favourites[0] }) => {
    if (!item || !item.data) {
      return null; // Skip invalid items
    }

    if (item.type === 'team') {
      const team = item.data as Team;
      return <SportCard team={team} onPress={() => handleCardPress(item)} />;
    } else if (item.type === 'event') {
      const event = item.data as Event;
      return (
        <TouchableOpacity style={styles.eventCard} onPress={() => handleCardPress(item)}>
          <View style={styles.eventHeader}>
            <Text style={styles.eventLeague}>{event.strLeague || 'Unknown League'}</Text>
            <Feather name="heart" size={16} color="#ef4444" fill="#ef4444" />
          </View>
          <View style={styles.eventMatch}>
            <View style={styles.eventTeamRow}>
              <Text style={styles.eventTeam}>{event.strHomeTeam || 'Home Team'}</Text>
              <Text style={styles.eventScore}>{event.intHomeScore ?? '-'}</Text>
            </View>
            <Text style={styles.eventVs}>vs</Text>
            <View style={styles.eventTeamRow}>
              <Text style={styles.eventTeam}>{event.strAwayTeam || 'Away Team'}</Text>
              <Text style={styles.eventScore}>{event.intAwayScore ?? '-'}</Text>
            </View>
          </View>
          <Text style={styles.eventDate}>{event.dateEvent || 'TBD'} • {event.strTime || 'TBD'}</Text>
        </TouchableOpacity>
      );
    }
    return null;
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Favourites</Text>
        <Text style={styles.headerSubtitle}>{favourites.length} items</Text>
      </View>

      {/* Tabs */}
      <View style={styles.tabsContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'all' && styles.activeTab]}
          onPress={() => setActiveTab('all')}
        >
          <Feather name="grid" size={16} color={activeTab === 'all' ? Colors.light.primary : Colors.light.textSecondary} />
          <Text style={[styles.tabText, activeTab === 'all' && styles.activeTabText]}>All</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'teams' && styles.activeTab]}
          onPress={() => setActiveTab('teams')}
        >
          <Feather name="shield" size={16} color={activeTab === 'teams' ? Colors.light.primary : Colors.light.textSecondary} />
          <Text style={[styles.tabText, activeTab === 'teams' && styles.activeTabText]}>Teams</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'events' && styles.activeTab]}
          onPress={() => setActiveTab('events')}
        >
          <Feather name="calendar" size={16} color={activeTab === 'events' ? Colors.light.primary : Colors.light.textSecondary} />
          <Text style={[styles.tabText, activeTab === 'events' && styles.activeTabText]}>Matches</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={filteredFavourites}
        keyExtractor={(item) => `${item.type}-${item.id}`}
        renderItem={renderItem}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          <EmptyState
            icon="heart"
            title="No Favourites Yet"
            subtitle="Add teams and matches to your favourites by tapping the heart icon"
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
  header: {
    padding: Spacing.lg,
    paddingTop: Spacing.xl,
    backgroundColor: Colors.light.primary,
  },
  headerTitle: {
    fontSize: FontSizes.xxl,
    fontWeight: 'bold',
    color: '#fff',
  },
  headerSubtitle: {
    fontSize: FontSizes.sm,
    color: '#fff',
    opacity: 0.9,
    marginTop: 4,
  },
  tabsContainer: {
    flexDirection: 'row',
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  tab: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: Spacing.xs,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.light.card,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  activeTab: {
    backgroundColor: Colors.light.primary + '15',
    borderColor: Colors.light.primary,
  },
  tabText: {
    fontSize: FontSizes.sm,
    color: Colors.light.textSecondary,
    fontWeight: '500',
  },
  activeTabText: {
    color: Colors.light.primary,
    fontWeight: '600',
  },
  listContent: {
    padding: Spacing.md,
    flexGrow: 1,
  },
  eventCard: {
    backgroundColor: Colors.light.card,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  eventHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  eventLeague: {
    fontSize: FontSizes.xs,
    color: Colors.light.textSecondary,
  },
  eventMatch: {
    marginBottom: Spacing.sm,
  },
  eventTeamRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  eventTeam: {
    fontSize: FontSizes.md,
    fontWeight: '600',
    flex: 1,
  },
  eventScore: {
    fontSize: FontSizes.lg,
    fontWeight: 'bold',
    color: Colors.light.primary,
    marginLeft: Spacing.sm,
  },
  eventVs: {
    fontSize: FontSizes.xs,
    color: Colors.light.textSecondary,
    textAlign: 'center',
    marginVertical: 4,
  },
  eventDate: {
    fontSize: FontSizes.xs,
    color: Colors.light.textSecondary,
  },
});