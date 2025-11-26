import { Colors } from '@/constants/Colors';
import { FontSizes, Spacing } from '@/constants/Spacing';
import {
  Event,
  EventLineup,
  EventStatistic,
  EventTimeline,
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
  View,
} from 'react-native';
import { useAppDispatch, useAppSelector } from '../../hooks/useAppDispatch';
import {
  lookupEvent,
  lookupEventLineup,
  lookupEventStats,
  lookupEventTimeline,
} from '../../lib/sportsApi';
import { toggleFavouriteEvent } from '../../store/slices/favouritesSlice';

export default function EventDetails() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const favourites = useAppSelector((s) => s.favourites.items);
  const [loading, setLoading] = useState(true);
  const [event, setEvent] = useState<Event | null>(null);
  const [lineup, setLineup] = useState<EventLineup[]>([]);
  const [timeline, setTimeline] = useState<EventTimeline[]>([]);
  const [stats, setStats] = useState<EventStatistic[]>([]);
  const [activeTab, setActiveTab] = useState<'overview' | 'lineup' | 'timeline' | 'stats'>('overview');

  useEffect(() => {
    let mounted = true;
    async function load() {
      setLoading(true);
      try {
        const [eventData, lineupData, timelineData, statsData] = await Promise.all([
          lookupEvent(id as string),
          lookupEventLineup(id as string),
          lookupEventTimeline(id as string),
          lookupEventStats(id as string),
        ]);
        
        if (!mounted) return;
        setEvent(eventData);
        setLineup(lineupData);
        setTimeline(timelineData);
        setStats(statsData);
      } catch (err) {
        console.warn('Failed to load event details', err);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    if (id) load();
    return () => { mounted = false; };
  }, [id]);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <View style={styles.navbar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Feather name="arrow-left" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.navTitle}>Event Details</Text>
          <View style={styles.placeholder} />
        </View>
        <View style={styles.center}>
          <ActivityIndicator size="large" color={Colors.light.tint} />
        </View>
      </View>
    );
  }

  if (!event) {
    return (
      <View style={styles.loadingContainer}>
        <View style={styles.navbar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Feather name="arrow-left" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.navTitle}>Event Details</Text>
          <View style={styles.placeholder} />
        </View>
        <View style={styles.center}>
          <Text style={styles.emptyText}>Event not found</Text>
        </View>
      </View>
    );
  }

  const isFav = favourites.some((f) => f.type === 'event' && f.id === event.idEvent);

  return (
    <View style={styles.root}>
      <View style={styles.navbar}>
        <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
          <Feather name="arrow-left" size={24} color="#fff" />
        </TouchableOpacity>
        <Text style={styles.navTitle} numberOfLines={1}>
          {event.strEvent || 'Event Details'}
        </Text>
        {event ? (
          <TouchableOpacity
            onPress={() => dispatch(toggleFavouriteEvent(event))}
            style={styles.navFavButton}
            activeOpacity={0.7}
          >
            <Feather name="heart" size={24} color={isFav ? '#fff' : 'rgba(255,255,255,0.7)'} />
          </TouchableOpacity>
        ) : (
          <View style={styles.placeholder} />
        )}
      </View>
      
      <ScrollView style={styles.scroll}>
      {/* Header with scores */}
      <View style={styles.header}>
        {event.strThumb && (
          <Image source={{ uri: event.strThumb }} style={styles.eventImage} />
        )}
        
        <View style={styles.matchInfo}>
          <Text style={styles.league}>{event.strLeague}</Text>
          <Text style={styles.date}>{event.dateEvent} • {event.strTime}</Text>
          {event.strVenue && <Text style={styles.venue}>📍 {event.strVenue}</Text>}
        </View>

        <View style={styles.scoreContainer}>
          <View style={styles.teamContainer}>
            <Text style={styles.teamName}>{event.strHomeTeam}</Text>
            <Text style={styles.scoreText}>{event.intHomeScore ?? '-'}</Text>
          </View>
          <Text style={styles.vs}>VS</Text>
          <View style={styles.teamContainer}>
            <Text style={styles.teamName}>{event.strAwayTeam}</Text>
            <Text style={styles.scoreText}>{event.intAwayScore ?? '-'}</Text>
          </View>
        </View>

        {event.strStatus && (
          <Text style={styles.status}>{event.strStatus}</Text>
        )}
      </View>

      {/* Tabs */}
      <View style={styles.tabs}>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'overview' && styles.activeTab]}
          onPress={() => setActiveTab('overview')}
        >
          <Text style={[styles.tabText, activeTab === 'overview' && styles.activeTabText]}>
            Overview
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'lineup' && styles.activeTab]}
          onPress={() => setActiveTab('lineup')}
        >
          <Text style={[styles.tabText, activeTab === 'lineup' && styles.activeTabText]}>
            Lineup
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'timeline' && styles.activeTab]}
          onPress={() => setActiveTab('timeline')}
        >
          <Text style={[styles.tabText, activeTab === 'timeline' && styles.activeTabText]}>
            Timeline
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.tab, activeTab === 'stats' && styles.activeTab]}
          onPress={() => setActiveTab('stats')}
        >
          <Text style={[styles.tabText, activeTab === 'stats' && styles.activeTabText]}>
            Stats
          </Text>
        </TouchableOpacity>
      </View>

      {/* Content */}
      <View style={styles.content}>
        {activeTab === 'overview' && (
          <View>
            {event.strDescriptionEN && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Match Description</Text>
                <Text style={styles.description}>{event.strDescriptionEN}</Text>
              </View>
            )}

            <View style={styles.section}>
              <Text style={styles.sectionTitle}>Match Details</Text>
              <DetailRow label="Season" value={event.strSeason} />
              <DetailRow label="Round" value={event.intRound} />
              <DetailRow label="Spectators" value={event.intSpectators} />
              <DetailRow label="Venue" value={event.strVenue} />
              <DetailRow label="City" value={event.strCity} />
              <DetailRow label="Country" value={event.strCountry} />
            </View>

            {(event.strHomeGoalDetails || event.strAwayGoalDetails) && (
              <View style={styles.section}>
                <Text style={styles.sectionTitle}>Goal Details</Text>
                {event.strHomeGoalDetails && (
                  <>
                    <Text style={styles.subTitle}>{event.strHomeTeam}</Text>
                    <Text style={styles.goalDetails}>{event.strHomeGoalDetails}</Text>
                  </>
                )}
                {event.strAwayGoalDetails && (
                  <>
                    <Text style={styles.subTitle}>{event.strAwayTeam}</Text>
                    <Text style={styles.goalDetails}>{event.strAwayGoalDetails}</Text>
                  </>
                )}
              </View>
            )}
          </View>
        )}

        {activeTab === 'lineup' && (
          <View>
            {lineup.length > 0 ? (
              <>
                {/* Home Team */}
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>{event.strHomeTeam}</Text>
                  {lineup
                    .filter(p => p.strTeam === event.strHomeTeam)
                    .map((player, index) => (
                      <View key={index} style={styles.playerRow}>
                        <Text style={styles.playerNumber}>{player.intSquadNumber}</Text>
                        <Text style={styles.playerName}>{player.strPlayer}</Text>
                        <Text style={styles.playerPosition}>{player.strPosition}</Text>
                      </View>
                    ))}
                </View>

                {/* Away Team */}
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>{event.strAwayTeam}</Text>
                  {lineup
                    .filter(p => p.strTeam === event.strAwayTeam)
                    .map((player, index) => (
                      <View key={index} style={styles.playerRow}>
                        <Text style={styles.playerNumber}>{player.intSquadNumber}</Text>
                        <Text style={styles.playerName}>{player.strPlayer}</Text>
                        <Text style={styles.playerPosition}>{player.strPosition}</Text>
                      </View>
                    ))}
                </View>
              </>
            ) : (
              <Text style={styles.emptyText}>No lineup data available</Text>
            )}
          </View>
        )}

        {activeTab === 'timeline' && (
          <View>
            {timeline.length > 0 ? (
              timeline.map((item, index) => (
                <View key={index} style={styles.timelineItem}>
                  <Text style={styles.timelineTime}>{`${item.intTime}\u2032`}</Text>
                  <View style={styles.timelineContent}>
                    <Text style={styles.timelineTitle}>{item.strTimeline}</Text>
                    <Text style={styles.timelinePlayer}>{item.strPlayer}</Text>
                    {item.strTimelineDetail && (
                      <Text style={styles.timelineDetail}>{item.strTimelineDetail}</Text>
                    )}
                  </View>
                </View>
              ))
            ) : (
              <Text style={styles.emptyText}>No timeline data available</Text>
            )}
          </View>
        )}

        {activeTab === 'stats' && (
          <View>
            {stats.length > 0 ? (
              stats.map((stat, index) => (
                <View key={index} style={styles.statRow}>
                  <Text style={styles.statHome}>{stat.intHome || 0}</Text>
                  <Text style={styles.statName}>{stat.strStat}</Text>
                  <Text style={styles.statAway}>{stat.intAway || 0}</Text>
                </View>
              ))
            ) : (
              <Text style={styles.emptyText}>No statistics available</Text>
            )}
          </View>
        )}
      </View>
      </ScrollView>
    </View>
  );
}

const DetailRow = ({ label, value }: { label: string; value?: string }) => {
  if (!value) return null;
  return (
    <View style={styles.detailRow}>
      <Text style={styles.detailLabel}>{label}:</Text>
      <Text style={styles.detailValue}>{value}</Text>
    </View>
  );
};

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
  navFavButton: {
    padding: 8,
  },
  placeholder: {
    width: 40,
  },
  scroll: {
    flex: 1,
    backgroundColor: '#fff',
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    padding: Spacing.lg,
    backgroundColor: '#f9f9f9',
  },
  eventImage: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    marginBottom: Spacing.md,
    backgroundColor: '#e0e0e0',
  },
  matchInfo: {
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  league: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.light.tint,
    marginBottom: 4,
  },
  date: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  venue: {
    fontSize: 14,
    color: '#666',
  },
  scoreContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: Spacing.md,
  },
  teamContainer: {
    flex: 1,
    alignItems: 'center',
  },
  teamName: {
    fontSize: 16,
    fontWeight: '600',
    marginBottom: 8,
    textAlign: 'center',
  },
  scoreText: {
    fontSize: 32,
    fontWeight: 'bold',
    color: Colors.light.tint,
  },
  vs: {
    fontSize: 14,
    color: '#999',
    marginHorizontal: Spacing.md,
  },
  status: {
    textAlign: 'center',
    fontSize: 14,
    fontWeight: '600',
    color: Colors.light.tint,
    marginTop: Spacing.sm,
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
  section: {
    marginBottom: Spacing.lg,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: Spacing.sm,
  },
  subTitle: {
    fontSize: 16,
    fontWeight: '600',
    marginTop: Spacing.sm,
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    color: '#333',
  },
  detailRow: {
    flexDirection: 'row',
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  detailLabel: {
    flex: 1,
    fontSize: 14,
    color: '#666',
    fontWeight: '600',
  },
  detailValue: {
    flex: 2,
    fontSize: 14,
    color: '#333',
  },
  goalDetails: {
    fontSize: 14,
    color: '#333',
    marginBottom: Spacing.sm,
  },
  playerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  playerNumber: {
    width: 40,
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.light.tint,
  },
  playerName: {
    flex: 1,
    fontSize: 14,
  },
  playerPosition: {
    fontSize: 12,
    color: '#666',
  },
  timelineItem: {
    flexDirection: 'row',
    marginBottom: Spacing.md,
    paddingBottom: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  timelineTime: {
    width: 50,
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.light.tint,
  },
  timelineContent: {
    flex: 1,
  },
  timelineTitle: {
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 2,
  },
  timelinePlayer: {
    fontSize: 14,
    color: '#333',
    marginBottom: 2,
  },
  timelineDetail: {
    fontSize: 12,
    color: '#666',
  },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },
  statHome: {
    width: 50,
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  statName: {
    flex: 1,
    fontSize: 14,
    textAlign: 'center',
    color: '#666',
  },
  statAway: {
    width: 50,
    fontSize: 16,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  emptyText: {
    textAlign: 'center',
    color: '#999',
    marginTop: Spacing.lg,
  },
});
