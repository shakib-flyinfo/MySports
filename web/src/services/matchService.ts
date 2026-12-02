export type MatchStatus =
    | 'live'
    | 'upcoming'
    | 'finished'
    | 'LIVE'
    | 'UPCOMING'
    | 'FT';

export interface TimelineEvent {
    time: string;
    label: string;
    team?: 'home' | 'away';
}

export interface MatchTeamInfo {
    name: string;
    shortName: string;
    score: string;
    logoText: string;
}

export interface SportsMatch {
    id: string;
    sport: string;
    league: string;
    status: MatchStatus;
    statusText: string;
    startTime: string;
    eventDate: string;
    minute?: string;
    venue?: string;
    homeTeam: MatchTeamInfo;
    awayTeam: MatchTeamInfo;
    homeScore: string;
    awayScore: string;
    summary?: string;
    timeline?: TimelineEvent[];
}

export type ApiMatch = SportsMatch;

const RAW_MATCHES: Array<{
    id: string;
    sport: string;
    league: string;
    status: 'live' | 'upcoming' | 'finished';
    statusText: string;
    startTime: string;
    eventDate: string;
    minute?: string;
    venue?: string;
    homeName: string;
    homeShort: string;
    homeScore: string;
    awayName: string;
    awayShort: string;
    awayScore: string;
    summary?: string;
    timeline?: TimelineEvent[];
}> = [
        {
            id: 'm-101',
            sport: 'Football',
            league: 'Premier League',
            status: 'live',
            statusText: "68' LIVE",
            startTime: 'Live Now',
            eventDate: '2026-11-24T12:00:00Z',
            minute: "68'",
            venue: 'Anfield',
            homeName: 'Liverpool',
            homeShort: 'LIV',
            homeScore: '2',
            awayName: 'Arsenal',
            awayShort: 'ARS',
            awayScore: '1',
            summary: 'High-intensity second half action',
            timeline: [
                { time: "14'", label: 'Goal • Salah (LIV)', team: 'home' },
                { time: "39'", label: 'Goal • Saka (ARS)', team: 'away' },
                { time: "57'", label: 'Goal • Szoboszlai (LIV)', team: 'home' },
            ],
        },
        {
            id: 'm-102',
            sport: 'Cricket',
            league: 'ICC T20 Series',
            status: 'live',
            statusText: '16.4 Ov • LIVE',
            startTime: 'Live Now',
            eventDate: '2026-11-24T11:30:00Z',
            minute: '16.4 Ov',
            venue: 'Mirpur Stadium',
            homeName: 'Bangladesh',
            homeShort: 'BAN',
            homeScore: '148/4',
            awayName: 'India',
            awayShort: 'IND',
            awayScore: '152/5',
            summary: 'IND need 18 runs off 20 balls',
            timeline: [
                { time: '10.0 Ov', label: 'BAN 86/2 at midpoint', team: 'home' },
                { time: '15.2 Ov', label: 'Wicket • Hardik c & b', team: 'away' },
            ],
        },
        {
            id: 'm-103',
            sport: 'Basketball',
            league: 'NBA Regular Season',
            status: 'upcoming',
            statusText: 'Today • 07:00 AM',
            startTime: 'Upcoming',
            eventDate: '2026-11-25T01:00:00Z',
            minute: '07:00 AM',
            venue: 'TD Garden',
            homeName: 'Boston Celtics',
            homeShort: 'BOS',
            homeScore: 'vs',
            awayName: 'LA Lakers',
            awayShort: 'LAL',
            awayScore: 'vs',
            summary: 'Eastern vs Western Conference clash',
        },
        {
            id: 'm-104',
            sport: 'Cricket',
            league: 'Test Championship',
            status: 'upcoming',
            statusText: 'Tomorrow • 10:00 AM',
            startTime: 'Upcoming',
            eventDate: '2026-11-25T10:00:00Z',
            minute: '10:00 AM',
            venue: "Lord's",
            homeName: 'England',
            homeShort: 'ENG',
            homeScore: 'vs',
            awayName: 'Australia',
            awayShort: 'AUS',
            awayScore: 'vs',
            summary: 'Day 1 Pitch & Weather Report Ready',
        },
        {
            id: 'm-105',
            sport: 'Football',
            league: 'UEFA Champions League',
            status: 'finished',
            statusText: 'FT • Completed',
            startTime: 'Yesterday',
            eventDate: '2026-11-23T20:00:00Z',
            minute: 'FT',
            venue: 'Santiago Bernabéu',
            homeName: 'Real Madrid',
            homeShort: 'RMA',
            homeScore: '3',
            awayName: 'Bayern Munich',
            awayShort: 'FCB',
            awayScore: '1',
            summary: 'Full-time report & match highlights available',
            timeline: [
                { time: "22'", label: 'Goal • Bellingham (RMA)', team: 'home' },
                { time: "61'", label: 'Goal • Kane (FCB)', team: 'away' },
                { time: "84'", label: 'Goal • Vinícius Jr. (RMA)', team: 'home' },
            ],
        },
        {
            id: 'm-106',
            sport: 'Formula 1',
            league: 'World Championship',
            status: 'finished',
            statusText: 'Race Finished',
            startTime: '2 Days Ago',
            eventDate: '2026-11-22T06:00:00Z',
            minute: 'FIN',
            venue: 'Las Vegas Strip Circuit',
            homeName: 'Max Verstappen',
            homeShort: 'VER',
            homeScore: 'P1',
            awayName: 'Lando Norris',
            awayShort: 'NOR',
            awayScore: 'P2',
            summary: 'Official FIA race classification & lap telemetry',
        },
    ];

const FALLBACK_MATCHES: SportsMatch[] = RAW_MATCHES.map((item) => ({
    id: item.id,
    sport: item.sport,
    league: item.league,
    status: item.status,
    statusText: item.statusText,
    startTime: item.startTime,
    eventDate: item.eventDate,
    minute: item.minute,
    venue: item.venue,
    homeTeam: {
        name: item.homeName,
        shortName: item.homeShort,
        score: item.homeScore,
        logoText: item.homeShort,
    },
    awayTeam: {
        name: item.awayName,
        shortName: item.awayShort,
        score: item.awayScore,
        logoText: item.awayShort,
    },
    homeScore: item.homeScore,
    awayScore: item.awayScore,
    summary: item.summary,
    timeline: item.timeline,
}));

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

function normalizeStatus(status?: string): 'live' | 'upcoming' | 'finished' {
    const s = (status || '').toLowerCase();
    if (s === 'live' || s === 'in_progress') return 'live';
    if (s === 'finished' || s === 'ft' || s === 'completed' || s === 'past') return 'finished';
    return 'upcoming';
}

export function isMatchLive(status: MatchStatus): boolean {
    const s = status.toLowerCase();
    return s === 'live';
}

export function isMatchUpcoming(status: MatchStatus): boolean {
    const s = status.toLowerCase();
    return s === 'upcoming' || s === 'scheduled';
}

export function isMatchFinished(status: MatchStatus): boolean {
    const s = status.toLowerCase();
    return s === 'finished' || s === 'ft' || s === 'completed';
}

export const matchService = {
    async getAllMatches(statusFilter?: MatchStatus | 'all'): Promise<SportsMatch[]> {
        try {
            if (API_BASE_URL) {
                const query =
                    statusFilter && statusFilter !== 'all'
                        ? `?status=${encodeURIComponent(normalizeStatus(statusFilter))}`
                        : '';
                const res = await fetch(`${API_BASE_URL}/api/matches${query}`);
                if (res.ok) {
                    const data: SportsMatch[] = await res.json();
                    return data;
                }
            }
        } catch {
            // Fallback to local dataset when API is not running
        }

        if (!statusFilter || statusFilter === 'all') {
            return FALLBACK_MATCHES;
        }

        const target = normalizeStatus(statusFilter);
        return FALLBACK_MATCHES.filter((m) => normalizeStatus(m.status) === target);
    },

    async getMatchById(id: string): Promise<SportsMatch | undefined> {
        try {
            if (API_BASE_URL) {
                const res = await fetch(`${API_BASE_URL}/api/matches/${encodeURIComponent(id)}`);
                if (res.ok) {
                    return await res.json();
                }
            }
        } catch {
            // Fallback lookup
        }
        return FALLBACK_MATCHES.find((m) => m.id === id);
    },
};

export const fetchAllMatches = (statusFilter?: MatchStatus | 'all') =>
    matchService.getAllMatches(statusFilter);