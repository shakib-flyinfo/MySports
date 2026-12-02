// web/src/data/broadcastData.ts

export type SportCategory = 'Football' | 'Cricket' | 'Basketball' | 'Tennis' | 'Formula 1';
export type MatchStatusType = 'LIVE' | 'UPCOMING' | 'FINISHED';
export type TeamTierType = 'INTERNATIONAL' | 'CLUB_TOP' | 'CLUB_DIVISION';

export interface BroadcastMatch {
    id: string;
    sport: SportCategory;
    league: string;
    country: string;
    status: MatchStatusType;
    clockOrDate: string;
    venue: string;
    homeTeam: string;
    homeCode: string;
    homeScore: string;
    awayTeam: string;
    awayCode: string;
    awayScore: string;
    leadingSide?: 'HOME' | 'AWAY';
    keyMoment?: string;
    isInternational?: boolean;
}

export interface BroadcastNewsItem {
    id: number;
    category: SportCategory;
    title: string;
    excerpt: string;
    author: string;
    time: string;
    image: string;
    isLive?: boolean;
    isTrending?: boolean;
    trendingRank?: number;
    content?: string;
}

export interface BroadcastTeamEntry {
    id: string;
    name: string;
    shortCode: string;
    sport: SportCategory;
    country: string;
    tier: TeamTierType;
    division: string;
    logo: string;
    accentColor: string;
}

export const LIVE_MATCHES: BroadcastMatch[] = [
    {
        id: 'liv-101',
        sport: 'Football',
        league: 'Premier League',
        country: 'England',
        status: 'LIVE',
        clockOrDate: "LIVE · 68'",
        venue: 'Anfield',
        homeTeam: 'Liverpool',
        homeCode: 'LIV',
        homeScore: '2',
        awayTeam: 'Arsenal',
        awayCode: 'ARS',
        awayScore: '1',
        leadingSide: 'HOME',
        keyMoment: "57' · GOAL · SZOBOSZLAI",
        isInternational: false,
    },
    {
        id: 'liv-102',
        sport: 'Cricket',
        league: 'International T20 Series',
        country: 'Bangladesh',
        status: 'LIVE',
        clockOrDate: 'LIVE · 16.4 OV',
        venue: 'Sher-e-Bangla National Stadium, Dhaka',
        homeTeam: 'Bangladesh',
        homeCode: 'BAN',
        homeScore: '148/4',
        awayTeam: 'India',
        awayCode: 'IND',
        awayScore: '152/5',
        leadingSide: 'AWAY',
        keyMoment: '15.2 OV · WICKET',
        isInternational: true,
    },
    {
        id: 'liv-103',
        sport: 'Basketball',
        league: 'NBA Regular Season',
        country: 'USA',
        status: 'LIVE',
        clockOrDate: 'LIVE · Q3 04:18',
        venue: 'TD Garden',
        homeTeam: 'Boston Celtics',
        homeCode: 'BOS',
        homeScore: '84',
        awayTeam: 'LA Lakers',
        awayCode: 'LAL',
        awayScore: '79',
        leadingSide: 'HOME',
        keyMoment: 'Q3 04:18 · 3PT TATUM',
        isInternational: false,
    },
    {
        id: 'liv-104',
        sport: 'Formula 1',
        league: 'World Championship',
        country: 'UK',
        status: 'LIVE',
        clockOrDate: 'LIVE · LAP 39/52',
        venue: 'Silverstone Circuit',
        homeTeam: 'Max Verstappen',
        homeCode: 'VER',
        homeScore: 'P1',
        awayTeam: 'Lando Norris',
        awayCode: 'NOR',
        awayScore: 'P2',
        leadingSide: 'HOME',
        keyMoment: 'LAP 39 · GAP +1.42s',
        isInternational: true,
    },
];

export const UPCOMING_MATCHES: BroadcastMatch[] = [
    {
        id: 'upc-201',
        sport: 'Football',
        league: 'UEFA Champions League',
        country: 'Spain',
        status: 'UPCOMING',
        clockOrDate: 'TOMORROW · 02:00 +06',
        venue: 'Santiago Bernabeu',
        homeTeam: 'Real Madrid',
        homeCode: 'RMA',
        homeScore: 'VS',
        awayTeam: 'Bayern Munich',
        awayCode: 'BAY',
        awayScore: 'VS',
        keyMoment: 'GROUP / KNOCKOUT STAGE',
        isInternational: false,
    },
    {
        id: 'upc-202',
        sport: 'Cricket',
        league: 'Test Championship',
        country: 'Australia',
        status: 'UPCOMING',
        clockOrDate: 'NOV 27 · 07:30 +06',
        venue: 'MCG, Melbourne',
        homeTeam: 'Australia',
        homeCode: 'AUS',
        homeScore: 'VS',
        awayTeam: 'South Africa',
        awayCode: 'SA',
        awayScore: 'VS',
        keyMoment: 'DAY 1 TOSS & XI',
        isInternational: true,
    },
    {
        id: 'upc-203',
        sport: 'Football',
        league: 'Bangladesh Premier League',
        country: 'Bangladesh',
        status: 'UPCOMING',
        clockOrDate: 'NOV 28 · 16:00 +06',
        venue: 'Bashundhara Kings Arena',
        homeTeam: 'Bashundhara Kings',
        homeCode: 'BKS',
        homeScore: 'VS',
        awayTeam: 'Dhaka Abahani',
        awayCode: 'ABA',
        awayScore: 'VS',
        keyMoment: 'TOP-FLIGHT DERBY',
        isInternational: false,
    },
    {
        id: 'upc-204',
        sport: 'Tennis',
        league: 'Davis Cup Finals',
        country: 'Spain',
        status: 'UPCOMING',
        clockOrDate: 'NOV 29 · 19:30 +06',
        venue: 'Malaga Arena',
        homeTeam: 'Spain',
        homeCode: 'ESP',
        homeScore: 'VS',
        awayTeam: 'Italy',
        awayCode: 'ITA',
        awayScore: 'VS',
        keyMoment: 'SINGLES & DOUBLES TIE',
        isInternational: true,
    },
];

export const RECENT_MATCHES: BroadcastMatch[] = [
    {
        id: 'rec-301',
        sport: 'Football',
        league: 'Premier League',
        country: 'England',
        status: 'FINISHED',
        clockOrDate: 'FT',
        venue: 'Etihad Stadium',
        homeTeam: 'Manchester City',
        homeCode: 'MCI',
        homeScore: '3',
        awayTeam: 'Chelsea',
        awayCode: 'CHE',
        awayScore: '1',
        leadingSide: 'HOME',
        keyMoment: 'FULL TIME · 3-1',
        isInternational: false,
    },
    {
        id: 'rec-302',
        sport: 'Cricket',
        league: 'ODI International',
        country: 'Bangladesh',
        status: 'FINISHED',
        clockOrDate: 'FT · BAN WON BY 4 WKT',
        venue: 'ZACS, Chattogram',
        homeTeam: 'Bangladesh',
        homeCode: 'BAN',
        homeScore: '264/6',
        awayTeam: 'Sri Lanka',
        awayCode: 'SL',
        awayScore: '260/9',
        leadingSide: 'HOME',
        keyMoment: 'CHASE COMPLETED IN 48.2 OV',
        isInternational: true,
    },
    {
        id: 'rec-303',
        sport: 'Football',
        league: 'Championship (Division 2)',
        country: 'England',
        status: 'FINISHED',
        clockOrDate: 'FT',
        venue: 'Elland Road',
        homeTeam: 'Leeds United',
        homeCode: 'LEE',
        homeScore: '2',
        awayTeam: 'Sunderland',
        awayCode: 'SUN',
        awayScore: '2',
        keyMoment: 'LATE EQUALIZER · 2-2',
        isInternational: false,
    },
    {
        id: 'rec-304',
        sport: 'Basketball',
        league: 'NBA Regular Season',
        country: 'USA',
        status: 'FINISHED',
        clockOrDate: 'FINAL',
        venue: 'Chase Center',
        homeTeam: 'Golden State Warriors',
        homeCode: 'GSW',
        homeScore: '118',
        awayTeam: 'Denver Nuggets',
        awayCode: 'DEN',
        awayScore: '112',
        leadingSide: 'HOME',
        keyMoment: 'FOURTH QUARTER RUN',
        isInternational: false,
    },
];

export const ALL_MATCHES: BroadcastMatch[] = [
    ...LIVE_MATCHES,
    ...UPCOMING_MATCHES,
    ...RECENT_MATCHES,
];

export const LIVE_NEWS: BroadcastNewsItem[] = [
    {
        id: 101,
        category: 'Football',
        title: 'LIVE DISPATCH: High Drama at Anfield as Second Half Intensifies',
        excerpt: 'Live tactical notes, pressing triggers, and squad fitness updates straight from the touchline.',
        author: 'Marcus Vance',
        time: '2m ago',
        image: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=800&q=80',
        isLive: true,
        content: 'Second-half tempo has surged with rapid transitions and set-piece pressure on both ends.',
    },
    {
        id: 102,
        category: 'Cricket',
        title: 'LIVE SCORE WIRE: Death Overs Pressure Mounts in Mirpur',
        excerpt: 'Ball-by-ball pace variations and field placements shaping the closing overs.',
        author: 'Rashed Khan',
        time: '5m ago',
        image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&q=80',
        isLive: true,
        content: 'Bowlers are targeting wide yorkers and slower cutters as required run rate climbs.',
    },
    {
        id: 103,
        category: 'Formula 1',
        title: 'LIVE PITWALL: Tire Deg & DRS Gap Tracking Inside Final Stint',
        excerpt: 'Sector splits and fuel-saving calls dictating strategy ahead of the checkered flag.',
        author: 'Elena Rossi',
        time: '9m ago',
        image: 'https://images.unsplash.com/photo-1504707748692-419802cf939d?w=800&q=80',
        isLive: true,
        content: 'Front runners are managing rear tire temperatures through high-speed corners.',
    },
];

export const TRENDING_NEWS: BroadcastNewsItem[] = [
    {
        id: 201,
        category: 'Football',
        title: 'Bellingham & Vinicius Orchestrate Bernabeu Comeback as Tactical Masterclass Stuns Gunners',
        excerpt: 'Full tactical breakdown, xG chart, and post-match press conference quotes from Madrid.',
        author: 'Marcus Vance',
        time: '15m ago',
        image: 'https://images.unsplash.com/photo-1518091043644-c1d4457512c6?w=800&q=80',
        isTrending: true,
        trendingRank: 1,
    },
    {
        id: 202,
        category: 'Cricket',
        title: 'Bangladesh Pace Attack Climbs to All-Time High in White-Ball Power Rankings',
        excerpt: 'Three seamers now feature in the global top 10 following a dominant series sweep.',
        author: 'Rashed Khan',
        time: '1h ago',
        image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&q=80',
        isTrending: true,
        trendingRank: 2,
    },
    {
        id: 203,
        category: 'Basketball',
        title: "Tatum's 40-Point Masterclass Lifts Celtics Past Lakers in Overtime Thriller",
        excerpt: 'Perimeter efficiency and clutch defense seal a statement win in Boston.',
        author: 'James Carter',
        time: '3h ago',
        image: 'https://images.unsplash.com/photo-1546519638-68e109498ffc?w=800&q=80',
        isTrending: true,
        trendingRank: 3,
    },
    {
        id: 204,
        category: 'Tennis',
        title: 'Djokovic Advances to Semifinals After Grueling Five-Set Battle',
        excerpt: 'Championship composure on display across a four-hour baseline marathon.',
        author: 'Sofia Martinez',
        time: '5h ago',
        image: 'https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?w=800&q=80',
        isTrending: true,
        trendingRank: 4,
    },
];

export const ALL_NEWS: BroadcastNewsItem[] = [
    ...LIVE_NEWS,
    ...TRENDING_NEWS,
];

export const TEAMS_DIRECTORY: BroadcastTeamEntry[] = [
    // International Sides
    { id: 'int-ban', name: 'Bangladesh', shortCode: 'BAN', sport: 'Cricket', country: 'Bangladesh', tier: 'INTERNATIONAL', division: 'International Senior', logo: '🇧🇩', accentColor: 'bg-emerald-800' },
    { id: 'int-ind', name: 'India', shortCode: 'IND', sport: 'Cricket', country: 'India', tier: 'INTERNATIONAL', division: 'International Senior', logo: '🇮🇳', accentColor: 'bg-blue-800' },
    { id: 'int-eng', name: 'England', shortCode: 'ENG', sport: 'Football', country: 'England', tier: 'INTERNATIONAL', division: 'International Senior', logo: '🏴󠁧󠁢󠁥󠁮󠁧󠁿', accentColor: 'bg-slate-900' },
    { id: 'int-esp', name: 'Spain', shortCode: 'ESP', sport: 'Football', country: 'Spain', tier: 'INTERNATIONAL', division: 'International Senior', logo: '🇪🇸', accentColor: 'bg-red-700' },
    { id: 'int-aus', name: 'Australia', shortCode: 'AUS', sport: 'Cricket', country: 'Australia', tier: 'INTERNATIONAL', division: 'International Senior', logo: '🇦🇺', accentColor: 'bg-amber-700' },
    { id: 'int-ita', name: 'Italy', shortCode: 'ITA', sport: 'Tennis', country: 'Italy', tier: 'INTERNATIONAL', division: 'International Senior', logo: '🇮🇹', accentColor: 'bg-sky-800' },

    // Top-Flight Clubs (Division 1)
    { id: 'clb-liv', name: 'Liverpool FC', shortCode: 'LIV', sport: 'Football', country: 'England', tier: 'CLUB_TOP', division: 'Division 1 · Premier League', logo: '🔴', accentColor: 'bg-red-700' },
    { id: 'clb-ars', name: 'Arsenal FC', shortCode: 'ARS', sport: 'Football', country: 'England', tier: 'CLUB_TOP', division: 'Division 1 · Premier League', logo: '🔴', accentColor: 'bg-rose-800' },
    { id: 'clb-rma', name: 'Real Madrid', shortCode: 'RMA', sport: 'Football', country: 'Spain', tier: 'CLUB_TOP', division: 'Division 1 · La Liga', logo: '👑', accentColor: 'bg-slate-900' },
    { id: 'clb-bks', name: 'Bashundhara Kings', shortCode: 'BKS', sport: 'Football', country: 'Bangladesh', tier: 'CLUB_TOP', division: 'Division 1 · BPL', logo: '🦁', accentColor: 'bg-red-800' },
    { id: 'clb-bos', name: 'Boston Celtics', shortCode: 'BOS', sport: 'Basketball', country: 'USA', tier: 'CLUB_TOP', division: 'Division 1 · NBA', logo: '☘️', accentColor: 'bg-emerald-800' },

    // Lower / All Divisions (Division 2 / Academy / Reserve)
    { id: 'div2-lee', name: 'Leeds United', shortCode: 'LEE', sport: 'Football', country: 'England', tier: 'CLUB_DIVISION', division: 'Division 2 · EFL Championship', logo: '⚪', accentColor: 'bg-slate-800' },
    { id: 'div2-sun', name: 'Sunderland AFC', shortCode: 'SUN', sport: 'Football', country: 'England', tier: 'CLUB_DIVISION', division: 'Division 2 · EFL Championship', logo: '🐈‍⬛', accentColor: 'bg-red-900' },
    { id: 'div2-aba', name: 'Dhaka Abahani', shortCode: 'ABA', sport: 'Football', country: 'Bangladesh', tier: 'CLUB_DIVISION', division: 'Division 2 · Championship League', logo: '🔵', accentColor: 'bg-sky-900' },
];

// Reusable filter helpers for different pages
export const getMatchesByCountry = (country: string, includeInternational = true) => {
    const normalized = country.trim().toLowerCase();
    return ALL_MATCHES.filter((m) => {
        const matchCountry = m.country.toLowerCase() === normalized;
        if (!includeInternational && m.isInternational) return false;
        return matchCountry;
    });
};

export const getTeamsByTier = (tier: TeamTierType) =>
    TEAMS_DIRECTORY.filter((t) => t.tier === tier);

export const getTeamsByCountry = (country: string) =>
    TEAMS_DIRECTORY.filter((t) => t.country.toLowerCase() === country.trim().toLowerCase());