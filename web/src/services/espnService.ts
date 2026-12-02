import type { SportsMatch } from "./matchService";

export interface EspnEvent {
    id: string;
    name: string;
    shortName?: string;
    date?: string;
    status?: string;
    homeTeam?: string;
    awayTeam?: string;
    scoreSummary?: string;
}

export interface EspnLeague {
    id: string;
    name: string;
    slug?: string;
    events: EspnEvent[];
}

export interface EspnSport {
    id: string;
    name: string;
    slug: string;
    leagues: EspnLeague[];
}

const FALLBACK_SPORTS_TREE: EspnSport[] = [
    {
        id: 'sp-fb',
        name: 'Football',
        slug: 'football',
        leagues: [
            {
                id: 'lg-epl',
                name: 'Premier League',
                slug: 'epl',
                events: [
                    {
                        id: 'ev-1',
                        name: 'Liverpool vs Arsenal',
                        shortName: 'LIV vs ARS',
                        date: '2026-11-24',
                        status: 'LIVE • 68\'',
                        homeTeam: 'Liverpool',
                        awayTeam: 'Arsenal',
                        scoreSummary: '2 - 1',
                    },
                    {
                        id: 'ev-2',
                        name: 'Real Madrid vs Bayern Munich',
                        shortName: 'RMA vs FCB',
                        date: '2026-11-23',
                        status: 'FT',
                        homeTeam: 'Real Madrid',
                        awayTeam: 'Bayern Munich',
                        scoreSummary: '3 - 1',
                    },
                ],
            },
        ],
    },
    {
        id: 'sp-cr',
        name: 'Cricket',
        slug: 'cricket',
        leagues: [
            {
                id: 'lg-t20',
                name: 'ICC T20 Series',
                slug: 't20',
                events: [
                    {
                        id: 'ev-3',
                        name: 'Bangladesh vs India',
                        shortName: 'BAN vs IND',
                        date: '2026-11-24',
                        status: 'LIVE • 16.4 Ov',
                        homeTeam: 'Bangladesh',
                        awayTeam: 'India',
                        scoreSummary: '148/4 vs 152/5',
                    },
                ],
            },
        ],
    },
];

const BACKEND_API_URL = import.meta.env.VITE_API_BASE_URL || '';

export const espnService = {
    async getSportsDirectory(): Promise<EspnSport[]> {
        try {
            if (BACKEND_API_URL) {
                const res = await fetch(`${BACKEND_API_URL}/api/sports/directory`);
                if (res.ok) {
                    const data = await res.json();
                    if (Array.isArray(data)) return data;
                }
            }
        } catch {
            // Fallback to directory sample
        }
        return FALLBACK_SPORTS_TREE;
    },

    async fetchLiveFeedBySport(sportSlug: string): Promise<SportsMatch[]> {
        if (!BACKEND_API_URL) {
            return [];
        }

        const endpoint = `${BACKEND_API_URL}/api/feed/${encodeURIComponent(sportSlug)}`;
        const response = await fetch(endpoint, {
            headers: {
                Accept: 'application/json',
            },
        });

        if (!response.ok) {
            throw new Error(`Feed request failed with status ${response.status}`);
        }

        const data = await response.json();
        return Array.isArray(data) ? data : [];
    },
};