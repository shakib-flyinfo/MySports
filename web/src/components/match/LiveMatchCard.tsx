import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Clock, MapPin } from 'lucide-react';
import type { SportsMatch } from '../../services/matchService';

interface LiveMatchCardProps {
    match: SportsMatch;
    compact?: boolean;
}

export const LiveMatchCard: React.FC<LiveMatchCardProps> = ({ match, compact = false }) => {
    const latestEvent =
        match.timeline && match.timeline.length > 0
            ? match.timeline[match.timeline.length - 1]
            : null;

    const renderBadge = () => {
        if (match.status === 'live') {
            return (
                <span className="badge-live inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-bold">
                    <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
                    {match.statusText}
                </span>
            );
        }
        if (match.status === 'upcoming') {
            return (
                <span className="badge-upcoming inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold">
                    <Clock className="h-3 w-3" />
                    {match.statusText}
                </span>
            );
        }
        return (
            <span className="badge-finished inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold">
                <CheckCircle2 className="h-3 w-3" />
                {match.statusText}
            </span>
        );
    };

    return (
        <Link
            to={`/match/${match.id}`}
            className="group flex flex-col justify-between gap-3 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 hover:border-blue-500/70 transition"
        >
            {/* Header: Sport, League & Timeline Status */}
            <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                    <span className="truncate text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                        {match.sport} • {match.league}
                    </span>
                    {renderBadge()}
                </div>

                {/* Home & Away Teams */}
                <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-elevated)] text-[11px] font-extrabold text-[var(--text-primary)]">
                                {match.homeTeam.logoText}
                            </span>
                            <span className="truncate text-sm font-bold text-[var(--text-primary)]">
                                {match.homeTeam.name}
                            </span>
                        </div>
                        <span className="shrink-0 text-sm sm:text-base font-extrabold text-[var(--text-primary)]">
                            {match.homeTeam.score}
                        </span>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5 min-w-0">
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--bg-elevated)] text-[11px] font-extrabold text-[var(--text-primary)]">
                                {match.awayTeam.logoText}
                            </span>
                            <span className="truncate text-sm font-bold text-[var(--text-primary)]">
                                {match.awayTeam.name}
                            </span>
                        </div>
                        <span className="shrink-0 text-sm sm:text-base font-extrabold text-[var(--text-primary)]">
                            {match.awayTeam.score}
                        </span>
                    </div>
                </div>
            </div>

            {/* Footer: Latest Event / Venue / Details CTA */}
            {!compact && (
                <div className="flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-2.5 text-xs text-[var(--text-secondary)]">
                    <span className="inline-flex items-center gap-1 truncate">
                        {latestEvent ? (
                            <span className="truncate">
                                <strong className="text-blue-500">{latestEvent.time}</strong> • {latestEvent.label}
                            </span>
                        ) : match.venue ? (
                            <span className="inline-flex items-center gap-1 truncate">
                                <MapPin className="h-3.5 w-3.5 text-blue-500 shrink-0" />
                                {match.venue}
                            </span>
                        ) : (
                            <span className="truncate">{match.summary}</span>
                        )}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-1 font-semibold text-blue-500 group-hover:translate-x-0.5 transition">
                        Details <ArrowRight className="h-3.5 w-3.5" />
                    </span>
                </div>
            )}
        </Link>
    );
};