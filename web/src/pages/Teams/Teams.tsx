// web/src/pages/Teams/Teams.tsx
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Search, Users, ChevronRight, Loader2, Layers } from 'lucide-react';
import { fetchAllTeams, type ApiTeam } from '../../services/teamService';

const SPORT_DIVISIONS = ['Football', 'Cricket', 'Basketball', 'Tennis', 'Formula 1'];

export const Teams = () => {
    const [allTeams, setAllTeams] = useState<ApiTeam[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        const load = async () => {
            const data = await fetchAllTeams();
            setAllTeams(data);
            setLoading(false);
        };
        load();
    }, []);

    const filteredTeams = allTeams.filter((team) => {
        return (
            team.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            team.country.toLowerCase().includes(searchQuery.toLowerCase())
        );
    });

    const displayTeams = searchQuery.trim()
        ? filteredTeams
        : filteredTeams.slice(0, 12);

    if (loading) {
        return (
            <div className="w-full min-h-[60vh] bg-[color:var(--bg-primary)] flex items-center justify-center">
                <div className="flex flex-col items-center gap-3 bg-[color:var(--bg-surface)] border border-[color:var(--border-subtle)] px-7 py-6 rounded-2xl shadow-sm">
                    <Loader2 className="w-8 h-8 text-[color:var(--accent-live)] animate-spin" />
                    <span className="text-[11px] font-bold uppercase tracking-widest text-[color:var(--text-secondary)]">
                        Loading Teams Directory...
                    </span>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full min-h-screen bg-[color:var(--bg-primary)] text-[color:var(--text-primary)] pb-24 md:pb-16">
            {/* Header */}
            <header className="sticky top-0 z-30 bg-[color-mix(in_srgb,var(--bg-surface)_90%,transparent)] backdrop-blur-md border-b border-[color:var(--border-subtle)]">
                <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-5 flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <div className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.18em] text-[color:var(--accent-live)] mb-2">
                            <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full rounded-full bg-[color:var(--accent-live)] opacity-60 animate-ping" /><span className="relative inline-flex h-2 w-2 rounded-full bg-[color:var(--accent-live)]" /></span>
                            Clubs & National Sides · Roster Index
                        </div>
                        <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight text-[color:var(--text-primary)] leading-none">
                            Teams & Franchises
                        </h1>
                        <p className="mt-2 text-sm text-[color:var(--text-muted)] max-w-lg">
                            Browse top clubs, national sides and racing constructors across global competitions.
                        </p>
                    </div>

                    <div className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[color:var(--bg-elevated)] border border-[color:var(--border-subtle)] self-start md:self-auto">
                        <Layers className="w-3.5 h-3.5 text-[color:var(--accent-live)]" />
                        <span className="text-[11px] font-bold uppercase tracking-wider text-[color:var(--text-secondary)] tabular-nums">
                            {allTeams.length} Registered Teams
                        </span>
                    </div>
                </div>
            </header>

            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-7 space-y-7">
                {/* Search Bar */}
                <div className="bg-[color:var(--bg-surface)] rounded-xl border border-[color:var(--border-subtle)] p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-sm">
                    <div className="relative w-full sm:max-w-md">
                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[color:var(--text-muted)]" />
                        <input
                            type="text"
                            placeholder="Search teams by name or country..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2.5 rounded-lg bg-[color:var(--bg-elevated)] border border-[color:var(--border-subtle)] text-sm font-medium text-[color:var(--text-primary)] placeholder-[color:var(--text-muted)] focus:outline-none focus:border-[#E11D2E] focus:bg-[color:var(--bg-surface)] focus:ring-2 focus:ring-[#E11D2E]/10 transition"
                        />
                    </div>

                    <div className="text-[10px] font-bold uppercase tracking-wider text-[color:var(--text-muted)] tabular-nums">
                        Showing {displayTeams.length} of {filteredTeams.length} matching
                    </div>
                </div>

                {/* Main Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                    {/* Teams List */}
                    <div className="lg:col-span-8 xl:col-span-9 space-y-5">
                        <div className="flex items-center justify-between pb-3 border-b border-[color:var(--border-subtle)]">
                            <div className="flex items-center gap-2.5">
                                <span className="h-2 w-2 rounded-full bg-[color:var(--accent-live)]" />
                                <h2 className="text-xl font-black uppercase tracking-wide text-[color:var(--text-primary)]">
                                    {searchQuery.trim()
                                        ? `Search Results (${filteredTeams.length})`
                                        : 'Most Followed Teams'}
                                </h2>
                            </div>

                            {searchQuery.trim() && (
                                <button
                                    type="button"
                                    onClick={() => setSearchQuery('')}
                                    className="text-[10px] font-bold uppercase tracking-wider text-[color:var(--accent-live)] hover:underline"
                                >
                                    Clear Filter
                                </button>
                            )}
                        </div>

                        {displayTeams.length > 0 ? (
                            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                                {displayTeams.map((team) => (
                                    <Link
                                        key={team.id}
                                        to={`/team/${team.id}`}
                                        className="group bg-[color:var(--bg-surface)] rounded-xl border border-[color:var(--border-subtle)] p-4 shadow-sm hover:-translate-y-0.5 hover:shadow-[var(--shadow)] hover:border-[color:var(--border-strong)] transition-all duration-200 flex items-center justify-between gap-3"
                                    >
                                        <div className="flex items-center gap-3.5 min-w-0">
                                            <div
                                                className={`w-11 h-11 rounded-xl ${team.color || 'bg-[color:var(--bg-stage)]'
                                                    } text-white flex items-center justify-center text-xl shrink-0 border border-black/5 group-hover:scale-105 transition-transform`}
                                            >
                                                {team.logo}
                                            </div>

                                            <div className="min-w-0">
                                                <span className="block text-sm font-bold uppercase text-[color:var(--text-primary)] truncate group-hover:text-[color:var(--accent-live)] transition-colors">
                                                    {team.name}
                                                </span>
                                                <span className="block text-[10px] font-bold uppercase tracking-wider text-[color:var(--text-muted)] truncate mt-0.5">
                                                    {team.sport} · {team.country}
                                                </span>
                                            </div>
                                        </div>

                                        <ChevronRight className="w-4 h-4 text-[color:var(--text-muted)] group-hover:text-[color:var(--accent-live)] group-hover:translate-x-0.5 transition-all shrink-0" />
                                    </Link>
                                ))}
                            </div>
                        ) : (
                            <div className="text-center py-16 bg-[color:var(--bg-surface)] rounded-2xl border border-[color:var(--border-subtle)]">
                                <Users className="w-12 h-12 text-[color:var(--border-strong)] mx-auto mb-3" />
                                <h3 className="text-xl font-black uppercase text-[color:var(--text-primary)]">
                                    No Teams Found
                                </h3>
                                <p className="text-sm text-[color:var(--text-muted)] mt-1">
                                    No teams matched “{searchQuery}”. Try another name or country.
                                </p>
                            </div>
                        )}
                    </div>

                    {/* Sport Directory Sidebar */}
                    <aside className="lg:col-span-4 xl:col-span-3">
                        <div className="bg-[color:var(--bg-surface)] rounded-2xl border border-[color:var(--border-subtle)] p-5 shadow-sm lg:sticky lg:top-24">
                            <div className="flex items-center justify-between pb-3.5 mb-4 border-b border-[color:var(--border-subtle)]">
                                <h3 className="text-lg font-black uppercase tracking-wide text-[color:var(--text-primary)]">
                                    Directory
                                </h3>
                                <Link
                                    to="/team/all"
                                    className="inline-flex items-center gap-0.5 text-[10px] font-bold uppercase tracking-wider text-[color:var(--accent-live)] hover:underline"
                                >
                                    All Teams
                                    <ChevronRight className="w-3.5 h-3.5" />
                                </Link>
                            </div>

                            <div className="space-y-5">
                                {SPORT_DIVISIONS.map((sport) => {
                                    const teamsInSport = allTeams.filter((t) => t.sport === sport);
                                    return (
                                        <div key={sport} className="pb-4 last:pb-0 border-b last:border-b-0 border-[color:var(--border-subtle)]">
                                            <div className="flex items-center justify-between mb-2.5">
                                                <h4 className="text-[10px] font-bold uppercase tracking-widest text-[color:var(--text-muted)]">
                                                    {sport}
                                                </h4>
                                                <span className="text-[10px] font-bold bg-[color:var(--bg-elevated)] text-[color:var(--text-secondary)] px-2 py-0.5 rounded-md tabular-nums">
                                                    {teamsInSport.length}
                                                </span>
                                            </div>

                                            {teamsInSport.length > 0 ? (
                                                <ul className="space-y-1.5">
                                                    {teamsInSport.slice(0, 3).map((team) => (
                                                        <li key={team.id}>
                                                            <Link
                                                                to={`/team/${team.id}`}
                                                                className="flex items-center justify-between text-xs font-semibold text-[color:var(--text-secondary)] hover:text-[color:var(--accent-live)] transition-colors py-0.5"
                                                            >
                                                                <span className="truncate">{team.name}</span>
                                                                <span className="text-[10px] text-[color:var(--text-muted)] uppercase shrink-0 ml-2">
                                                                    {team.country}
                                                                </span>
                                                            </Link>
                                                        </li>
                                                    ))}
                                                </ul>
                                            ) : (
                                                <p className="text-[11px] text-[color:var(--text-muted)]">No teams yet</p>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </div>
    );
};