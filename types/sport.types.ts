export interface Team {
  idTeam: string;
  strTeam: string;
  strTeamShort?: string;
  strAlternate?: string;
  intFormedYear?: string;
  strSport?: string;
  strLeague?: string;
  idLeague?: string;
  strDivision?: string;
  strManager?: string;
  strStadium?: string;
  strKeywords?: string;
  strRSS?: string;
  strStadiumThumb?: string;
  strStadiumDescription?: string;
  strStadiumLocation?: string;
  intStadiumCapacity?: string;
  strWebsite?: string;
  strFacebook?: string;
  strTwitter?: string;
  strInstagram?: string;
  strDescriptionEN?: string;
  strDescriptionDE?: string;
  strDescriptionFR?: string;
  strDescriptionCN?: string;
  strDescriptionIT?: string;
  strDescriptionJP?: string;
  strDescriptionRU?: string;
  strDescriptionES?: string;
  strDescriptionPT?: string;
  strDescriptionSE?: string;
  strDescriptionNL?: string;
  strDescriptionHU?: string;
  strDescriptionNO?: string;
  strDescriptionIL?: string;
  strDescriptionPL?: string;
  strGender?: string;
  strCountry?: string;
  strTeamBadge?: string;
  strTeamJersey?: string;
  strTeamLogo?: string;
  strTeamFanart1?: string;
  strTeamFanart2?: string;
  strTeamFanart3?: string;
  strTeamFanart4?: string;
  strTeamBanner?: string;
  strYoutube?: string;
  strLocked?: string;
}

export interface League {
  idLeague: string;
  strLeague: string;
  strSport: string;
  strLeagueAlternate?: string;
  strCurrentSeason?: string;
  intFormedYear?: string;
  dateFirstEvent?: string;
  strGender?: string;
  strCountry?: string;
  strWebsite?: string;
  strFacebook?: string;
  strTwitter?: string;
  strYoutube?: string;
  strRSS?: string;
  strDescriptionEN?: string;
  strBadge?: string;
  strLogo?: string;
  strPoster?: string;
  strTrophy?: string;
  strBanner?: string;
  strComplete?: string;
  strLocked?: string;
}

export interface Player {
  idPlayer: string;
  idTeam: string;
  idTeam2?: string;
  idTeamNational?: string;
  strNationality?: string;
  strPlayer: string;
  strTeam?: string;
  strTeam2?: string;
  strSport?: string;
  intSoccerXMLTeamID?: string;
  dateBorn?: string;
  strNumber?: string;
  dateSigned?: string;
  strSigning?: string;
  strWage?: string;
  strOutfitter?: string;
  strKit?: string;
  strAgent?: string;
  strBirthLocation?: string;
  strDescriptionEN?: string;
  strGender?: string;
  strPosition?: string;
  strCollege?: string;
  strFacebook?: string;
  strWebsite?: string;
  strTwitter?: string;
  strInstagram?: string;
  strYoutube?: string;
  strHeight?: string;
  strWeight?: string;
  intLoved?: string;
  strThumb?: string;
  strCutout?: string;
  strRender?: string;
  strBanner?: string;
  strFanart1?: string;
  strFanart2?: string;
  strFanart3?: string;
  strFanart4?: string;
  strCreativeCommons?: string;
  strLocked?: string;
}

export interface Event {
  idEvent: string;
  idSoccerXML?: string;
  idAPIfootball?: string;
  strEvent: string;
  strEventAlternate?: string;
  strFilename?: string;
  strSport?: string;
  idLeague: string;
  strLeague?: string;
  strSeason?: string;
  strDescriptionEN?: string;
  strHomeTeam?: string;
  strAwayTeam?: string;
  intHomeScore?: string;
  intRound?: string;
  intAwayScore?: string;
  intSpectators?: string;
  strHomeGoalDetails?: string;
  strHomeRedCards?: string;
  strHomeYellowCards?: string;
  strHomeLineupGoalkeeper?: string;
  strHomeLineupDefense?: string;
  strHomeLineupMidfield?: string;
  strHomeLineupForward?: string;
  strHomeLineupSubstitutes?: string;
  strHomeFormation?: string;
  strAwayRedCards?: string;
  strAwayYellowCards?: string;
  strAwayGoalDetails?: string;
  strAwayLineupGoalkeeper?: string;
  strAwayLineupDefense?: string;
  strAwayLineupMidfield?: string;
  strAwayLineupForward?: string;
  strAwayLineupSubstitutes?: string;
  strAwayFormation?: string;
  intHomeShots?: string;
  intAwayShots?: string;
  dateEvent?: string;
  dateEventLocal?: string;
  strDate?: string;
  strTime?: string;
  strTimeLocal?: string;
  strTVStation?: string;
  idHomeTeam?: string;
  idAwayTeam?: string;
  strResult?: string;
  strVenue?: string;
  strCountry?: string;
  strCity?: string;
  strPoster?: string;
  strSquare?: string;
  strFanart?: string;
  strThumb?: string;
  strBanner?: string;
  strMap?: string;
  strTweet1?: string;
  strTweet2?: string;
  strTweet3?: string;
  strVideo?: string;
  strStatus?: string;
  strPostponed?: string;
  strLocked?: string;
}

export interface Venue {
  idVenue: string;
  strVenue: string;
  strVenueAlternate?: string;
  strSport?: string;
  idTeam?: string;
  strTeam?: string;
  strDescriptionEN?: string;
  intCapacity?: string;
  strCost?: string;
  strCountry?: string;
  strLocation?: string;
  strTimezone?: string;
  intFormedYear?: string;
  strWebsite?: string;
  strFacebook?: string;
  strTwitter?: string;
  strYoutube?: string;
  strThumb?: string;
  strLogo?: string;
  strMap?: string;
  strFanart1?: string;
  strFanart2?: string;
  strFanart3?: string;
  strFanart4?: string;
  strLocked?: string;
}

export interface StandingsEntry {
  idStanding?: string;
  intRank?: string;
  idTeam: string;
  strTeam: string;
  strTeamBadge?: string;
  idLeague?: string;
  strLeague?: string;
  strSeason?: string;
  strForm?: string;
  strDescription?: string;
  intPlayed?: string;
  intWin?: string;
  intLoss?: string;
  intDraw?: string;
  intGoalsFor?: string;
  intGoalsAgainst?: string;
  intGoalDifference?: string;
  intPoints?: string;
  dateUpdated?: string;
}

export interface PlayerHonour {
  id?: string;
  idPlayer: string;
  strPlayer?: string;
  strHonour: string;
  strSport?: string;
  strTeam?: string;
  strSeason?: string;
}

export interface PlayerContract {
  id?: string;
  idPlayer: string;
  strPlayer?: string;
  strTeam: string;
  strYearStart: string;
  strYearEnd: string;
  strWage?: string;
  strSport?: string;
}

export interface PlayerFormerTeam {
  id?: string;
  idPlayer: string;
  strPlayer?: string;
  strFormerTeam: string;
  strJoined?: string;
  strDeparted?: string;
  strSport?: string;
}

export interface EventLineup {
  idLineup?: string;
  idEvent: string;
  idTeam: string;
  idPlayer: string;
  strPlayer?: string;
  strTeam?: string;
  strPosition?: string;
  strPositionShort?: string;
  intSquadNumber?: string;
}

export interface EventTimeline {
  idTimeline?: string;
  idEvent: string;
  idPlayer?: string;
  idTeam?: string;
  idAssist?: string;
  strTimeline: string;
  strTimelineDetail?: string;
  strHome?: string;
  strEvent?: string;
  strPlayer?: string;
  strAssist?: string;
  intTime?: string;
  strComment?: string;
}

export interface EventStatistic {
  strStat: string;
  intHome?: string;
  intAway?: string;
}

export interface Season {
  strSeason: string;
  strLeague?: string;
  idLeague?: string;
  strPoster?: string;
  strBadge?: string;
  strDescription?: string;
}

export interface Country {
  name_en: string;
}

export interface Sport {
  idSport: string;
  strSport: string;
  strFormat: string;
  strSportThumb?: string;
  strSportIconGreen?: string;
  strSportDescription?: string;
}

export interface SportsState {
  teams: Team[];
  leagues: League[];
  selectedTeam: Team | null;
  players: Player[];
  events: Event[];
  venues: Venue[];
  standings: StandingsEntry[];
  loading: boolean;
  error: string | null;
}

export interface FavoriteItem {
  type: 'team' | 'event';
  id: string;
  data: Team | Event;
}

export interface FavouritesState {
  items: FavoriteItem[];
}
