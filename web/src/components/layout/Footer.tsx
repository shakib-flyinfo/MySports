import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => {
    return (
        <footer className="w-full border-t border-slate-200/90 dark:border-[#233554] bg-white dark:bg-[#0F1A2E] text-slate-900 dark:text-slate-50 pb-24 md:pb-10 pt-12 transition-colors">
            <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
                {/* Main Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-10 pb-10 border-b border-slate-200/90 dark:border-[#233554]">
                    {/* Brand */}
                    <div className="col-span-2 md:col-span-1 space-y-4">
                        <Link to="/" className="inline-flex items-center gap-2.5 select-none group">
                            <span className="h-3 w-1 bg-[#E11D2E] rounded-[1px]" />
                            <span className="font-broadcast text-2xl font-bold tracking-wide text-slate-900 dark:text-white leading-none group-hover:text-[#E11D2E] transition-colors">
                                SPORTPULSE
                            </span>
                            <span className="inline-flex items-center gap-1 bg-[#E11D2E] text-white text-[9px] font-extrabold uppercase tracking-widest px-2 py-0.5 rounded-[2px]">
                                <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
                                LIVE
                            </span>
                        </Link>

                        <p className="text-xs sm:text-sm leading-relaxed text-slate-500 dark:text-slate-300 max-w-xs">
                            Global sports coverage for live scores, upcoming schedules, completed match results, standings and journalism.
                        </p>
                    </div>

                    {/* Match Center */}
                    <div className="space-y-3.5">
                        <h4 className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-slate-900 dark:text-white">
                            Match Center
                        </h4>
                        <ul className="space-y-2.5 text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-300">
                            <li>
                                <Link
                                    to="/live"
                                    className="hover:text-[#E11D2E] dark:hover:text-[#EF4444] transition-colors"
                                >
                                    Live Scores
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/sports"
                                    className="hover:text-[#E11D2E] dark:hover:text-[#EF4444] transition-colors"
                                >
                                    All Sports
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/competitions"
                                    className="hover:text-[#E11D2E] dark:hover:text-[#EF4444] transition-colors"
                                >
                                    Competitions
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/standings"
                                    className="hover:text-[#E11D2E] dark:hover:text-[#EF4444] transition-colors"
                                >
                                    Standings
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Directory & News */}
                    <div className="space-y-3.5">
                        <h4 className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-slate-900 dark:text-white">
                            Directory &amp; News
                        </h4>
                        <ul className="space-y-2.5 text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-300">
                            <li>
                                <Link
                                    to="/team"
                                    className="hover:text-[#E11D2E] dark:hover:text-[#EF4444] transition-colors"
                                >
                                    Teams
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/players"
                                    className="hover:text-[#E11D2E] dark:hover:text-[#EF4444] transition-colors"
                                >
                                    Players
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/news"
                                    className="hover:text-[#E11D2E] dark:hover:text-[#EF4444] transition-colors"
                                >
                                    Latest News
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/search"
                                    className="hover:text-[#E11D2E] dark:hover:text-[#EF4444] transition-colors"
                                >
                                    Search
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Platform & Account */}
                    <div className="space-y-3.5">
                        <h4 className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-slate-900 dark:text-white">
                            Platform &amp; Account
                        </h4>
                        <ul className="space-y-2.5 text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-300">
                            <li>
                                <Link
                                    to="/profile/settings"
                                    className="hover:text-[#E11D2E] dark:hover:text-[#EF4444] transition-colors"
                                >
                                    Theme &amp; Preferences
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/auth/signin"
                                    className="hover:text-[#E11D2E] dark:hover:text-[#EF4444] transition-colors"
                                >
                                    Sign In
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/auth/signup"
                                    className="hover:text-[#E11D2E] dark:hover:text-[#EF4444] transition-colors"
                                >
                                    Sign Up
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/news"
                                    className="hover:text-[#E11D2E] dark:hover:text-[#EF4444] transition-colors"
                                >
                                    Articles &amp; Reports
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-medium text-slate-500 dark:text-slate-400 tabular-score">
                    <p>© {new Date().getFullYear()} SPORTPULSE. All rights reserved.</p>
                    <p className="uppercase tracking-wider text-[11px] font-bold text-slate-400 dark:text-slate-400">
                        Broadcast Edition · Responsive Web &amp; Mobile
                    </p>
                </div>
            </div>
        </footer>
    );
};