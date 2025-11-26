import { Colors } from '@/constants/Colors';
import { FontSizes, Spacing } from '@/constants/Spacing';
import {
    lookupPlayer,
    lookupPlayerContracts,
    lookupPlayerFormerTeams,
    lookupPlayerHonours,
} from '@/lib/sportsApi';
import {
    Player,
    PlayerContract,
    PlayerFormerTeam,
    PlayerHonour,
} from '@/types/sport.types';
import { Feather } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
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

export default function PlayerDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const [player, setPlayer] = useState<Player | null>(null);
  const [honours, setHonours] = useState<PlayerHonour[]>([]);
  const [contracts, setContracts] = useState<PlayerContract[]>([]);
  const [formerTeams, setFormerTeams] = useState<PlayerFormerTeam[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'info' | 'honours' | 'contracts' | 'history'>('info');

  useEffect(() => {
    let mounted = true;

    async function loadPlayerData() {
      if (!id) return;
      setLoading(true);
      try {
        const [playerData, honoursData, contractsData, formerTeamsData] = await Promise.all([
          lookupPlayer(id as string),
          lookupPlayerHonours(id as string),
          lookupPlayerContracts(id as string),
          lookupPlayerFormerTeams(id as string),
        ]);

        if (!mounted) return;

        setPlayer(playerData);
        setHonours(honoursData);
        setContracts(contractsData);
        setFormerTeams(formerTeamsData);
      } catch (error) {
        console.error('Error loading player:', error);
      } finally {
        if (mounted) setLoading(false);
      }
    }

    loadPlayerData();

    return () => {
      mounted = false;
    };
  }, [id]);

  const openSocialMedia = (url?: string) => {
    if (url) Linking.openURL(url);
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <View style={styles.navbar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Feather name="arrow-left" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.navTitle}>Player Details</Text>
          <View style={styles.placeholder} />
        </View>
        <View style={styles.centered}>
          <ActivityIndicator size="large" color={Colors.light.tint} />
        </View>
      </View>
    );
  }

  if (!player) {
    return (
      <View style={styles.loadingContainer}>
        <View style={styles.navbar}>
          <TouchableOpacity onPress={() => router.back()} style={styles.backButton}>
            <Feather name="arrow-left" size={24} color="#fff" />
          </TouchableOpacity>
          <Text style={styles.navTitle}>Player Details</Text>
          <View style={styles.placeholder} />
        </View>
        <View style={styles.centered}>
          <Text style={styles.emptyText}>Player not found</Text>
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
          {player.strPlayer || 'Player Details'}
        </Text>
        <View style={styles.placeholder} />
      </View>
      <ScrollView style={styles.scroll}>
        {/* Header */}
        <View style={styles.header}>
          <Image
            source={{ uri: player.strThumb || player.strCutout || 'https://via.placeholder.com/200' }}
            style={styles.playerImage}
          />
          <Text style={styles.playerName}>{player.strPlayer}</Text>
          <Text style={styles.playerTeam}>{player.strTeam}</Text>
          <Text style={styles.playerPosition}>{player.strPosition}</Text>
        </View>

        {/* Tabs */}
        <View style={styles.tabs}>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'info' && styles.activeTab]}
            onPress={() => setActiveTab('info')}
          >
            <Text style={[styles.tabText, activeTab === 'info' && styles.activeTabText]}>
              Info
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'honours' && styles.activeTab]}
            onPress={() => setActiveTab('honours')}
          >
            <Text style={[styles.tabText, activeTab === 'honours' && styles.activeTabText]}>
              Honours ({honours.length})
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'contracts' && styles.activeTab]}
            onPress={() => setActiveTab('contracts')}
          >
            <Text style={[styles.tabText, activeTab === 'contracts' && styles.activeTabText]}>
              Contracts
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tab, activeTab === 'history' && styles.activeTab]}
            onPress={() => setActiveTab('history')}
          >
            <Text style={[styles.tabText, activeTab === 'history' && styles.activeTabText]}>
              History
            </Text>
          </TouchableOpacity>
        </View>

        {/* Content */}
        <View style={styles.content}>
          {activeTab === 'info' && (
            <View>
              <InfoRow label="Nationality" value={player.strNationality} />
              <InfoRow label="Date of Birth" value={player.dateBorn} />
              <InfoRow label="Birth Location" value={player.strBirthLocation} />
              <InfoRow label="Height" value={player.strHeight} />
              <InfoRow label="Weight" value={player.strWeight} />
              <InfoRow label="Position" value={player.strPosition} />
              <InfoRow label="Number" value={player.strNumber} />
              <InfoRow label="Date Signed" value={player.dateSigned} />
              <InfoRow label="Wage" value={player.strWage} />

              {player.strDescriptionEN && (
                <View style={styles.section}>
                  <Text style={styles.sectionTitle}>Description</Text>
                  <Text style={styles.description}>{player.strDescriptionEN}</Text>
                </View>
              )}

              {/* Social Media */}
              <View style={styles.socialContainer}>
                {player.strFacebook && (
                  <TouchableOpacity
                    style={styles.socialButton}
                    onPress={() => openSocialMedia(`https://facebook.com/${player.strFacebook}`)}
                  >
                    <Text style={styles.socialText}>Facebook</Text>
                  </TouchableOpacity>
                )}
                {player.strTwitter && (
                  <TouchableOpacity
                    style={styles.socialButton}
                    onPress={() => openSocialMedia(`https://twitter.com/${player.strTwitter}`)}
                  >
                    <Text style={styles.socialText}>Twitter</Text>
                  </TouchableOpacity>
                )}
                {player.strInstagram && (
                  <TouchableOpacity
                    style={styles.socialButton}
                    onPress={() => openSocialMedia(`https://instagram.com/${player.strInstagram}`)}
                  >
                    <Text style={styles.socialText}>Instagram</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
          )}

          {activeTab === 'honours' && (
            <View>
              {honours.length > 0 ? (
                honours.map((honour, index) => (
                  <View key={index} style={styles.card}>
                    <Text style={styles.cardTitle}>{honour.strHonour}</Text>
                    <Text style={styles.cardSubtitle}>{honour.strTeam}</Text>
                    <Text style={styles.cardDetail}>{honour.strSeason}</Text>
                  </View>
                ))
              ) : (
                <Text style={styles.emptyText}>No honours recorded</Text>
              )}
            </View>
          )}

          {activeTab === 'contracts' && (
            <View>
              {contracts.length > 0 ? (
                contracts.map((contract, index) => (
                  <View key={index} style={styles.card}>
                    <Text style={styles.cardTitle}>{contract.strTeam}</Text>
                    <Text style={styles.cardSubtitle}>
                      {contract.strYearStart} - {contract.strYearEnd}
                    </Text>
                    {contract.strWage && (
                      <Text style={styles.cardDetail}>Wage: {contract.strWage}</Text>
                    )}
                  </View>
                ))
              ) : (
                <Text style={styles.emptyText}>No contract information available</Text>
              )}
            </View>
          )}

          {activeTab === 'history' && (
            <View>
              {formerTeams.length > 0 ? (
                formerTeams.map((team, index) => (
                  <View key={index} style={styles.card}>
                    <Text style={styles.cardTitle}>{team.strFormerTeam}</Text>
                    <Text style={styles.cardSubtitle}>
                      {team.strJoined} - {team.strDeparted}
                    </Text>
                  </View>
                ))
              ) : (
                <Text style={styles.emptyText}>No team history available</Text>
              )}
            </View>
          )}
        </View>
      </ScrollView>
    </View>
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
  playerImage: {
    width: 150,
    height: 150,
    borderRadius: 75,
    marginBottom: Spacing.md,
    backgroundColor: '#e0e0e0',
  },
  playerName: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  playerTeam: {
    fontSize: 18,
    color: Colors.light.tint,
    marginBottom: 2,
  },
  playerPosition: {
    fontSize: 16,
    color: '#666',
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
  section: {
    marginTop: Spacing.lg,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: Spacing.sm,
  },
  description: {
    fontSize: 14,
    lineHeight: 20,
    color: '#333',
  },
  socialContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: Spacing.sm,
    marginTop: Spacing.lg,
  },
  socialButton: {
    backgroundColor: Colors.light.tint,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.sm,
    borderRadius: 8,
  },
  socialText: {
    color: '#fff',
    fontWeight: '600',
  },
  card: {
    backgroundColor: '#f9f9f9',
    padding: Spacing.md,
    borderRadius: 8,
    marginBottom: Spacing.sm,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 4,
  },
  cardSubtitle: {
    fontSize: 14,
    color: Colors.light.tint,
    marginBottom: 2,
  },
  cardDetail: {
    fontSize: 12,
    color: '#666',
  },
  emptyText: {
    textAlign: 'center',
    color: '#999',
    marginTop: Spacing.lg,
  },
});
