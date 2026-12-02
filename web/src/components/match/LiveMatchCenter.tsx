import React from 'react';
import { Link } from 'react-router-dom';
import { Radio, Wifi, WifiOff, ArrowRight } from 'lucide-react';
import { useLiveScores } from '../../hooks/useLiveScores';
import { isMatchFinished, isMatchLive } from '../../services/matchService';

export const LiveMatchCenter: React.FC = () => {
    const { matches, isConnected, loading } = useLiveScores();

    return (
        <section className="space-y-4">
            <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                    <h2 className="flex items-center gap-2 text-lg font-extrabold text-[var(--text-primary)]">
                        <Radio className="h-5 w-5 text-red-500" />
                        Live Match Center
                    </h2>
                    <span
                        className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${isConnected
                            ? 'bg-emerald-500/15 text-emerald-500'
                            : 'bg-amber-500/15 text-amber-500'
                            }`}
                    >
                        {isConnected ? <Wifi className="h-3 w-3" /> : <WifiOff className="h-3 w-3" />}
                        {isConnected ? 'Synced' : 'Offline'}
                    </span>
                </div>

                <Link
                    to="/live"
                    className="inline-flex items-center gap-1 text-xs font-bold text-blue-500 hover:underline"
                >
                    All Live <ArrowRight className="h-3.5 w-3.5" />
                </Link>
            </div>

            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[1, 2, 3].map((n) => (
                        <div
                            key={n}
                            className="h-36 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] animate-pulse"
                        />
                    ))}
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {matches.map((match) => {
                        const live = isMatchLive(match.status);
                        const finished = isMatchFinished(match.status);
                        const badgeStyle = live
                            ? 'badge-live'
                            : finished
                                ? 'badge-finished'
                                : 'badge-upcoming';

                        return (
                            <Link
                                key={match.id}
                                to={`/match/${match.id}`}
                                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 hover:border-blue-500/70 transition space-y-3"
                            >
                                <div className="flex items-center justify-between gap-2">
                                    <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                                        {match.sport} • {match.league}
                                    </span>
                                    <span
                                        className={`text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1.5 ${badgeStyle}`}
                                    >
                                        {live && (
                                            <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
                                        )}
                                        {match.statusText}
                                    </span>
                                </div>

                                <div className="space-y-2">
                                    <div className="flex items-center justify-between text-sm font-bold text-[var(--text-primary)]">
                                        <span className="truncate">{match.homeTeam.name}</span>
                                        <span className="font-extrabold">{match.homeScore || match.homeTeam.score || '-'}</span>
                                    </div>
                                    <div className="flex items-center justify-between text-sm font-bold text-[var(--text-primary)]">
                                        <span className="truncate">{match.awayTeam.name}</span>
                                        <span className="font-extrabold">{match.awayScore || match.awayTeam.score || '-'}</span>
                                    </div>
                                </div>

                                {match.minute && (
                                    <div className="pt-2 border-t border-[var(--border-subtle)] flex items-center justify-between text-xs">
                                        <span className="text-[var(--text-secondary)] truncate">{match.venue}</span>
                                        <span className="text-[11px] text-red-500 font-bold">{match.minute}</span>
                                    </div>
                                )}
                            </Link>
                        );
                    })}
                </div>
            )}
        </section>
    );
};