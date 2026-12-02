// web/src/components/match/LiveScoreCard.tsx
import { Link } from 'react-router-dom';
import type { Match } from '../../data/matches';

export const LiveScoreCard = ({ match }: { match: Match }) => {
    return (
        <Link to={`/match/${match.id}`} className="block card card-hover cursor-pointer group">
            <div className="flex items-center justify-between text-xs mb-3">
                <span className="text-slate-500 dark:text-slate-400 font-medium">{match.league}</span>
                <span className={`flex items-center gap-1.5 font-bold px-2 py-0.5 rounded-full ${
                    match.status === 'LIVE' 
                        ? 'text-brand-live bg-brand-live/10' 
                        : 'text-slate-500 bg-slate-100 dark:bg-slate-800 dark:text-slate-400'
                }`}>
                    {match.status === 'LIVE' && <span className="w-1.5 h-1.5 bg-brand-live rounded-full animate-pulse" />}
                    {match.status === 'LIVE' ? match.minute : match.status === 'FT' ? 'Full Time' : match.minute}
                </span>
            </div>

            <div className="space-y-3 mt-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-lg shadow-sm">
                            {match.homeTeam.logo}
                        </div>
                        <span className="font-semibold text-slate-800 dark:text-slate-100 text-sm group-hover:text-brand-primary transition-colors">
                            {match.homeTeam.name}
                        </span>
                    </div>
                    <span className="font-heading font-bold text-lg text-slate-900 dark:text-white">
                        {match.homeTeam.score}
                    </span>
                </div>

                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-lg shadow-sm">
                            {match.awayTeam.logo}
                        </div>
                        <span className="font-semibold text-slate-800 dark:text-slate-100 text-sm group-hover:text-brand-primary transition-colors">
                            {match.awayTeam.name}
                        </span>
                    </div>
                    <span className="font-heading font-bold text-lg text-slate-900 dark:text-white">
                        {match.awayTeam.score}
                    </span>
                </div>
            </div>
        </Link>
    );
};