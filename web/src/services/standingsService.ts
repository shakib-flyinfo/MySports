import type { StandingRow } from "../components/standings/LeagueStandings";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

const FALLBACK_STANDINGS: Record<string, StandingRow[]> = {
    'Premier League': [
        { position: 1, team: 'Arsenal', shortName: 'ARS', played: 12, won: 9, drawn: 2, lost: 1, gd: '+19', points: 29 },
        { position: 2, team: 'Liverpool', shortName: 'LIV', played: 12, won: 9, drawn: 1, lost: 2, gd: '+17', points: 28 },
        { position: 3, team: 'Manchester City', shortName: 'MCI', played: 12, won: 8, drawn: 2, lost: 2, gd: '+14', points: 26 },
        { position: 4, team: 'Aston Villa', shortName: 'AVL', played: 12, won: 7, drawn: 1, lost: 4, gd: '+8', points: 22 },
    ],
    'ICC T20 Table': [
        { position: 1, team: 'India', shortName: 'IND', played: 8, won: 7, drawn: 0, lost: 1, gd: '+1.840', points: 14 },
        { position: 2, team: 'South Africa', shortName: 'SA', played: 8, won: 6, drawn: 0, lost: 2, gd: '+1.215', points: 12 },
        { position: 3, team: 'Australia', shortName: 'AUS', played: 8, won: 5, drawn: 0, lost: 3, gd: '+0.940', points: 10 },
        { position: 4, team: 'Bangladesh', shortName: 'BAN', played: 8, won: 4, drawn: 0, lost: 4, gd: '+0.120', points: 8 },
    ],
};

export const standingsService = {
    async getStandingsByLeague(leagueName: string): Promise<StandingRow[]> {
        try {
            if (API_BASE_URL) {
                const res = await fetch(
                    `${API_BASE_URL}/api/standings?league=${encodeURIComponent(leagueName)}`,
                    { headers: { Accept: 'application/json' } }
                );
                if (res.ok) {
                    const data: StandingRow[] = await res.json();
                    if (Array.isArray(data)) return data;
                }
            }
        } catch {
            // Fallback when backend API is not connected yet
        }

        return FALLBACK_STANDINGS[leagueName] || FALLBACK_STANDINGS['Premier League'] || [];
    },

    async getAllLeaguesStandings(): Promise<Record<string, StandingRow[]>> {
        try {
            if (API_BASE_URL) {
                const res = await fetch(`${API_BASE_URL}/api/standings/all`, {
                    headers: { Accept: 'application/json' },
                });
                if (res.ok) {
                    const data: Record<string, StandingRow[]> = await res.json();
                    if (data && typeof data === 'object') return data;
                }
            }
        } catch {
            // Fallback when backend API is not connected yet
        }

        return FALLBACK_STANDINGS;
    },
};

export const fetchStandingsByLeague = (leagueName: string) =>
    standingsService.getStandingsByLeague(leagueName); 