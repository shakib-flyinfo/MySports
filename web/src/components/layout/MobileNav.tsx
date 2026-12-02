import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Radio, Trophy, Newspaper, User } from 'lucide-react';

const mobileItems = [
    { label: 'Home', path: '/', icon: Home },
    { label: 'Live', path: '/live', icon: Radio },
    { label: 'Leagues', path: '/competitions', icon: Trophy },
    { label: 'News', path: '/news', icon: Newspaper },
    { label: 'Profile', path: '/profile/settings', icon: User },
];

export const MobileNav: React.FC = () => {
    const location = useLocation();

    return (
        <nav className="md:hidden fixed bottom-0 inset-x-0 z-50 border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 backdrop-blur-md">
            <div className="flex items-center justify-around py-1.5">
                {mobileItems.map((item) => {
                    const Icon = item.icon;
                    const active = location.pathname === item.path;
                    return (
                        <Link
                            key={item.path}
                            to={item.path}
                            className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg text-[11px] font-semibold transition ${active
                                ? 'text-blue-500'
                                : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                                }`}
                        >
                            <Icon className={`h-5 w-5 ${active ? 'scale-105' : ''}`} />
                            <span>{item.label}</span>
                        </Link>
                    );
                })}
            </div>
        </nav>
    );
};