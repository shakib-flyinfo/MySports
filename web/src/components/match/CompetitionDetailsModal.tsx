// web/src/components/match/CompetitionDetailsModal.tsx
import { useState } from 'react';
import { X, Calendar, Activity, CheckCircle, Trophy, Users } from 'lucide-react';

interface Competition {
    id: number;
    name: string;
    sport: string;
    country: string;
    teams: number;
    currentStage: string;
    color: string;
    icon: string;
}

// Match Type Definition (score is optional because Upcoming matches don't have it)
interface CompetitionMatch {
    id: number;
    homeTeam: string;
    awayTeam: string;
    homeScore?: string;
    awayScore?: string;
    time: string;
    round: string;
}

interface CompetitionDetailsModalProps {
    competition: Competition;
    onClose: () => void;
}

// Dummy Data
const dummyMatches: Record<'Live' | 'Upcoming' | 'Finished', CompetitionMatch[]> = {
    Live: [
        { id: 1, homeTeam: 'Real Madrid', awayTeam: 'Arsenal', homeScore: '2', awayScore: '1', time: "67'", round: 'Quarter Finals' },
        { id: 2, homeTeam: 'Bayern Munich', awayTeam: 'Man City', homeScore: '1', awayScore: '1', time: "45'", round: 'Quarter Finals' },
    ],
    Upcoming: [
        { id: 3, homeTeam: 'Barcelona', awayTeam: 'PSG', time: 'Tue, Nov 18 • 21:00', round: 'Semi Finals' },
        { id: 4, homeTeam: 'Liverpool', awayTeam: 'Juventus', time: 'Wed, Nov 19 • 19:45', round: 'Semi Finals' },
    ],
    Finished: [
        { id: 5, homeTeam: 'Chelsea', awayTeam: 'Dortmund', homeScore: '3', awayScore: '0', time: 'FT', round: 'Group Stage' },
        { id: 6, homeTeam: 'Inter Milan', awayTeam: 'Atletico', homeScore: '1', awayScore: '1', time: 'FT', round: 'Group Stage' },
    ],
};

const tabs = ['Live', 'Upcoming', 'Finished'] as const;

export const CompetitionDetailsModal = ({ competition, onClose }: CompetitionDetailsModalProps) => {
    const [activeTab, setActiveTab] = useState<'Live' | 'Upcoming' | 'Finished'>('Live');

    const currentMatches = dummyMatches[activeTab];

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div
                className="bg-brand-lightBgSecondary dark:bg-brand-darkBg border border-brand-lightBorder dark:border-brand-darkBorder w-full max-w-2xl rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-200 flex flex-col max-h-[90vh]"
            >
                {/* Header */}
                <div className={`flex items-center justify-between p-5 border-b border-brand-lightBorder dark:border-brand-darkBorder bg-gradient-to-r ${competition.color}`}>
                    <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-3xl shadow-lg ring-2 ring-white/30">
                            {competition.icon}
                        </div>
                        <div>
                            <h2 className="font-heading font-bold text-xl text-white">
                                {competition.name}
                            </h2>
                            <p className="text-sm text-white/80 flex items-center gap-2 mt-0.5">
                                <span>{competition.sport}</span> • <span>{competition.country}</span>
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 rounded-full bg-black/20 hover:bg-black/40 text-white transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Info Bar */}
                <div className="flex items-center gap-6 px-5 py-3 bg-brand-lightCard dark:bg-brand-darkCard border-b border-brand-lightBorder dark:border-brand-darkBorder text-sm">
                    <div className="flex items-center gap-1.5 text-brand-lightTextMuted dark:text-brand-darkTextMuted">
                        <Users className="w-4 h-4" />
                        <span>{competition.teams} Teams</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-brand-lightTextMuted dark:text-brand-darkTextMuted">
                        <Trophy className="w-4 h-4" />
                        <span>{competition.currentStage}</span>
                    </div>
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
                            <div key={match.id} className="bg-brand-lightCard dark:bg-brand-darkCard p-4 rounded-xl border border-brand-lightBorder dark:border-brand-darkBorder">
                                <p className="text-[11px] text-brand-lightTextMuted dark:text-brand-darkTextMuted mb-2">{match.round}</p>
                                <div className="flex items-center justify-between gap-2">
                                    {/* Home */}
                                    <div className="flex items-center gap-2 flex-1 min-w-0">
                                        <div className="w-6 h-6 rounded-full bg-gray-300 dark:bg-gray-700 shrink-0" />
                                        <span className="text-sm font-medium text-brand-lightText dark:text-brand-darkText truncate">{match.homeTeam}</span>
                                    </div>

                                    {/* Score / VS */}
                                    <div className="flex flex-col items-center px-2 shrink-0">
                                        {activeTab === 'Upcoming' ? (
                                            <span className="text-xs font-bold text-brand-lightTextMuted dark:text-brand-darkTextMuted">{match.time}</span>
                                        ) : (
                                            <>
                                                <span className={`font-heading font-bold text-lg ${activeTab === 'Live' ? 'text-brand-live' : 'text-brand-lightText dark:text-brand-darkText'
                                                    }`}>
                                                    {match.homeScore} - {match.awayScore}
                                                </span>
                                                <span className="text-[10px] text-brand-lightTextMuted dark:text-brand-darkTextMuted">{match.time}</span>
                                            </>
                                        )}
                                    </div>

                                    {/* Away */}
                                    <div className="flex items-center justify-end gap-2 flex-1 min-w-0">
                                        <span className="text-sm font-medium text-brand-lightText dark:text-brand-darkText truncate text-right">{match.awayTeam}</span>
                                        <div className="w-6 h-6 rounded-full bg-gray-300 dark:bg-gray-700 shrink-0" />
                                    </div>
                                </div>
                            </div>
                        ))
                    ) : (
                        <div className="text-center py-10">
                            <p className="text-brand-lightTextMuted dark:text-brand-darkTextMuted">No {activeTab.toLowerCase()} matches found for this competition.</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};