import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Radio, Activity, ChevronRight, RefreshCw, MapPin, Zap } from 'lucide-react';

type LiveSport = 'All' | 'Football' | 'Cricket' | 'Basketball' | 'Tennis' | 'Formula 1';

type LiveMatchEntry = {
    id: string;
    sport: Exclude<LiveSport, 'All'>;
    league: string;
    clockText: string;
    venue: string;
    teamA: string;
    scoreA: string;
    teamB: string;
    scoreB: string;
    leadingSide?: 'A' | 'B';
    latestEvent: string;
    headline: string;
    summary: string;
    stats: { label: string; value: string }[];
    playByPlay: {
        id: string;
        time: string;
        tag: string;
        detail: string;
    }[];
};

const SPORT_TABS: LiveSport[] = [
    'All',
    'Football',
    'Cricket',
    'Basketball',
    'Tennis',
    'Formula 1',
];

const LIVE_MATCHES: LiveMatchEntry[] = [
    {
        id: 'liv-ars',
        sport: 'Football',
        league: 'Premier League',
        clockText: "LIVE · 68'",
        venue: 'ANFIELD',
        teamA: 'LIVERPOOL',
        scoreA: '2',
        teamB: 'ARSENAL',
        scoreB: '1',
        leadingSide: 'A',
        latestEvent: "57' · GOAL · SZOBOSZLAI (LIV)",
        headline: 'LIVERPOOL EDGE ARSENAL IN HIGH-OCTANE CLASH',
        summary:
            'Liverpool lead 2-1 at Anfield after a clinical second-half strike as both sides trade chances in transition.',
        stats: [
            { label: 'MATCH CLOCK', value: "68'" },
            { label: 'SCOREBOARD', value: '2 - 1' },
            { label: 'POSSESSION', value: '54% - 46%' },
            { label: 'SHOTS ON TARGET', value: '6 - 4' },
        ],
        playByPlay: [
            { id: 'p1', time: "68'", tag: 'MOMENTUM', detail: 'High pressing sequence by Liverpool inside final third.' },
            { id: 'p2', time: "57'", tag: 'GOAL', detail: 'Dominik Szoboszlai finishes low from edge of the box (2-1).' },
            { id: 'p3', time: "41'", tag: 'GOAL', detail: 'Arsenal level before half-time with a quick counter.' },
        ],
    },
    {
        id: 'ban-ind',
        sport: 'Cricket',
        league: 'ICC T20 Series',
        clockText: 'LIVE · 16.4 OV',
        venue: 'MIRPUR / DHAKA',
        teamA: 'BANGLADESH',
        scoreA: '148/4',
        teamB: 'INDIA',
        scoreB: '152/5',
        leadingSide: 'B',
        latestEvent: '15.2 OV · WICKET · HARDIK C & B',
        headline: 'T20 THRILLER HEADS INTO DEATH OVERS',
        summary:
            'Tight death overs and key breakthroughs keep the chase tense as batters look for boundary relief.',
        stats: [
            { label: 'OVERS', value: '16.4 OV' },
            { label: 'SCORE', value: '152/5' },
            { label: 'FIRST INNINGS', value: '148/4' },
            { label: 'REQ. RATE', value: '8.40' },
        ],
        playByPlay: [
            { id: 'c1', time: '16.4 OV', tag: 'DOT BALL', detail: 'Wide yorker outside off; no run taken.' },
            { id: 'c2', time: '15.2 OV', tag: 'WICKET', detail: 'Sharp return catch taken to break a key partnership.' },
            { id: 'c3', time: '13.5 OV', tag: 'BOUNDARY', detail: 'Pulled hard through mid-wicket for four.' },
        ],
    },
    {
        id: 'bos-lal',
        sport: 'Basketball',
        league: 'NBA Regular Season',
        clockText: 'LIVE · Q3 04:18',
        venue: 'TD GARDEN',
        teamA: 'BOSTON CELTICS',
        scoreA: '84',
        teamB: 'LA LAKERS',
        scoreB: '79',
        leadingSide: 'A',
        latestEvent: 'Q3 04:18 · 3PT · TATUM FROM DEEP',
        headline: 'CELTICS PULL AHEAD IN THIRD QUARTER RUN',
        summary:
            'Perimeter shooting and rim protection help Boston build a five-point cushion midway through the third.',
        stats: [
            { label: 'PERIOD / CLOCK', value: 'Q3 04:18' },
            { label: 'SCORE', value: '84 - 79' },
            { label: 'FG %', value: '49% - 46%' },
            { label: '3PT MADE', value: '13 - 10' },
        ],
        playByPlay: [
            { id: 'b1', time: 'Q3 04:18', tag: '3-POINTER', detail: 'Jayson Tatum knocks down a step-back three from the right wing.' },
            { id: 'b2', time: 'Q3 05:42', tag: 'BLOCK', detail: 'Weak-side help block stops fast-break layup attempt.' },
            { id: 'b3', time: 'Q3 07:10', tag: 'FAST BREAK', detail: 'Lakers trim deficit with a clean transition finish.' },
        ],
    },
    {
        id: 'ver-nor',
        sport: 'Formula 1',
        league: 'World Championship',
        clockText: 'LIVE · LAP 39/52',
        venue: 'SILVERSTONE',
        teamA: 'MAX VERSTAPPEN',
        scoreA: 'P1',
        teamB: 'LANDO NORRIS',
        scoreB: 'P2',
        leadingSide: 'A',
        latestEvent: 'LAP 39 · GAP +1.42s · DRS RANGE',
        headline: 'FRONT TWO LOCKED IN HIGH-SPEED STINT BATTLE',
        summary:
            'Tire degradation and sector-two traction remain decisive as the lead gap stays inside two seconds.',
        stats: [
            { label: 'LAP', value: '39 / 52' },
            { label: 'LEADER', value: 'P1 VER' },
            { label: 'GAP P1-P2', value: '+1.42s' },
            { label: 'TRACK TEMP', value: '34°C' },
        ],
        playByPlay: [
            { id: 'f1', time: 'LAP 39', tag: 'TELEMETRY', detail: 'Gap stabilizes at 1.42s across final sector.' },
            { id: 'f2', time: 'LAP 34', tag: 'PIT STOP', detail: 'Fresh hard compound fitted to maintain late-stint pace.' },
            { id: 'f3', time: 'LAP 29', tag: 'FASTEST LAP', detail: 'Purple middle sector recorded on clean air.' },
        ],
    },
];

export const LiveScores = () => {
    const [selectedSport, setSelectedSport] = useState<LiveSport>('All');
    const [selectedMatchId, setSelectedMatchId] = useState<string>('liv-ars');
    const [autoRefresh, setAutoRefresh] = useState<boolean>(true);

    const visibleMatches = useMemo(() => {
        if (selectedSport === 'All') return LIVE_MATCHES;
        return LIVE_MATCHES.filter((m) => m.sport === selectedSport);
    }, [selectedSport]);

    const activeMatch = useMemo(() => {
        return (
            visibleMatches.find((m) => m.id === selectedMatchId) ||
            visibleMatches[0] ||
            LIVE_MATCHES[0]
        );
    }, [visibleMatches, selectedMatchId]);

    return (
        <div className="w-full min-h-screen bg-[color:var(--bg-primary)] text-[color:var(--text-primary)] pb-24 md:pb-16 ">
            {/* ── Header ── */}
            <header className="sticky top-0 z-30 bg-[color-mix(in_srgb,var(--bg-surface)_90%,transparent)] backdrop-blur-md border-b border-[color:var(--border-subtle)]">
                <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-5 flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[color:var(--accent-live)] mb-2">
                            <span className="relative flex h-2 w-2">
                                <span className="absolute inline-flex h-full w-full rounded-full bg-[color:var(--accent-live)] opacity-60 animate-ping" />
                                <span className="relative inline-flex h-2 w-2 rounded-full bg-[color:var(--accent-live)]" />
                            </span>
                            Real-time Scoreboard · Live Telemetry
                        </div>

                        <h1 className="flex items-center gap-3 text-3xl sm:text-4xl font-black uppercase tracking-tight text-[color:var(--text-primary)] leading-none">
                            <Radio className="w-7 h-7 text-[color:var(--accent-live)] shrink-0" strokeWidth={2.25} />
                            Live Scores
                        </h1>

                        <p className="mt-2 text-sm text-[color:var(--text-muted)] max-w-lg">
                            Instant live scorelines, match clocks, key plays and broadcast match centers.
                        </p>
                    </div>

                    <div className="flex items-center gap-3 self-start md:self-auto">
                        <div className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[color:var(--bg-elevated)] border border-[color:var(--border-subtle)]">
                            <Zap className="w-3.5 h-3.5 text-[color:var(--accent-live)]" />
                            <span className="text-[11px] font-bold uppercase tracking-wider text-[color:var(--text-secondary)] tabular-nums">
                                {visibleMatches.length} Live Now
                            </span>
                        </div>

                        <button
                            type="button"
                            onClick={() => setAutoRefresh((prev) => !prev)}
                            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-[11px] font-bold uppercase tracking-wider border transition-all ${autoRefresh
                                ? 'bg-[color:var(--accent-soft)] text-[color:var(--accent-live)] border-[color:var(--accent-ring)] shadow-sm shadow-[color:var(--accent-ring)]'
                                : 'bg-[color:var(--bg-surface)] text-[color:var(--text-secondary)] border-[color:var(--border-subtle)] hover:border-[color:var(--border-strong)] hover:bg-[color:var(--bg-elevated)]'
                                }`}
                        >
                            <RefreshCw className={`w-3.5 h-3.5 ${autoRefresh ? 'animate-spin' : ''}`} />
                            {autoRefresh ? 'Auto Sync On' : 'Auto Sync Off'}
                        </button>
                    </div>
                </div>
            </header>

            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-7 space-y-7">
                {/* ── Sport Filter ── */}
                <div className="bg-[color:var(--bg-surface)] rounded-xl border border-[color:var(--border-subtle)] p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm">
                    <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:pb-0">
                        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[color:var(--text-muted)] shrink-0 mr-1">
                            Live Sport
                        </span>
                        {SPORT_TABS.map((tab) => {
                            const active = selectedSport === tab;
                            return (
                                <button
                                    key={tab}
                                    type="button"
                                    onClick={() => setSelectedSport(tab)}
                                    className={`px-3.5 py-1.5 rounded-lg text-[11px] font-bold uppercase tracking-wider whitespace-nowrap transition-all ${active
                                        ? 'bg-[color:var(--accent-live)] text-white shadow-md shadow-[color:var(--accent-ring)]'
                                        : 'bg-[color:var(--bg-elevated)] text-[color:var(--text-secondary)] hover:bg-[color:var(--bg-muted)] hover:text-[color:var(--text-primary)]'
                                        }`}
                                >
                                    {tab}
                                </button>
                            );
                        })}
                    </div>

                    <span className="hidden sm:block text-[10px] font-bold uppercase tracking-wider text-[color:var(--text-muted)]">
                        Select any match to inspect live feed
                    </span>
                </div>

                {/* ── Match Cards Grid ── */}
                <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
                    {visibleMatches.map((match) => {
                        const isSelected = activeMatch.id === match.id;
                        const isALeading = match.leadingSide === 'A';
                        const isBLeading = match.leadingSide === 'B';

                        return (
                            <div
                                key={match.id}
                                onClick={() => setSelectedMatchId(match.id)}
                                className={`group relative rounded-xl border bg-[color:var(--bg-surface)] p-4 flex flex-col gap-3.5 cursor-pointer transition-all duration-200 ${isSelected
                                    ? 'border-[#E11D2E]/40 shadow-lg shadow-[color:var(--accent-ring)] ring-1 ring-[#E11D2E]/20'
                                    : 'border-[color:var(--border-subtle)] hover:border-[color:var(--border-strong)] hover:shadow-md'
                                    }`}
                            >
                                {/* Top accent bar when selected */}
                                {isSelected && (
                                    <div className="absolute top-0 left-4 right-4 h-0.5 bg-gradient-to-r from-transparent via-[#E11D2E] to-transparent rounded-full" />
                                )}

                                {/* Live badge + league */}
                                <div className="flex items-center justify-between gap-2">
                                    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[color:var(--accent-soft)] text-[color:var(--accent-live)] text-[10px] font-bold uppercase tracking-wider ring-1 ring-inset ring-[color:var(--accent-ring)]">
                                        <span className="relative flex h-1.5 w-1.5">
                                            <span className="absolute inline-flex h-full w-full rounded-full bg-[color:var(--accent-live)] opacity-60 animate-ping" />
                                            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[color:var(--accent-live)]" />
                                        </span>
                                        {match.clockText}
                                    </span>
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-[color:var(--text-muted)] bg-[color:var(--bg-elevated)] px-2 py-1 rounded-md truncate max-w-[45%]">
                                        {match.sport}
                                    </span>
                                </div>

                                {/* Teams & scores */}
                                <div className="space-y-1.5">
                                    <div
                                        className={`flex items-center justify-between gap-2 py-2.5 px-3 rounded-lg border transition-colors ${isALeading
                                            ? 'bg-[color:var(--bg-stage)] text-white border-[color:var(--border-dark)]'
                                            : 'bg-[color:var(--bg-elevated)] text-[color:var(--text-secondary)] border-[color:var(--border-subtle)]'
                                            }`}
                                    >
                                        <span className="text-xs font-bold uppercase truncate tracking-wide">
                                            {match.teamA}
                                        </span>
                                        <span className="text-lg font-black tabular-nums shrink-0">
                                            {isALeading && <span className="text-[color:var(--accent-live)] mr-1.5 text-sm">▸</span>}
                                            {match.scoreA}
                                        </span>
                                    </div>

                                    <div
                                        className={`flex items-center justify-between gap-2 py-2.5 px-3 rounded-lg border transition-colors ${isBLeading
                                            ? 'bg-[color:var(--bg-stage)] text-white border-[color:var(--border-dark)]'
                                            : 'bg-[color:var(--bg-elevated)] text-[color:var(--text-secondary)] border-[color:var(--border-subtle)]'
                                            }`}
                                    >
                                        <span className="text-xs font-bold uppercase truncate tracking-wide">
                                            {match.teamB}
                                        </span>
                                        <span className="text-lg font-black tabular-nums shrink-0">
                                            {isBLeading && <span className="text-[color:var(--accent-live)] mr-1.5 text-sm">▸</span>}
                                            {match.scoreB}
                                        </span>
                                    </div>
                                </div>

                                {/* Latest event + link */}
                                <div className="pt-3 border-t border-[color:var(--border-subtle)] flex items-center justify-between gap-2">
                                    <span className="text-[10px] font-bold uppercase tracking-wider text-[color:var(--accent-live)] truncate">
                                        {match.latestEvent}
                                    </span>
                                    <Link
                                        to={`/match/${match.id}`}
                                        onClick={(e) => e.stopPropagation()}
                                        className="inline-flex items-center gap-0.5 text-[10px] font-bold uppercase tracking-wider text-[color:var(--text-secondary)] hover:text-white bg-[color:var(--bg-elevated)] hover:bg-[color:var(--accent-live)] px-2.5 py-1.5 rounded-md transition-colors shrink-0"
                                    >
                                        Center
                                        <ChevronRight className="w-3 h-3" />
                                    </Link>
                                </div>
                            </div>
                        );
                    })}
                </section>

                {/* ── Spotlight + Play-by-Play ── */}
                {activeMatch && (
                    <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                        {/* Dark Broadcast Stage */}
                        <div className="lg:col-span-7 relative overflow-hidden rounded-2xl bg-[color:var(--bg-stage)] text-white border border-[color:var(--border-dark)] shadow-xl">
                            {/* Subtle red glow */}
                            <div className="absolute -top-24 -right-24 w-64 h-64 bg-[#E11D2E]/10 blur-3xl rounded-full pointer-events-none" />

                            <div className="relative p-6 sm:p-8 flex flex-col gap-6">
                                {/* Top meta */}
                                <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-white/10">
                                    <div className="flex items-center gap-2.5">
                                        <span className="inline-flex items-center gap-1.5 bg-[color:var(--accent-live)] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-md">
                                            <Activity className="w-3.5 h-3.5" />
                                            {activeMatch.clockText}
                                        </span>
                                        <span className="bg-white/10 text-neutral-300 text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-md border border-white/10">
                                            {activeMatch.sport}
                                        </span>
                                    </div>

                                    <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-widest text-neutral-400">
                                        <MapPin className="w-3.5 h-3.5 text-[color:var(--accent-live)]" />
                                        {activeMatch.league} · {activeMatch.venue}
                                    </span>
                                </div>

                                {/* Headline + summary */}
                                <div>
                                    <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black uppercase leading-[1.05] tracking-tight">
                                        {activeMatch.headline}
                                    </h2>
                                    <p className="mt-3 text-sm text-neutral-400 leading-relaxed max-w-2xl">
                                        {activeMatch.summary}
                                    </p>
                                </div>

                                {/* Scoreboard */}
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    <div
                                        className={`p-4 rounded-xl bg-white/5 border flex items-center justify-between gap-3 ${activeMatch.leadingSide === 'A' ? 'border-[#E11D2E]/50' : 'border-white/10'
                                            }`}
                                    >
                                        <span className="text-sm font-bold uppercase tracking-wide truncate">
                                            {activeMatch.teamA}
                                        </span>
                                        <span className="text-3xl font-black text-[color:var(--accent-live)] tabular-nums shrink-0">
                                            {activeMatch.scoreA}
                                        </span>
                                    </div>

                                    <div
                                        className={`p-4 rounded-xl bg-white/5 border flex items-center justify-between gap-3 ${activeMatch.leadingSide === 'B' ? 'border-[#E11D2E]/50' : 'border-white/10'
                                            }`}
                                    >
                                        <span className="text-sm font-bold uppercase tracking-wide truncate">
                                            {activeMatch.teamB}
                                        </span>
                                        <span className="text-3xl font-black text-white tabular-nums shrink-0">
                                            {activeMatch.scoreB}
                                        </span>
                                    </div>
                                </div>

                                {/* Stats strip */}
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
                                    {activeMatch.stats.map((st, idx) => {
                                        const accent =
                                            idx === 0
                                                ? 'border-l-[#E11D2E]'
                                                : idx === 1
                                                    ? 'border-l-emerald-400'
                                                    : idx === 2
                                                        ? 'border-l-sky-400'
                                                        : 'border-l-amber-400';

                                        return (
                                            <div
                                                key={st.label}
                                                className={`bg-white/5 border border-white/10 border-l-[3px] ${accent} rounded-lg pl-3.5 pr-3 py-3`}
                                            >
                                                <div className="text-xl font-black text-white tabular-nums leading-none">
                                                    {st.value}
                                                </div>
                                                <div className="mt-1.5 text-[10px] font-bold uppercase tracking-wider text-neutral-500 truncate">
                                                    {st.label}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>

                                {/* Footer action */}
                                <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                                    <span className="text-[11px] font-bold uppercase tracking-wider text-[color:var(--accent-live)]">
                                        {activeMatch.latestEvent}
                                    </span>
                                    <Link
                                        to={`/match/${activeMatch.id}`}
                                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[color:var(--accent-live)] hover:bg-[color:var(--accent-live-hover)] text-white text-xs font-bold uppercase tracking-wider transition-colors shadow-lg shadow-red-900/30"
                                    >
                                        Full Match Timeline
                                        <span>→</span>
                                    </Link>
                                </div>
                            </div>
                        </div>

                        {/* Live Key Updates */}
                        <div className="lg:col-span-5 bg-[color:var(--bg-surface)] rounded-2xl border border-[color:var(--border-subtle)] shadow-sm overflow-hidden flex flex-col">
                            <div className="px-5 sm:px-6 py-4 border-b border-[color:var(--border-subtle)] flex items-center justify-between">
                                <div className="flex items-center gap-2.5">
                                    <span className="h-2 w-2 rounded-full bg-[color:var(--accent-live)] animate-pulse" />
                                    <h3 className="text-lg font-black uppercase tracking-wide text-[color:var(--text-primary)]">
                                        Live Key Updates
                                    </h3>
                                </div>
                                <span className="text-[10px] font-bold uppercase tracking-wider text-[color:var(--accent-live)] bg-[color:var(--accent-soft)] px-2.5 py-1 rounded-md">
                                    {activeMatch.sport}
                                </span>
                            </div>

                            <div className="p-5 sm:p-6 space-y-3 flex-1">
                                {activeMatch.playByPlay.map((item, idx) => (
                                    <div
                                        key={item.id}
                                        className={`p-4 rounded-xl border transition-all ${idx === 0
                                            ? 'bg-[color:var(--accent-soft)] border-[color:var(--accent-ring)] border-l-[3px] border-l-[#E11D2E]'
                                            : 'bg-[color:var(--bg-elevated)] border-[color:var(--border-subtle)] border-l-[3px] border-l-[color:var(--border-strong)]'
                                            }`}
                                    >
                                        <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-wider">
                                            <span className={idx === 0 ? 'text-[color:var(--accent-live)]' : 'text-[color:var(--text-muted)]'}>
                                                {item.tag}
                                            </span>
                                            <span className="text-[color:var(--text-muted)] bg-[color:var(--bg-surface)] border border-[color:var(--border-subtle)] px-2 py-0.5 rounded-md tabular-nums">
                                                {item.time}
                                            </span>
                                        </div>
                                        <p className="mt-2 text-sm font-medium text-[color:var(--text-primary)] leading-relaxed">
                                            {item.detail}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            <div className="px-5 sm:px-6 py-4 border-t border-[color:var(--border-subtle)] flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-[color:var(--text-muted)]">
                                <span className="inline-flex items-center gap-1.5">
                                    <MapPin className="w-3.5 h-3.5 text-[color:var(--text-muted)]" />
                                    Venue: {activeMatch.venue}
                                </span>
                                <Link
                                    to={`/match/${activeMatch.id}`}
                                    className="text-[color:var(--accent-live)] hover:underline"
                                >
                                    Open Stats →
                                </Link>
                            </div>
                        </div>
                    </section>
                )}
            </div>
        </div>
    );
};