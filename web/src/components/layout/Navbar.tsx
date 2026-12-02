// web/src/components/layout/Navbar.tsx
import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Search, Sun, Moon, User, Menu, X, Settings, LogIn, UserPlus } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { getInitials, useAuth, type AuthUser } from '../../context/AuthContext';


const navItems = [
    { label: 'Home', path: '/' },
    { label: 'LIVE', path: '/live', isLive: true },
    { label: 'SPORTS', path: '/sports' },
    { label: 'LEAGUES', path: '/competitions' },
    { label: 'TEAMS', path: '/team' },
    { label: 'NEWS', path: '/news' },
];

const iconBtn =
    'inline-flex h-9 w-9 items-center justify-center rounded-[2px] border transition cursor-pointer ' +
    'text-[color:var(--text-secondary)] hover:bg-[color:var(--bg-elevated)] hover:text-[color:var(--accent-live)] ' +
    'hover:border-[color:var(--border-subtle)] ';
const iconIdle = 'border-transparent';
const iconActive =
    'bg-[color:var(--bg-elevated)] border-[color:var(--border-subtle)] text-[color:var(--accent-live)]';

const Avatar = ({ user, className = 'h-6 w-6' }: { user: AuthUser; className?: string }) =>
    user.avatar ? (
        <img src={user.avatar} alt={user.name} className={`${className} rounded-full object-cover`} />
    ) : (
        <span
            className={`${className} rounded-full bg-[color:var(--accent-live)] text-white text-[10px] font-black flex items-center justify-center`}
        >
            {getInitials(user.name)}
        </span>
    );

export const Navbar: React.FC = () => {
    const { theme, toggleTheme } = useTheme();
    const { user } = useAuth();
    const location = useLocation();
    const navigate = useNavigate();

    const [searchQuery, setSearchQuery] = useState('');
    const [searchOpen, setSearchOpen] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const profilePath = user ? '/profile' : '/auth/signin';
    const profileActive = location.pathname === '/profile' || location.pathname.startsWith('/auth');
    const settingsActive = location.pathname === '/profile/settings';

    const handleSearchSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!searchQuery.trim()) return;
        navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
        setSearchOpen(false);
        setMobileMenuOpen(false);
        setSearchQuery('');
    };

    return (
        <header className="sticky top-0 z-50 w-full border-b border-[color:var(--border-subtle)] bg-[color-mix(in_srgb,var(--bg-surface)_95%,transparent)] backdrop-blur-md text-[color:var(--text-primary)] transition-colors">
            <div className="mx-auto flex h-14 max-w-[1440px] items-center justify-between gap-4 px-4 sm:px-6">
                {/* Brand */}
                <Link to="/" className="flex items-center gap-2 shrink-0 select-none group">
                    <span className="h-2.5 w-1 bg-[color:var(--accent-live)] rounded-[1px]" />
                    <span className="font-broadcast text-2xl sm:text-[26px] font-bold tracking-wide text-[color:var(--text-primary)] leading-none group-hover:text-[color:var(--accent-live)] transition-colors">
                        SPORTPULSE
                    </span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-1 lg:gap-1.5 overflow-x-auto no-scrollbar">
                    {navItems.map((item) => {
                        const isActive = location.pathname === item.path;
                        return (
                            <Link
                                key={item.path}
                                to={item.path}
                                className={`relative inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-extrabold uppercase tracking-wider rounded-[2px] transition-all ${isActive
                                    ? 'text-white bg-[color:var(--accent-live)] shadow-sm'
                                    : 'text-[color:var(--text-secondary)] hover:text-[color:var(--accent-live)] hover:bg-[color:var(--bg-elevated)]'
                                    }`}
                            >
                                <span>{item.label}</span>
                                {item.isLive && (
                                    <span className="relative flex h-1.5 w-1.5">
                                        <span
                                            className={`absolute inline-flex h-full w-full rounded-full opacity-75 animate-ping ${isActive ? 'bg-white' : 'bg-[color:var(--accent-live)]'}`}
                                        />
                                        <span
                                            className={`relative inline-flex rounded-full h-1.5 w-1.5 ${isActive ? 'bg-white' : 'bg-[color:var(--accent-live)]'}`}
                                        />
                                    </span>
                                )}
                            </Link>
                        );
                    })}
                </nav>

                {/* Right Controls */}
                <div className="flex items-center gap-1.5 shrink-0">
                    {/* Desktop Search Expand */}
                    {searchOpen && (
                        <form
                            onSubmit={handleSearchSubmit}
                            className="hidden sm:flex items-center border border-[color:var(--border-subtle)] bg-[color:var(--bg-elevated)] px-2.5 py-1 rounded-[2px]"
                        >
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search teams, matches..."
                                autoFocus
                                className="w-40 lg:w-52 bg-transparent text-xs font-medium text-[color:var(--text-primary)] placeholder-[color:var(--text-muted)] focus:outline-none"
                            />
                            <button
                                type="button"
                                onClick={() => setSearchOpen(false)}
                                aria-label="Close Search"
                                className="text-[color:var(--text-muted)] hover:text-[color:var(--text-primary)] ml-1.5 cursor-pointer"
                            >
                                <X className="h-3.5 w-3.5" />
                            </button>
                        </form>
                    )}

                    {/* Search */}
                    <button
                        type="button"
                        onClick={() => {
                            if (window.innerWidth < 640) navigate('/search');
                            else setSearchOpen((prev) => !prev);
                        }}
                        aria-label="Search"
                        className={iconBtn + iconIdle}
                    >
                        <Search className="h-4 w-4" strokeWidth={2.2} />
                    </button>

                    {/* Theme Toggle */}
                    <button
                        type="button"
                        onClick={toggleTheme}
                        aria-label="Toggle Theme"
                        title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Navy Mode'}
                        className={iconBtn + iconIdle}
                    >
                        {theme === 'dark' ? (
                            <Sun className="h-4 w-4" strokeWidth={2.2} />
                        ) : (
                            <Moon className="h-4 w-4" strokeWidth={2.2} />
                        )}
                    </button>

                    {/* Settings icon (separate) */}
                    <Link
                        to="/profile/settings"
                        aria-label="Settings"
                        title="Settings"
                        className={iconBtn + (settingsActive ? iconActive : iconIdle)}
                    >
                        <Settings className="h-4 w-4" strokeWidth={2.2} />
                    </Link>

                    {/* Profile icon (separate): signed out -> sign in/up page, signed in -> profile */}
                    <Link
                        to={profilePath}
                        aria-label={user ? 'My profile' : 'Sign in or sign up'}
                        title={user ? user.name : 'Sign in / Sign up'}
                        className={iconBtn + (profileActive ? iconActive : iconIdle)}
                    >
                        {user ? <Avatar user={user} /> : <User className="h-4 w-4" strokeWidth={2.2} />}
                    </Link>

                    {/* Mobile Menu Toggle */}
                    <button
                        type="button"
                        onClick={() => setMobileMenuOpen((prev) => !prev)}
                        aria-label="Toggle Menu"
                        className={'md:hidden ' + iconBtn + 'border-[color:var(--border-subtle)]'}
                    >
                        {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {mobileMenuOpen && (
                <div className="md:hidden border-t border-[color:var(--border-subtle)] bg-[color:var(--bg-surface)] px-4 py-3 space-y-3">
                    <form
                        onSubmit={handleSearchSubmit}
                        className="flex items-center border border-[color:var(--border-subtle)] bg-[color:var(--bg-elevated)] px-3 py-2 rounded-[2px]"
                    >
                        <Search className="h-4 w-4 text-[color:var(--text-muted)] mr-2.5" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search teams, players, matches..."
                            className="w-full bg-transparent text-xs font-medium text-[color:var(--text-primary)] placeholder-[color:var(--text-muted)] focus:outline-none"
                        />
                    </form>

                    <div className="grid grid-cols-2 gap-2">
                        {navItems.map((item) => {
                            const isActive = location.pathname === item.path;
                            return (
                                <Link
                                    key={item.path}
                                    to={item.path}
                                    onClick={() => setMobileMenuOpen(false)}
                                    className={`flex items-center justify-between rounded-[2px] px-3.5 py-2.5 text-xs font-extrabold uppercase tracking-wider transition ${isActive
                                        ? 'bg-[color:var(--accent-live)] text-white'
                                        : 'bg-[color:var(--bg-elevated)] text-[color:var(--text-primary)] hover:bg-[color:var(--bg-muted)]'
                                        }`}
                                >
                                    <span className="truncate">{item.label}</span>
                                    {item.isLive && (
                                        <span className={`h-1.5 w-1.5 rounded-full shrink-0 ${isActive ? 'bg-white' : 'bg-[color:var(--accent-live)]'}`} />
                                    )}
                                </Link>
                            );
                        })}
                    </div>

                    <div className="pt-2 border-t border-[color:var(--border-subtle)] grid grid-cols-2 gap-2">
                        {user ? (
                            <Link
                                to="/profile"
                                onClick={() => setMobileMenuOpen(false)}
                                className="col-span-2 flex items-center gap-3 rounded-[2px] px-3 py-2 text-xs font-extrabold uppercase tracking-wider bg-[color:var(--bg-elevated)] text-[color:var(--text-primary)] border border-[color:var(--border-subtle)]"
                            >
                                <Avatar user={user} className="h-7 w-7" />
                                <span className="truncate">{user.name}</span>
                            </Link>
                        ) : (
                            <>
                                <Link
                                    to="/auth/signin"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="flex items-center justify-center gap-2 rounded-[2px] px-3 py-2 text-xs font-extrabold uppercase tracking-wider bg-[color:var(--bg-elevated)] text-[color:var(--text-primary)] border border-[color:var(--border-subtle)] hover:bg-[color:var(--bg-muted)]"
                                >
                                    <LogIn className="h-3.5 w-3.5" />
                                    Sign In
                                </Link>
                                <Link
                                    to="/auth/signup"
                                    onClick={() => setMobileMenuOpen(false)}
                                    className="flex items-center justify-center gap-2 rounded-[2px] px-3 py-2 text-xs font-extrabold uppercase tracking-wider bg-[color:var(--accent-live)] text-white hover:bg-[color:var(--accent-live-hover)]"
                                >
                                    <UserPlus className="h-3.5 w-3.5" />
                                    Sign Up
                                </Link>
                            </>
                        )}
                        <Link
                            to="/profile/settings"
                            onClick={() => setMobileMenuOpen(false)}
                            className="col-span-2 flex items-center justify-center gap-2 rounded-[2px] px-3 py-2 text-xs font-extrabold uppercase tracking-wider text-[color:var(--text-secondary)] border border-[color:var(--border-subtle)] hover:bg-[color:var(--bg-elevated)]"
                        >
                            <Settings className="h-3.5 w-3.5" />
                            Settings
                        </Link>
                    </div>
                </div>
            )}
        </header>
    );
};