import React from 'react';
import { Link } from 'react-router-dom';
import { Flame, ArrowRight } from 'lucide-react';

export interface SportCategoryItem {
    id: string;
    name: string;
    slug: string;
    tagline: string;
    activeCountLabel: string;
    accentClass: string;
}

interface PopularSportsProps {
    sports?: SportCategoryItem[];
    onSelectSport?: (sportName: string) => void;
}

const DEFAULT_SPORTS: SportCategoryItem[] = [
    {
        id: 'sp-football',
        name: 'Football',
        slug: '/sports',
        tagline: 'Leagues, live scores, goals & match timelines',
        activeCountLabel: 'Live & Upcoming',
        accentClass: 'from-emerald-600/20 to-emerald-500/5 border-emerald-500/30',
    },
    {
        id: 'sp-cricket',
        name: 'Cricket',
        slug: '/sports',
        tagline: 'Test, ODI & T20 scorecards, overs & series',
        activeCountLabel: 'Live & Series',
        accentClass: 'from-blue-600/20 to-blue-500/5 border-blue-500/30',
    },
    {
        id: 'sp-basketball',
        name: 'Basketball',
        slug: '/sports',
        tagline: 'NBA & international quarters, box scores & stats',
        activeCountLabel: 'Daily Fixtures',
        accentClass: 'from-amber-600/20 to-amber-500/5 border-amber-500/30',
    },
    {
        id: 'sp-tennis',
        name: 'Tennis',
        slug: '/sports',
        tagline: 'ATP, WTA & Grand Slam sets, brackets & rankings',
        activeCountLabel: 'Tour Updates',
        accentClass: 'from-cyan-600/20 to-cyan-500/5 border-cyan-500/30',
    },
    {
        id: 'sp-f1',
        name: 'Formula 1',
        slug: '/sports',
        tagline: 'Grand Prix qualifying, race results & standings',
        activeCountLabel: 'Race Weekend',
        accentClass: 'from-rose-600/20 to-rose-500/5 border-rose-500/30',
    },
    {
        id: 'sp-hockey',
        name: 'Hockey',
        slug: '/sports',
        tagline: 'International tournaments, fixtures & match results',
        activeCountLabel: 'Global Matches',
        accentClass: 'from-indigo-600/20 to-indigo-500/5 border-indigo-500/30',
    },
];

export const PopularSports: React.FC<PopularSportsProps> = ({
    sports = DEFAULT_SPORTS,
    onSelectSport,
}) => {
    return (
        <section className="space-y-4">
            <div className="flex items-center justify-between">
                <h2 className="flex items-center gap-2 text-lg font-extrabold text-[var(--text-primary)]">
                    <Flame className="h-5 w-5 text-blue-500" />
                    Popular Sports
                </h2>
                <Link
                    to="/sports"
                    className="inline-flex items-center gap-1 text-xs font-bold text-blue-500 hover:underline"
                >
                    All Sports <ArrowRight className="h-3.5 w-3.5" />
                </Link>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5">
                {sports.map((sport) => (
                    <Link
                        key={sport.id}
                        to={sport.slug}
                        onClick={() => onSelectSport?.(sport.name)}
                        className={`group rounded-2xl border bg-gradient-to-br ${sport.accentClass} bg-[var(--bg-surface)] p-4 flex flex-col justify-between gap-3 hover:border-blue-500 transition`}
                    >
                        <div className="space-y-1.5">
                            <span className="inline-block rounded-md bg-[var(--bg-elevated)] px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-blue-500">
                                {sport.activeCountLabel}
                            </span>
                            <h3 className="text-sm font-extrabold text-[var(--text-primary)] group-hover:text-blue-500 transition">
                                {sport.name}
                            </h3>
                            <p className="text-[11px] leading-relaxed text-[var(--text-secondary)] line-clamp-2">
                                {sport.tagline}
                            </p>
                        </div>

                        <div className="flex items-center justify-between text-[11px] font-bold text-[var(--text-secondary)] group-hover:text-blue-500 transition">
                            <span>Explore</span>
                            <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition" />
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
};