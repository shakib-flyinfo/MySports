import React from 'react';
import { Link } from 'react-router-dom';
import { CalendarClock, Wifi, WifiOff } from 'lucide-react';
import { useLiveScores } from '../../hooks/useLiveScores';
import { isMatchUpcoming } from '../../services/matchService';

export const UpcomingFixtures: React.FC = () => {
    const { matches, isConnected } = useLiveScores();

    const fixtures = matches
        .filter((m) => isMatchUpcoming(m.status))
        .sort((a, b) => new Date(a.eventDate).getTime() - new Date(b.eventDate).getTime());

    return (
        <section className="space-y-4">
            <div className="flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-lg font-extrabold text-[var(--text-primary)]">
                    <CalendarClock className="h-5 w-5 text-blue-500" />
                    Upcoming Fixtures
                </h2>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-secondary)]">
                    {isConnected ? (
                        <>
                            <Wifi className="h-3.5 w-3.5 text-emerald-500" /> Live Schedule
                        </>
                    ) : (
                        <>
                            <WifiOff className="h-3.5 w-3.5 text-amber-500" /> Cached
                        </>
                    )}
                </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                {fixtures.map((fixture) => (
                    <Link
                        key={fixture.id}
                        to={`/match/${fixture.id}`}
                        className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 hover:border-blue-500/70 transition flex items-center justify-between gap-3"
                    >
                        <div className="min-w-0 space-y-1">
                            <div className="text-[11px] font-bold uppercase tracking-wider text-blue-500">
                                {fixture.sport} • {fixture.league}
                            </div>
                            <div className="text-sm font-extrabold text-[var(--text-primary)] truncate">
                                {fixture.homeTeam.name}{' '}
                                <span className="text-[var(--text-secondary)] font-semibold">vs</span>{' '}
                                {fixture.awayTeam.name}
                            </div>
                            <div className="text-xs text-[var(--text-secondary)] truncate">
                                {fixture.venue || fixture.startTime}
                            </div>
                        </div>

                        <div className="text-right shrink-0 space-y-1">
                            <span className="badge-upcoming inline-block rounded-full px-2.5 py-0.5 text-[11px] font-bold">
                                {fixture.minute || 'TBD'}
                            </span>
                            <div className="text-[11px] text-[var(--text-secondary)]">{fixture.statusText}</div>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
};