// web/src/components/match/TeamDetailsModal.tsx
import { useState } from 'react';
import { X, Calendar, Activity, CheckCircle } from 'lucide-react';

interface Team {
    id: number;
    name: string;
    country: string;
    sport: string;
    logo: string;
    color: string;
}

// Match Type Definition (score is optional because Upcoming matches don't have it)
interface TeamMatch {
    id: number;
    opponent: string;
    opponentLogo: string;
    time: string;
    league: string;
    score?: string; // Make score optional
}

interface TeamDetailsModalProps {
    team: Team;
    onClose: () => void;
}

// Dummy data with explicit type
const dummyMatches: Record<'Live' | 'Upcoming' | 'Finished', TeamMatch[]> = {
    Live: [
        { id: 1, opponent: 'Arsenal', opponentLogo: '🔴', score: '2 - 1', time: "67'", league: 'UEFA Champions League' },
    ],
    Upcoming: [
        { id: 2, opponent: 'Barcelona', opponentLogo: '🔵', time: 'Sat, Nov 15 • 21:00', league: 'La Liga' },
        { id: 3, opponent: 'Atletico Madrid', opponentLogo: '🔴', time: 'Wed, Nov 19 • 19:45', league: 'Copa del Rey' },
    ],
    Finished: [
        { id: 4, opponent: 'Sevilla', opponentLogo: '⚪', score: '3 - 0', time: 'FT', league: 'La Liga' },
        { id: 5, opponent: 'Valencia', opponentLogo: '🦇', score: '1 - 1', time: 'FT', league: 'La Liga' },
    ],
};

const tabs = ['Live', 'Upcoming', 'Finished'] as const;

export const TeamDetailsModal = ({ team, onClose }: TeamDetailsModalProps) => {
    const [activeTab, setActiveTab] = useState<'Live' | 'Upcoming' | 'Finished'>('Live');

    const currentMatches = dummyMatches[activeTab];

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div
                className="bg-brand-lightBgSecondary dark:bg-brand-darkBg border border-brand-lightBorder dark:border-brand-darkBorder w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]"
            >
                {/* Header */}
                <div className="flex items-center justify-between p-5 border-b border-brand-lightBorder dark:border-brand-darkBorder bg-brand-lightCard dark:bg-brand-darkCard">
                    <div className="flex items-center gap-4">
                        <div className={`w-14 h-14 rounded-full ${team.color} flex items-center justify-center text-2xl shadow-lg ring-2 ring-white/20`}>
                            {team.logo}
                        </div>
                        <div>
                            <h2 className="font-heading font-bold text-xl text-brand-lightText dark:text-brand-darkText">
                                {team.name}
                            </h2>
                            <p className="text-sm text-brand-lightTextMuted dark:text-brand-darkTextMuted">
                                {team.sport} • {team.country}
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 rounded-full hover:bg-brand-lightCardHover dark:hover:bg-brand-darkCardHover text-brand-lightTextMuted dark:text-brand-darkTextMuted transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Tabs */}
                <div className="flex items-center gap-1 px-5 pt-3 border-b border-brand-lightBorder dark:border-brand-darkBorder">
                    {tabs.map((tab) => (
                        <button
                            key={tab}
                            onClick={() => setActiveTab(tab)}
                            className={`px-4 py-2.5 text-sm font-medium border-b-2 transition-colors flex items-center gap-2 ${activeTab === tab
                                    ? 'border-brand-primary text-brand-primary'
                                    : 'border-transparent text-brand-lightTextMuted dark:text-brand-darkTextMuted hover:text-brand-lightText dark:hover:text-brand-darkText'
                                }`}
                        >
                            {tab === 'Live' && <Activity className="w-4 h-4" />}
                            {tab === 'Upcoming' && <Calendar className="w-4 h-4" />}
                            {tab === 'Finished' && <CheckCircle className="w-4 h-4" />}
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Match List */}
                <div className="p-5 overflow-y-auto space-y-3 flex-1">
                    {currentMatches.length > 0 ? (
                        currentMatches.map((match) => (
                            <div key={match.id} className="bg-brand-lightCard dark:bg-brand-darkCard p-4 rounded-xl border border-brand-lightBorder dark:border-brand-darkBorder flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <span className="text-2xl">{match.opponentLogo}</span>
                                    <div>
                                        <p className="font-medium text-brand-lightText dark:text-brand-darkText">{match.opponent}</p>
                                        <p className="text-[11px] text-brand-lightTextMuted dark:text-brand-darkTextMuted">{match.league}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className={`font-heading font-bold text-lg ${activeTab === 'Live' ? 'text-brand-live animate-pulse' :
                                            activeTab === 'Finished' ? 'text-brand-success' : 'text-brand-primary'
                                        }`}>
                                        {activeTab === 'Upcoming' ? match.time : match.score}
                                    </p>
                                    {activeTab !== 'Upcoming' && (
                                        <p className="text-[11px] text-brand-lightTextMuted dark:text-brand-darkTextMuted">{match.time}</p>
                                    )}
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-10">
                            <p className="text-brand-lightTextMuted dark:text-brand-darkTextMuted">No {activeTab.toLowerCase()} matches found for this team.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};