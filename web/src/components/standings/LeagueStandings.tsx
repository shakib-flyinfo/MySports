import React, { useState } from 'react';
import { Trophy } from 'lucide-react';

export interface StandingRow {
    position: number;
    team: string;
    shortName: string;
    played: number;
    won: number;
    drawn: number;
    lost: number;
    gd: string;
    points: number;
    form?: ('W' | 'D' | 'L')[];
}

interface LeagueStandingsProps {
    title?: string;
    leagues?: Record<string, StandingRow[]>;
}

const DEFAULT_LEAGUES: Record<string, StandingRow[]> = {
    'Premier League': [
        { position: 1, team: 'Arsenal', shortName: 'ARS', played: 12, won: 9, drawn: 2, lost: 1, gd: '+19', points: 29, form: ['W', 'W', 'D', 'W', 'W'] },
        { position: 2, team: 'Liverpool', shortName: 'LIV', played: 12, won: 9, drawn: 1, lost: 2, gd: '+17', points: 28, form: ['W', 'L', 'W', 'W', 'W'] },
        { position: 3, team: 'Manchester City', shortName: 'MCI', played: 12, won: 8, drawn: 2, lost: 2, gd: '+14', points: 26, form: ['W', 'W', 'D', 'L', 'W'] },
        { position: 4, team: 'Aston Villa', shortName: 'AVL', played: 12, won: 7, drawn: 1, lost: 4, gd: '+8', points: 22, form: ['L', 'W', 'W', 'D', 'W'] },
        { position: 5, team: 'Chelsea', shortName: 'CHE', played: 12, won: 6, drawn: 3, lost: 3, gd: '+6', points: 21, form: ['D', 'W', 'L', 'W', 'D'] },
    ],
    'La Liga': [
        { position: 1, team: 'Barcelona', shortName: 'BAR', played: 13, won: 11, drawn: 1, lost: 1, gd: '+27', points: 34, form: ['W', 'W', 'W', 'L', 'W'] },
        { position: 2, team: 'Real Madrid', shortName: 'RMA', played: 13, won: 9, drawn: 3, lost: 1, gd: '+18', points: 30, form: ['W', 'D', 'W', 'W', 'W'] },
        { position: 3, team: 'Atletico Madrid', shortName: 'ATM', played: 13, won: 7, drawn: 5, lost: 1, gd: '+12', points: 26, form: ['D', 'W', 'W', 'D', 'W'] },
        { position: 4, team: 'Villarreal', shortName: 'VIL', played: 13, won: 7, drawn: 3, lost: 3, gd: '+6', points: 24, form: ['L', 'W', 'D', 'W', 'L'] },
    ],
    'ICC T20 Table': [
        { position: 1, team: 'India', shortName: 'IND', played: 8, won: 7, drawn: 0, lost: 1, gd: '+1.840', points: 14, form: ['W', 'W', 'W', 'L', 'W'] },
        { position: 2, team: 'South Africa', shortName: 'SA', played: 8, won: 6, drawn: 0, lost: 2, gd: '+1.215', points: 12, form: ['W', 'L', 'W', 'W', 'W'] },
        { position: 3, team: 'Australia', shortName: 'AUS', played: 8, won: 5, drawn: 0, lost: 3, gd: '+0.940', points: 10, form: ['L', 'W', 'W', 'L', 'W'] },
        { position: 4, team: 'Bangladesh', shortName: 'BAN', played: 8, won: 4, drawn: 0, lost: 4, gd: '+0.120', points: 8, form: ['W', 'L', 'D', 'W', 'L'] },
    ],
};

export const LeagueStandings: React.FC<LeagueStandingsProps> = ({
    title = 'League Standings & Points',
    leagues = DEFAULT_LEAGUES,
}) => {
    const leagueNames = Object.keys(leagues);
    const [activeLeague, setActiveLeague] = useState<string>(leagueNames[0] || 'Premier League');
    const rows = leagues[activeLeague] || [];

    return (
        <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <h2 className="flex items-center gap-2 text-lg font-extrabold text-[var(--text-primary)]">
                    <Trophy className="h-5 w-5 text-amber-500" />
                    {title}
                </h2>

                {/* League Switcher Tabs */}
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
                    {leagueNames.map((league) => (
                        <button
                            key={league}
                            type="button"
                            onClick={() => setActiveLeague(league)}
                            className={`rounded-xl border px-3 py-1.5 text-xs font-bold whitespace-nowrap transition ${activeLeague === league
                                    ? 'border-blue-500 bg-[#0F296B] text-white dark:bg-blue-600'
                                    : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                                }`}
                        >
                            {league}
                        </button>
                    ))}
                </div>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                            <th className="py-3 px-3 sm:px-4">#</th>
                            <th className="py-3 px-3 sm:px-4">Team</th>
                            <th className="py-3 px-2 text-center">P</th>
                            <th className="py-3 px-2 text-center hidden sm:table-cell">W</th>
                            <th className="py-3 px-2 text-center hidden sm:table-cell">D</th>
                            <th className="py-3 px-2 text-center hidden sm:table-cell">L</th>
                            <th className="py-3 px-2 text-center">GD / NRR</th>
                            <th className="py-3 px-3 sm:px-4 text-right">Pts</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--border-subtle)] text-xs sm:text-sm">
                        {rows.map((row) => (
                            <tr
                                key={`${activeLeague}-${row.position}-${row.team}`}
                                className="hover:bg-[var(--bg-elevated)]/60 transition"
                            >
                                <td className="py-3 px-3 sm:px-4 font-extrabold text-blue-500">
                                    {row.position}
                                </td>
                                <td className="py-3 px-3 sm:px-4">
                                    <div className="flex items-center gap-2.5">
                                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-elevated)] text-[10px] font-extrabold text-[var(--text-primary)]">
                                            {row.shortName}
                                        </span>
                                        <span className="font-bold text-[var(--text-primary)] truncate">
                                            {row.team}
                                        </span>
                                    </div>
                                </td>
                                <td className="py-3 px-2 text-center text-[var(--text-secondary)]">
                                    {row.played}
                                </td>
                                <td className="py-3 px-2 text-center text-[var(--text-secondary)] hidden sm:table-cell">
                                    {row.won}
                                </td>
                                <td className="py-3 px-2 text-center text-[var(--text-secondary)] hidden sm:table-cell">
                                    {row.drawn}
                                </td>
                                <td className="py-3 px-2 text-center text-[var(--text-secondary)] hidden sm:table-cell">
                                    {row.lost}
                                </td>
                                <td className="py-3 px-2 text-center font-semibold text-[var(--text-secondary)]">
                                    {row.gd}
                                </td>
                                <td className="py-3 px-3 sm:px-4 text-right font-black text-[var(--text-primary)]">
                                    {row.points}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </section>
    );
};