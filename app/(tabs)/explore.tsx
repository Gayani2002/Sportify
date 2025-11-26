import { Colors } from '@/constants/Colors';
import { BorderRadius, FontSizes, Spacing } from '@/constants/Spacing';
import {
    getAllLeagues,
    getEventsByDay,
    searchPlayers,
    searchTeams,
} from '@/lib/sportsApi';
import { Event, League, Player, Team } from '@/types/sport.types';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import {
    ActivityIndicator,
    FlatList,
    Image,
    RefreshControl,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

type TabType = 'teams' | 'players' | 'leagues' | 'events';

export default function ExploreScreen() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabType>('teams');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  // Data states
  const [teams, setTeams] = useState<Team[]>([]);
  const [players, setPlayers] = useState<Player[]>([]);
  const [leagues, setLeagues] = useState<League[]>([]);
  const [events, setEvents] = useState<Event[]>([]);

  const loadInitialData = useCallback(async () => {
    setLoading(true);
    setSearchQuery(''); // Clear search when switching tabs
    try {
      switch (activeTab) {
        case 'teams':
          const teamsData = await searchTeams('Arsenal');
          setTeams(teamsData);
          break;
        case 'players':
          const playersData = await searchPlayers('Messi');
          setPlayers(playersData);
          break;
        case 'leagues':
          const leaguesData = await getAllLeagues();
          setLeagues(leaguesData.slice(0, 50)); // Limit to first 50
          break;
        case 'events':
          const today = new Date().toISOString().split('T')[0];
          const eventsData = await getEventsByDay(today);
          setEvents(eventsData);
          break;
      }
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  }, [activeTab]);

  useEffect(() => {
    loadInitialData();
  }, [loadInitialData]);

  const handleSearch = async () => {
    if (!searchQuery.trim()) return;
    
    setLoading(true);
    try {
      switch (activeTab) {
        case 'teams':
          const teamsData = await searchTeams(searchQuery);
          setTeams(teamsData);
          break;
        case 'players':
          const playersData = await searchPlayers(searchQuery);
          setPlayers(playersData);
          break;
        case 'leagues':
          // Filter leagues locally
          const allLeagues = await getAllLeagues();
          const filtered = allLeagues.filter(l => 
            l.strLeague.toLowerCase().includes(searchQuery.toLowerCase())
          );
          setLeagues(filtered.slice(0, 50));
          break;
        case 'events':
          // Search events would require date or other params
          break;
      }
    } catch (error) {
      console.error('Error searching:', error);
    } finally {
      setLoading(false);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadInitialData();
    setRefreshing(false);
  };

  const renderTeamItem = ({ item }: { item: Team }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => router.push(`/details/${item.idTeam}`)}
    >
      <Image
        source={{ uri: item.strTeamBadge || 'https://via.placeholder.com/60' }}
        style={styles.teamBadge}
      />
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle}>{item.strTeam}</Text>
        <Text style={styles.cardSubtitle}>{item.strLeague}</Text>
        <Text style={styles.cardDetail}>{item.strCountry}</Text>
      </View>
      <Feather name="chevron-right" size={24} color={Colors.light.textSecondary} />
    </TouchableOpacity>
  );

  const renderPlayerItem = ({ item }: { item: Player }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => router.push(`/players/${item.idPlayer}`)}
    >
      <Image
        source={{ uri: item.strThumb || item.strCutout || 'https://via.placeholder.com/60' }}
        style={styles.playerImage}
      />
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle}>{item.strPlayer}</Text>
        <Text style={styles.cardSubtitle}>{item.strTeam}</Text>
        <Text style={styles.cardDetail}>{item.strPosition} • {item.strNationality}</Text>
      </View>
      <Feather name="chevron-right" size={24} color={Colors.light.textSecondary} />
    </TouchableOpacity>
  );

  const renderLeagueItem = ({ item }: { item: League }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => router.push(`/leagues/${item.idLeague}`)}
    >
      {item.strBadge && (
        <Image source={{ uri: item.strBadge }} style={styles.leagueBadge} />
      )}
      <View style={styles.cardContent}>
        <Text style={styles.cardTitle}>{item.strLeague}</Text>
        <Text style={styles.cardSubtitle}>{item.strSport}</Text>
        {item.strCountry && <Text style={styles.cardDetail}>{item.strCountry}</Text>}
      </View>
      <Feather name="chevron-right" size={24} color={Colors.light.textSecondary} />
    </TouchableOpacity>
  );

  const renderEventItem = ({ item }: { item: Event }) => (
    <TouchableOpacity
      style={styles.eventCard}
      onPress={() => router.push(`/events/${item.idEvent}`)}
    >
      <Text style={styles.eventLeague}>{item.strLeague}</Text>
      <View style={styles.eventMatch}>
        <View style={styles.eventTeamRow}>
          <Text style={styles.eventTeam}>{item.strHomeTeam}</Text>
          <Text style={styles.eventScore}>{item.intHomeScore ?? '-'}</Text>
        </View>
        <Text style={styles.eventVs}>vs</Text>
        <View style={styles.eventTeamRow}>
          <Text style={styles.eventTeam}>{item.strAwayTeam}</Text>
          <Text style={styles.eventScore}>{item.intAwayScore ?? '-'}</Text>
        </View>
      </View>
      <Text style={styles.eventDate}>{item.dateEvent} • {item.strTime || 'TBD'}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Explore</Text>
      </View>

      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Feather name="search" size={20} color={Colors.light.textSecondary} style={styles.searchIcon} />
          <TextInput
            style={styles.searchInput}
            placeholder={`Search ${activeTab}...`}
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
          <Feather name="search" size={20} color="#fff" />
        </TouchableOpacity>
      </View>

      {/* Tabs */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabsContainer}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'teams' && styles.activeTab]}
          onPress={() => setActiveTab('teams')}
        >
          <Feather name="shield" size={18} color={activeTab === 'teams' ? Colors.light.primary : Colors.light.textSecondary} />
          <Text style={[styles.tabText, activeTab === 'teams' && styles.activeTabText]}>Teams</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'players' && styles.activeTab]}
          onPress={() => setActiveTab('players')}
        >
          <Feather name="users" size={18} color={activeTab === 'players' ? Colors.light.primary : Colors.light.textSecondary} />
          <Text style={[styles.tabText, activeTab === 'players' && styles.activeTabText]}>Players</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'leagues' && styles.activeTab]}
          onPress={() => setActiveTab('leagues')}
        >
          <Feather name="award" size={18} color={activeTab === 'leagues' ? Colors.light.primary : Colors.light.textSecondary} />
          <Text style={[styles.tabText, activeTab === 'leagues' && styles.activeTabText]}>Leagues</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'events' && styles.activeTab]}
          onPress={() => setActiveTab('events')}
        >
          <Feather name="calendar" size={18} color={activeTab === 'events' ? Colors.light.primary : Colors.light.textSecondary} />
          <Text style={[styles.tabText, activeTab === 'events' && styles.activeTabText]}>Matches</Text>
        </TouchableOpacity>
      </ScrollView>

      {/* Content */}
      {loading && !refreshing ? (
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color={Colors.light.primary} />
          <Text style={styles.loadingText}>Loading {activeTab}...</Text>
        </View>
      ) : (
        <>
          {activeTab === 'teams' && (
            <FlatList
              data={teams}
              renderItem={renderTeamItem}
              keyExtractor={(item) => item.idTeam}
              contentContainerStyle={styles.listContent}
              showsVerticalScrollIndicator={false}
              refreshControl={
                <RefreshControl
                  refreshing={refreshing}
                  onRefresh={onRefresh}
                  colors={[Colors.light.primary]}
                  tintColor={Colors.light.primary}
                />
              }
              ListEmptyComponent={
                <View style={styles.emptyContainer}>
                  <Feather name="inbox" size={64} color={Colors.light.textSecondary} />
                  <Text style={styles.emptyText}>No teams found</Text>
                  <Text style={styles.emptySubtext}>Try searching for something else</Text>
                </View>
              }
            />
          )}
          
          {activeTab === 'players' && (
            <FlatList
              data={players}
              renderItem={renderPlayerItem}
              keyExtractor={(item) => item.idPlayer}
              contentContainerStyle={styles.listContent}
              showsVerticalScrollIndicator={false}
              refreshControl={
                <RefreshControl
                  refreshing={refreshing}
                  onRefresh={onRefresh}
                  colors={[Colors.light.primary]}
                  tintColor={Colors.light.primary}
                />
              }
              ListEmptyComponent={
                <View style={styles.emptyContainer}>
                  <Feather name="inbox" size={64} color={Colors.light.textSecondary} />
                  <Text style={styles.emptyText}>No players found</Text>
                  <Text style={styles.emptySubtext}>Try searching for something else</Text>
                </View>
              }
            />
          )}
          
          {activeTab === 'leagues' && (
            <FlatList
              data={leagues}
              renderItem={renderLeagueItem}
              keyExtractor={(item) => item.idLeague}
              contentContainerStyle={styles.listContent}
              showsVerticalScrollIndicator={false}
              refreshControl={
                <RefreshControl
                  refreshing={refreshing}
                  onRefresh={onRefresh}
                  colors={[Colors.light.primary]}
                  tintColor={Colors.light.primary}
                />
              }
              ListEmptyComponent={
                <View style={styles.emptyContainer}>
                  <Feather name="inbox" size={64} color={Colors.light.textSecondary} />
                  <Text style={styles.emptyText}>No leagues found</Text>
                  <Text style={styles.emptySubtext}>Try searching for something else</Text>
                </View>
              }
            />
          )}
          
          {activeTab === 'events' && (
            <FlatList
              data={events}
              renderItem={renderEventItem}
              keyExtractor={(item) => item.idEvent}
              contentContainerStyle={styles.listContent}
              showsVerticalScrollIndicator={false}
              refreshControl={
                <RefreshControl
                  refreshing={refreshing}
                  onRefresh={onRefresh}
                  colors={[Colors.light.primary]}
                  tintColor={Colors.light.primary}
                />
              }
              ListEmptyComponent={
                <View style={styles.emptyContainer}>
                  <Feather name="inbox" size={64} color={Colors.light.textSecondary} />
                  <Text style={styles.emptyText}>No matches found</Text>
                  <Text style={styles.emptySubtext}>Try searching for something else</Text>
                </View>
              }
            />
          )}
        </>
      )}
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
  headerTitle: {
    fontSize: FontSizes.xxl,
    fontWeight: 'bold',
    color: '#fff',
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
  },
  tabsContainer: {
    paddingHorizontal: Spacing.md,
    marginBottom: Spacing.sm,
    flexGrow: 0,
    flexShrink: 0,
  },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Spacing.xs,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    marginRight: Spacing.sm,
    borderRadius: BorderRadius.xl,
    backgroundColor: Colors.light.card,
    borderWidth: 1,
    borderColor: Colors.light.border,
    height: 40,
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
    paddingTop: 0,
    flexGrow: 1,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: Colors.light.card,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.light.border,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  teamBadge: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: Spacing.md,
    backgroundColor: Colors.light.background,
  },
  playerImage: {
    width: 50,
    height: 50,
    borderRadius: 25,
    marginRight: Spacing.md,
    backgroundColor: Colors.light.background,
  },
  leagueBadge: {
    width: 50,
    height: 50,
    marginRight: Spacing.md,
    resizeMode: 'contain',
  },
  cardContent: {
    flex: 1,
    justifyContent: 'center',
  },
  cardTitle: {
    fontSize: FontSizes.md,
    fontWeight: 'bold',
    color: Colors.light.text,
    marginBottom: 2,
  },
  cardSubtitle: {
    fontSize: FontSizes.sm,
    color: Colors.light.primary,
    marginBottom: 2,
  },
  cardDetail: {
    fontSize: FontSizes.xs,
    color: Colors.light.textSecondary,
  },
  eventCard: {
    backgroundColor: Colors.light.card,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.light.border,
  },
  eventLeague: {
    fontSize: FontSizes.xs,
    color: Colors.light.textSecondary,
    marginBottom: Spacing.sm,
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
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: Spacing.md,
    fontSize: FontSizes.md,
    color: Colors.light.textSecondary,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: Spacing.xxl,
  },
  emptyText: {
    fontSize: FontSizes.lg,
    fontWeight: '600',
    color: Colors.light.text,
    marginTop: Spacing.md,
  },
  emptySubtext: {
    fontSize: FontSizes.sm,
    color: Colors.light.textSecondary,
    marginTop: Spacing.xs,
  },
});
