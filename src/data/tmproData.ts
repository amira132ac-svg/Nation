export type Language = 'en' | 'fa';

export type PageId =
  | 'home'
  | 'superleague'
  | 'immortal'
  | 'ranking'
  | 'tmglobe'
  | 'ballondor'
  | 'news';

export interface RegisteredClub {
  id: string;
  slotNumber: string; // "01" .. "17"
  licenseCode: string; // e.g. "TM-FC27-001"
  name: string;
  monogram: string;
  accentColor: string;
  secondaryColor: string;
  logoUrl?: string;
  registrationStatus: 'CONFIRMED' | 'PENDING';
  divisionEn: string;
  divisionFa: string;
  rosterFormat: string;
  competitions: string[];
  seasonCycle: string;
  trophies: string[];
}

export interface VerifiedMatch {
  id: string;
  competitionId: 'immortal' | 'superleague';
  stageEn: string;
  stageFa: string;
  homeClubId: string;
  awayClubId: string;
  homeScore: number | null;
  awayScore: number | null;
  status: 'UPCOMING' | 'COMPLETED';
  dateLabelEn: string;
  dateLabelFa: string;
}

export interface ComputedClubStanding {
  rank: number | null;
  club: RegisteredClub;
  played: number;
  wins: number;
  draws: number;
  losses: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
  form: ('W' | 'D' | 'L')[];
  isPending: boolean;
}

export interface NewsArticle {
  id: string;
  referenceCode: string;
  category: 'IMMORTAL LEAGUE' | 'OFFICIAL ANNOUNCEMENT' | 'SUPERLEAGUE' | 'FC27 RANKING';
  categoryFa: string;
  statusBadgeEn: string;
  statusBadgeFa: string;
  titleEn: string;
  titleFa: string;
  summaryEn: string;
  summaryFa: string;
  bodyEn: string[];
  bodyFa: string[];
  publishedLabelEn: string;
  publishedLabelFa: string;
  readTimeEn: string;
  readTimeFa: string;
  imageAsset?: string;
  registrationUrl?: string;
  telegramChannels: { label: string; url: string }[];
}

export interface BallonDorNominee {
  id: string;
  playerName: string;
  clubName: string;
  categoryId: string;
  position: string;
}

export interface BallonDorCategory {
  id: string;
  titleEn: string;
  titleFa: string;
  subtitleEn: string;
  subtitleFa: string;
  code: string;
  group: 'OVERALL' | 'POSITIONAL' | 'LEADERSHIP';
  groupLabelEn: string;
  groupLabelFa: string;
  posterImage?: string;
  nominees: string[];
}

export interface CompetitionConfig {
  immortalStatus: 'UPCOMING' | 'REGISTRATION OPEN' | 'LIVE' | 'COMPLETED';
  superleagueStatus: 'COMING SOON' | 'UPCOMING' | 'REGISTRATION OPEN' | 'LIVE' | 'COMPLETED';
  ballonDorStatus: 'UPCOMING' | 'NOMINEES REVEALED' | 'VOTING OPEN' | 'COMPLETED';
}

export const OFFICIAL_ASSETS = {
  tmLogo: '/assets/aistudio/IMG_0663_e356cbff.jpeg',
  immortalWolfHero: '/assets/aistudio/IMG_1918_793610b7.jpeg',
  superleagueCosmosHero: '/assets/aistudio/IMG_1986_021060f8.jpeg',
  superleagueSchedulePoster: '/assets/aistudio/IMG_2063_2fed4ba6.jpeg',
  superleagueDivisionsPoster: '/assets/aistudio/IMG_2100_40aabfdb.jpeg',
  superleagueSupercupStadium: '/src/assets/images/superleague_supercup_stadium_1794677178323.jpg',
  tmGlobeBallonDor: '/assets/aistudio/IMG_1932_c140c38a.jpeg',
  tmGlobeMidfielder: '/assets/aistudio/IMG_1931_1747e461.jpeg',
  tmGlobeDefender: '/assets/aistudio/IMG_1930_40b902e1.jpeg',
  tmGlobeYashin: '/assets/aistudio/IMG_1929_e171af42.jpeg',
  tmGlobeManager: '/assets/aistudio/IMG_1928_c4bfee7e.jpeg',
  tmGlobeCopa: '/assets/aistudio/IMG_1927_b7ceed9c.jpeg',
  tmGlobeGerdMuller: '/assets/aistudio/IMG_1926_a71b8105.jpeg',
};

export const OFFICIAL_LINKS = {
  registrationTelegram: 'https://t.me/Perez_Himself',
  immortalChannel: 'https://t.me/TM_IMMORTAL',
  mainChannel: 'https://t.me/TM_Proclubs',
};

/**
 * ============================================================================
 * SUPERLEAGUE INFINITY — OFFICIAL DIVISIONS (LEAGUE 1 & LEAGUE 2),
 * VERIFIED RESULTS (WEEKS 1–3), AND 7-WEEK FIXTURE SCHEDULE
 * ============================================================================
 */
export type SuperleagueDivisionId = 'league1' | 'league2';

export interface SuperleagueClub {
  id: string;
  name: string;
  shortName: string;
  division: SuperleagueDivisionId;
}

export interface SuperleagueMatchLeg {
  legNumber: 1 | 2;
  teamAName: string;
  teamAScore: number;
  teamBName: string;
  teamBScore: number;
  isForfeit?: boolean;
  rawText: string;
}

export interface SuperleaguePairingResult {
  id: string;
  division: SuperleagueDivisionId;
  headerTitle: string;
  teamAName: string;
  teamBName: string;
  legs: [SuperleagueMatchLeg, SuperleagueMatchLeg];
}

export interface SuperleagueStandingRow {
  rank: number;
  team: string;
  played: number;
  wins: number;
  points: number;
  division: SuperleagueDivisionId;
}

export interface SuperleagueScheduledPairing {
  id: string;
  week: number;
  division: SuperleagueDivisionId;
  teamAId: string;
  teamAName: string;
  teamBId: string;
  teamBName: string;
}

export interface SuperleagueWeekSchedule {
  week: number;
  status: 'COMPLETED' | 'IN_PROGRESS' | 'UPCOMING';
  league1Rest: string;
  league2Rest: string;
  league1Pairings: SuperleagueScheduledPairing[];
  league2Pairings: SuperleagueScheduledPairing[];
}

export const SUPERLEAGUE_LEAGUE_1_CLUBS: SuperleagueClub[] = [
  { id: 'avengers', name: 'AVENGERS', shortName: 'AVENGERS', division: 'league1' },
  { id: 'vipers', name: 'VIPERS', shortName: 'VIPERS', division: 'league1' },
  { id: 'adab', name: 'FC ADAB', shortName: 'FC ADAB', division: 'league1' },
  { id: 'capitan', name: 'CAPITAN FC', shortName: 'CAPITAN FC', division: 'league1' },
  { id: 'achmaz', name: 'ACHMAZ', shortName: 'ACHMAZ', division: 'league1' },
  { id: 'nooshmak', name: 'NOOSHMAK', shortName: 'NOOSHMAK', division: 'league1' },
  { id: 'hadi-kojast', name: 'HADI KOJAST', shortName: 'HADI KOJAST', division: 'league1' },
];

export const SUPERLEAGUE_LEAGUE_2_CLUBS: SuperleagueClub[] = [
  { id: 'aftabesazi', name: 'AFTABESAZI', shortName: 'AFTABESAZI', division: 'league2' },
  { id: 'shamooshak', name: 'SHAMOOSHAK', shortName: 'SHAMOOSHAK', division: 'league2' },
  { id: 'guardians', name: 'GUARDIANS', shortName: 'GUARDIANS', division: 'league2' },
  { id: 'messhahr', name: 'MESSHAHR', shortName: 'MESSHAHR', division: 'league2' },
  { id: 'chaeekhoran', name: 'CHAEE KHORAN', shortName: 'CHAEE KHORAN', division: 'league2' },
  { id: 'bedehkaran', name: 'BEDEHKARAN', shortName: 'BEDEHKARAN', division: 'league2' },
  { id: 'wlf-og', name: 'WLF OG', shortName: 'WLF OG', division: 'league2' },
];

/**
 * OFFICIAL LEAGUE 1 STANDINGS
 * Columns strictly: RANK | TEAM | PLAYED | WINS | POINTS
 */
export const SUPERLEAGUE_LEAGUE_1_STANDINGS: SuperleagueStandingRow[] = [
  { rank: 1, team: 'AVENGERS', played: 10, wins: 9, points: 27, division: 'league1' },
  { rank: 2, team: 'VIPERS', played: 10, wins: 7, points: 22, division: 'league1' },
  { rank: 3, team: 'FC ADAB', played: 10, wins: 7, points: 22, division: 'league1' },
  { rank: 4, team: 'CAPITAN FC', played: 10, wins: 4, points: 12, division: 'league1' },
  { rank: 5, team: 'ACHMAZ', played: 10, wins: 3, points: 9, division: 'league1' },
  { rank: 6, team: 'NOOSHMAK', played: 10, wins: 3, points: 9, division: 'league1' },
  { rank: 7, team: 'HADI KOJAST', played: 10, wins: 0, points: 0, division: 'league1' },
];

/**
 * OFFICIAL LEAGUE 2 STANDINGS
 * Columns strictly: RANK | TEAM | PLAYED | WINS | POINTS
 */
export const SUPERLEAGUE_LEAGUE_2_STANDINGS: SuperleagueStandingRow[] = [
  { rank: 1, team: 'AFTABESAZI', played: 8, wins: 7, points: 22, division: 'league2' },
  { rank: 2, team: 'SHAMOOSHAK', played: 8, wins: 7, points: 22, division: 'league2' },
  { rank: 3, team: 'GUARDIANS', played: 10, wins: 6, points: 21, division: 'league2' },
  { rank: 4, team: 'MESSHAHR', played: 8, wins: 3, points: 11, division: 'league2' },
  { rank: 5, team: 'CHAEE KHORAN', played: 10, wins: 3, points: 10, division: 'league2' },
  { rank: 6, team: 'BEDEHKARAN', played: 8, wins: 0, points: 0, division: 'league2' },
  { rank: 7, team: 'WLF OG', played: 8, wins: 0, points: 0, division: 'league2' },
];

export function calculateSuperleagueDivisionStandings(
  division: SuperleagueDivisionId
): SuperleagueStandingRow[] {
  return division === 'league1'
    ? SUPERLEAGUE_LEAGUE_1_STANDINGS
    : SUPERLEAGUE_LEAGUE_2_STANDINGS;
}

/**
 * LEAGUE 1 RESULTS — ALL RECORDED RESULTS FROM THE BEGINNING
 * Exact team names, scores, and (FORFEIT) markers preserved verbatim.
 */
export const SUPERLEAGUE_LEAGUE_1_RESULTS: SuperleaguePairingResult[] = [
  {
    id: 'l1-01-adab-avengers',
    division: 'league1',
    headerTitle: 'FC ADAB vs AVENGERS',
    teamAName: 'FC Adab',
    teamBName: 'Avengers',
    legs: [
      {
        legNumber: 1,
        teamAName: 'FC Adab',
        teamAScore: 1,
        teamBName: 'Avengers',
        teamBScore: 2,
        rawText: 'Match 1: FC Adab 1-2 Avengers',
      },
      {
        legNumber: 2,
        teamAName: 'FC Adab',
        teamAScore: 6,
        teamBName: 'Avengers',
        teamBScore: 1,
        rawText: 'Match 2: FC Adab 6-1 Avengers',
      },
    ],
  },
  {
    id: 'l1-02-capitan-hadikojast',
    division: 'league1',
    headerTitle: 'CAPITAN FC vs HADI KOJAST',
    teamAName: 'Capitan FC',
    teamBName: 'Hadi Kojast',
    legs: [
      {
        legNumber: 1,
        teamAName: 'Capitan FC',
        teamAScore: 2,
        teamBName: 'Hadi Kojast',
        teamBScore: 1,
        rawText: 'Match 1: Capitan FC 2-1 Hadi Kojast',
      },
      {
        legNumber: 2,
        teamAName: 'Capitan FC',
        teamAScore: 4,
        teamBName: 'Hadi Kojast',
        teamBScore: 0,
        rawText: 'Match 2: Capitan FC 4-0 Hadi Kojast',
      },
    ],
  },
  {
    id: 'l1-03-capitan-avengers',
    division: 'league1',
    headerTitle: 'CAPITAN FC vs AVENGERS',
    teamAName: 'Capitan FC',
    teamBName: 'Avengers',
    legs: [
      {
        legNumber: 1,
        teamAName: 'Capitan FC',
        teamAScore: 2,
        teamBName: 'Avengers',
        teamBScore: 0,
        rawText: 'Match 1: Capitan FC 2-0 Avengers',
      },
      {
        legNumber: 2,
        teamAName: 'Capitan FC',
        teamAScore: 2,
        teamBName: 'Avengers',
        teamBScore: 1,
        rawText: 'Match 2: Capitan FC 2-1 Avengers',
      },
    ],
  },
  {
    id: 'l1-04-vipers-adab',
    division: 'league1',
    headerTitle: 'VIPERS vs FC ADAB',
    teamAName: 'VIPERS',
    teamBName: 'FC Adab',
    legs: [
      {
        legNumber: 1,
        teamAName: 'VIPERS',
        teamAScore: 4,
        teamBName: 'FC Adab',
        teamBScore: 1,
        rawText: 'Match 1: VIPERS 4-1 FC Adab',
      },
      {
        legNumber: 2,
        teamAName: 'VIPERS',
        teamAScore: 1,
        teamBName: 'FC Adab',
        teamBScore: 1,
        rawText: 'Match 2: VIPERS 1-1 FC Adab',
      },
    ],
  },
  {
    id: 'l1-05-avengers-nooshmak',
    division: 'league1',
    headerTitle: 'AVENGERS vs NOOSHMAK',
    teamAName: 'Avengers',
    teamBName: 'Nooshmak',
    legs: [
      {
        legNumber: 1,
        teamAName: 'Avengers',
        teamAScore: 6,
        teamBName: 'Nooshmak',
        teamBScore: 1,
        rawText: 'Match 1: Avengers 6-1 Nooshmak',
      },
      {
        legNumber: 2,
        teamAName: 'Avengers',
        teamAScore: 3,
        teamBName: 'Nooshmak',
        teamBScore: 0,
        isForfeit: true,
        rawText: 'Match 2: Avengers 3-0 Nooshmak (FORFEIT)',
      },
    ],
  },
  {
    id: 'l1-06-vipers-achmaz',
    division: 'league1',
    headerTitle: 'VIPERS vs ACHMAZ',
    teamAName: 'VIPERS',
    teamBName: 'Achmaz',
    legs: [
      {
        legNumber: 1,
        teamAName: 'VIPERS',
        teamAScore: 3,
        teamBName: 'Achmaz',
        teamBScore: 0,
        isForfeit: true,
        rawText: 'Match 1: VIPERS 3-0 Achmaz (FORFEIT)',
      },
      {
        legNumber: 2,
        teamAName: 'VIPERS',
        teamAScore: 3,
        teamBName: 'Achmaz',
        teamBScore: 0,
        isForfeit: true,
        rawText: 'Match 2: VIPERS 3-0 Achmaz (FORFEIT)',
      },
    ],
  },
  {
    id: 'l1-07-avengers-achmaz',
    division: 'league1',
    headerTitle: 'AVENGERS vs ACHMAZ',
    teamAName: 'Avengers',
    teamBName: 'Achmaz',
    legs: [
      {
        legNumber: 1,
        teamAName: 'Avengers',
        teamAScore: 3,
        teamBName: 'Achmaz',
        teamBScore: 0,
        isForfeit: true,
        rawText: 'Match 1: Avengers 3-0 Achmaz (FORFEIT)',
      },
      {
        legNumber: 2,
        teamAName: 'Avengers',
        teamAScore: 3,
        teamBName: 'Achmaz',
        teamBScore: 0,
        isForfeit: true,
        rawText: 'Match 2: Avengers 3-0 Achmaz (FORFEIT)',
      },
    ],
  },
  {
    id: 'l1-08-vipers-hadikojast',
    division: 'league1',
    headerTitle: 'VIPERS vs HADI KOJAST',
    teamAName: 'VIPERS',
    teamBName: 'Hadi Kojast',
    legs: [
      {
        legNumber: 1,
        teamAName: 'VIPERS',
        teamAScore: 3,
        teamBName: 'Hadi Kojast',
        teamBScore: 0,
        isForfeit: true,
        rawText: 'Match 1: VIPERS 3-0 Hadi Kojast (FORFEIT)',
      },
      {
        legNumber: 2,
        teamAName: 'VIPERS',
        teamAScore: 3,
        teamBName: 'Hadi Kojast',
        teamBScore: 0,
        isForfeit: true,
        rawText: 'Match 2: VIPERS 3-0 Hadi Kojast (FORFEIT)',
      },
    ],
  },
  {
    id: 'l1-09-adab-capitan',
    division: 'league1',
    headerTitle: 'FC ADAB vs CAPITAN FC',
    teamAName: 'FC Adab',
    teamBName: 'Capitan FC',
    legs: [
      {
        legNumber: 1,
        teamAName: 'FC Adab',
        teamAScore: 3,
        teamBName: 'Capitan FC',
        teamBScore: 1,
        rawText: 'Match 1: FC Adab 3-1 Capitan FC',
      },
      {
        legNumber: 2,
        teamAName: 'FC Adab',
        teamAScore: 2,
        teamBName: 'Capitan FC',
        teamBScore: 1,
        rawText: 'Match 2: FC Adab 2-1 Capitan FC',
      },
    ],
  },
  {
    id: 'l1-10-adab-nooshmak',
    division: 'league1',
    headerTitle: 'FC ADAB vs NOOSHMAK',
    teamAName: 'FC Adab',
    teamBName: 'Nooshmak',
    legs: [
      {
        legNumber: 1,
        teamAName: 'FC Adab',
        teamAScore: 3,
        teamBName: 'Nooshmak',
        teamBScore: 0,
        isForfeit: true,
        rawText: 'Match 1: FC Adab 3-0 Nooshmak (FORFEIT)',
      },
      {
        legNumber: 2,
        teamAName: 'FC Adab',
        teamAScore: 3,
        teamBName: 'Nooshmak',
        teamBScore: 0,
        isForfeit: true,
        rawText: 'Match 2: FC Adab 3-0 Nooshmak (FORFEIT)',
      },
    ],
  },
  {
    id: 'l1-11-vipers-capitan',
    division: 'league1',
    headerTitle: 'VIPERS vs CAPITAN FC',
    teamAName: 'VIPERS',
    teamBName: 'Capitan FC',
    legs: [
      {
        legNumber: 1,
        teamAName: 'VIPERS',
        teamAScore: 2,
        teamBName: 'Capitan FC',
        teamBScore: 0,
        rawText: 'Match 1: VIPERS 2-0 Capitan FC',
      },
      {
        legNumber: 2,
        teamAName: 'VIPERS',
        teamAScore: 2,
        teamBName: 'Capitan FC',
        teamBScore: 1,
        rawText: 'Match 2: VIPERS 2-1 Capitan FC',
      },
    ],
  },
  {
    id: 'l1-12-avengers-hadikojast',
    division: 'league1',
    headerTitle: 'AVENGERS vs HADI KOJAST',
    teamAName: 'Avengers',
    teamBName: 'Hadi Kojast',
    legs: [
      {
        legNumber: 1,
        teamAName: 'Avengers',
        teamAScore: 3,
        teamBName: 'Hadi Kojast',
        teamBScore: 0,
        isForfeit: true,
        rawText: 'Match 1: Avengers 3-0 Hadi Kojast (FORFEIT)',
      },
      {
        legNumber: 2,
        teamAName: 'Avengers',
        teamAScore: 3,
        teamBName: 'Hadi Kojast',
        teamBScore: 0,
        isForfeit: true,
        rawText: 'Match 2: Avengers 3-0 Hadi Kojast (FORFEIT)',
      },
    ],
  },
  {
    id: 'l1-13-capitan-nooshmak',
    division: 'league1',
    headerTitle: 'CAPITAN FC vs NOOSHMAK',
    teamAName: 'Capitan FC',
    teamBName: 'Nooshmak',
    legs: [
      {
        legNumber: 1,
        teamAName: 'Capitan FC',
        teamAScore: 1,
        teamBName: 'Nooshmak',
        teamBScore: 0,
        rawText: 'Match 1: Capitan FC 1-0 Nooshmak',
      },
      {
        legNumber: 2,
        teamAName: 'Capitan FC',
        teamAScore: 5,
        teamBName: 'Nooshmak',
        teamBScore: 0,
        rawText: 'Match 2: Capitan FC 5-0 Nooshmak',
      },
    ],
  },
];

/**
 * LEAGUE 2 RESULTS — ALL RECORDED RESULTS FROM THE BEGINNING
 * Exact team names, scores, and (FORFEIT) markers preserved verbatim.
 */
export const SUPERLEAGUE_LEAGUE_2_RESULTS: SuperleaguePairingResult[] = [
  {
    id: 'l2-01-guardians-bedehkaran',
    division: 'league2',
    headerTitle: 'GUARDIANS vs BEDEHKARAN',
    teamAName: 'Guardians',
    teamBName: 'Bedehkaran',
    legs: [
      {
        legNumber: 1,
        teamAName: 'Guardians',
        teamAScore: 6,
        teamBName: 'Bedehkaran',
        teamBScore: 0,
        rawText: 'Match 1: Guardians 6-0 Bedehkaran',
      },
      {
        legNumber: 2,
        teamAName: 'Guardians',
        teamAScore: 3,
        teamBName: 'Bedehkaran',
        teamBScore: 0,
        isForfeit: true,
        rawText: 'Match 2: Guardians 3-0 Bedehkaran (FORFEIT)',
      },
    ],
  },
  {
    id: 'l2-02-shamooshak-wlfog',
    division: 'league2',
    headerTitle: 'SHAMOOSHAK vs WLF OG',
    teamAName: 'Shamooshak',
    teamBName: 'WLF OG',
    legs: [
      {
        legNumber: 1,
        teamAName: 'Shamooshak',
        teamAScore: 3,
        teamBName: 'WLF OG',
        teamBScore: 1,
        rawText: 'Match 1: Shamooshak 3-1 WLF OG',
      },
      {
        legNumber: 2,
        teamAName: 'Shamooshak',
        teamAScore: 5,
        teamBName: 'WLF OG',
        teamBScore: 0,
        rawText: 'Match 2: Shamooshak 5-0 WLF OG',
      },
    ],
  },
  {
    id: 'l2-03-messhahr-chaeekhoran',
    division: 'league2',
    headerTitle: 'MESSHAHR vs CHAEE KHORAN',
    teamAName: 'Messhahr',
    teamBName: 'Chaee Khoran',
    legs: [
      {
        legNumber: 1,
        teamAName: 'Messhahr',
        teamAScore: 0,
        teamBName: 'Chaee Khoran',
        teamBScore: 3,
        rawText: 'Match 1: Messhahr 0-3 Chaee Khoran',
      },
      {
        legNumber: 2,
        teamAName: 'Messhahr',
        teamAScore: 2,
        teamBName: 'Chaee Khoran',
        teamBScore: 1,
        rawText: 'Match 2: Messhahr 2-1 Chaee Khoran',
      },
    ],
  },
  {
    id: 'l2-04-aftabesazi-wlfog',
    division: 'league2',
    headerTitle: 'AFTABESAZI vs WLF OG',
    teamAName: 'Aftabesazi',
    teamBName: 'WLF OG',
    legs: [
      {
        legNumber: 1,
        teamAName: 'Aftabesazi',
        teamAScore: 6,
        teamBName: 'WLF OG',
        teamBScore: 0,
        rawText: 'Match 1: Aftabesazi 6-0 WLF OG',
      },
      {
        legNumber: 2,
        teamAName: 'Aftabesazi',
        teamAScore: 6,
        teamBName: 'WLF OG',
        teamBScore: 1,
        rawText: 'Match 2: Aftabesazi 6-1 WLF OG',
      },
    ],
  },
  {
    id: 'l2-05-nooshmak-achmaz',
    division: 'league2',
    headerTitle: 'NOOSHMAK vs ACHMAZ',
    teamAName: 'Nooshmak',
    teamBName: 'Achmaz',
    legs: [
      {
        legNumber: 1,
        teamAName: 'Nooshmak',
        teamAScore: 1,
        teamBName: 'Achmaz',
        teamBScore: 0,
        rawText: 'Match 1: Nooshmak 1-0 Achmaz',
      },
      {
        legNumber: 2,
        teamAName: 'Nooshmak',
        teamAScore: 0,
        teamBName: 'Achmaz',
        teamBScore: 1,
        rawText: 'Match 2: Nooshmak 0-1 Achmaz',
      },
    ],
  },
  {
    id: 'l2-06-shamooshak-chaeekhoran',
    division: 'league2',
    headerTitle: 'SHAMOOSHAK vs CHAEE KHORAN',
    teamAName: 'Shamooshak',
    teamBName: 'Chaee Khoran',
    legs: [
      {
        legNumber: 1,
        teamAName: 'Shamooshak',
        teamAScore: 2,
        teamBName: 'Chaee Khoran',
        teamBScore: 1,
        rawText: 'Match 1: Shamooshak 2-1 Chaee Khoran',
      },
      {
        legNumber: 2,
        teamAName: 'Shamooshak',
        teamAScore: 1,
        teamBName: 'Chaee Khoran',
        teamBScore: 0,
        rawText: 'Match 2: Shamooshak 1-0 Chaee Khoran',
      },
    ],
  },
  {
    id: 'l2-07-nooshmak-hadikojast',
    division: 'league2',
    headerTitle: 'NOOSHMAK SAZI vs HADI KOJAST',
    teamAName: 'Nooshmak Sazi',
    teamBName: 'Hadi Kojast',
    legs: [
      {
        legNumber: 1,
        teamAName: 'Nooshmak Sazi',
        teamAScore: 3,
        teamBName: 'Hadi Kojast',
        teamBScore: 0,
        isForfeit: true,
        rawText: 'Match 1: Nooshmak Sazi 3-0 Hadi Kojast (FORFEIT)',
      },
      {
        legNumber: 2,
        teamAName: 'Nooshmak Sazi',
        teamAScore: 3,
        teamBName: 'Hadi Kojast',
        teamBScore: 0,
        isForfeit: true,
        rawText: 'Match 2: Nooshmak Sazi 3-0 Hadi Kojast (FORFEIT)',
      },
    ],
  },
  {
    id: 'l2-08-achmaz-hadikojast',
    division: 'league2',
    headerTitle: 'ACHMAZ vs HADI KOJAST',
    teamAName: 'Achmaz',
    teamBName: 'Hadi Kojast',
    legs: [
      {
        legNumber: 1,
        teamAName: 'Achmaz',
        teamAScore: 3,
        teamBName: 'Hadi Kojast',
        teamBScore: 0,
        isForfeit: true,
        rawText: 'Match 1: Achmaz 3-0 Hadi Kojast (FORFEIT)',
      },
      {
        legNumber: 2,
        teamAName: 'Achmaz',
        teamAScore: 3,
        teamBName: 'Hadi Kojast',
        teamBScore: 0,
        isForfeit: true,
        rawText: 'Match 2: Achmaz 3-0 Hadi Kojast (FORFEIT)',
      },
    ],
  },
  {
    id: 'l2-09-aftabesazi-bedehkaran',
    division: 'league2',
    headerTitle: 'AFTABESAZI vs BEDEHKARAN',
    teamAName: 'Aftabesazi',
    teamBName: 'Bedehkaran',
    legs: [
      {
        legNumber: 1,
        teamAName: 'Aftabesazi',
        teamAScore: 3,
        teamBName: 'Bedehkaran',
        teamBScore: 0,
        isForfeit: true,
        rawText: 'Match 1: Aftabesazi 3-0 Bedehkaran (FORFEIT)',
      },
      {
        legNumber: 2,
        teamAName: 'Aftabesazi',
        teamAScore: 3,
        teamBName: 'Bedehkaran',
        teamBScore: 0,
        isForfeit: true,
        rawText: 'Match 2: Aftabesazi 3-0 Bedehkaran (FORFEIT)',
      },
    ],
  },
  {
    id: 'l2-10-guardians-messhahr',
    division: 'league2',
    headerTitle: 'GUARDIANS vs MESSHAHR',
    teamAName: 'Guardians',
    teamBName: 'Messhahr',
    legs: [
      {
        legNumber: 1,
        teamAName: 'Guardians',
        teamAScore: 1,
        teamBName: 'Messhahr',
        teamBScore: 1,
        rawText: 'Match 1: Guardians 1-1 Messhahr',
      },
      {
        legNumber: 2,
        teamAName: 'Guardians',
        teamAScore: 1,
        teamBName: 'Messhahr',
        teamBScore: 1,
        rawText: 'Match 2: Guardians 1-1 Messhahr',
      },
    ],
  },
  {
    id: 'l2-11-shamooshak-guardians',
    division: 'league2',
    headerTitle: 'SHAMOOSHAK vs GUARDIANS',
    teamAName: 'Shamooshak',
    teamBName: 'Guardians',
    legs: [
      {
        legNumber: 1,
        teamAName: 'Shamooshak',
        teamAScore: 0,
        teamBName: 'Guardians',
        teamBScore: 0,
        rawText: 'Match 1: Shamooshak 0-0 Guardians',
      },
      {
        legNumber: 2,
        teamAName: 'Shamooshak',
        teamAScore: 3,
        teamBName: 'Guardians',
        teamBScore: 0,
        rawText: 'Match 2: Shamooshak 3-0 Guardians',
      },
    ],
  },
  {
    id: 'l2-12-chaeekhoran-wlfog',
    division: 'league2',
    headerTitle: 'CHAEE KHORAN vs WLF OG',
    teamAName: 'Chaee Khoran',
    teamBName: 'WLF OG',
    legs: [
      {
        legNumber: 1,
        teamAName: 'Chaee Khoran',
        teamAScore: 3,
        teamBName: 'WLF OG',
        teamBScore: 0,
        isForfeit: true,
        rawText: 'Match 1: Chaee Khoran 3-0 WLF OG (FORFEIT)',
      },
      {
        legNumber: 2,
        teamAName: 'Chaee Khoran',
        teamAScore: 3,
        teamBName: 'WLF OG',
        teamBScore: 0,
        isForfeit: true,
        rawText: 'Match 2: Chaee Khoran 3-0 WLF OG (FORFEIT)',
      },
    ],
  },
  {
    id: 'l2-13-messhahr-bedehkaran',
    division: 'league2',
    headerTitle: 'MESSHAHR vs BEDEHKARAN',
    teamAName: 'Messhahr',
    teamBName: 'Bedehkaran',
    legs: [
      {
        legNumber: 1,
        teamAName: 'Messhahr',
        teamAScore: 3,
        teamBName: 'Bedehkaran',
        teamBScore: 0,
        isForfeit: true,
        rawText: 'Match 1: Messhahr 3-0 Bedehkaran (FORFEIT)',
      },
      {
        legNumber: 2,
        teamAName: 'Messhahr',
        teamAScore: 3,
        teamBName: 'Bedehkaran',
        teamBScore: 0,
        isForfeit: true,
        rawText: 'Match 2: Messhahr 3-0 Bedehkaran (FORFEIT)',
      },
    ],
  },
  {
    id: 'l2-14-shamooshak-bedehkaran',
    division: 'league2',
    headerTitle: 'SHAMOOSHAK vs BEDEHKARAN',
    teamAName: 'Shamooshak',
    teamBName: 'Bedehkaran',
    legs: [
      {
        legNumber: 1,
        teamAName: 'Shamooshak',
        teamAScore: 3,
        teamBName: 'Bedehkaran',
        teamBScore: 0,
        isForfeit: true,
        rawText: 'Match 1: Shamooshak 3-0 Bedehkaran (FORFEIT)',
      },
      {
        legNumber: 2,
        teamAName: 'Shamooshak',
        teamAScore: 3,
        teamBName: 'Bedehkaran',
        teamBScore: 0,
        isForfeit: true,
        rawText: 'Match 2: Shamooshak 3-0 Bedehkaran (FORFEIT)',
      },
    ],
  },
  {
    id: 'l2-15-aftabesazi-chaeekhoran',
    division: 'league2',
    headerTitle: 'AFTABESAZI vs CHAEE KHORAN',
    teamAName: 'Aftabesazi',
    teamBName: 'Chaee Khoran',
    legs: [
      {
        legNumber: 1,
        teamAName: 'Aftabesazi',
        teamAScore: 4,
        teamBName: 'Chaee Khoran',
        teamBScore: 3,
        rawText: 'Match 1: Aftabesazi 4-3 Chaee Khoran',
      },
      {
        legNumber: 2,
        teamAName: 'Aftabesazi',
        teamAScore: 1,
        teamBName: 'Chaee Khoran',
        teamBScore: 1,
        rawText: 'Match 2: Aftabesazi 1-1 Chaee Khoran',
      },
    ],
  },
  {
    id: 'l2-16-guardians-chaeekhoran',
    division: 'league2',
    headerTitle: 'GUARDIANS vs CHAEE KHORAN',
    teamAName: 'Guardians',
    teamBName: 'Chaee Khoran',
    legs: [
      {
        legNumber: 1,
        teamAName: 'Guardians',
        teamAScore: 2,
        teamBName: 'Chaee Khoran',
        teamBScore: 0,
        rawText: 'Match 1: Guardians 2-0 Chaee Khoran',
      },
      {
        legNumber: 2,
        teamAName: 'Guardians',
        teamAScore: 1,
        teamBName: 'Chaee Khoran',
        teamBScore: 0,
        rawText: 'Match 2: Guardians 1-0 Chaee Khoran',
      },
    ],
  },
  {
    id: 'l2-17-guardians-wlfog',
    division: 'league2',
    headerTitle: 'GUARDIANS vs WLF OG',
    teamAName: 'Guardians',
    teamBName: 'WLF OG',
    legs: [
      {
        legNumber: 1,
        teamAName: 'Guardians',
        teamAScore: 3,
        teamBName: 'WLF OG',
        teamBScore: 0,
        isForfeit: true,
        rawText: 'Match 1: Guardians 3-0 WLF OG (FORFEIT)',
      },
      {
        legNumber: 2,
        teamAName: 'Guardians',
        teamAScore: 3,
        teamBName: 'WLF OG',
        teamBScore: 0,
        isForfeit: true,
        rawText: 'Match 2: Guardians 3-0 WLF OG (FORFEIT)',
      },
    ],
  },
  {
    id: 'l2-18-messhahr-aftabesazi',
    division: 'league2',
    headerTitle: 'MESSHAHR vs AFTABESAZI',
    teamAName: 'Messhahr',
    teamBName: 'Aftabesazi',
    legs: [
      {
        legNumber: 1,
        teamAName: 'Messhahr',
        teamAScore: 0,
        teamBName: 'Aftabesazi',
        teamBScore: 3,
        isForfeit: true,
        rawText: 'Match 1: Messhahr 0-3 Aftabesazi (FORFEIT)',
      },
      {
        legNumber: 2,
        teamAName: 'Messhahr',
        teamAScore: 0,
        teamBName: 'Aftabesazi',
        teamBScore: 3,
        isForfeit: true,
        rawText: 'Match 2: Messhahr 0-3 Aftabesazi (FORFEIT)',
      },
    ],
  },
];

export const SUPERLEAGUE_SORTED_RESULTS: SuperleaguePairingResult[] = [
  ...SUPERLEAGUE_LEAGUE_1_RESULTS,
  ...SUPERLEAGUE_LEAGUE_2_RESULTS,
];

function buildScheduledPairing(
  week: number,
  division: SuperleagueDivisionId,
  teamAId: string,
  teamAName: string,
  teamBId: string,
  teamBName: string
): SuperleagueScheduledPairing {
  return {
    id: `sched-w${week}-${division}-${teamAId}-${teamBId}`,
    week,
    division,
    teamAId,
    teamAName,
    teamBId,
    teamBName,
  };
}

export const SUPERLEAGUE_WEEKLY_SCHEDULE: SuperleagueWeekSchedule[] = [
  {
    week: 1,
    status: 'COMPLETED',
    league1Rest: 'VIPERS',
    league2Rest: 'AFTABESAZI',
    league1Pairings: [
      buildScheduledPairing(1, 'league1', 'nooshmak', 'NOOSHMAK', 'achmaz', 'ACHMAZ'),
      buildScheduledPairing(1, 'league1', 'avengers', 'AVENGERS', 'adab', 'ADAB'),
      buildScheduledPairing(1, 'league1', 'capitan', 'CAPITAN', 'hadi-kojast', 'HADI KOJAST'),
    ],
    league2Pairings: [
      buildScheduledPairing(1, 'league2', 'shamooshak', 'SHAMOOSHAK', 'wlf-og', 'WLF OG'),
      buildScheduledPairing(1, 'league2', 'guardians', 'GUARDIANS', 'bedehkaran', 'BEDEHKAR'),
      buildScheduledPairing(1, 'league2', 'messhahr', 'MESSHAHR', 'chaeekhoran', 'CHAEE KHORAN'),
    ],
  },
  {
    week: 2,
    status: 'COMPLETED',
    league1Rest: 'ADAB',
    league2Rest: 'BEDEHKAR',
    league1Pairings: [
      buildScheduledPairing(2, 'league1', 'vipers', 'VIPERS', 'achmaz', 'ACHMAZ'),
      buildScheduledPairing(2, 'league1', 'nooshmak', 'NOOSHMAK', 'hadi-kojast', 'HADI KOJAST'),
      buildScheduledPairing(2, 'league1', 'avengers', 'AVENGERS', 'capitan', 'CAPITAN'),
    ],
    league2Pairings: [
      buildScheduledPairing(2, 'league2', 'aftabesazi', 'AFTABESAZI', 'wlf-og', 'WLF OG'),
      buildScheduledPairing(2, 'league2', 'shamooshak', 'SHAMOOSHAK', 'chaeekhoran', 'CHAEE KHORAN'),
      buildScheduledPairing(2, 'league2', 'guardians', 'GUARDIANS', 'messhahr', 'MESSHAHR'),
    ],
  },
  {
    week: 3,
    status: 'COMPLETED',
    league1Rest: 'CAPITAN',
    league2Rest: 'MESSHAHR',
    league1Pairings: [
      buildScheduledPairing(3, 'league1', 'vipers', 'VIPERS', 'adab', 'ADAB'),
      buildScheduledPairing(3, 'league1', 'achmaz', 'ACHMAZ', 'hadi-kojast', 'HADI KOJAST'),
      buildScheduledPairing(3, 'league1', 'nooshmak', 'NOOSHMAK', 'avengers', 'AVENGERS'),
    ],
    league2Pairings: [
      buildScheduledPairing(3, 'league2', 'aftabesazi', 'AFTABESAZI', 'bedehkaran', 'BEDEHKAR'),
      buildScheduledPairing(3, 'league2', 'wlf-og', 'WLF OG', 'chaeekhoran', 'CHAEE KHORAN'),
      buildScheduledPairing(3, 'league2', 'shamooshak', 'SHAMOOSHAK', 'guardians', 'GUARDIANS'),
    ],
  },
  {
    week: 4,
    status: 'COMPLETED',
    league1Rest: 'NOOSHMAK',
    league2Rest: 'SHAMOOSHAK',
    league1Pairings: [
      buildScheduledPairing(4, 'league1', 'vipers', 'VIPERS', 'hadi-kojast', 'HADI KOJAST'),
      buildScheduledPairing(4, 'league1', 'adab', 'ADAB', 'capitan', 'CAPITAN'),
      buildScheduledPairing(4, 'league1', 'achmaz', 'ACHMAZ', 'avengers', 'AVENGERS'),
    ],
    league2Pairings: [
      buildScheduledPairing(4, 'league2', 'aftabesazi', 'AFTABESAZI', 'chaeekhoran', 'CHAEE KHORAN'),
      buildScheduledPairing(4, 'league2', 'bedehkaran', 'BEDEHKAR', 'messhahr', 'MESSHAHR'),
      buildScheduledPairing(4, 'league2', 'wlf-og', 'WLF OG', 'guardians', 'GUARDIANS'),
    ],
  },
  {
    week: 5,
    status: 'COMPLETED',
    league1Rest: 'ACHMAZ',
    league2Rest: 'WLF OG',
    league1Pairings: [
      buildScheduledPairing(5, 'league1', 'vipers', 'VIPERS', 'capitan', 'CAPITAN'),
      buildScheduledPairing(5, 'league1', 'hadi-kojast', 'HADI KOJAST', 'avengers', 'AVENGERS'),
      buildScheduledPairing(5, 'league1', 'adab', 'ADAB', 'nooshmak', 'NOOSHMAK'),
    ],
    league2Pairings: [
      buildScheduledPairing(5, 'league2', 'aftabesazi', 'AFTABESAZI', 'messhahr', 'MESSHAHR'),
      buildScheduledPairing(5, 'league2', 'chaeekhoran', 'CHAEE KHORAN', 'guardians', 'GUARDIANS'),
      buildScheduledPairing(5, 'league2', 'bedehkaran', 'BEDEHKAR', 'shamooshak', 'SHAMOOSHAK'),
    ],
  },
  {
    week: 6,
    status: 'IN_PROGRESS',
    league1Rest: 'HADI KOJAST',
    league2Rest: 'CHAEE KHORAN',
    league1Pairings: [
      buildScheduledPairing(6, 'league1', 'vipers', 'VIPERS', 'avengers', 'AVENGERS'),
      buildScheduledPairing(6, 'league1', 'capitan', 'CAPITAN', 'nooshmak', 'NOOSHMAK'),
      buildScheduledPairing(6, 'league1', 'adab', 'ADAB', 'achmaz', 'ACHMAZ'),
    ],
    league2Pairings: [
      buildScheduledPairing(6, 'league2', 'aftabesazi', 'AFTABESAZI', 'guardians', 'GUARDIANS'),
      buildScheduledPairing(6, 'league2', 'messhahr', 'MESSHAHR', 'shamooshak', 'SHAMOOSHAK'),
      buildScheduledPairing(6, 'league2', 'bedehkaran', 'BEDEHKAR', 'wlf-og', 'WLF OG'),
    ],
  },
  {
    week: 7,
    status: 'UPCOMING',
    league1Rest: 'AVENGERS',
    league2Rest: 'GUARDIANS',
    league1Pairings: [
      buildScheduledPairing(7, 'league1', 'vipers', 'VIPERS', 'nooshmak', 'NOOSHMAK'),
      buildScheduledPairing(7, 'league1', 'capitan', 'CAPITAN', 'achmaz', 'ACHMAZ'),
      buildScheduledPairing(7, 'league1', 'hadi-kojast', 'HADI KOJAST', 'adab', 'ADAB'),
    ],
    league2Pairings: [
      buildScheduledPairing(7, 'league2', 'aftabesazi', 'AFTABESAZI', 'shamooshak', 'SHAMOOSHAK'),
      buildScheduledPairing(7, 'league2', 'messhahr', 'MESSHAHR', 'wlf-og', 'WLF OG'),
      buildScheduledPairing(7, 'league2', 'chaeekhoran', 'CHAEE KHORAN', 'bedehkaran', 'BEDEHKAR'),
    ],
  },
];

/**
 * FC27 OFFICIAL TEAM RANKING (EXACT ORDER & SPELLING — 01 TO 17)
 */
const RAW_FC27_RANKED_TEAMS: { id: string; name: string; monogram: string; accentColor: string; secondaryColor: string }[] = [
  { id: 'algoorg', name: 'ALGOORG', monogram: 'ALG', accentColor: '#D4AF37', secondaryColor: '#FEF08A' },
  { id: 'soroush-fc', name: 'SOROUSH FC', monogram: 'SFC', accentColor: '#3B82F6', secondaryColor: '#93C5FD' },
  { id: 'invaderz', name: 'INVADERZ', monogram: 'INV', accentColor: '#245BFF', secondaryColor: '#60A5FA' },
  { id: 'azadi', name: 'AZADI', monogram: 'AZD', accentColor: '#A855F7', secondaryColor: '#E9D5FF' },
  { id: 'shamooshak', name: 'SHAMOOSHAK', monogram: 'SHM', accentColor: '#F59E0B', secondaryColor: '#FDE68A' },
  { id: 'warriors', name: 'WARRIORS', monogram: 'WAR', accentColor: '#8B5CF6', secondaryColor: '#DDD6FE' },
  { id: 'madridtvshow', name: 'MADRIDTVSHOW', monogram: 'MTV', accentColor: '#EAB308', secondaryColor: '#FEF08A' },
  { id: 'madeingod', name: 'MADEINGOD', monogram: 'MIG', accentColor: '#6366F1', secondaryColor: '#C7D2FE' },
  { id: 'achmaz-fc', name: 'ACHMAZ FC', monogram: 'AFC', accentColor: '#EC4899', secondaryColor: '#FBCFE8' },
  { id: 'aftabe', name: 'AFTABE', monogram: 'AFT', accentColor: '#14B8A6', secondaryColor: '#99F6E4' },
  { id: 'guardians', name: 'GUARDIANS', monogram: 'GRD', accentColor: '#0EA5E9', secondaryColor: '#BAE6FD' },
  { id: 'verbos', name: 'VERBOS', monogram: 'VRB', accentColor: '#10B981', secondaryColor: '#A7F3D0' },
  { id: 'shift-delete', name: 'SHIFT DELETE', monogram: 'SHD', accentColor: '#F43F5E', secondaryColor: '#FECDD3' },
  { id: 'battering-ram', name: 'BATTERING RAM', monogram: 'BTR', accentColor: '#F97316', secondaryColor: '#FED7AA' },
  { id: 'godly', name: 'GODLY', monogram: 'GDL', accentColor: '#8B5CF6', secondaryColor: '#DDD6FE' },
  { id: 'caspian', name: 'CASPIAN', monogram: 'CSP', accentColor: '#06B6D4', secondaryColor: '#A5F3FC' },
  { id: 'adabfc', name: 'ADABFC', monogram: 'ADB', accentColor: '#3B82F6', secondaryColor: '#BFDBFE' },
];

export const INITIAL_REGISTERED_CLUBS: RegisteredClub[] = RAW_FC27_RANKED_TEAMS.map((team, idx) => {
  const rankNum = idx + 1;
  const slotNumber = String(rankNum).padStart(2, '0');
  return {
    id: team.id,
    slotNumber,
    licenseCode: `TM-FC27-${String(rankNum).padStart(3, '0')}`,
    name: team.name,
    monogram: team.monogram,
    accentColor: team.accentColor,
    secondaryColor: team.secondaryColor,
    registrationStatus: 'CONFIRMED',
    divisionEn: rankNum <= 5 ? 'Top 5 Tier' : rankNum <= 10 ? 'Top 10 Tier' : 'Official Ranked',
    divisionFa: rankNum <= 5 ? '۵ تیم برتر' : rankNum <= 10 ? '۱۰ تیم برتر' : 'رنکینگ رسمی',
    rosterFormat: 'FC 27',
    competitions: ['FC27 TEAM RANKING'],
    seasonCycle: 'FC 27',
    trophies: [],
  };
});

export const INITIAL_NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'superleague-infinity-launch',
    referenceCode: 'SUPERLEAGUE INFINITY',
    category: 'SUPERLEAGUE',
    categoryFa: 'سوپرلیگ اینفینیتی',
    statusBadgeEn: 'LIVE STANDINGS & RESULTS',
    statusBadgeFa: 'جدول و نتایج زنده',
    titleEn: 'SUPERLEAGUE INFINITY — League 1 & League 2 Standings & Match Results',
    titleFa: '🚨 جدول رده‌بندی و نتایج رسمی SUPERLEAGUE INFINITY (لیگ ۱ و لیگ ۲) ⚡️',
    summaryEn:
      'Official match results for Weeks 1–3 and live standings tables for League 1 and League 2 are now updated.',
    summaryFa:
      '🤍 نتایج رسمی بازی‌های هفته اول تا سوم و جدول رده‌بندی لیگ ۱ و لیگ ۲ سوپرلیگ اینفینیتی بروزرسانی شد.',
    bodyEn: [
      '🚨 Pro Clubs SUPERLEAGUE INFINITY is officially underway across League 1 and League 2! ⚡️',
      '🤍 League 1 Teams: VIPERS, NOOSHMAK SAZI, AVENGERS, CAPITAN FC, HADI KOJAST, FC ADAB, ACHMAZ.',
      '🤍 League 2 Teams: AFTABESAZI, SHAMOOSHAK, GUARDIANS, MESSHAHR, CHAEE KHORAN, BEDEHKARAN, WLF OG.',
      '🤍 Teams compete in two-legged (Match 1 & Match 2) fixtures across 7 official matchweeks.',
      '☠️ CHAMPIONS SUPERCUP — At the conclusion of the leagues, the league champions will meet in a special Supercup showdown to determine the ultimate champion 💞',
    ],
    bodyFa: [
      '🚨 رقابت‌های لیگ پروکلاب SUPERLEAGUE INFINITY در دو سطح لیگ ۱ و لیگ ۲ در حال برگزاری است! ⚡️',
      '🤍 تیم‌های لیگ ۱: VIPERS، NOOSHMAK SAZI، AVENGERS، CAPITAN FC، HADI KOJAST، FC ADAB و ACHMAZ.',
      '🤍 تیم‌های لیگ ۲: AFTABESAZI، SHAMOOSHAK، GUARDIANS، MESSHAHR، CHAEE KHORAN، BEDEHKARAN و WLF OG.',
      '🤍 در پایان مسابقات، تیم‌ها بر اساس نتایج و امتیازات کسب‌شده در جدول رده‌بندی قرار می‌گیرند و قهرمان‌های دو لیگ در دیدار ویژه سوپرکاپ قهرمانان به مصاف هم می‌روند 🔥',
    ],
    publishedLabelEn: 'SUPERLEAGUE INFINITY · LIVE',
    publishedLabelFa: 'سوپرلیگ اینفینیتی • بروزرسانی جدول',
    readTimeEn: '2 min',
    readTimeFa: '۲ دقیقه',
    imageAsset: '/assets/aistudio/IMG_2063_2fed4ba6.jpeg',
    registrationUrl: 'https://t.me/Perez_Himself',
    telegramChannels: [
      { label: '@TM_Proclubs', url: 'https://t.me/TM_Proclubs' },
    ],
  },
  {
    id: 'tm-globe-ceremony-announcement',
    referenceCode: 'TM GLOBE — OFFICIAL',
    category: 'OFFICIAL ANNOUNCEMENT',
    categoryFa: 'مراسم TM GLOBE',
    statusBadgeEn: '10 AWARDS',
    statusBadgeFa: '۱۰ جایزه فردی',
    titleEn: 'TM GLOBE & Ballon d’Or — Official Individual Honors',
    titleFa: 'مراسم TM GLOBE — تقدیر از برترین بازیکنان و مربیان سال',
    summaryEn:
      'Honoring the top players and managers of the past year across 10 official individual categories based on tournament performance.',
    summaryFa:
      'این مراسم با هدف تقدیر از برترین بازیکنان و مربیان سال گذشته در ۱۰ بخش مختلف فردی برگزار می‌شود.',
    bodyEn: [
      'TM GLOBE honors the best players and managers of the past year across 10 official award categories: Ballon d’Or, Copa Trophy, Golden Boot, Puskas Award, Yashin Award, Best Playmaker, Manager OTY, Best Defender, Gerd Muller, and Best Midfielder.',
      'Nominees and rankings are evaluated based on official tournaments organized by TMPROCLUBS since the beginning of the year.',
      'Managers and top community figures submit their official rankings to ensure a comprehensive and fair individual evaluation.',
    ],
    bodyFa: [
      '⚪️ این مراسم با هدف تقدیر از برترین بازیکنان و مربیان سال گذشته برگزار خواهد شد و جوایز فردی در ۱۰ بخش مختلف اهدا می‌شوند.',
      'ملاک نامزدها و نفرات برتر، تورنمنت‌های برگزار شده توسط مجموعه از اول سال خواهد بود.',
      '🥇 TM GLOBE — MORE THAN A GAME',
    ],
    publishedLabelEn: 'TM GLOBE · OFFICIAL',
    publishedLabelFa: 'TM GLOBE • اطلاعیه رسمی',
    readTimeEn: '1 min',
    readTimeFa: '۱ دقیقه',
    imageAsset: OFFICIAL_ASSETS.tmGlobeBallonDor,
    telegramChannels: [
      { label: '@TM_Proclubs', url: 'https://t.me/TM_Proclubs' },
    ],
  },
];

/**
 * TM GLOBE — 10 OFFICIAL INDIVIDUAL AWARD CATEGORIES & NOMINEES
 */
export const BALLON_DOR_CATEGORIES: BallonDorCategory[] = [
  {
    id: 'ballon-dor',
    code: 'TMG-01',
    group: 'OVERALL',
    groupLabelEn: 'Supreme Individual Honor',
    groupLabelFa: 'جایزه اصلی سال',
    titleEn: 'BALLON D’OR',
    titleFa: 'توپ طلا (BALLON D’OR)',
    subtitleEn: 'PLAYER OF THE YEAR — 36 NOMINEES',
    subtitleFa: 'برترین بازیکن سال — ۳۶ نامزد رسمی',
    posterImage: OFFICIAL_ASSETS.tmGlobeBallonDor,
    nominees: [
      'Arshiya Hajipoor',
      'Milad Esbat',
      'Kachal',
      'Mmd gorji',
      'Arian MD',
      'Beny2048',
      'Foadfof',
      'ParsaXbio',
      'Siiikh',
      'Alihosseini11',
      'Amir Shakeri',
      'Mosi',
      'MatadorPunisher',
      'EasyFar',
      'Country Roham',
      'Parsa Madayeni',
      'Blackstam',
      'Mani nikou',
      'Rashford',
      'Arefsp',
      'Matiniam',
      'Miiikh',
      'Ariandan',
      'Ehsan Raeisi',
      'Babakopp',
      'AlirezaSrj',
      'JustLearnBro',
      'Mobinmhz',
      'HosseinArya',
      'Farzadfk',
      'AliRev',
      'Lebron23',
      'ArmanX95',
      'Sa1rosh',
      'B1SCIT',
      'Moryariyafar',
    ],
  },
  {
    id: 'copa-trophy',
    code: 'TMG-02',
    group: 'OVERALL',
    groupLabelEn: 'Young Player of the Year',
    groupLabelFa: 'پدیده و استعداد برتر سال',
    titleEn: 'COPA TROPHY',
    titleFa: 'جایزه کوپا (COPA TROPHY)',
    subtitleEn: 'YOUNG PLAYER OF THE YEAR · BEST TALENT',
    subtitleFa: 'بهترین بازیکن جوان و استعداد برتر سال',
    posterImage: OFFICIAL_ASSETS.tmGlobeCopa,
    nominees: [
      'SoheilSoh',
      'Hosi',
      'Arshiamo',
      'Atosh',
      'ArmanGG',
      'TahaRez',
      'ParsaXbio',
      'Bisc1t',
      'Ramtin007',
      'ParsaPL',
    ],
  },
  {
    id: 'gerd-muller',
    code: 'TMG-03',
    group: 'POSITIONAL',
    groupLabelEn: 'Attacking Honor',
    groupLabelFa: 'بهترین مهاجم و گلزن',
    titleEn: 'GERD MULLER',
    titleFa: 'جایزه گرد مولر (GERD MULLER)',
    subtitleEn: 'THE GOAL MACHINE AWARD',
    subtitleFa: 'ماشین گلزنی سال',
    posterImage: OFFICIAL_ASSETS.tmGlobeGerdMuller,
    nominees: [
      'ParsaMadayeni',
      'Shakeri',
      'XmamadX',
      'Mmdgorji',
      'Ehsanraeasi',
      'Arianmd',
      'Armanx95',
      'Ariandan',
      'Sa1rosh',
      'Erfanezkat',
    ],
  },
  {
    id: 'best-midfielder',
    code: 'TMG-04',
    group: 'POSITIONAL',
    groupLabelEn: 'Midfield Honor',
    groupLabelFa: 'بهترین هافبک سال',
    titleEn: 'BEST MIDFIELDER',
    titleFa: 'بهترین هافبک (MIDFIELD MAESTRO)',
    subtitleEn: 'MIDFIELD MAESTRO AWARD',
    subtitleFa: 'رهبر میانه میدان',
    posterImage: OFFICIAL_ASSETS.tmGlobeMidfielder,
    nominees: [
      'Mobinmhz',
      'Lebron23',
      'Mosi',
      'ManiNikou',
      'MoryAriyafar',
      'Matianam',
      'MiladEsbat',
      'Reverse',
      'Countryroham',
      'HamidS',
    ],
  },
  {
    id: 'best-defender',
    code: 'TMG-05',
    group: 'POSITIONAL',
    groupLabelEn: 'Defensive Honor',
    groupLabelFa: 'بهترین مدافع سال',
    titleEn: 'BEST DEFENDER',
    titleFa: 'بهترین مدافع (BEST DEFENDER)',
    subtitleEn: 'RECOGNIZING STRENGTH, DISCIPLINE & IMPACT',
    subtitleFa: 'قدرت، نظم و تاثیرگذاری دفاعی',
    posterImage: OFFICIAL_ASSETS.tmGlobeDefender,
    nominees: [
      'Matador Punisher',
      'Kachal',
      'BlackStam',
      'Nakhoda Arshia',
      'Arian2839',
      'Mahantoti',
      'Reza Predator',
      'Sikh',
      'SinaSoh',
      'Mehdad',
    ],
  },
  {
    id: 'yashin-award',
    code: 'TMG-06',
    group: 'POSITIONAL',
    groupLabelEn: 'Goalkeeping Honor',
    groupLabelFa: 'بهترین دروازه‌بان سال',
    titleEn: 'YASHIN AWARD',
    titleFa: 'جایزه یاشین (YASHIN AWARD)',
    subtitleEn: 'GUARDIAN OF THE GOAL',
    subtitleFa: 'برترین دروازه‌بان سال',
    posterImage: OFFICIAL_ASSETS.tmGlobeYashin,
    nominees: [
      'Foad',
      'FAR',
      'Poco',
      'ArvinBZF',
      'Soheilsoh',
      'Alichiila',
      'AriaPRG',
      'ItzAbol',
      'Defender1001',
      'Babakopp',
    ],
  },
  {
    id: 'manager-oty',
    code: 'TMG-07',
    group: 'LEADERSHIP',
    groupLabelEn: 'Managerial Honor',
    groupLabelFa: 'بهترین منیجر سال',
    titleEn: 'MANAGER OTY',
    titleFa: 'بهترین منیجر سال (MANAGER OTY)',
    subtitleEn: 'THE ARCHITECT OF VICTORY',
    subtitleFa: 'معمار پیروزی — برترین مربی و منیجر سال',
    posterImage: OFFICIAL_ASSETS.tmGlobeManager,
    nominees: [
      'Ariandan (INV)',
      'Babakopp (MES)',
      'Miladesbat (PSW)',
      'Madayeni (DAY)',
      'Revers (MTV)',
      'Mani nikou (ALN)',
      'Farzad (TTN)',
      'ReXaZ (MNC)',
    ],
  },
  {
    id: 'golden-boot',
    code: 'TMG-08',
    group: 'POSITIONAL',
    groupLabelEn: 'Top Scorer Honor',
    groupLabelFa: 'کفش طلا',
    titleEn: 'GOLDEN BOOT',
    titleFa: 'کفش طلا (GOLDEN BOOT)',
    subtitleEn: 'OFFICIAL TM GLOBE CATEGORY',
    subtitleFa: 'اعلام نامزدها در چنل اصلی',
    nominees: [],
  },
  {
    id: 'puskas-award',
    code: 'TMG-09',
    group: 'OVERALL',
    groupLabelEn: 'Goal of the Year',
    groupLabelFa: 'بهترین گل سال',
    titleEn: 'PUSKAS AWARD',
    titleFa: 'جایزه پوشکاش (PUSKAS AWARD)',
    subtitleEn: 'OFFICIAL TM GLOBE CATEGORY',
    subtitleFa: 'اعلام نامزدها در چنل اصلی',
    nominees: [],
  },
  {
    id: 'best-playmaker',
    code: 'TMG-10',
    group: 'POSITIONAL',
    groupLabelEn: 'Playmaking Honor',
    groupLabelFa: 'بهترین بازی‌ساز سال',
    titleEn: 'BEST PLAYMAKER',
    titleFa: 'بهترین بازی‌ساز (BEST PLAYMAKER)',
    subtitleEn: 'OFFICIAL TM GLOBE CATEGORY',
    subtitleFa: 'اعلام نامزدها در چنل اصلی',
    nominees: [],
  },
];

export function calculateClubStandings(
  clubs: RegisteredClub[],
  matches: VerifiedMatch[],
  competitionFilter?: 'immortal' | 'superleague'
): ComputedClubStanding[] {
  const completedMatches = matches.filter(
    (m) =>
      m.status === 'COMPLETED' &&
      m.homeScore !== null &&
      m.awayScore !== null &&
      (!competitionFilter || m.competitionId === competitionFilter)
  );

  const hasAnyCompletedMatch = completedMatches.length > 0;

  const statsMap = new Map<string, ComputedClubStanding>();

  clubs.forEach((club) => {
    statsMap.set(club.id, {
      rank: null,
      club,
      played: 0,
      wins: 0,
      draws: 0,
      losses: 0,
      goalsFor: 0,
      goalsAgainst: 0,
      goalDifference: 0,
      points: 0,
      form: [],
      isPending: !hasAnyCompletedMatch,
    });
  });

  completedMatches.forEach((match) => {
    const home = statsMap.get(match.homeClubId);
    const away = statsMap.get(match.awayClubId);
    const hs = match.homeScore ?? 0;
    const as = match.awayScore ?? 0;

    if (home) {
      home.played += 1;
      home.goalsFor += hs;
      home.goalsAgainst += as;
      home.goalDifference = home.goalsFor - home.goalsAgainst;
      if (hs > as) {
        home.wins += 1;
        home.points += 3;
        home.form = [...home.form.slice(-4), 'W'];
      } else if (hs === as) {
        home.draws += 1;
        home.points += 1;
        home.form = [...home.form.slice(-4), 'D'];
      } else {
        home.losses += 1;
        home.form = [...home.form.slice(-4), 'L'];
      }
    }

    if (away) {
      away.played += 1;
      away.goalsFor += as;
      away.goalsAgainst += hs;
      away.goalDifference = away.goalsFor - away.goalsAgainst;
      if (as > hs) {
        away.wins += 1;
        away.points += 3;
        away.form = [...away.form.slice(-4), 'W'];
      } else if (as === hs) {
        away.draws += 1;
        away.points += 1;
        away.form = [...away.form.slice(-4), 'D'];
      } else {
        away.losses += 1;
        away.form = [...away.form.slice(-4), 'L'];
      }
    }
  });

  const rows = Array.from(statsMap.values());

  if (!hasAnyCompletedMatch) {
    return rows.sort((a, b) => a.club.slotNumber.localeCompare(b.club.slotNumber));
  }

  rows.sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points;
    if (b.goalDifference !== a.goalDifference) return b.goalDifference - a.goalDifference;
    if (b.goalsFor !== a.goalsFor) return b.goalsFor - a.goalsFor;
    if (b.wins !== a.wins) return b.wins - a.wins;
    return a.club.slotNumber.localeCompare(b.club.slotNumber);
  });

  return rows.map((row, idx) => ({
    ...row,
    rank: idx + 1,
    isPending: false,
  }));
}
