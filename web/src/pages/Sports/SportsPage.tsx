import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Trophy, ChevronRight, Layers } from 'lucide-react';
import { useSports } from '../../hooks/useSports';
import type { EspnEvent, EspnLeague } from '../../services/espnService';

export const SportsPage: React.FC = () => {
    const { sports, loading } = useSports();
    const [selectedSlug, setSelectedSlug] = useState<string>('all');

    const visibleSports =
        selectedSlug === 'all' ? sports : sports.filter((s) => s.slug === selectedSlug);

    const totalLeaguesCount = visibleSports.reduce(
        (acc, sp) => acc + (sp.leagues?.length || 0),
        0
    );

    return (
        <div className="w-full min-h-screen bg-[color:var(--bg-primary)] text-[color:var(--text-primary)] pb-24 md:pb-16">
            {/* ── Header ── */}
            <header className="sticky top-0 z-30 bg-[color-mix(in_srgb,var(--bg-surface)_90%,transparent)] backdrop-blur-md border-b border-[color:var(--border-subtle)]">
                <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-5 flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[color:var(--accent-live)] mb-2">
                            <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full rounded-full bg-[color:var(--accent-live)] opacity-60 animate-ping" /><span className="relative inline-flex h-2 w-2 rounded-full bg-[color:var(--accent-live)]" /></span>
                            Disciplines & Leagues · Multi-Sport Hub
                        </div>

                        <h1 className="flex items-center gap-3 text-3xl sm:text-4xl font-black uppercase tracking-tight text-[color:var(--text-primary)] leading-none">
                            <Trophy className="h-7 w-7 text-[color:var(--accent-live)] shrink-0" strokeWidth={2.25} />
                            Sports & Competitions
                        </h1>

                        <p className="mt-2 text-sm text-[color:var(--text-muted)] max-w-lg">
                            Browse leagues, fixtures and live scorelines across every major sport.
                        </p>
                    </div>

                    <div className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[color:var(--bg-elevated)] border border-[color:var(--border-subtle)] self-start md:self-auto">
                        <Layers className="w-3.5 h-3.5 text-[color:var(--accent-live)]" />
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[color:var(--text-secondary)] tabular-nums">
                            {visibleSports.length} Sports · {totalLeaguesCount} Leagues
                        </span>
                    </div>
                </div>
            </header>

            <main className="max-w-[1440px] mx-auto px-4 sm:px-6 py-7 space-y-7">
                {/* ── Category Filter ── */}
                <div className="bg-[color:var(--bg-surface)] rounded-xl border border-[color:var(--border-subtle)] p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm">
                    <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
                        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[color:var(--text-muted)] shrink-0 mr-1">
                            Category
                        </span>

                        <button
                            type="button"
                            onClick={() => setSelectedSlug('all')}
                            className={`px-3.5 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider whitespace-nowrap transition-all ${selectedSlug === 'all'
                                ? 'bg-[color:var(--accent-live)] text-white shadow-md shadow-[color:var(--accent-ring)]'
                                : 'bg-[color:var(--bg-elevated)] text-[color:var(--text-secondary)] hover:bg-[color:var(--bg-muted)] hover:text-[color:var(--text-primary)]'
                                }`}
                        >
                            All Sports
                        </button>

                        {sports.map((sp) => {
                            const active = selectedSlug === sp.slug;
                            return (
                                <button
                                    key={sp.id}
                                    type="button"
                                    onClick={() => setSelectedSlug(sp.slug)}
                                    className={`px-3.5 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider whitespace-nowrap transition-all ${active
                                        ? 'bg-[color:var(--accent-live)] text-white shadow-md shadow-[color:var(--accent-ring)]'
                                        : 'bg-[color:var(--bg-elevated)] text-[color:var(--text-secondary)] hover:bg-[color:var(--bg-muted)] hover:text-[color:var(--text-primary)]'
                                        }`}
                                >
                                    {sp.name}
                                </button>
                            );
                        })}
                    </div>

                    <span className="hidden sm:block text-[10px] font-bold uppercase tracking-wider text-[color:var(--text-muted)]">
                        Active: {selectedSlug === 'all' ? 'All Sports' : selectedSlug}
                    </span>
                </div>

                {/* ── Content ── */}
                {loading ? (
                    <div className="space-y-5">
                        {[1, 2].map((i) => (
                            <div
                                key={i}
                                className="h-52 rounded-2xl border border-[color:var(--border-subtle)] bg-[color:var(--bg-surface)] animate-pulse"
                            />
                        ))}
                    </div>
                ) : (
                    <div className="space-y-6">
                        {visibleSports.map((sport) => (
                            <section
                                key={sport.id}
                                className="bg-[color:var(--bg-surface)] rounded-2xl border border-[color:var(--border-subtle)] shadow-sm overflow-hidden transition-shadow hover:shadow-[var(--shadow)]"
                            >
                                {/* Sport Header */}
                                <div className="px-5 sm:px-6 py-4 border-b border-[color:var(--border-subtle)] flex items-center justify-between gap-3">
                                    <div className="flex items-center gap-2.5">
                                        <span className="h-2 w-2 rounded-full bg-[color:var(--accent-live)]" />
                                        <h2 className="text-xl sm:text-2xl font-black uppercase tracking-wide text-[color:var(--text-primary)]">
                                            {sport.name}
                                        </h2>
                                    </div>
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-[color:var(--text-muted)] bg-[color:var(--bg-elevated)] px-2.5 py-1 rounded-md tabular-nums">
                                        {sport.leagues.length} Leagues
                                    </span>
                                </div>

                                {/* Leagues Grid */}
                                <div className="p-5 sm:p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {sport.leagues.map((league: EspnLeague) => (
                                        <div
                                            key={league.id}
                                            className="group relative rounded-xl border border-[color:var(--border-subtle)] bg-[color:var(--bg-elevated)] p-4 flex flex-col gap-3.5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[color:var(--border-strong)] hover:shadow-[var(--shadow)]"
                                        >
                                            {/* Top accent */}
                                            <div className="absolute top-0 left-4 right-4 h-0.5 bg-gradient-to-r from-transparent via-[#E11D2E]/70 to-transparent rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />

                                            {/* League name + count */}
                                            <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[color:var(--border-subtle)]">
                                                <span className="text-[12px] font-bold uppercase tracking-wider text-[color:var(--accent-live)] truncate">
                                                    {league.name}
                                                </span>
                                                <span className="text-[10px] font-bold uppercase tracking-wider text-[color:var(--text-muted)] shrink-0 tabular-nums">
                                                    {league.events.length} Events
                                                </span>
                                            </div>

                                            {/* Events */}
                                            <div className="space-y-2">
                                                {league.events.slice(0, 2).map((evt: EspnEvent) => (
                                                    <Link
                                                        key={evt.id}
                                                        to={`/match/${evt.id}`}
                                                        className="group/event flex items-center justify-between gap-3 rounded-lg bg-[color:var(--bg-surface)] px-3.5 py-2.5 border border-[color:var(--border-subtle)] hover:border-[#E11D2E]/50 hover:shadow-sm transition-all"
                                                    >
                                                        <span className="text-xs font-bold uppercase text-[color:var(--text-primary)] group-hover/event:text-[color:var(--accent-live)] transition-colors truncate">
                                                            {evt.name}
                                                        </span>
                                                        <span className="inline-flex items-center gap-1 text-[11px] font-bold text-[color:var(--text-secondary)] bg-[color:var(--bg-elevated)] group-hover/event:bg-[color:var(--accent-soft)] group-hover/event:text-[color:var(--accent-live)] px-2.5 py-1 rounded-md shrink-0 tabular-nums transition-colors">
                                                            {evt.scoreSummary || evt.status || 'Scheduled'}
                                                            <ChevronRight className="w-3.5 h-3.5" />
                                                        </span>
                                                    </Link>
                                                ))}

                                                {league.events.length === 0 && (
                                                    <div className="text-xs text-[color:var(--text-muted)] py-2 text-center">
                                                        No events available
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </section>
                        ))}

                        {visibleSports.length === 0 && (
                            <div className="bg-[color:var(--bg-surface)] rounded-2xl border border-[color:var(--border-subtle)] p-12 text-center">
                                <p className="text-[color:var(--text-muted)] text-sm">No sports found for this filter.</p>
                            </div>
                        )}
                    </div>
                )}
            </main>
        </div>
    );
};