import React, { useEffect, useMemo, useState } from 'react';
import { fetchAllMatches, type ApiMatch } from '../../services/matchService';
import { LiveMatchCard } from '../../components/match/LiveMatchCard';

export const Matches: React.FC = () => {
    const [matches, setMatches] = useState<ApiMatch[]>([]);
    const [filter, setFilter] = useState<'all' | 'live' | 'upcoming' | 'finished'>('all');
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        let active = true;
        setLoading(true);
        fetchAllMatches('all').then((data) => {
            if (active) {
                setMatches(data);
                setLoading(false);
            }
        });
        return () => {
            active = false;
        };
    }, []);

    const visibleMatches = useMemo(() => {
        if (filter === 'all') return matches;
        return matches.filter((m) => m.status.toLowerCase() === filter);
    }, [matches, filter]);

    return (
        <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 pb-24 md:pb-12 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                    <h1 className="text-2xl font-extrabold text-[var(--text-primary)]">All Matches</h1>
                    <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                        Live scoreboards, upcoming fixtures, and completed match results.
                    </p>
                </div>

                <div className="inline-flex rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-1">
                    {(['all', 'live', 'upcoming', 'finished'] as const).map((tab) => (
                        <button
                            key={tab}
                            type="button"
                            onClick={() => setFilter(tab)}
                            className={`rounded-lg px-3 py-1.5 text-xs font-bold capitalize transition ${filter === tab
                                ? 'bg-[#0F296B] text-white dark:bg-blue-600'
                                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
            </div>

            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[1, 2, 3].map((n) => (
                        <div
                            key={n}
                            className="h-40 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] animate-pulse"
                        />
                    ))}
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {visibleMatches.map((match) => (
                        <LiveMatchCard key={match.id} match={match} />
                    ))}
                </div>
            )}
        </main>
    );
};