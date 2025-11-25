import {
    Country,
    Event,
    EventLineup,
    EventStatistic,
    EventTimeline,
    League,
    Player,
    PlayerContract,
    PlayerFormerTeam,
    PlayerHonour,
    Season,
    Sport,
    StandingsEntry,
    Team,
    Venue,
} from '@/types/sport.types';
import axios from 'axios';

// Free API key shown in docs: '123' (update to your own premium key for production)
const API_KEY = '123';
const BASE = `https://www.thesportsdb.com/api/v1/json/${API_KEY}`;

// ============ SEARCH APIs ============

export async function searchTeams(teamName: string): Promise<Team[]> {
  const url = `${BASE}/searchteams.php?t=${encodeURIComponent(teamName)}`;
  const resp = await axios.get(url);
  return resp.data?.teams ?? [];
}

export async function searchPlayers(playerName: string): Promise<Player[]> {
  const url = `${BASE}/searchplayers.php?p=${encodeURIComponent(playerName)}`;
  const resp = await axios.get(url);
  return resp.data?.player ?? [];
}

export async function searchEvents(eventName: string, season?: string, date?: string): Promise<Event[]> {
  let url = `${BASE}/searchevents.php?e=${encodeURIComponent(eventName)}`;
  if (season) url += `&s=${season}`;
  if (date) url += `&d=${date}`;
  const resp = await axios.get(url);
  return resp.data?.event ?? [];
}

export async function searchVenues(venueName: string): Promise<Venue[]> {
  const url = `${BASE}/searchvenues.php?v=${encodeURIComponent(venueName)}`;
  const resp = await axios.get(url);
  return resp.data?.venues ?? [];
}

// ============ LOOKUP APIs ============

export async function lookupLeague(leagueId: string | number): Promise<League | null> {
  const url = `${BASE}/lookupleague.php?id=${leagueId}`;
  const resp = await axios.get(url);
  return resp.data?.leagues?.[0] ?? null;
}

export async function lookupTeam(teamId: string | number): Promise<Team | null> {
  const url = `${BASE}/lookupteam.php?id=${teamId}`;
  const resp = await axios.get(url);
  return resp.data?.teams?.[0] ?? null;
}

export async function lookupPlayer(playerId: string | number): Promise<Player | null> {
  const url = `${BASE}/lookupplayer.php?id=${playerId}`;
  const resp = await axios.get(url);
  return resp.data?.players?.[0] ?? null;
}

export async function lookupPlayerHonours(playerId: string | number): Promise<PlayerHonour[]> {
  const url = `${BASE}/lookuphonours.php?id=${playerId}`;
  const resp = await axios.get(url);
  return resp.data?.honours ?? [];
}

export async function lookupPlayerContracts(playerId: string | number): Promise<PlayerContract[]> {
  const url = `${BASE}/lookupcontracts.php?id=${playerId}`;
  const resp = await axios.get(url);
  return resp.data?.contracts ?? [];
}

export async function lookupPlayerFormerTeams(playerId: string | number): Promise<PlayerFormerTeam[]> {
  const url = `${BASE}/lookupformerteams.php?id=${playerId}`;
  const resp = await axios.get(url);
  return resp.data?.formerteams ?? [];
}

export async function lookupEvent(eventId: string | number): Promise<Event | null> {
  const url = `${BASE}/lookupevent.php?id=${eventId}`;
  const resp = await axios.get(url);
  return resp.data?.events?.[0] ?? null;
}

export async function lookupEventLineup(eventId: string | number): Promise<EventLineup[]> {
  const url = `${BASE}/lookuplineup.php?id=${eventId}`;
  const resp = await axios.get(url);
  return resp.data?.lineup ?? [];
}

export async function lookupEventTimeline(eventId: string | number): Promise<EventTimeline[]> {
  const url = `${BASE}/lookuptimeline.php?id=${eventId}`;
  const resp = await axios.get(url);
  return resp.data?.timeline ?? [];
}

export async function lookupEventStats(eventId: string | number): Promise<EventStatistic[]> {
  const url = `${BASE}/lookupeventstats.php?id=${eventId}`;
  const resp = await axios.get(url);
  return resp.data?.eventstats ?? [];
}

export async function lookupLeagueTable(leagueId: string | number, season?: string): Promise<StandingsEntry[]> {
  let url = `${BASE}/lookuptable.php?l=${leagueId}`;
  if (season) url += `&s=${season}`;
  const resp = await axios.get(url);
  return resp.data?.table ?? [];
}

export async function lookupVenue(venueId: string | number): Promise<Venue | null> {
  const url = `${BASE}/lookupvenue.php?id=${venueId}`;
  const resp = await axios.get(url);
  return resp.data?.venues?.[0] ?? null;
}

// ============ LIST APIs ============

export async function getAllSports(): Promise<Sport[]> {
  const url = `${BASE}/all_sports.php`;
  const resp = await axios.get(url);
  return resp.data?.sports ?? [];
}

export async function getAllCountries(): Promise<Country[]> {
  const url = `${BASE}/all_countries.php`;
  const resp = await axios.get(url);
  return resp.data?.countries ?? [];
}

export async function getAllLeagues(): Promise<League[]> {
  const url = `${BASE}/all_leagues.php`;
  const resp = await axios.get(url);
  return resp.data?.leagues ?? [];
}

export async function listLeaguesByCountryAndSport(country: string, sport: string): Promise<League[]> {
  const url = `${BASE}/search_all_leagues.php?c=${encodeURIComponent(country)}&s=${encodeURIComponent(sport)}`;
  const resp = await axios.get(url);
  return resp.data?.countries ?? [];
}

export async function listSeasons(leagueId: string | number): Promise<Season[]> {
  const url = `${BASE}/search_all_seasons.php?id=${leagueId}`;
  const resp = await axios.get(url);
  return resp.data?.seasons ?? [];
}

export async function listTeamsByLeague(leagueName: string): Promise<Team[]> {
  const url = `${BASE}/search_all_teams.php?l=${encodeURIComponent(leagueName)}`;
  const resp = await axios.get(url);
  return resp.data?.teams ?? [];
}

export async function listTeamsBySportAndCountry(sport: string, country: string): Promise<Team[]> {
  const url = `${BASE}/search_all_teams.php?s=${encodeURIComponent(sport)}&c=${encodeURIComponent(country)}`;
  const resp = await axios.get(url);
  return resp.data?.teams ?? [];
}

export async function getPlayersByTeam(teamId: string | number): Promise<Player[]> {
  const url = `${BASE}/lookup_all_players.php?id=${teamId}`;
  const resp = await axios.get(url);
  return resp.data?.player ?? [];
}

// ============ SCHEDULE APIs ============

export async function getNextEventsByTeam(teamId: string | number): Promise<Event[]> {
  const url = `${BASE}/eventsnext.php?id=${teamId}`;
  const resp = await axios.get(url);
  return resp.data?.events ?? [];
}

export async function getLastEventsByTeam(teamId: string | number): Promise<Event[]> {
  const url = `${BASE}/eventslast.php?id=${teamId}`;
  const resp = await axios.get(url);
  return resp.data?.results ?? [];
}

export async function getNextEventsByLeague(leagueId: string | number): Promise<Event[]> {
  const url = `${BASE}/eventsnextleague.php?id=${leagueId}`;
  const resp = await axios.get(url);
  return resp.data?.events ?? [];
}

export async function getLastEventsByLeague(leagueId: string | number): Promise<Event[]> {
  const url = `${BASE}/eventspastleague.php?id=${leagueId}`;
  const resp = await axios.get(url);
  return resp.data?.events ?? [];
}

export async function getEventsByDay(date: string, sport?: string, league?: string): Promise<Event[]> {
  let url = `${BASE}/eventsday.php?d=${date}`;
  if (sport) url += `&s=${encodeURIComponent(sport)}`;
  if (league) url += `&l=${encodeURIComponent(league)}`;
  const resp = await axios.get(url);
  return resp.data?.events ?? [];
}

export async function getEventsBySeason(leagueId: string | number, season: string): Promise<Event[]> {
  const url = `${BASE}/eventsseason.php?id=${leagueId}&s=${season}`;
  const resp = await axios.get(url);
  return resp.data?.events ?? [];
}

// ============ VIDEO APIs ============

export async function getVideoHighlights(date: string, leagueId?: string, sport?: string): Promise<any[]> {
  let url = `${BASE}/eventshighlights.php?d=${date}`;
  if (leagueId) url += `&l=${leagueId}`;
  if (sport) url += `&s=${encodeURIComponent(sport)}`;
  const resp = await axios.get(url);
  return resp.data?.tvhighlights ?? [];
}

// Backward compatible exports
export { lookupEventLineup as lookupLineup };

export default {
  // Search
  searchTeams,
  searchPlayers,
  searchEvents,
  searchVenues,
  
  // Lookup
  lookupLeague,
  lookupTeam,
  lookupPlayer,
  lookupPlayerHonours,
  lookupPlayerContracts,
  lookupPlayerFormerTeams,
  lookupEvent,
  lookupEventLineup,
  lookupEventTimeline,
  lookupEventStats,
  lookupLeagueTable,
  lookupVenue,
  
  // List
  getAllSports,
  getAllCountries,
  getAllLeagues,
  listLeaguesByCountryAndSport,
  listSeasons,
  listTeamsByLeague,
  listTeamsBySportAndCountry,
  getPlayersByTeam,
  
  // Schedule
  getNextEventsByTeam,
  getLastEventsByTeam,
  getNextEventsByLeague,
  getLastEventsByLeague,
  getEventsByDay,
  getEventsBySeason,
  
  // Video
  getVideoHighlights,
};
