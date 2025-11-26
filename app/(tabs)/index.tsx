import { EmptyState } from '@/components/EmptyState';
import { SportCard } from '@/components/SportCard';
import { Colors } from '@/constants/Colors';
import { BorderRadius, FontSizes, Spacing } from '@/constants/Spacing';
import { useAppDispatch, useAppSelector } from '@/hooks/useAppDispatch';
import {
  getEventsByDay
} from '@/lib/sportsApi';
import { getTeams } from '@/store/slices/sportsSlice';
import { Event } from '@/types/sport.types';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Dimensions,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View
} from 'react-native';

const { width } = Dimensions.get('window');

const POPULAR_LEAGUES = [
  { id: '4328', name: 'Premier League', icon: '⚽' },
  { id: '4335', name: 'La Liga', icon: '⚽' },
  { id: '4332', name: 'Serie A', icon: '⚽' },
  { id: '4331', name: 'Bundesliga', icon: '⚽' },
];

const POPULAR_SPORTS = [
  { name: 'Soccer', icon: '⚽', color: '#4CAF50' },
  { name: 'Basketball', icon: '🏀', color: '#FF9800' },
  { name: 'American Football', icon: '🏈', color: '#9C27B0' },
  { name: 'Baseball', icon: '⚾', color: '#2196F3' },
  { name: 'Ice Hockey', icon: '🏒', color: '#00BCD4' },
  { name: 'Tennis', icon: '🎾', color: '#CDDC39' },
];

export default function HomeScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { teams, loading } = useAppSelector((state) => state.sports);
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);
  const [todayEvents, setTodayEvents] = useState<Event[]>([]);
  const [loadingEvents, setLoadingEvents] = useState(false);
  const [selectedSport, setSelectedSport] = useState('Soccer');

  const loadTodayEvents = useCallback(async () => {
    setLoadingEvents(true);
    try {
      const today = new Date().toISOString().split('T')[0];
      const events = await getEventsByDay(today, selectedSport);
      setTodayEvents(events.slice(0, 5)); // Show only first 5 events
    } catch (error) {
      console.error('Error loading events:', error);
      setTodayEvents([]);
    } finally {
      setLoadingEvents(false);
    }
  }, [selectedSport]);

  useEffect(() => {
    dispatch(getTeams('Arsenal'));
    loadTodayEvents();
  }, [dispatch, loadTodayEvents]);

  const onRefresh = async () => {
    setRefreshing(true);
    await Promise.all([
      dispatch(getTeams(searchQuery || 'Arsenal')),
      loadTodayEvents(),
    ]);
    setRefreshing(false);
  };

  const handleSearch = () => {
    if (searchQuery.trim()) {
      dispatch(getTeams(searchQuery));
    }
  };

  const handleCardPress = (teamId: string) => {
    router.push(`/details/${teamId}`);
  };

  const handleLeaguePress = (leagueId: string, leagueName: string) => {
    router.push(`/leagues/${leagueId}`);
  };

  const handleSportPress = (sport: string) => {
    setSelectedSport(sport);
    setSearchQuery('');
    dispatch(getTeams(sport));
    // Reload today's events for the selected sport
    setTimeout(() => loadTodayEvents(), 100);
  };

  const handleEventPress = (eventId: string) => {
    router.push(`/events/${eventId}`);
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Welcome to Sportify! </Text>
          <Text style={styles.subGreeting}>Discover sports around the world</Text>
        </View>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Feather name="search" size={20} color={Colors.light.textSecondary} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search teams, players, leagues..."
            placeholderTextColor={Colors.light.textSecondary}
            value={searchQuery}
            onChangeText={setSearchQuery}
            onSubmitEditing={handleSearch}
            returnKeyType="search"
          />
          {searchQuery.length > 0 && (
            <TouchableOpacity onPress={() => setSearchQuery('')}>
              <Feather name="x" size={20} color={Colors.light.textSecondary} />
            </TouchableOpacity>
          )}
        </View>
        <TouchableOpacity style={styles.searchButton} onPress={handleSearch}>
          <Feather name="arrow-right" size={24} color="#fff" />
        </TouchableOpacity>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            colors={[Colors.light.primary]}
            tintColor={Colors.light.primary}
          />
        }
      >
        {/* Sports Categories */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Browse by Sport</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false}>
            {POPULAR_SPORTS.map((sport) => (
              <TouchableOpacity
                key={sport.name}
                style={[
                  styles.sportCard,
                  { backgroundColor: sport.color + '15' },
                  selectedSport === sport.name && { borderColor: sport.color, borderWidth: 2 },
                ]}
                onPress={() => handleSportPress(sport.name)}
              >
                <Text style={styles.sportIcon}>{sport.icon}</Text>
                <Text style={[styles.sportName, { color: sport.color }]}>{sport.name}</Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>

        {/* Today's Matches */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Today&apos;s Matches</Text>
            <TouchableOpacity onPress={() => router.push('/explore')}>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>
          {loadingEvents ? (
            <ActivityIndicator size="small" color={Colors.light.primary} />
          ) : todayEvents.length > 0 ? (
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {todayEvents.map((event) => (
                <TouchableOpacity
                  key={event.idEvent}
                  style={styles.eventCard}
                  onPress={() => handleEventPress(event.idEvent)}
                >
                  <Text style={styles.eventLeague}>{event.strLeague}</Text>
                  <View style={styles.eventMatch}>
                    <Text style={styles.eventTeam} numberOfLines={1}>{event.strHomeTeam}</Text>
                    <View style={styles.eventScore}>
                      <Text style={styles.scoreText}>
                        {event.intHomeScore ?? '-'} : {event.intAwayScore ?? '-'}
                      </Text>
                    </View>
                    <Text style={styles.eventTeam} numberOfLines={1}>{event.strAwayTeam}</Text>
                  </View>
                  <Text style={styles.eventTime}>{event.strTime || 'TBD'}</Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          ) : (
            <Text style={styles.noEvents}>No matches scheduled for today</Text>
          )}
        </View>

        {/* Popular Leagues */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Popular Leagues</Text>
          <View style={styles.leaguesGrid}>
            {POPULAR_LEAGUES.map((league) => (
              <TouchableOpacity
                key={league.id}
                style={styles.leagueCard}
                onPress={() => handleLeaguePress(league.id, league.name)}
              >
                <Text style={styles.leagueIcon}>{league.icon}</Text>
                <Text style={styles.leagueName} numberOfLines={2}>{league.name}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Featured Teams */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Featured Teams</Text>
            <TouchableOpacity onPress={() => router.push('/explore')}>
              <Text style={styles.seeAll}>See All</Text>
            </TouchableOpacity>
          </View>
          {loading && !refreshing ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={Colors.light.primary} />
              <Text style={styles.loadingText}>Loading teams...</Text>
            </View>
          ) : teams.length > 0 ? (
            teams.slice(0, 5).map((team) => (
              <SportCard key={team.idTeam} team={team} onPress={() => handleCardPress(team.idTeam)} />
            ))
          ) : (
            <EmptyState
              icon="search"
              title="No teams found"
              subtitle="Try searching for another team or league"
            />
          )}
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          <View style={styles.quickActions}>
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={() => router.push('/players')}
            >
              <Feather name="users" size={24} color={Colors.light.primary} />
              <Text style={styles.actionText}>Search Players</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={styles.actionButton}
              onPress={() => router.push('/favourites')}
            >
              <Feather name="heart" size={24} color={Colors.light.error} />
              <Text style={styles.actionText}>Favourites</Text>
            </TouchableOpacity>
          </View>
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
  header: {
    padding: Spacing.lg,
    paddingTop: Spacing.xl,
    paddingBottom: Spacing.lg,
    backgroundColor: Colors.light.primary,
  },
  greeting: {
    fontSize: FontSizes.xl,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 4,
  },
  subGreeting: {
    fontSize: FontSizes.md,
    color: '#fff',
    opacity: 0.9,
  },
  searchContainer: {
    flexDirection: 'row',
    padding: Spacing.md,
    gap: Spacing.sm,
    backgroundColor: Colors.light.background,
  },
  searchInputContainer: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.light.card,
    borderRadius: BorderRadius.md,
    paddingHorizontal: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.light.border,
    height: 50,
  },
  searchIcon: {
    marginRight: Spacing.sm,
  },
  searchInput: {
    flex: 1,
    padding: Spacing.sm,
    fontSize: FontSizes.md,
    color: Colors.light.text,
  },
  searchButton: {
    backgroundColor: Colors.light.primary,
    borderRadius: BorderRadius.md,
    width: 50,
    height: 50,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: Colors.light.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 3,
  },
  section: {
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    fontSize: FontSizes.lg,
    fontWeight: 'bold',
    color: Colors.light.text,
    marginBottom: Spacing.md,
  },
  seeAll: {
    fontSize: FontSizes.sm,
    color: Colors.light.primary,
    fontWeight: '600',
  },
  sportCard: {
    width: 100,
    height: 100,
    borderRadius: BorderRadius.md,
    padding: Spacing.sm,
    marginRight: Spacing.sm,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: 'transparent',
  },
  sportIcon: {
    fontSize: 32,
    marginBottom: Spacing.xs,
  },
  sportName: {
    fontSize: FontSizes.xs,
    fontWeight: '600',
    textAlign: 'center',
  },
  eventCard: {
    width: width * 0.65,
    backgroundColor: '#fff',
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginRight: Spacing.md,
    borderWidth: 1,
    borderColor: Colors.light.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  eventLeague: {
    fontSize: FontSizes.xs,
    color: Colors.light.primary,
    fontWeight: '600',
    marginBottom: Spacing.sm,
    textTransform: 'uppercase',
  },
  eventMatch: {
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  eventTeam: {
    fontSize: FontSizes.md,
    fontWeight: '700',
    textAlign: 'center',
    marginBottom: Spacing.xs,
    color: Colors.light.text,
  },
  eventScore: {
    backgroundColor: Colors.light.primary,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    borderRadius: BorderRadius.md,
    marginVertical: Spacing.sm,
    minWidth: 80,
  },
  scoreText: {
    fontSize: FontSizes.xl,
    fontWeight: 'bold',
    color: '#fff',
    textAlign: 'center',
  },
  eventTime: {
    fontSize: FontSizes.sm,
    color: Colors.light.textSecondary,
    textAlign: 'center',
    fontWeight: '500',
  },
  noEvents: {
    fontSize: FontSizes.sm,
    color: Colors.light.textSecondary,
    textAlign: 'center',
    paddingVertical: Spacing.xl,
    fontStyle: 'italic',
  },
  leaguesGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.md,
  },
  leagueCard: {
    width: (width - Spacing.md * 3) / 2,
    backgroundColor: '#fff',
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: Colors.light.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    minHeight: 100,
  },
  leagueIcon: {
    fontSize: 40,
    marginBottom: Spacing.md,
  },
  leagueName: {
    fontSize: FontSizes.md,
    fontWeight: '700',
    textAlign: 'center',
    color: Colors.light.text,
  },
  quickActions: {
    flexDirection: 'row',
    gap: Spacing.sm,
  },
  actionButton: {
    flex: 1,
    backgroundColor: Colors.light.card,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  actionText: {
    fontSize: FontSizes.sm,
    fontWeight: '600',
    color: Colors.light.text,
    marginTop: Spacing.xs,
  },
  loadingContainer: {
    paddingVertical: Spacing.xl,
    alignItems: 'center',
  },
  loadingText: {
    marginTop: Spacing.md,
    fontSize: FontSizes.md,
    color: Colors.light.textSecondary,
  },
}); 