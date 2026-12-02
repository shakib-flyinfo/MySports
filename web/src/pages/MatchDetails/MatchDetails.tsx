import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import { ALL_MATCHES, type Match, type MatchEvent } from "../../data/matches";


// Status type — LIVE / FINISHED / UPCOMING
type StatusKind = "live" | "finished" | "upcoming";

function getStatusKind(match: Match): StatusKind {
    const s = String(match.status).toUpperCase();
    if (s === "LIVE") return "live";
    if (s === "FINISHED" || s === "FT") return "finished";
    return "upcoming";
}

const EVENT_META: Record<string, { label: string; className: string }> = {
    goal: { label: "GOAL", className: "bg-red-50 text-[#E11D2E] ring-1 ring-inset ring-red-500/25" },
    yellow: { label: "YELLOW CARD", className: "bg-yellow-50 text-yellow-700 ring-1 ring-inset ring-yellow-500/25" },
    red: { label: "RED CARD", className: "bg-red-50 text-red-700 ring-1 ring-inset ring-red-500/25" },
    sub: { label: "SUBSTITUTION", className: "bg-blue-50 text-blue-700 ring-1 ring-inset ring-blue-500/25" },
    wicket: { label: "WICKET", className: "bg-amber-50 text-amber-700 ring-1 ring-inset ring-amber-500/25" },
    info: { label: "INFO", className: "bg-slate-100 text-slate-600" },
};

// =====================================================
// Sub-component: Scoreboard (status onujayi variant)
// =====================================================
function Scoreboard({ match, kind }: { match: Match; kind: StatusKind }) {
    const isALeading = match.leadingSide === "A";
    const isBLeading = match.leadingSide === "B";

    // LIVE hole emerald leading, FINISHED hole leading emerald, UPCOMING hole white
    const leadColor = kind === "upcoming" ? "text-white" : "text-[#10B981]";

    return (
        <div className="mt-6 grid grid-cols-3 items-center gap-2">
            {/* Home team */}
            <div className="text-center">
                <div className="text-[10px] font-extrabold uppercase tracking-widest text-[#A3A3A3]">
                    {kind === "upcoming" ? "HOME" : "HOME"}
                </div>
                <div className={`mt-1 text-sm sm:text-base font-black uppercase leading-tight ${isALeading ? leadColor : "text-white"}`}>
                    {match.homeTeam.name}
                </div>
                <div className={`font-broadcast text-5xl sm:text-6xl font-bold tabular-score mt-2 ${isALeading ? leadColor : "text-white"}`}>
                    {match.homeTeam.score}
                </div>
            </div>

            {/* Divider — status onujayi label */}
            <div className="flex flex-col items-center gap-1">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#A3A3A3]">
                    {kind === "live" ? "LIVE" : kind === "finished" ? "FT" : "VS"}
                </span>
                <span className="h-[2px] w-8 bg-[#262626]" />
            </div>

            {/* Away team */}
            <div className="text-center">
                <div className="text-[10px] font-extrabold uppercase tracking-widest text-[#A3A3A3]">
                    {kind === "upcoming" ? "AWAY" : "AWAY"}
                </div>
                <div className={`mt-1 text-sm sm:text-base font-black uppercase leading-tight ${isBLeading ? leadColor : "text-white"}`}>
                    {match.awayTeam.name}
                </div>
                <div className={`font-broadcast text-5xl sm:text-6xl font-bold tabular-score mt-2 ${isBLeading ? leadColor : "text-white"}`}>
                    {match.awayTeam.score}
                </div>
            </div>
        </div>
    );
}

// =====================================================
// Sub-component: Action buttons (status onujayi)
// =====================================================
function ActionButtons({ match, kind }: { match: Match; kind: StatusKind }) {
    const handleShare = () => {
        const url = window.location.href;
        if (navigator.share) {
            navigator.share({ title: match.headline, text: match.summary, url }).catch(() => { });
        } else {
            navigator.clipboard.writeText(url);
        }
    };

    return (
        <div className="flex flex-wrap items-center gap-3">
            {kind === "live" && (
                <button
                    type="button"
                    className="px-5 py-3 text-xs font-extrabold uppercase tracking-wider rounded-[2px] bg-[#E11D2E] hover:bg-[#C41423] text-white transition cursor-pointer"
                >
                    ▶ WATCH LIVE
                </button>
            )}
            {kind === "finished" && (
                <button
                    type="button"
                    className="px-5 py-3 text-xs font-extrabold uppercase tracking-wider rounded-[2px] bg-[#E11D2E] hover:bg-[#C41423] text-white transition cursor-pointer"
                >
                    FULL MATCH REPORT
                </button>
            )}
            {kind === "upcoming" && (
                <button
                    type="button"
                    className="px-5 py-3 text-xs font-extrabold uppercase tracking-wider rounded-[2px] bg-[#E11D2E] hover:bg-[#C41423] text-white transition cursor-pointer"
                >
                    🔔 SET REMINDER
                </button>
            )}

            <button
                type="button"
                onClick={handleShare}
                className="px-5 py-3 text-xs font-extrabold uppercase tracking-wider rounded-[2px] bg-[#1E3A8A] hover:bg-[#1D4ED8] text-white border border-[#3B82F6]/40 transition cursor-pointer"
            >
                SHARE
            </button>
        </div>
    );
}

// =====================================================
// Sub-component: Timeline
// =====================================================
function Timeline({ match }: { match: Match }) {
    const timeline = match.timeline ?? [];

    return (
        <div className="border border-slate-200/90 border-t-[3px] border-t-[#E11D2E] bg-white p-5 rounded-[2px] shadow-2xs">
            <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-200/80">
                <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-slate-900" />
                    <h2 className="font-broadcast text-xl font-bold uppercase tracking-wide text-slate-900">
                        MATCH TIMELINE
                    </h2>
                </div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                    {timeline.length} EVENTS
                </span>
            </div>

            {timeline.length === 0 ? (
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 py-6 text-center">
                    No events recorded
                </p>
            ) : (
                <div className="space-y-2">
                    {timeline.map((ev: MatchEvent) => {
                        const meta = EVENT_META[ev.type] ?? EVENT_META.info;
                        return (
                            <div
                                key={ev.id}
                                className="flex items-start gap-3 p-3 rounded-[2px] bg-slate-50/70 border border-slate-200/60 hover:bg-slate-50 transition"
                            >
                                <span className="shrink-0 w-12 text-xs font-black tabular-score text-slate-900">
                                    {ev.time}
                                </span>
                                <span className={`shrink-0 px-2 py-0.5 rounded-[2px] text-[10px] font-extrabold uppercase tracking-wider ${meta.className}`}>
                                    {meta.label}
                                </span>
                                <span className="flex-1 text-xs font-bold text-slate-700 leading-snug">
                                    {ev.type === "sub" && ev.subIn
                                        ? `${ev.player} → ${ev.subIn}`
                                        : ev.detail ?? ev.player}
                                </span>
                                <span className="shrink-0 text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                                    {ev.team === "home"
                                        ? match.homeTeam.name
                                        : ev.team === "away"
                                            ? match.awayTeam.name
                                            : "—"}
                                </span>
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}

// =====================================================
// Sub-component: Stats
// =====================================================
function Stats({ match }: { match: Match }) {
    const stats = match.stats ?? [];

    if (stats.length === 0) {
        return (
            <div className="border border-slate-200/90 border-t-[3px] border-t-[#E11D2E] bg-white p-5 rounded-[2px] shadow-2xs">
                <div className="flex items-center gap-2 pb-3 mb-4 border-b border-slate-200/80">
                    <span className="h-2 w-2 rounded-full bg-[#E11D2E]" />
                    <h2 className="font-broadcast text-lg font-bold uppercase tracking-wide text-slate-900">
                        KEY STATS
                    </h2>
                </div>
                <p className="text-xs font-bold uppercase tracking-wider text-slate-400 py-4 text-center">
                    Stats will appear once the match starts
                </p>
            </div>
        );
    }

    return (
        <div className="border border-slate-200/90 border-t-[3px] border-t-[#E11D2E] bg-white p-5 rounded-[2px] shadow-2xs">
            <div className="flex items-center gap-2 pb-3 mb-4 border-b border-slate-200/80">
                <span className="h-2 w-2 rounded-full bg-[#E11D2E]" />
                <h2 className="font-broadcast text-lg font-bold uppercase tracking-wide text-slate-900">
                    KEY STATS
                </h2>
            </div>
            <div className="space-y-3">
                {stats.map((stat) => {
                    const total = stat.home + stat.away || 1;
                    const homePct = (stat.home / total) * 100;
                    const awayPct = 100 - homePct;
                    return (
                        <div key={stat.label}>
                            <div className="flex items-center justify-between gap-3 text-xs font-extrabold tabular-score">
                                <span className="text-slate-900">{stat.homeVal}</span>
                                <span className="text-[10px] uppercase tracking-widest text-slate-400">
                                    {stat.label}
                                </span>
                                <span className="text-slate-900">{stat.awayVal}</span>
                            </div>
                            <div className="mt-1 flex h-1.5 w-full rounded-full overflow-hidden bg-slate-100">
                                <div className="h-full bg-[#E11D2E]" style={{ width: `${homePct}%` }} />
                                <div className="h-full bg-slate-400" style={{ width: `${awayPct}%` }} />
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

// =====================================================
// Sub-component: Match Info
// =====================================================
function MatchInfo({ match, kind }: { match: Match; kind: StatusKind }) {
    const rows = [
        { label: "SPORT", value: match.sport },
        { label: "LEAGUE", value: match.league },
        { label: "STAGE", value: match.stageLabel },
        { label: "VENUE", value: match.venue },
        { label: "DATE", value: match.dateKey },
        { label: "STATUS", value: kind === "finished" ? "FULL TIME" : match.status },
    ];

    return (
        <div className="border border-slate-200/90 border-t-[3px] border-t-slate-900 bg-white p-5 rounded-[2px] shadow-2xs">
            <div className="flex items-center gap-2 pb-3 mb-4 border-b border-slate-200/80">
                <span className="h-2 w-2 rounded-full bg-slate-900" />
                <h2 className="font-broadcast text-lg font-bold uppercase tracking-wide text-slate-900">
                    MATCH INFO
                </h2>
            </div>
            <dl className="space-y-3 text-xs">
                {rows.map((row) => (
                    <div key={row.label} className="flex items-center justify-between gap-3 pb-2 border-b border-slate-100 last:border-0 last:pb-0">
                        <dt className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
                            {row.label}
                        </dt>
                        <dd className="font-extrabold uppercase text-slate-900 text-right">
                            {row.value}
                        </dd>
                    </div>
                ))}
            </dl>
        </div>
    );
}

// =====================================================
// Sub-component: Upcoming Preview (sudhu UPCOMING e)
// =====================================================
function UpcomingPreview({ match }: { match: Match }) {
    return (
        <div className="border border-slate-200/90 border-t-[3px] border-t-slate-900 bg-white p-5 rounded-[2px] shadow-2xs">
            <div className="flex items-center gap-2 pb-3 mb-4 border-b border-slate-200/80">
                <span className="h-2 w-2 rounded-full bg-[#2563EB]" />
                <h2 className="font-broadcast text-xl font-bold uppercase tracking-wide text-slate-900">
                    MATCH PREVIEW
                </h2>
            </div>

            {/* Two team cards side by side */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[match.homeTeam, match.awayTeam].map((team, idx) => (
                    <div
                        key={team.name}
                        className="p-4 rounded-[2px] border border-slate-200/80 bg-slate-50/70"
                    >
                        <div className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
                            {idx === 0 ? "HOME" : "AWAY"}
                        </div>
                        <div className="mt-1 font-broadcast text-xl font-bold uppercase text-slate-900">
                            {team.name}
                        </div>
                        <div className="mt-2 text-[10px] font-extrabold uppercase tracking-widest text-[#2563EB]">
                            STATUS · {match.status}
                        </div>
                    </div>
                ))}
            </div>

            {/* Venue / kickoff strip */}
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3 rounded-[2px] bg-slate-50 border border-slate-200/60">
                    <div className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
                        VENUE
                    </div>
                    <div className="mt-1 font-extrabold uppercase text-slate-900">
                        {match.venue}
                    </div>
                </div>
                <div className="p-3 rounded-[2px] bg-slate-50 border border-slate-200/60">
                    <div className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
                        KICKOFF
                    </div>
                    <div className="mt-1 font-extrabold uppercase tabular-score text-slate-900">
                        {match.kickoff ?? "TBA"}
                    </div>
                </div>
                <div className="p-3 rounded-[2px] bg-slate-50 border border-slate-200/60">
                    <div className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
                        DATE
                    </div>
                    <div className="mt-1 font-extrabold uppercase text-slate-900">
                        {match.dateKey}
                    </div>
                </div>
            </div>

            <p className="mt-4 text-sm text-slate-600 leading-relaxed">
                {match.summary}
            </p>
        </div>
    );
}

// =====================================================
// Main component
// =====================================================
export function MatchDetails() {
    const { id } = useParams<{ id: string }>();
    const numericId = Number(id);

    const match = useMemo(
        () => ALL_MATCHES.find((m) => m.id === numericId),
        [numericId]
    );

    if (!match) {
        return (
            <div className="w-full min-h-[60vh] flex flex-col items-center justify-center gap-4 bg-[#F8FAFC] px-4">
                <span className="text-[10px] font-extrabold uppercase tracking-widest text-[#E11D2E]">
                    404 · MATCH NOT FOUND
                </span>
                <h1 className="font-broadcast text-3xl font-bold uppercase text-slate-900 text-center">
                    This match does not exist
                </h1>
                <Link
                    to="/"
                    className="px-5 py-3 text-xs font-extrabold uppercase tracking-wider rounded-[2px] bg-[#E11D2E] hover:bg-[#C41423] text-white transition"
                >
                    ← BACK TO HOME
                </Link>
            </div>
        );
    }

    const kind = getStatusKind(match);

    return (
        <div className="w-full bg-[#F8FAFC] text-slate-900 min-h-screen">

            {/* ============ Breadcrumb ============ */}
            <div className="w-full bg-white border-b border-slate-200">
                <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-3 flex items-center justify-between gap-4 text-[10px] font-extrabold uppercase tracking-widest">
                    <div className="flex items-center gap-2 text-slate-500">
                        <Link to="/" className="hover:text-[#E11D2E] transition">HOME</Link>
                        <span>/</span>
                        <Link to="/sports" className="hover:text-[#E11D2E] transition">
                            {match.sport.toUpperCase()}
                        </Link>
                        <span>/</span>
                        <span className="text-slate-900 truncate">{match.league}</span>
                    </div>
                    <Link
                        to="/"
                        className="text-slate-800 hover:text-white bg-slate-100 hover:bg-[#E11D2E] px-2.5 py-1 rounded-[2px] transition"
                    >
                        ← BACK
                    </Link>
                </div>
            </div>

            {/* ============ Hero ============ */}
            <section className="w-full bg-[#0A0A0A] text-white border-b-2 border-[#1E3A8A]">
                <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12">

                    {/* Left: image + telemetry */}
                    <div className="lg:col-span-7 relative bg-[#141414] flex flex-col justify-between min-h-[340px] overflow-hidden border-b lg:border-b-0 lg:border-r border-[#262626]">
                        <img
                            src={match.imageUrl}
                            alt={match.headline}
                            className="absolute inset-0 w-full h-full object-cover contrast-115 brightness-80"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-[#0A0A0A]/25 to-black/35 pointer-events-none" />

                        <div className="relative z-10 m-4 flex flex-wrap items-center gap-2 self-start">
                            <span className={`text-white text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-[2px] border ${kind === "live"
                                ? "bg-[#E11D2E] border-[#7F1D1D]"
                                : kind === "finished"
                                    ? "bg-[#10B981] border-[#065F46]"
                                    : "bg-[#2563EB] border-[#1E3A8A]"
                                }`}>
                                {kind === "live" ? "LIVE FEED" : kind === "finished" ? "FULL TIME" : "UPCOMING"} · {match.venue}
                            </span>
                            <span className="bg-[#EAB308] text-[#0A0A0A] text-[10px] font-black uppercase tracking-widest px-2.5 py-1 rounded-[2px] border border-[#0A0A0A]">
                                {match.keyMoment}
                            </span>
                        </div>

                        <div className="relative z-10 grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 bg-[#111111]/95 backdrop-blur-xs border-t border-[#262626]">
                            {match.telemetry.slice(0, 4).map((stat, idx) => (
                                <div
                                    key={stat.label}
                                    className={`pl-3 border-l-2 ${idx === 0 ? "border-[#E11D2E]"
                                        : idx === 1 ? "border-[#10B981]"
                                            : idx === 2 ? "border-[#2563EB]"
                                                : "border-[#EAB308]"
                                        }`}
                                >
                                    <div className="font-broadcast text-2xl font-bold tabular-score text-white">
                                        {stat.value}
                                    </div>
                                    <div className="text-[10px] font-bold uppercase tracking-wider text-[#A3A3A3]">
                                        {stat.label}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right: scoreboard + actions */}
                    <div className="lg:col-span-5 p-6 sm:p-8 bg-[#111111] flex flex-col justify-between gap-6">
                        <div>
                            <div className="inline-flex flex-wrap items-center gap-2 text-[11px] font-extrabold uppercase tracking-widest">
                                <span className={`w-2 h-2 rounded-full ${kind === "live" ? "bg-[#E11D2E] animate-pulse" : kind === "finished" ? "bg-[#10B981]" : "bg-[#2563EB]"}`} />
                                <span className="text-[#EA580C]">{kind === "finished" ? "FULL TIME" : match.status}</span>
                                <span className="text-[#60A5FA]">· {match.league}</span>
                                <span className="text-[#A3A3A3]">· {match.dateKey}</span>
                            </div>

                            <Scoreboard match={match} kind={kind} />

                            {/* Status-specific message */}
                            <div className="mt-6 p-3 border border-[#262626] rounded-[2px] bg-[#0A0A0A]">
                                <div className="text-[10px] font-extrabold uppercase tracking-widest text-[#A3A3A3]">
                                    {kind === "live" ? "LATEST EVENT" : kind === "finished" ? "RESULT" : "MATCH STARTS"}
                                </div>
                                <div className="mt-1 text-xs font-extrabold uppercase tracking-wider text-[#E11D2E]">
                                    {kind === "upcoming"
                                        ? `${match.kickoff ?? "TBA"} · ${match.venue}`
                                        : match.subline}
                                </div>
                            </div>
                        </div>

                        <ActionButtons match={match} kind={kind} />
                    </div>
                </div>
            </section>

            {/* ============ Main content ============ */}
            <section className="w-full bg-white border-b border-slate-200">
                <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-8 grid grid-cols-1 lg:grid-cols-12 gap-6">

                    {/* Left column */}
                    <div className="lg:col-span-8 space-y-6">
                        {/* Summary card — sob status e dekhay */}
                        <div className="border border-slate-200/90 border-t-[3px] border-t-slate-900 bg-white p-5 rounded-[2px] shadow-2xs">
                            <div className="flex items-center gap-2 pb-3 mb-4 border-b border-slate-200/80">
                                <span className="h-2 w-2 rounded-full bg-[#E11D2E]" />
                                <h2 className="font-broadcast text-xl font-bold uppercase tracking-wide text-slate-900">
                                    {kind === "upcoming" ? "PREVIEW" : kind === "finished" ? "MATCH REPORT" : "MATCH SUMMARY"}
                                </h2>
                            </div>
                            <h3 className="font-broadcast text-2xl sm:text-3xl font-bold uppercase leading-tight text-slate-900">
                                {match.headline}
                            </h3>
                            <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                                {match.summary}
                            </p>
                        </div>

                        {/* Timeline — LIVE ar FINISHED tei dekhay */}
                        {kind !== "upcoming" && <Timeline match={match} />}
                    </div>

                    {/* Right column */}
                    <div className="lg:col-span-4 space-y-6">
                        <MatchInfo match={match} kind={kind} />

                        {/* Stats — LIVE ar FINISHED tei */}
                        {kind !== "upcoming" && <Stats match={match} />}

                        {/* Upcoming preview — shudhu UPCOMING e */}
                        {kind === "upcoming" && <UpcomingPreview match={match} />}
                    </div>
                </div>
            </section>

            {/* ============ Related matches ============ */}
            <section className="w-full bg-[#F8FAFC] border-t border-slate-200/90">
                <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-8 space-y-4">
                    <div className="flex items-center justify-between">
                        <h2 className="font-broadcast text-xl font-bold uppercase tracking-wide text-slate-900">
                            MORE {match.sport.toUpperCase()} MATCHES
                        </h2>
                        <Link
                            to="/sports"
                            className="inline-flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-slate-800 hover:text-white bg-slate-100 hover:bg-[#E11D2E] px-2.5 py-1 rounded-[2px] transition"
                        >
                            VIEW ALL →
                        </Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {ALL_MATCHES.filter((m) => m.sport === match.sport && m.id !== match.id)
                            .slice(0, 3)
                            .map((rel) => (
                                <Link
                                    key={rel.id}
                                    to={`/match/${rel.id}`}
                                    className="group block bg-white border border-slate-200/90 border-t-[3px] border-t-transparent hover:border-t-[#E11D2E] rounded-[2px] p-4 hover:shadow-xs transition-all"
                                >
                                    <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-wider">
                                        <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-[2px] ${rel.isLive
                                            ? "bg-red-50 text-[#E11D2E] ring-1 ring-inset ring-red-500/25 font-extrabold"
                                            : "bg-slate-100 text-slate-600"
                                            }`}>
                                            {rel.status}
                                        </span>
                                        <span className="text-slate-400 truncate">{rel.league}</span>
                                    </div>
                                    <div className="mt-3 space-y-1.5 text-xs uppercase tabular-score">
                                        <div className="flex items-center justify-between gap-2 py-1 px-2 rounded-[2px] bg-slate-50/80 text-slate-700 font-bold">
                                            <span className="truncate">{rel.homeTeam.name}</span>
                                            <span className="font-black">{rel.homeTeam.score}</span>
                                        </div>
                                        <div className="flex items-center justify-between gap-2 py-1 px-2 rounded-[2px] bg-slate-50/80 text-slate-700 font-bold">
                                            <span className="truncate">{rel.awayTeam.name}</span>
                                            <span className="font-black">{rel.awayTeam.score}</span>
                                        </div>
                                    </div>
                                </Link>
                            ))}
                    </div>
                </div>
            </section>
        </div>
    );
}