
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import {
    ALL_MATCHES,
    type Match,
    type TimelineStatus,
} from "../../data/matches";
import {
    NewsDetailsModal,
    type NewsArticle,
} from "../../components/news/NewsDetailsModal";
import { ALL_NEWS } from "../../data/broadcastData";

type StandingRow = {
    pos: number;
    club: string;
    played: number;
    gd: string;
    pts: number;
};

const DATES = ["THU 13", "TODAY, FRI 14", "SAT 15"];

const SPORTS_FILTERS: Array<Match["sport"]> = [
    "All",
    "Football",
    "Cricket",
    "Basketball",
    "Formula 1",
];

const TIMELINE_FILTERS: Array<"ALL" | TimelineStatus> = [
    "ALL",
    "LIVE",
    "UPCOMING",
    "FINISHED",
];

const STANDINGS_ROWS: StandingRow[] = [
    { pos: 1, club: "LIVERPOOL", played: 12, gd: "+18", pts: 30 },
    { pos: 2, club: "ARSENAL", played: 12, gd: "+15", pts: 27 },
    { pos: 3, club: "REAL MADRID", played: 12, gd: "+14", pts: 26 },
    { pos: 4, club: "BAYERN MUNICH", played: 12, gd: "+12", pts: 24 },
];

export function Home() {
    const [selectedDate, setSelectedDate] = useState("TODAY, FRI 14");
    const [selectedSport, setSelectedSport] =
        useState<Match["sport"]>("All");
    const [selectedTimeline, setSelectedTimeline] =
        useState<"ALL" | TimelineStatus>("ALL");
    const [featuredMatchId, setFeaturedMatchId] = useState<number>(1);
    const [selectedNews, setSelectedNews] =
        useState<NewsArticle | null>(null);

    const handleDateSelect = (date: string) => {
        setSelectedDate(date);
        setSelectedTimeline("ALL");
    };

    const filteredMatches = useMemo(() => {
        return ALL_MATCHES.filter((m) => {
            const sportMatch =
                selectedSport === "All" || m.sport === selectedSport;

            const timelineMatch =
                selectedTimeline === "ALL" ||
                m.status === selectedTimeline;

            const dateMatch = m.dateKey === selectedDate;

            return sportMatch && timelineMatch && dateMatch;
        });
    }, [selectedSport, selectedTimeline, selectedDate]);

    const stripMatches = useMemo(() => {
        return (
            filteredMatches.length > 0
                ? filteredMatches
                : ALL_MATCHES
        ).slice(0, 4);
    }, [filteredMatches]);

    const featuredMatch = useMemo<Match>(() => {
        return (
            ALL_MATCHES.find((m) => m.id === featuredMatchId) ||
            stripMatches[0] ||
            ALL_MATCHES[0]
        );
    }, [featuredMatchId, stripMatches]);

    return (
        <div className="w-full min-h-screen bg-[#F4F6F9] dark:bg-[#0B1424] text-slate-900 dark:text-slate-100 transition-colors duration-300">

            {/* 1. Game Center Date Switcher */}
            <div className="w-full bg-white dark:bg-[#0F1A2E] border-b border-slate-200/80 dark:border-[#233554] sticky top-0 z-30 transition-colors">
                <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-2.5 flex items-center justify-between gap-4 text-[11px] font-bold uppercase tracking-wider">

                    <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto no-scrollbar">
                        <span className="inline-flex items-center gap-1.5 text-slate-500 dark:text-slate-400 shrink-0 font-bold tracking-widest text-[10px]">
                            <span className="h-1.5 w-1.5 rounded-full bg-[#E11D2E]" />
                            Game Center
                        </span>

                        <button
                            type="button"
                            onClick={() => {
                                const idx = DATES.indexOf(selectedDate);
                                handleDateSelect(
                                    DATES[(idx - 1 + DATES.length) % DATES.length]
                                );
                            }}
                            aria-label="Previous Date"
                            className="h-7 w-7 inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-[#233554] bg-slate-50 dark:bg-[#16243E] text-slate-600 dark:text-slate-300 hover:border-[#E11D2E] hover:text-[#E11D2E] transition shrink-0"
                        >
                            &lt;
                        </button>

                        <div className="flex items-center gap-1.5">
                            {DATES.map((date) => {
                                const active = selectedDate === date;

                                return (
                                    <button
                                        key={date}
                                        type="button"
                                        onClick={() => handleDateSelect(date)}
                                        className={`px-3 py-1.5 rounded-lg shrink-0 transition-all ${active
                                            ? "bg-[#E11D2E] text-white font-bold shadow-md shadow-red-900/20"
                                            : "bg-slate-50 dark:bg-[#16243E] text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-[#1E3152] border border-transparent dark:border-[#233554]"
                                            }`}
                                    >
                                        {date}
                                    </button>
                                );
                            })}
                        </div>

                        <button
                            type="button"
                            onClick={() => {
                                const idx = DATES.indexOf(selectedDate);
                                handleDateSelect(
                                    DATES[(idx + 1) % DATES.length]
                                );
                            }}
                            aria-label="Next Date"
                            className="h-7 w-7 inline-flex items-center justify-center rounded-lg border border-slate-200 dark:border-[#233554] bg-slate-50 dark:bg-[#16243E] text-slate-600 dark:text-slate-300 hover:border-[#E11D2E] hover:text-[#E11D2E] transition shrink-0"
                        >
                            &gt;
                        </button>
                    </div>

                    <span className="text-[10px] font-bold tracking-widest text-slate-500 dark:text-slate-300 bg-slate-100 dark:bg-[#16243E] border border-transparent dark:border-[#233554] px-3 py-1.5 rounded-lg hidden sm:inline-block shrink-0">
                        {selectedDate}
                    </span>
                </div>
            </div>

            {/* 2. Top Score Strip */}
            <div className="w-full bg-[#F4F6F9] dark:bg-[#0B1424] border-b border-slate-200/80 dark:border-[#233554] overflow-x-auto no-scrollbar transition-colors">
                <div className="max-w-[1440px] mx-auto p-4 sm:p-5">
                    {stripMatches.length === 0 ? (
                        <div className="p-8 text-center text-xs font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                            No matches on {selectedDate}
                        </div>
                    ) : (
                        <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
                            {stripMatches.map((match) => {
                                const isSelectedHero =
                                    featuredMatch.id === match.id;
                                const isALeading =
                                    match.leadingSide === "A";
                                const isBLeading =
                                    match.leadingSide === "B";

                                return (
                                    <div
                                        key={match.id}
                                        onClick={() => setFeaturedMatchId(match.id)}
                                        onKeyDown={(e) => {
                                            if (e.key === "Enter" || e.key === " ") {
                                                e.preventDefault();
                                                setFeaturedMatchId(match.id);
                                            }
                                        }}
                                        role="button"
                                        tabIndex={0}
                                        aria-label={`Select ${match.homeTeam.name} vs ${match.awayTeam.name}`}
                                        aria-pressed={isSelectedHero}
                                        className={`group relative w-full sm:w-[calc(50%-0.5rem)] lg:w-[calc(25%-0.75rem)] flex flex-col justify-between gap-3 p-4 rounded-xl cursor-pointer transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D2E] ${isSelectedHero
                                            ? "bg-white dark:bg-[#16243E] ring-2 ring-[#E11D2E]/40 shadow-lg shadow-slate-900/5 dark:shadow-black/20 -translate-y-0.5"
                                            : "bg-white dark:bg-[#0F1A2E] border border-slate-200/80 dark:border-[#233554] hover:border-slate-300 dark:hover:border-[#3B5278] hover:shadow-md dark:hover:shadow-black/20 hover:-translate-y-0.5"
                                            }`}
                                    >
                                        {isSelectedHero && (
                                            <div className="absolute top-0 left-4 right-4 h-0.5 bg-gradient-to-r from-transparent via-[#E11D2E] to-transparent rounded-full" />
                                        )}

                                        <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-wider">
                                            <span
                                                className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md ${match.isLive
                                                    ? "bg-red-50 dark:bg-red-500/10 text-[#E11D2E] ring-1 ring-inset ring-red-200/60 dark:ring-red-500/30"
                                                    : match.status === "FINISHED"
                                                        ? "bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 ring-1 ring-inset ring-emerald-200/60 dark:ring-emerald-500/30"
                                                        : "bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 ring-1 ring-inset ring-blue-200/60 dark:ring-blue-500/30"
                                                    }`}
                                            >
                                                {match.isLive && (
                                                    <span className="relative flex h-1.5 w-1.5">
                                                        <span className="absolute inline-flex h-full w-full rounded-full bg-[#E11D2E] opacity-60 animate-ping" />
                                                        <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-[#E11D2E]" />
                                                    </span>
                                                )}
                                                {match.status}
                                            </span>

                                            <span className="text-slate-400 dark:text-slate-500 font-bold truncate text-[9px]">
                                                {match.stageLabel}
                                            </span>
                                        </div>

                                        <div className="space-y-1.5 text-xs uppercase tabular-nums">
                                            <div
                                                className={`flex items-center justify-between gap-2 py-2 px-2.5 rounded-lg transition-colors ${isALeading
                                                    ? "bg-slate-900 dark:bg-[#080F1C] text-white font-bold"
                                                    : "bg-slate-50 dark:bg-[#1B2B46] text-slate-700 dark:text-slate-200 font-semibold group-hover:bg-slate-100 dark:group-hover:bg-[#223653]"
                                                    }`}
                                            >
                                                <span className="truncate">{match.homeTeam.name}</span>
                                                <span className="shrink-0 font-black flex items-center">
                                                    {isALeading && <span className="text-[#E11D2E] mr-1">▸</span>}
                                                    {match.homeTeam.score}
                                                </span>
                                            </div>

                                            <div
                                                className={`flex items-center justify-between gap-2 py-2 px-2.5 rounded-lg transition-colors ${isBLeading
                                                    ? "bg-slate-900 dark:bg-[#080F1C] text-white font-bold"
                                                    : "bg-slate-50 dark:bg-[#1B2B46] text-slate-700 dark:text-slate-200 font-semibold group-hover:bg-slate-100 dark:group-hover:bg-[#223653]"
                                                    }`}
                                            >
                                                <span className="truncate">{match.awayTeam.name}</span>
                                                <span className="shrink-0 font-black flex items-center">
                                                    {isBLeading && <span className="text-[#E11D2E] mr-1">▸</span>}
                                                    {match.awayTeam.score}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-slate-100 dark:border-[#233554]">
                                            <span className="text-[10px] font-bold uppercase tracking-wider text-[#E11D2E] truncate">
                                                {match.subline}
                                            </span>

                                            <Link
                                                to={`/match/${match.id}`}
                                                onClick={(e) => e.stopPropagation()}
                                                className="inline-flex items-center gap-0.5 text-[10px] font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 hover:text-white bg-slate-100 dark:bg-[#223653] hover:bg-[#E11D2E] px-2.5 py-1 rounded-md transition shrink-0"
                                            >
                                                Details →
                                            </Link>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </div>

            {/* 3. Hero Featured Match - Intentionally Dark in Both Themes */}
            <section className="w-full bg-[#0B0B0B] text-white">
                <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 min-h-[500px]">
                    <div className="lg:col-span-8 relative bg-[#111] flex flex-col justify-between min-h-[360px] overflow-hidden border-b lg:border-b-0 lg:border-r border-white/10">
                        <img
                            src={featuredMatch.imageUrl}
                            alt={featuredMatch.headline}
                            className="absolute inset-0 w-full h-full object-cover contrast-110 brightness-75"
                        />

                        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/30 to-black/40 pointer-events-none" />

                        <div className="relative z-10 m-5 flex flex-wrap items-center gap-2 self-start">
                            <span className="bg-[#E11D2E] text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1.5 rounded-md">
                                {featuredMatch.isLive ? "Live Feed" : featuredMatch.status} · {featuredMatch.venue}
                            </span>

                            <span className="bg-amber-400 text-slate-900 text-[10px] font-black uppercase tracking-widest px-3 py-1.5 rounded-md">
                                {featuredMatch.keyMoment}
                            </span>
                        </div>

                        <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 bg-black/80 backdrop-blur-sm border-t border-white/10">
                            {featuredMatch.telemetry.slice(0, 4).map((stat, idx) => (
                                <div
                                    key={stat.label}
                                    className={`pl-3 border-l-[3px] ${idx === 0
                                        ? "border-[#E11D2E]"
                                        : idx === 1
                                            ? "border-emerald-400"
                                            : idx === 2
                                                ? "border-sky-400"
                                                : "border-amber-400"
                                        }`}
                                >
                                    <div className="text-2xl font-black tabular-nums text-white">
                                        {stat.value}
                                    </div>
                                    <div className="text-[10px] font-bold uppercase tracking-wider text-neutral-400 mt-0.5">
                                        {stat.label}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="lg:col-span-4 p-6 sm:p-8 bg-[#111] flex flex-col justify-between gap-6">
                        <div>
                            <div className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest">
                                <span className="w-2 h-2 rounded-full bg-[#E11D2E]" />
                                <span className="text-orange-400">{featuredMatch.status}</span>
                                <span className="text-sky-400">· {featuredMatch.league}</span>
                                <span className="text-neutral-500">· {featuredMatch.dateKey}</span>
                            </div>

                            <h1 className="mt-3 text-3xl sm:text-4xl lg:text-5xl font-black leading-[1.02] tracking-tight text-white">
                                {featuredMatch.headline}
                            </h1>

                            <p className="mt-3 text-sm text-neutral-400 leading-relaxed">
                                {featuredMatch.summary}
                            </p>

                            <div className="mt-6 py-4 border-y border-white/10 space-y-3 text-sm font-bold uppercase tabular-nums">
                                <div className="flex items-center justify-between gap-3">
                                    <span className="truncate text-white">{featuredMatch.homeTeam.name}</span>
                                    <span className="h-[8px] flex-1 bg-[repeating-linear-gradient(90deg,rgba(96,165,250,0.4)_0px,rgba(96,165,250,0.4)_2px,transparent_2px,transparent_5px)]" />
                                    <span className={featuredMatch.leadingSide === "A" ? "text-emerald-400 font-black" : "text-white"}>
                                        {featuredMatch.leadingSide === "A" ? `▸ ${featuredMatch.homeTeam.score}` : featuredMatch.homeTeam.score}
                                    </span>
                                </div>

                                <div className="flex items-center justify-between gap-3">
                                    <span className="truncate text-white">{featuredMatch.awayTeam.name}</span>
                                    <span className="h-[8px] flex-1 bg-[repeating-linear-gradient(90deg,rgba(163,163,163,0.25)_0px,rgba(163,163,163,0.25)_2px,transparent_2px,transparent_5px)]" />
                                    <span className={featuredMatch.leadingSide === "B" ? "text-emerald-400 font-black" : "text-white"}>
                                        {featuredMatch.leadingSide === "B" ? `▸ ${featuredMatch.awayTeam.score}` : featuredMatch.awayTeam.score}
                                    </span>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                            <Link
                                to={`/match/${featuredMatch.id}`}
                                className="px-5 py-3 text-xs font-bold uppercase tracking-wider rounded-lg bg-[#E11D2E] hover:bg-[#C41423] text-white transition shadow-lg shadow-red-900/30"
                            >
                                Open Game Center
                            </Link>

                            <Link
                                to="/sports"
                                className="px-5 py-3 text-xs font-bold uppercase tracking-wider rounded-lg bg-slate-800 hover:bg-slate-700 text-white border border-white/10 transition"
                            >
                                All Sports
                            </Link>

                            <span className="px-3 py-2.5 text-[10px] font-black uppercase tracking-wider rounded-lg bg-amber-400/15 text-amber-300 border border-amber-400/30">
                                {featuredMatch.sport}
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {/* 4. Filter + Match Grid */}
            <section className="w-full bg-[#F4F6F9] dark:bg-[#0B1424] border-t border-slate-200/80 dark:border-[#233554] transition-colors">
                <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-8 space-y-6">

                    {/* Filters */}
                    <div className="bg-white dark:bg-[#0F1A2E] rounded-xl border border-slate-200/80 dark:border-[#233554] p-3.5 sm:p-4 flex flex-wrap items-center justify-between gap-4 shadow-sm dark:shadow-black/20 transition-colors">
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400 dark:text-slate-500 mr-1">
                                Timeline
                            </span>

                            {TIMELINE_FILTERS.map((t) => {
                                const active = selectedTimeline === t;

                                return (
                                    <button
                                        key={t}
                                        type="button"
                                        onClick={() => setSelectedTimeline(t)}
                                        className={`px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider rounded-lg transition-all ${active
                                            ? "bg-[#E11D2E] text-white shadow-md shadow-red-900/20"
                                            : "bg-slate-100 dark:bg-[#16243E] text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-[#223653]"
                                            }`}
                                    >
                                        {t}
                                    </button>
                                );
                            })}
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                            <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400 dark:text-slate-500 mr-1">
                                Sport
                            </span>

                            {SPORTS_FILTERS.map((sport) => {
                                const active = selectedSport === sport;

                                return (
                                    <button
                                        key={sport}
                                        type="button"
                                        onClick={() => setSelectedSport(sport)}
                                        className={`px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider rounded-lg border transition-all ${active
                                            ? "bg-slate-900 dark:bg-[#E11D2E] text-white border-slate-900 dark:border-[#E11D2E]"
                                            : "bg-white dark:bg-[#16243E] text-slate-600 dark:text-slate-300 border-slate-200 dark:border-[#233554] hover:border-[#E11D2E] hover:text-[#E11D2E]"
                                            }`}
                                    >
                                        {sport}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Match Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {filteredMatches.map((match) => {
                            const isSelected = featuredMatch.id === match.id;
                            const isALeading = match.leadingSide === "A";
                            const isBLeading = match.leadingSide === "B";

                            return (
                                <div
                                    key={match.id}
                                    onClick={() => setFeaturedMatchId(match.id)}
                                    role="button"
                                    tabIndex={0}
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter" || e.key === " ") {
                                            e.preventDefault();
                                            setFeaturedMatchId(match.id);
                                        }
                                    }}
                                    aria-label={`Select ${match.homeTeam.name} vs ${match.awayTeam.name}`}
                                    aria-pressed={isSelected}
                                    className={`group relative rounded-2xl overflow-hidden border transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#E11D2E] ${isSelected
                                        ? "bg-white dark:bg-[#16243E] border-[#E11D2E]/50 shadow-lg shadow-red-900/5 dark:shadow-black/20 ring-1 ring-[#E11D2E]/20"
                                        : "bg-white dark:bg-[#0F1A2E] border-slate-200/80 dark:border-[#233554] hover:border-slate-300 dark:hover:border-[#3B5278] hover:shadow-lg dark:hover:shadow-black/20 hover:-translate-y-0.5"
                                        }`}
                                >
                                    <div className="relative h-36 overflow-hidden bg-slate-900">
                                        <img
                                            src={match.imageUrl}
                                            alt={match.headline}
                                            onError={(e) => {
                                                (e.currentTarget as HTMLImageElement).style.display = "none";
                                            }}
                                            className="w-full h-full object-cover contrast-110 brightness-75 group-hover:scale-105 group-hover:brightness-90 transition-all duration-500"
                                        />

                                        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                                        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                                            <span
                                                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[9px] font-bold uppercase tracking-wider ${match.isLive
                                                    ? "bg-[#E11D2E] text-white"
                                                    : match.status === "FINISHED"
                                                        ? "bg-emerald-600 text-white"
                                                        : "bg-blue-600 text-white"
                                                    }`}
                                            >
                                                {match.status}
                                            </span>

                                            <span className="bg-black/70 text-neutral-200 text-[9px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md truncate">
                                                {match.league}
                                            </span>
                                        </div>
                                    </div>

                                    <div className="p-4 space-y-2.5 text-xs uppercase tabular-nums">
                                        <div
                                            className={`flex items-center justify-between gap-2 py-2 px-2.5 rounded-lg ${isALeading
                                                ? "bg-slate-900 dark:bg-[#080F1C] text-white font-bold"
                                                : "bg-slate-50 dark:bg-[#1B2B46] text-slate-700 dark:text-slate-200 font-semibold"
                                                }`}
                                        >
                                            <span className="truncate">{match.homeTeam.name}</span>
                                            <span className="font-black">{match.homeTeam.score}</span>
                                        </div>

                                        <div
                                            className={`flex items-center justify-between gap-2 py-2 px-2.5 rounded-lg ${isBLeading
                                                ? "bg-slate-900 dark:bg-[#080F1C] text-white font-bold"
                                                : "bg-slate-50 dark:bg-[#1B2B46] text-slate-700 dark:text-slate-200 font-semibold"
                                                }`}
                                        >
                                            <span className="truncate">{match.awayTeam.name}</span>
                                            <span className="font-black">{match.awayTeam.score}</span>
                                        </div>

                                        <div className="pt-2.5 border-t border-slate-100 dark:border-[#233554] flex items-center justify-between gap-2">
                                            <span className="text-[10px] font-bold text-[#E11D2E] truncate">
                                                {match.subline}
                                            </span>

                                            <Link
                                                to={`/match/${match.id}`}
                                                onClick={(e) => e.stopPropagation()}
                                                className="text-[10px] font-bold text-slate-700 dark:text-slate-300 hover:text-[#E11D2E] shrink-0 transition-colors"
                                            >
                                                Details →
                                            </Link>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {filteredMatches.length === 0 && (
                        <div className="rounded-xl border border-slate-200 dark:border-[#233554] bg-white dark:bg-[#0F1A2E] py-12 text-center">
                            <p className="text-sm font-bold text-slate-500 dark:text-slate-400">
                                No matches found for the selected filters.
                            </p>
                            <button
                                type="button"
                                onClick={() => {
                                    setSelectedSport("All");
                                    setSelectedTimeline("ALL");
                                }}
                                className="mt-3 text-xs font-bold uppercase tracking-wider text-[#E11D2E] hover:underline"
                            >
                                Clear Filters
                            </button>
                        </div>
                    )}
                </div>
            </section>

            {/* 5. News + Standings */}
            <section className="w-full bg-white dark:bg-[#0F1A2E] border-t border-slate-200/80 dark:border-[#233554] transition-colors">
                <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

                    {/* News */}
                    <div className="lg:col-span-7 bg-white dark:bg-[#16243E] rounded-2xl border border-slate-200/80 dark:border-[#233554] shadow-sm dark:shadow-black/20 overflow-hidden transition-colors">
                        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-[#233554]">
                            <div className="flex items-center gap-2.5">
                                <span className="h-2 w-2 rounded-full bg-[#E11D2E] animate-pulse" />
                                <h2 className="text-xl font-black uppercase tracking-wide text-slate-900 dark:text-white">
                                    Latest Sports News
                                </h2>
                            </div>

                            <Link
                                to="/news"
                                className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 hover:text-white bg-slate-100 dark:bg-[#223653] hover:bg-[#E11D2E] px-3 py-1.5 rounded-lg transition"
                            >
                                View All →
                            </Link>
                        </div>

                        <div className="p-5 space-y-3">
                            {ALL_NEWS.slice(0, 4).map((item, index) => (
                                <button
                                    key={item.id}
                                    type="button"
                                    onClick={() => setSelectedNews(item)}
                                    className="w-full text-left group relative flex gap-3.5 p-3.5 rounded-xl border border-slate-200/80 dark:border-[#2A3D5C] bg-white dark:bg-[#0F1A2E] hover:bg-slate-50 dark:hover:bg-[#1B2B46] hover:border-slate-300 dark:hover:border-[#40577D] hover:shadow-sm transition-all"
                                >
                                    <div className="shrink-0 w-16 h-16 sm:w-18 sm:h-18 rounded-xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center relative overflow-hidden">
                                        <span className="text-xl font-black text-white/90">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>
                                        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(225,29,46,0.3),transparent_60%)]" />
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-wider">
                                            <span className="px-2 py-0.5 rounded-md bg-red-50 dark:bg-red-500/10 text-[#E11D2E] ring-1 ring-inset ring-red-200/50 dark:ring-red-500/30">
                                                {item.category}
                                            </span>

                                            <span className="text-slate-400 dark:text-slate-500 tabular-nums shrink-0">
                                                {item.time}
                                            </span>
                                        </div>

                                        <h3 className="mt-1.5 text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-[#E11D2E] transition-colors leading-snug line-clamp-2">
                                            {item.title}
                                        </h3>

                                        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-2">
                                            {item.excerpt}
                                        </p>
                                    </div>

                                    <div className="shrink-0 self-center text-slate-300 dark:text-slate-500 group-hover:text-[#E11D2E] group-hover:translate-x-0.5 transition-all">
                                        <svg
                                            width="16"
                                            height="16"
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2.5"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        >
                                            <path d="M9 18l6-6-6-6" />
                                        </svg>
                                    </div>
                                </button>
                            ))}
                        </div>

                        <div className="px-5 py-3.5 border-t border-slate-100 dark:border-[#233554] bg-slate-50/50 dark:bg-[#0F1A2E] flex items-center justify-between">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                                {ALL_NEWS.length} Articles · Updated Hourly
                            </span>

                            <Link
                                to="/news"
                                className="text-[10px] font-bold uppercase tracking-wider text-[#E11D2E] hover:underline inline-flex items-center gap-1"
                            >
                                More Stories →
                            </Link>
                        </div>
                    </div>

                    {/* Standings */}
                    <div className="lg:col-span-5 bg-white dark:bg-[#16243E] rounded-2xl border border-slate-200/80 dark:border-[#233554] shadow-sm dark:shadow-black/20 overflow-hidden transition-colors">
                        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-100 dark:border-[#233554]">
                            <div className="flex items-center gap-2.5">
                                <span className="h-2 w-2 rounded-full bg-slate-900 dark:bg-slate-300" />
                                <h2 className="text-xl font-black uppercase tracking-wide text-slate-900 dark:text-white">
                                    League Standings
                                </h2>
                            </div>

                            <Link
                                to="/competitions"
                                className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 hover:text-white bg-slate-100 dark:bg-[#223653] hover:bg-[#E11D2E] px-3 py-1.5 rounded-lg transition"
                            >
                                Full Table →
                            </Link>
                        </div>

                        <div className="overflow-x-auto">
                            <table className="w-full text-left border-collapse text-xs tabular-nums">
                                <thead>
                                    <tr className="bg-slate-50 dark:bg-[#0F1A2E] border-b border-slate-100 dark:border-[#233554] text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                                        <th className="py-3 pl-5 pr-2 w-10">#</th>
                                        <th className="py-3 px-2">Club</th>
                                        <th className="py-3 px-2 text-center w-10">P</th>
                                        <th className="py-3 px-2 text-center w-12">GD</th>
                                        <th className="py-3 pl-2 pr-5 text-right w-12">Pts</th>
                                    </tr>
                                </thead>

                                <tbody className="divide-y divide-slate-100 dark:divide-[#233554] font-semibold text-slate-800 dark:text-slate-200">
                                    {STANDINGS_ROWS.map((row, index) => {
                                        const isFirst = index === 0;

                                        return (
                                            <tr
                                                key={row.club}
                                                className={`group transition-colors hover:bg-slate-50 dark:hover:bg-[#1B2B46] ${isFirst
                                                    ? "bg-red-50/40 dark:bg-red-500/5"
                                                    : ""
                                                    }`}
                                            >
                                                <td className="py-3 pl-5 pr-2">
                                                    <span
                                                        className={`inline-flex h-6 w-6 items-center justify-center rounded-md text-[10px] font-black ${isFirst
                                                            ? "bg-[#E11D2E] text-white"
                                                            : index === 1
                                                                ? "bg-slate-700 text-white"
                                                                : index === 2
                                                                    ? "bg-slate-500 text-white"
                                                                    : "bg-slate-100 dark:bg-[#223653] text-slate-700 dark:text-slate-300"
                                                            }`}
                                                    >
                                                        {row.pos}
                                                    </span>
                                                </td>

                                                <td className="py-3 px-2">
                                                    <div className="flex items-center gap-2">
                                                        <span
                                                            className={`shrink-0 w-6 h-6 rounded-md flex items-center justify-center text-[10px] font-black ${isFirst
                                                                ? "bg-[#E11D2E]/10 text-[#E11D2E]"
                                                                : "bg-slate-100 dark:bg-[#223653] text-slate-600 dark:text-slate-300"
                                                                }`}
                                                        >
                                                            {row.club.charAt(0)}
                                                        </span>

                                                        <span className="font-bold uppercase text-slate-900 dark:text-slate-100 truncate">
                                                            {row.club}
                                                        </span>
                                                    </div>
                                                </td>

                                                <td className="py-3 px-2 text-center text-slate-500 dark:text-slate-400">
                                                    {row.played}
                                                </td>

                                                <td
                                                    className={`py-3 px-2 text-center font-bold ${row.gd.startsWith("+")
                                                        ? "text-emerald-600 dark:text-emerald-400"
                                                        : row.gd.startsWith("-")
                                                            ? "text-[#E11D2E]"
                                                            : "text-slate-600 dark:text-slate-400"
                                                        }`}
                                                >
                                                    {row.gd}
                                                </td>

                                                <td className="py-3 pl-2 pr-5 text-right">
                                                    <span className="font-black text-slate-900 dark:text-white text-sm">
                                                        {row.pts}
                                                    </span>
                                                </td>
                                            </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>

                        <div className="px-5 py-3.5 border-t border-slate-100 dark:border-[#233554] bg-slate-50/50 dark:bg-[#0F1A2E] flex items-center justify-between">
                            <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-wider">
                                <span className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                                    Positive
                                </span>

                                <span className="flex items-center gap-1.5 text-[#E11D2E]">
                                    <span className="w-2 h-2 rounded-full bg-[#E11D2E]" />
                                    Negative
                                </span>
                            </div>

                            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 dark:text-slate-500">
                                P · GD · Pts
                            </span>
                        </div>
                    </div>
                </div>
            </section>

            {selectedNews && (
                <NewsDetailsModal
                    article={selectedNews}
                    onClose={() => setSelectedNews(null)}
                />
            )}
        </div>
    );
}
