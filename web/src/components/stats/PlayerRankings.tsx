import React, { useState } from 'react';
import { Award } from 'lucide-react';

export interface PlayerStatItem {
    rank: number;
    name: string;
    team: string;
    statLabel: string;
    statValue: string;
}

interface PlayerRankingsProps {
    categories?: Record<string, PlayerStatItem[]>;
}

const DEFAULT_CATEGORIES: Record<string, PlayerStatItem[]> = {
    'Top Goalscorers': [
        { rank: 1, name: 'Erling Haaland', team: 'Man City', statLabel: 'Goals', statValue: '14' },
        { rank: 2, name: 'Mohamed Salah', team: 'Liverpool', statLabel: 'Goals', statValue: '11' },
        { rank: 3, name: 'Robert Lewandowski', team: 'Barcelona', statLabel: 'Goals', statValue: '13' },
        { rank: 4, name: 'Bukayo Saka', team: 'Arsenal', statLabel: 'Goals', statValue: '9' },
    ],
    'Cricket Run Leaders': [
        { rank: 1, name: 'Virat Kohli', team: 'India', statLabel: 'Runs', statValue: '418' },
        { rank: 2, name: 'Travis Head', team: 'Australia', statLabel: 'Runs', statValue: '392' },
        { rank: 3, name: 'Litton Das', team: 'Bangladesh', statLabel: 'Runs', statValue: '356' },
        { rank: 4, name: 'Heinrich Klaasen', team: 'South Africa', statLabel: 'Runs', statValue: '341' },
    ],
    'Top Assists': [
        { rank: 1, name: 'Bukayo Saka', team: 'Arsenal', statLabel: 'Assists', statValue: '8' },
        { rank: 2, name: 'Cole Palmer', team: 'Chelsea', statLabel: 'Assists', statValue: '7' },
        { rank: 3, name: 'Lamine Yamal', team: 'Barcelona', statLabel: 'Assists', statValue: '7' },
        { rank: 4, name: 'Kevin De Bruyne', team: 'Man City', statLabel: 'Assists', statValue: '6' },
    ],
};

export const PlayerRankings: React.FC<PlayerRankingsProps> = ({
    categories = DEFAULT_CATEGORIES,
}) => {
    const categoryNames = Object.keys(categories);
    const [activeCat, setActiveCat] = useState<string>(categoryNames[0] || 'Top Goalscorers');
    const players = categories[activeCat] || [];

    return (
        <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <h2 className="flex items-center gap-2 text-lg font-extrabold text-[var(--text-primary)]">
                    <Award className="h-5 w-5 text-blue-500" />
                    Player Statistics & Rankings
                </h2>

                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
                    {categoryNames.map((cat) => (
                        <button
                            key={cat}
                            type="button"
                            onClick={() => setActiveCat(cat)}
                            className={`rounded-xl border px-3 py-1.5 text-xs font-bold whitespace-nowrap transition ${activeCat === cat
                                ? 'border-blue-500 bg-[#0F296B] text-white dark:bg-blue-600'
                                : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                {players.map((player) => (
                    <div
                        key={`${activeCat}-${player.rank}-${player.name}`}
                        className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 flex items-center justify-between gap-3"
                    >
                        <div className="flex items-center gap-3 min-w-0">
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[var(--bg-elevated)] text-xs font-black text-blue-500">
                                #{player.rank}
                            </span>
                            <div className="min-w-0">
                                <h3 className="truncate text-sm font-bold text-[var(--text-primary)]">
                                    {player.name}
                                </h3>
                                <p className="truncate text-xs text-[var(--text-secondary)]">{player.team}</p>
                            </div>
                        </div>

                        <div className="text-right shrink-0">
                            <div className="text-base font-black text-[var(--text-primary)]">
                                {player.statValue}
                            </div>
                            <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                                {player.statLabel}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};