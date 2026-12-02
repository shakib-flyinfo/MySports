// web/src/pages/Teams/TeamDetails.tsx
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, Loader2, Trophy, MapPin, Hash } from 'lucide-react';
import { fetchTeamById, type ApiTeam } from '../../services/teamService';

const tabs = ['Overview', 'News', 'Fixtures', 'Results', 'Squad', 'Transfers'];

export const TeamDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [team, setTeam] = useState<ApiTeam | null>(null);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('Overview');

    useEffect(() => {
        const load = async () => {
            if (!id) return;
            setLoading(true);
            const data = await fetchTeamById(Number(id));
            setTeam(data);
            setLoading(false);
        };
        load();
    }, [id]);

    if (loading) {
        return (
            <div className="flex items-center justify-center min-h-[60vh] bg-[color:var(--bg-primary)]">
                <div className="flex flex-col items-center gap-3 bg-[color:var(--bg-surface)] border border-[color:var(--border-subtle)] px-7 py-6 rounded-2xl shadow-sm">
                    <Loader2 className="w-8 h-8 text-[color:var(--accent-live)] animate-spin" />
                    <span className="text-[11px] font-bold uppercase tracking-widest text-[color:var(--text-secondary)]">
                        Loading Team...
                    </span>
                </div>
            </div>
        );
    }

    if (!team) {
        return (
            <div className="max-w-5xl mx-auto px-4 py-20 text-center">
                <h2 className="text-2xl font-black uppercase text-[color:var(--text-primary)] mb-4">
                    Team not found
                </h2>
                <button
                    onClick={() => navigate('/team')}
                    className="px-5 py-2.5 rounded-lg bg-[color:var(--accent-live)] text-white text-sm font-bold uppercase tracking-wider hover:bg-[color:var(--accent-live-hover)] transition"
                >
                    Back to Teams
                </button>
            </div>
        );
    }

    return (
        <div className="w-full min-h-screen bg-[color:var(--bg-primary)] text-[color:var(--text-primary)] pb-20">
            {/* Hero Banner */}
            <div className="relative w-full h-[300px] sm:h-[380px] overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-[#0B0B0B] via-[#1a1a1a] to-[#0B0B0B]" />

                {/* Subtle pattern */}
                <div
                    className="absolute inset-0 opacity-[0.07]"
                    style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                    }}
                />

                {/* Soft red glow */}
                <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-[#E11D2E]/20 blur-3xl rounded-full pointer-events-none" />

                <button
                    onClick={() => navigate('/team')}
                    className="absolute top-6 left-6 z-10 flex items-center gap-2 px-4 py-2 rounded-full bg-black/50 hover:bg-black/70 text-white text-sm font-medium backdrop-blur-md border border-white/10 transition-all"
                >
                    <ArrowLeft className="w-4 h-4" /> Back
                </button>

                <button className="absolute top-6 right-6 z-10 flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-sm font-medium backdrop-blur-md border border-white/20 transition-all">
                    <Star className="w-4 h-4" /> Follow
                </button>

                <div className="absolute bottom-0 left-0 w-full">
                    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 pb-7 flex items-end gap-5 sm:gap-7">
                        <div
                            className={`w-24 h-24 sm:w-32 sm:h-32 rounded-2xl ${team.color || 'bg-[color:var(--bg-surface)]'
                                } flex items-center justify-center text-5xl sm:text-7xl shadow-2xl ring-4 ring-white/15 shrink-0`}
                        >
                            {team.logo}
                        </div>

                        <div className="pb-1 min-w-0">
                            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white leading-none truncate">
                                {team.name}
                            </h1>
                            <p className="mt-2 text-sm text-neutral-400 font-medium flex items-center gap-2">
                                <span>{team.sport}</span>
                                <span className="text-neutral-600">·</span>
                                <span className="inline-flex items-center gap-1">
                                    <MapPin className="w-3.5 h-3.5" />
                                    {team.country}
                                </span>
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Tabs */}
            <div className="sticky top-0 z-40 bg-[color-mix(in_srgb,var(--bg-surface)_95%,transparent)] backdrop-blur-md border-b border-[color:var(--border-subtle)]">
                <div className="max-w-[1440px] mx-auto px-4 sm:px-6 flex items-center gap-1 overflow-x-auto no-scrollbar">
                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-4 py-4 text-sm font-bold whitespace-nowrap border-b-2 transition-colors ${activeTab === tab
                                ? 'border-[#E11D2E] text-[color:var(--accent-live)]'
                                : 'border-transparent text-[color:var(--text-muted)] hover:text-[color:var(--text-primary)]'
                                }`}
                        >
                            {tab}
                        </button>
                    ))}
                </div>
            </div>

            {/* Content */}
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 py-8">
                {activeTab === 'Overview' && (
                    <div className="space-y-6">
                        {/* Team Info Card */}
                        <div className="bg-[color:var(--bg-surface)] rounded-2xl border border-[color:var(--border-subtle)] p-6 shadow-sm">
                            <h3 className="text-lg font-black uppercase tracking-wide text-[color:var(--text-primary)] mb-5 flex items-center gap-2.5">
                                <Trophy className="w-5 h-5 text-[color:var(--accent-live)]" />
                                Team Info
                            </h3>

                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-5">
                                <div className="p-4 rounded-xl bg-[color:var(--bg-elevated)] border border-[color:var(--border-subtle)]">
                                    <p className="text-[10px] font-bold uppercase tracking-wider text-[color:var(--text-muted)]">
                                        Sport
                                    </p>
                                    <p className="mt-1.5 text-sm font-bold text-[color:var(--text-primary)]">{team.sport}</p>
                                </div>
                                <div className="p-4 rounded-xl bg-[color:var(--bg-elevated)] border border-[color:var(--border-subtle)]">
                                    <p className="text-[10px] font-bold uppercase tracking-wider text-[color:var(--text-muted)]">
                                        Country
                                    </p>
                                    <p className="mt-1.5 text-sm font-bold text-[color:var(--text-primary)]">{team.country}</p>
                                </div>
                                <div className="p-4 rounded-xl bg-[color:var(--bg-elevated)] border border-[color:var(--border-subtle)]">
                                    <p className="text-[10px] font-bold uppercase tracking-wider text-[color:var(--text-muted)]">
                                        Team ID
                                    </p>
                                    <p className="mt-1.5 text-sm font-bold text-[color:var(--text-primary)] flex items-center gap-1">
                                        <Hash className="w-3.5 h-3.5 text-[color:var(--text-muted)]" />
                                        {team.id}
                                    </p>
                                </div>
                                <div className="p-4 rounded-xl bg-[color:var(--bg-elevated)] border border-[color:var(--border-subtle)]">
                                    <p className="text-[10px] font-bold uppercase tracking-wider text-[color:var(--text-muted)]">
                                        Emblem
                                    </p>
                                    <p className="mt-1 text-3xl">{team.logo}</p>
                                </div>
                            </div>
                        </div>

                        {/* Coming Soon */}
                        <div className="bg-[color:var(--bg-surface)] rounded-2xl border border-[color:var(--border-subtle)] p-12 text-center shadow-sm">
                            <Trophy className="w-12 h-12 text-[color:var(--border-strong)] mx-auto mb-4" />
                            <p className="text-[color:var(--text-muted)] font-medium">
                                Matches, Squad & Stats coming soon
                            </p>
                        </div>
                    </div>
                )}

                {activeTab !== 'Overview' && (
                    <div className="bg-[color:var(--bg-surface)] rounded-2xl border border-[color:var(--border-subtle)] p-16 text-center shadow-sm">
                        <Trophy className="w-12 h-12 text-[color:var(--border-strong)] mx-auto mb-4" />
                        <p className="text-lg font-bold text-[color:var(--text-muted)]">
                            {activeTab} section coming soon!
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};