import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Settings, Sun, Moon, Radio, SlidersHorizontal, ChevronDown } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';

export const SettingsDropdown: React.FC = () => {
    const { theme, toggleTheme } = useTheme();
    const [open, setOpen] = useState(false);
    const [autoRefresh, setAutoRefresh] = useState(true);
    const dropdownRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const handleOutsideClick = (event: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
                setOpen(false);
            }
        };
        document.addEventListener('mousedown', handleOutsideClick);
        return () => document.removeEventListener('mousedown', handleOutsideClick);
    }, []);

    return (
        <div ref={dropdownRef} className="relative">
            <button
                type="button"
                onClick={() => setOpen((prev) => !prev)}
                aria-expanded={open}
                aria-label="Quick Settings"
                className="flex h-9 items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 text-xs font-semibold text-[var(--text-primary)] hover:border-blue-500 transition"
            >
                <Settings className="h-4 w-4 text-blue-500" />
                <span className="hidden xl:inline">Settings</span>
                <ChevronDown className={`h-3.5 w-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
            </button>

            {open && (
                <div className="absolute right-0 mt-2 w-64 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2 shadow-xl z-50 space-y-1">
                    <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--text-secondary)]">
                        Display & Live Preferences
                    </div>

                    <button
                        type="button"
                        onClick={toggleTheme}
                        className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition"
                    >
                        <span className="flex items-center gap-2">
                            {theme === 'dark' ? (
                                <Sun className="h-4 w-4 text-amber-400" />
                            ) : (
                                <Moon className="h-4 w-4 text-[#0F296B]" />
                            )}
                            <span>{theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Navy Dark Mode'}</span>
                        </span>
                        <span className="rounded-md bg-[var(--bg-elevated)] px-2 py-0.5 text-[10px] uppercase">
                            {theme}
                        </span>
                    </button>

                    <button
                        type="button"
                        onClick={() => setAutoRefresh((prev) => !prev)}
                        className="flex w-full items-center justify-between rounded-xl px-3 py-2 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition"
                    >
                        <span className="flex items-center gap-2">
                            <Radio className={`h-4 w-4 ${autoRefresh ? 'text-red-500' : 'text-[var(--text-secondary)]'}`} />
                            <span>Live Score Auto-Sync</span>
                        </span>
                        <span
                            className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${autoRefresh ? 'badge-live' : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)]'
                                }`}
                        >
                            {autoRefresh ? 'ON' : 'OFF'}
                        </span>
                    </button>

                    <div className="my-1 border-t border-[var(--border-subtle)]" />

                    <Link
                        to="/profile/settings"
                        onClick={() => setOpen(false)}
                        className="flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-elevated)] transition"
                    >
                        <SlidersHorizontal className="h-4 w-4 text-blue-500" />
                        <span>All Profile & App Settings</span>
                    </Link>
                </div>
            )}
        </div>
    );
};