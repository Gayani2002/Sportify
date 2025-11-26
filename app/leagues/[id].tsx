import { Colors } from '@/constants/Colors';
import { FontSizes, Spacing } from '@/constants/Spacing';
import {
    getEventsBySeason,
    listSeasons,
    listTeamsByLeague,
    lookupLeague,
    lookupLeagueTable,
} from '@/lib/sportsApi';
import {
    Event,
    League,
    Season,
    StandingsEntry,
    Team,
} from '@/types/sport.types';
import { Feather } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';

import React, { useEffect, useState } from 'react';
import {
    ActivityIndicator,
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View
} from 'react-native';

export default function LeagueDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams();
  const [league, setLeague] = useState<League | null>(null);
  const [standings, setStandings] = useState<StandingsEntry[]>([]);
  const [seasons, setSeasons] = useState<Season[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'standings' | 'fixtures' | 'teams'>('standings');
  const [selectedSeason, setSelectedSeason] = useState<string>('');

  useEffect(() => {
    let mounted = true;

    async function loadLeague() {
      if (!id) return;
      setLoading(true);
      try {
        const [leagueData, seasonsData] = await Promise.all([
          lookupLeague(id as string),
          listSeasons(id as string),
        ]);

        let teamsData: Team[] = [];
        if (leagueData?.strLeague) {
          try {
            teamsData = await listTeamsByLeague(leagueData.strLeague);
          } catch (teamError) {
            console.error('Error loading teams:', teamError);
          }
        }

        if (!mounted) return;

        setLeague(leagueData);
        setSeasons(seasonsData);
        setTeams(teamsData);

        if (leagueData?.strCurrentSeason) {
          setSelectedSeason(leagueData.strCurrentSeason);
        } else if (seasonsData.length > 0) {
          setSelectedSeason(seasonsData[0].strSeason);
        }
      } catch (error) {
        console.error('Error loading league:', error);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    loadLeague();
    return () => {
      mounted = false;
    };
  }, [id]);

  useEffect(() => {
    let mounted = true;

    async function loadSeason() {
      if (!id || !selectedSeason) return;
      try {
        const [standingsData, eventsData] = await Promise.all([
          lookupLeagueTable(id as string, selectedSeason),
          getEventsBySeason(id as string, selectedSeason),
        ]);

        if (!mounted) return;

        setStandings(standingsData);
        setEvents(eventsData);
      } catch (error) {
        console.error('Error loading season data:', error);
      }
    }

    loadSeason();
    return () => {
      mounted = false;
    };
  }, [id, selectedSeason]);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <View style={styles.navbar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Feather name="arrow-left" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.navTitle}>League Details</Text>
          <View style={styles.placeholder} />
        </View>
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={Colors.light.tint} />
        </View>
      </View>
    );
  }

  if (!league) {
    return (
      <View style={styles.loadingContainer}>
        <View style={styles.navbar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Feather name="arrow-left" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.navTitle}>League Details</Text>
          <View style={styles.placeholder} />
        </View>
        <View style={styles.centered}>
          <Text style={styles.emptyText}>League not found</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.root}>
      <View style={styles.navbar}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Feather name="arrow-left" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.navTitle} numberOfLines={1}>
          {league.strLeague || 'League Details'}
        </Text>
        <View style={styles.placeholder} />
      </View>
      <ScrollView style={styles.scroll}>
        {/* Header */}
        <View style={styles.header}>
          {league.strBadge && (
            <Image source={{ uri: league.strBadge }} style={styles.badge} />
          )}
          <Text style={styles.leagueName}>{league.strLeague}</Text>
          <Text style={styles.sport}>{league.strSport}</Text>
          <Text style={styles.country}>{league.strCountry}</Text>
        </View>

        {/* Season Selector */}
        {seasons.length > 0 && (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.seasonSelector}
            contentContainerStyle={styles.seasonContent}
          >
            {seasons.map((season) => (
              <TouchableOpacity
                key={season.strSeason}
                style={[
                  styles.seasonButton,
                  selectedSeason === season.strSeason && styles.selectedSeason,
                ]}
                onPress={() => setSelectedSeason(season.strSeason)}
              >
                <Text
                  style={[
                    styles.seasonText,
                    selectedSeason === season.strSeason && styles.selectedSeasonText,
                  ]}
                >
                  {season.strSeason}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>
        )}

        {/* Tabs */}
        <View style={styles.tabs}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'standings' && styles.activeTab]}
            onPress={() => setActiveTab('standings')}
          >
            <Text style={[styles.tabText, activeTab === 'standings' && styles.activeTabText]}>
              Standings
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'fixtures' && styles.activeTab]}
            onPress={() => setActiveTab('fixtures')}
          >
            <Text style={[styles.tabText, activeTab === 'fixtures' && styles.activeTabText]}>
              Fixtures
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'teams' && styles.activeTab]}
            onPress={() => setActiveTab('teams')}
          >
            <Text style={[styles.tabText, activeTab === 'teams' && styles.activeTabText]}>
              Teams
            </Text>
          </TouchableOpacity>
        </View>

        {/* Content */}
        <View style={styles.content}>
          {activeTab === 'standings' && (
            <View>
              {standings.length > 0 ? (
                <>
                  <View style={styles.standingsHeader}>
                    <Text style={[styles.standingsHeaderText, { width: 40 }]}>#</Text>
                    <Text style={[styles.standingsHeaderText, { flex: 1 }]}>Team</Text>
                    <Text style={[styles.standingsHeaderText, { width: 40 }]}>P</Text>
                    <Text style={[styles.standingsHeaderText, { width: 40 }]}>W</Text>
                    <Text style={[styles.standingsHeaderText, { width: 40 }]}>D</Text>
                    <Text style={[styles.standingsHeaderText, { width: 40 }]}>L</Text>
                    <Text style={[styles.standingsHeaderText, { width: 50 }]}>Pts</Text>
                  </View>
                  {standings.map((entry) => (
                    <TouchableOpacity
                      key={entry.idTeam}
                      style={styles.standingsRow}
                      onPress={() => router.push(`/details/${entry.idTeam}`)}
                    >
                      <Text style={[styles.standingsText, { width: 40, fontWeight: 'bold' }]}>
                        {entry.intRank}
                      </Text>
                      <View style={{ flex: 1, flexDirection: 'row', alignItems: 'center' }}>
                        {entry.strTeamBadge && (
                          <Image source={{ uri: entry.strTeamBadge }} style={styles.teamBadge} />
                        )}
                        <Text style={styles.teamName}>{entry.strTeam}</Text>
                      </View>
                      <Text style={[styles.standingsText, { width: 40 }]}>{entry.intPlayed}</Text>
                      <Text style={[styles.standingsText, { width: 40 }]}>{entry.intWin}</Text>
                      <Text style={[styles.standingsText, { width: 40 }]}>{entry.intDraw}</Text>
                      <Text style={[styles.standingsText, { width: 40 }]}>{entry.intLoss}</Text>
                      <Text style={[styles.standingsText, { width: 50, fontWeight: 'bold' }]}>
                        {entry.intPoints}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </>
              ) : (
                <Text style={styles.emptyText}>No standings available for this season</Text>
              )}
            </View>
          )}

          {activeTab === 'fixtures' && (
            <View>
              {events.length > 0 ? (
                events.map((event) => (
                  <TouchableOpacity
                    key={event.idEvent}
                    style={styles.fixtureCard}
                    onPress={() => router.push(`/events/${event.idEvent}`)}
                  >
                    <Text style={styles.fixtureDate}>{event.dateEvent}</Text>
                    <View style={styles.fixtureMatch}>
                      <Text style={styles.fixtureTeam}>{event.strHomeTeam}</Text>
                      <Text style={styles.fixtureScore}>
                        {event.intHomeScore ?? '-'} : {event.intAwayScore ?? '-'}
                      </Text>
                      <Text style={styles.fixtureTeam}>{event.strAwayTeam}</Text>
                    </View>
                    {event.strStatus && (
                      <Text style={styles.fixtureStatus}>{event.strStatus}</Text>
                    )}
                  </TouchableOpacity>
                ))
              ) : (
                <Text style={styles.emptyText}>No fixtures available for this season</Text>
              )}
            </View>
          )}

          {activeTab === 'teams' && (
            <View>
              {teams.length > 0 ? (
                teams.map((team) => (
                  <TouchableOpacity
                    key={team.idTeam}
                    style={styles.teamCard}
                    onPress={() => router.push(`/details/${team.idTeam}`)}
                  >
                    {team.strTeamBadge && (
                      <Image source={{ uri: team.strTeamBadge }} style={styles.teamLogo} />
                    )}
                    <View style={styles.teamInfo}>
                      <Text style={styles.teamCardName}>{team.strTeam}</Text>
                      {team.strStadium && (
                        <Text style={styles.stadium}>🏟️ {team.strStadium}</Text>
                      )}
                    </View>
                  </TouchableOpacity>
                ))
              ) : (
                <Text style={styles.emptyText}>No teams available</Text>
              )}
            </View>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: '#fff',
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#fff',
  },
  navbar: {
    backgroundColor: Colors.light.tint,
    paddingTop: 50,
    paddingBottom: 16,
    paddingHorizontal: Spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    padding: 8,
  },
  navTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: FontSizes.lg,
    fontWeight: '700',
    color: '#fff',
    marginHorizontal: Spacing.sm,
  },
  placeholder: {
    width: 32,
  },
  scroll: {
    flex: 1,
    backgroundColor: '#fff',
  },
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    alignItems: 'center',
    padding: Spacing.lg,
    backgroundColor: '#f9f9f9',
  },
  badge: {
    width: 100,
    height: 100,
    marginBottom: Spacing.md,
  },
  leagueName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  sport: {
    fontSize: 16,
    color: Colors.light.tint,
    marginBottom: 2,
  },
  country: {
    fontSize: 14,
    color: '#666',
  },
  seasonSelector: {
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  seasonContent: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  seasonButton: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    marginRight: Spacing.sm,
    borderRadius: 20,
    backgroundColor: '#f0f0f0',
  },
  selectedSeason: {
    backgroundColor: Colors.light.tint,
  },
  seasonText: {
    fontSize: 14,
    color: '#666',
  },
  selectedSeasonText: {
    color: '#fff',
    fontWeight: '600',
  },
  tabs: {
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  tab: {
    flex: 1,
    paddingVertical: Spacing.md,
    alignItems: 'center',
  },
  activeTab: {
    borderBottomWidth: 2,
    borderBottomColor: Colors.light.tint,
  },
  tabText: {
    fontSize: 14,
    color: '#666',
  },
  activeTabText: {
    color: Colors.light.tint,
    fontWeight: '600',
  },
  content: {
    padding: Spacing.md,
  },
  standingsHeader: {
    flexDirection: 'row',
    paddingVertical: Spacing.sm,
    borderBottomWidth: 2,
    borderBottomColor: '#ddd',
    marginBottom: Spacing.sm,
  },
  standingsHeaderText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#666',
    textAlign: 'center',
  },
  standingsRow: {
    flexDirection: 'row',
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
    alignItems: 'center',
  },
  standingsText: {
    fontSize: 12,
    textAlign: 'center',
  },
  teamBadge: {
    width: 20,
    height: 20,
    marginRight: 8,
  },
  teamName: {
    fontSize: 14,
    flex: 1,
  },
  fixtureCard: {
    backgroundColor: '#f9f9f9',
    padding: Spacing.md,
    borderRadius: 8,
    marginBottom: Spacing.sm,
  },
  fixtureDate: {
    fontSize: 12,
    color: '#666',
    marginBottom: 8,
  },
  fixtureMatch: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  fixtureTeam: {
    flex: 1,
    fontSize: 14,
  },
  fixtureScore: {
    fontSize: 18,
    fontWeight: 'bold',
    marginHorizontal: Spacing.md,
  },
  fixtureStatus: {
    fontSize: 12,
    color: Colors.light.tint,
    marginTop: 4,
    textAlign: 'center',
  },
  teamCard: {
    flexDirection: 'row',
    backgroundColor: '#f9f9f9',
    padding: Spacing.md,
    borderRadius: 8,
    marginBottom: Spacing.sm,
    alignItems: 'center',
  },
  teamLogo: {
    width: 50,
    height: 50,
    marginRight: Spacing.md,
  },
  teamInfo: {
    flex: 1,
  },
  teamCardName: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  stadium: {
    fontSize: 12,
    color: '#666',
  },
  emptyText: {
    textAlign: 'center',
    color: '#999',
    marginTop: Spacing.lg,
  },
});
