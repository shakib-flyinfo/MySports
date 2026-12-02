// web/src/pages/Competitions/Competitions.tsx
import { useState } from 'react';
import { Trophy, Users, ArrowRight, Activity, Filter, Layers } from 'lucide-react';
import { CompetitionDetailsModal } from '../../components/match/CompetitionDetailsModal';

const allCompetitions = [
    { id: 1, name: 'UEFA Champions League', sport: 'Football', country: 'Europe', teams: 32, currentStage: 'Quarter Finals', color: 'from-blue-600 to-blue-800', icon: '🏆' },
    { id: 2, name: 'Premier League', sport: 'Football', country: 'England', teams: 20, currentStage: 'Matchday 12', color: 'from-purple-600 to-purple-800', icon: '⚽' },
    { id: 3, name: 'ICC T20 World Cup', sport: 'Cricket', country: 'International', teams: 16, currentStage: 'Super 8', color: 'from-emerald-600 to-emerald-800', icon: '🏏' },
    { id: 4, name: 'La Liga', sport: 'Football', country: 'Spain', teams: 20, currentStage: 'Matchday 14', color: 'from-red-600 to-red-800', icon: '⚽' },
    { id: 5, name: 'NBA', sport: 'Basketball', country: 'USA', teams: 30, currentStage: 'Regular Season', color: 'from-orange-600 to-orange-800', icon: '🏀' },
    { id: 6, name: 'Formula 1', sport: 'Racing', country: 'International', teams: 10, currentStage: 'Round 22/24', color: 'from-red-500 to-rose-700', icon: '🏎️' },
];

const sportFilters = ['All', 'Football', 'Cricket', 'Basketball', 'Racing'];

export const Competitions = () => {
    const [activeFilter, setActiveFilter] = useState('All');
    const [selectedComp, setSelectedComp] = useState<typeof allCompetitions[0] | null>(null);

    const filteredCompetitions =
        activeFilter === 'All'
            ? allCompetitions
            : allCompetitions.filter((c) => c.sport === activeFilter);

    const featuredComp = allCompetitions[0]; // Featured: UCL

    return (
        <div className="w-full min-h-screen bg-[color:var(--bg-primary)] text-[color:var(--text-primary)] pb-24 md:pb-16">
            {/* ── Header ── */}
            <header className="sticky top-0 z-30 bg-[color-mix(in_srgb,var(--bg-surface)_90%,transparent)] backdrop-blur-md border-b border-[color:var(--border-subtle)]">
                <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-5 flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[color:var(--accent-live)] mb-2">
                            <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full rounded-full bg-[color:var(--accent-live)] opacity-60 animate-ping" /><span className="relative inline-flex h-2 w-2 rounded-full bg-[color:var(--accent-live)]" /></span>
                            Leagues & Tournaments · Global Calendar
                        </div>

                        <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-[color:var(--text-primary)] leading-none">
                            Competitions & Leagues
                        </h1>

                        <p className="mt-2 text-sm text-[color:var(--text-muted)] max-w-lg">
                            Browse major leagues, tournaments and world championships across every sport.
                        </p>
                    </div>

                    <div className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[color:var(--bg-elevated)] border border-[color:var(--border-subtle)] self-start md:self-auto">
                        <Layers className="w-3.5 h-3.5 text-[color:var(--accent-live)]" />
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[color:var(--text-secondary)] tabular-nums">
                            {filteredCompetitions.length} Active Competitions
                        </span>
                    </div>
                </div>
            </header>

            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-7 space-y-8">
                {/* ── Featured Tournament ── */}
                <section>
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-2.5">
                            <span className="h-2 w-2 rounded-full bg-[color:var(--accent-live)]" />
                            <h2 className="text-xl font-black uppercase tracking-wide text-[color:var(--text-primary)]">
                                Featured Tournament
                            </h2>
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-[color:var(--accent-live)]">
                            Championship Spotlight
                        </span>
                    </div>

                    <div
                        onClick={() => setSelectedComp(featuredComp)}
                        className="group relative grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-2xl bg-[color:var(--bg-stage)] text-white border border-[color:var(--border-dark)] cursor-pointer shadow-xl transition-all hover:shadow-2xl"
                    >
                        {/* Soft red glow */}
                        <div className="absolute -top-20 -right-20 w-64 h-64 bg-[#E11D2E]/15 blur-3xl rounded-full pointer-events-none" />

                        {/* Left content */}
                        <div className="lg:col-span-7 relative p-6 sm:p-8 flex flex-col justify-between gap-6 border-b lg:border-b-0 lg:border-r border-white/10">
                            <div>
                                <div className="inline-flex items-center gap-2 bg-[color:var(--accent-live)] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-md">
                                    <Trophy className="w-3.5 h-3.5" />
                                    Featured · {featuredComp.country}
                                </div>

                                <h3 className="mt-4 text-3xl sm:text-5xl font-black uppercase leading-[1.02] tracking-tight text-white group-hover:text-[color:var(--accent-live)] transition-colors">
                                    {featuredComp.name}
                                </h3>

                                <p className="mt-3 text-sm text-neutral-400 leading-relaxed max-w-xl">
                                    The premier European club competition. Track knockout stages, matchday fixtures, club standings and live tournament stats.
                                </p>
                            </div>

                            <div className="flex flex-wrap items-center gap-3">
                                <button
                                    type="button"
                                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[color:var(--accent-live)] hover:bg-[color:var(--accent-live-hover)] text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-lg shadow-red-900/30"
                                >
                                    View Matches
                                    <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                                </button>
                                <span className="px-3 py-2 text-[10px] font-bold uppercase tracking-widest rounded-md bg-white/10 text-neutral-300 border border-white/10">
                                    {featuredComp.sport}
                                </span>
                            </div>
                        </div>

                        {/* Right stats panel */}
                        <div className="lg:col-span-5 relative p-6 sm:p-8 flex flex-col justify-between gap-6">
                            <div className="flex items-center justify-between pb-4 border-b border-white/10">
                                <div>
                                    <span className="block text-[10px] font-bold uppercase tracking-widest text-neutral-500">
                                        Tournament Emblem
                                    </span>
                                    <span className="block mt-1 text-2xl font-black uppercase text-white">
                                        {featuredComp.sport}
                                    </span>
                                </div>
                                <div className="w-14 h-14 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-3xl shrink-0">
                                    {featuredComp.icon}
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                <div className="p-4 rounded-xl bg-white/5 border border-white/10 border-l-[3px] border-l-[#E11D2E]">
                                    <div className="text-3xl font-black text-white tabular-nums">
                                        {featuredComp.teams}
                                    </div>
                                    <div className="mt-1.5 text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                                        Participating Teams
                                    </div>
                                </div>

                                <div className="p-4 rounded-xl bg-white/5 border border-white/10 border-l-[3px] border-l-white/40">
                                    <div className="text-xl sm:text-2xl font-black text-white leading-tight">
                                        {featuredComp.currentStage}
                                    </div>
                                    <div className="mt-1.5 text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                                        Current Stage
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* ── Sport Filter ── */}
                <div className="bg-[color:var(--bg-surface)] rounded-xl border border-[color:var(--border-subtle)] p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm">
                    <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
                        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[color:var(--text-muted)] shrink-0 mr-1">
                            Sport
                        </span>
                        {sportFilters.map((filter) => {
                            const active = activeFilter === filter;
                            return (
                                <button
                                    key={filter}
                                    type="button"
                                    onClick={() => setActiveFilter(filter)}
                                    className={`px-3.5 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider whitespace-nowrap transition-all ${active
                                        ? 'bg-[color:var(--accent-live)] text-white shadow-md shadow-[color:var(--accent-ring)]'
                                        : 'bg-[color:var(--bg-elevated)] text-[color:var(--text-secondary)] hover:bg-[color:var(--bg-muted)] hover:text-[color:var(--text-primary)]'
                                        }`}
                                >
                                    {filter}
                                </button>
                            );
                        })}
                    </div>

                    <div className="hidden sm:inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[color:var(--text-muted)]">
                        <Filter className="w-3.5 h-3.5 text-[color:var(--accent-live)]" />
                        Filtered by: {activeFilter}
                    </div>
                </div>

                {/* ── All Competitions Grid ── */}
                <section>
                    <div className="flex items-center justify-between pb-4 mb-5 border-b border-[color:var(--border-subtle)]">
                        <div className="flex items-center gap-2.5">
                            <span className="h-2 w-2 rounded-full bg-[color:var(--text-primary)]" />
                            <h2 className="text-xl font-black uppercase tracking-wide text-[color:var(--text-primary)]">
                                All Competitions
                            </h2>
                        </div>
                        <span className="text-[10px] font-bold uppercase tracking-wider text-[color:var(--text-muted)] tabular-nums">
                            {filteredCompetitions.length} Leagues
                        </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                        {filteredCompetitions.map((comp) => (
                            <button
                                key={comp.id}
                                type="button"
                                onClick={() => setSelectedComp(comp)}
                                className="group relative bg-[color:var(--bg-surface)] rounded-2xl border border-[color:var(--border-subtle)] overflow-hidden shadow-sm hover:-translate-y-0.5 hover:shadow-[var(--shadow)] hover:border-[color:var(--border-strong)] transition-all duration-200 text-left w-full flex flex-col"
                            >
                                {/* Top dark banner */}
                                <div className="h-28 bg-[color:var(--bg-stage)] text-white px-5 flex items-center justify-between relative overflow-hidden">
                                    {/* Subtle gradient accent */}
                                    <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />

                                    <div className="flex items-center gap-3.5 z-10">
                                        <span className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-2xl group-hover:scale-105 transition-transform duration-200">
                                            {comp.icon}
                                        </span>
                                        <div>
                                            <span className="block text-[10px] font-bold uppercase tracking-widest text-[color:var(--accent-live)]">
                                                {comp.sport}
                                            </span>
                                            <span className="block mt-0.5 text-[11px] font-semibold uppercase tracking-wider text-neutral-400">
                                                {comp.country}
                                            </span>
                                        </div>
                                    </div>

                                    <span className="z-10 text-[10px] font-bold uppercase tracking-wider text-neutral-300 bg-white/5 border border-white/10 px-2.5 py-1 rounded-md tabular-nums">
                                        {comp.teams} Teams
                                    </span>
                                </div>

                                {/* Card body */}
                                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                                    <div>
                                        <h3 className="text-lg font-black uppercase tracking-wide text-[color:var(--text-primary)] group-hover:text-[color:var(--accent-live)] transition-colors line-clamp-1">
                                            {comp.name}
                                        </h3>
                                        <p className="mt-1 text-xs text-[color:var(--text-muted)] font-medium">
                                            {comp.sport} · {comp.country}
                                        </p>
                                    </div>

                                    <div className="flex items-center justify-between pt-3 border-t border-[color:var(--border-subtle)]">
                                        <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[color:var(--text-secondary)]">
                                            <Users className="w-3.5 h-3.5 text-[color:var(--text-muted)]" />
                                            {comp.teams} Teams
                                        </div>

                                        <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-[color:var(--accent-live)] bg-[color:var(--accent-soft)] px-2.5 py-1 rounded-md ring-1 ring-inset ring-[color:var(--accent-ring)]">
                                            <Activity className="w-3 h-3" />
                                            {comp.currentStage}
                                        </span>
                                    </div>
                                </div>
                            </button>
                        ))}
                    </div>
                </section>
            </div>

            {/* Competition Details Modal */}
            {selectedComp && (
                <CompetitionDetailsModal
                    competition={selectedComp}
                    onClose={() => setSelectedComp(null)}
                />
            )}
        </div>
    );
};