// web/src/pages/Profile/Settings.tsx  (route: /profile/settings)
// Website settings. Works signed in or out. Other pages can read them with useSettings().
import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bell, Clock, Moon, RefreshCw, RotateCcw, Sun, Trophy } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { useAuth } from '../../context/AuthContext';

export type Settings = {
    defaultSport: string;
    timeFormat: '12h' | '24h';
    autoRefresh: boolean;
    matchAlerts: boolean;
    newsAlerts: boolean;
};

const KEY = 'sp_settings';
export const DEFAULT_SETTINGS: Settings = {
    defaultSport: 'All',
    timeFormat: '12h',
    autoRefresh: true,
    matchAlerts: true,
    newsAlerts: false,
};
const SPORTS = ['All', 'Football', 'Cricket', 'Basketball', 'Tennis', 'Formula 1'];

const load = (): Settings => {
    try {
        const raw = localStorage.getItem(KEY);
        return raw ? { ...DEFAULT_SETTINGS, ...JSON.parse(raw) } : DEFAULT_SETTINGS;
    } catch {
        return DEFAULT_SETTINGS;
    }
};

export const useSettings = () => {
    const [settings, setSettings] = useState<Settings>(load);

    useEffect(() => {
        try {
            localStorage.setItem(KEY, JSON.stringify(settings));
        } catch {
            /* storage blocked */
        }
    }, [settings]);

    const update = useCallback(<K extends keyof Settings>(key: K, value: Settings[K]) => {
        setSettings((s) => ({ ...s, [key]: value }));
    }, []);
    const reset = useCallback(() => setSettings(DEFAULT_SETTINGS), []);
    return { settings, update, reset };
};

const Card = ({ icon, title, children }: { icon: React.ReactNode; title: string; children: React.ReactNode }) => (
    <section className="bg-[color:var(--bg-surface)] border border-[color:var(--border-subtle)] rounded-2xl shadow-sm overflow-hidden">
        <div className="px-5 sm:px-6 py-4 border-b border-[color:var(--border-subtle)] flex items-center gap-2.5">
            <span className="text-[color:var(--accent-live)]">{icon}</span>
            <h2 className="text-lg font-black uppercase tracking-wide">{title}</h2>
        </div>
        <div className="divide-y divide-[color:var(--border-subtle)]">{children}</div>
    </section>
);

const Row = ({ label, hint, children }: { label: string; hint?: string; children: React.ReactNode }) => (
    <div className="px-5 sm:px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="min-w-0">
            <p className="text-sm font-bold">{label}</p>
            {hint && <p className="mt-0.5 text-xs text-[color:var(--text-muted)]">{hint}</p>}
        </div>
        <div className="shrink-0">{children}</div>
    </div>
);

const Switch = ({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) => (
    <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 rounded-full transition-colors ${checked ? 'bg-[color:var(--accent-live)]' : 'bg-[color:var(--border-strong)]'}`}
    >
        <span className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${checked ? 'translate-x-5' : ''}`} />
    </button>
);

const Segmented = <T extends string>({ value, options, onChange }: { value: T; options: { value: T; label: React.ReactNode }[]; onChange: (v: T) => void }) => (
    <div className="inline-flex p-1 rounded-lg bg-[color:var(--bg-elevated)] border border-[color:var(--border-subtle)]">
        {options.map((o) => (
            <button
                key={o.value}
                type="button"
                onClick={() => onChange(o.value)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md text-[11px] font-bold uppercase tracking-wider transition-all ${value === o.value
                    ? 'bg-[color:var(--accent-live)] text-white shadow-sm'
                    : 'text-[color:var(--text-secondary)] hover:text-[color:var(--text-primary)]'
                    }`}
            >
                {o.label}
            </button>
        ))}
    </div>
);

export const SettingsPage = () => {
    const { theme, toggleTheme } = useTheme();
    const { user } = useAuth();
    const { settings, update, reset } = useSettings();

    const setTheme = (t: 'light' | 'dark') => {
        if (t !== theme) toggleTheme();
    };

    return (
        <div className="w-full min-h-screen bg-[color:var(--bg-primary)] text-[color:var(--text-primary)] pb-24 md:pb-16">
            <header className="border-b border-[color:var(--border-subtle)] bg-[color:var(--bg-surface)]">
                <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 flex items-end justify-between gap-4">
                    <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[color:var(--accent-live)] mb-2">Preferences · Website</p>
                        <h1 className="text-3xl sm:text-4xl font-black uppercase tracking-tight leading-none">Settings</h1>
                        <p className="mt-2 text-sm text-[color:var(--text-muted)]">
                            {user ? (
                                <>Signed in as <Link to="/profile" className="font-bold text-[color:var(--accent-live)] hover:underline">{user.name}</Link>. Settings are saved on this device.</>
                            ) : (
                                <>Saved on this device. <Link to="/auth/signin" className="font-bold text-[color:var(--accent-live)] hover:underline">Sign in</Link> to see your profile.</>
                            )}
                        </p>
                    </div>
                    <button type="button" onClick={reset} className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-[color:var(--border-subtle)] text-[11px] font-bold uppercase tracking-wider text-[color:var(--text-secondary)] hover:text-[color:var(--accent-live)] transition-colors">
                        <RotateCcw className="h-3.5 w-3.5" /> Reset
                    </button>
                </div>
            </header>

            <div className="max-w-3xl mx-auto px-4 sm:px-6 py-7 space-y-6">
                <Card icon={<Sun className="h-5 w-5" />} title="Appearance">
                    <Row label="Theme" hint="Switch between light and dark navy.">
                        <Segmented
                            value={theme === 'dark' ? 'dark' : 'light'}
                            onChange={setTheme}
                            options={[
                                { value: 'light', label: <><Sun className="h-3.5 w-3.5" /> Light</> },
                                { value: 'dark', label: <><Moon className="h-3.5 w-3.5" /> Dark</> },
                            ]}
                        />
                    </Row>
                </Card>

                <Card icon={<Trophy className="h-5 w-5" />} title="Sports">
                    <Row label="Default sport" hint="Which sport filter to start with.">
                        <select
                            value={settings.defaultSport}
                            onChange={(e) => update('defaultSport', e.target.value)}
                            className="px-3.5 py-2 rounded-lg bg-[color:var(--bg-elevated)] border border-[color:var(--border-subtle)] text-sm font-bold focus:outline-none focus:border-[color:var(--accent-live)]"
                        >
                            {SPORTS.map((s) => <option key={s} value={s}>{s}</option>)}
                        </select>
                    </Row>
                </Card>

                <Card icon={<Clock className="h-5 w-5" />} title="Time & Live">
                    <Row label="Time format">
                        <Segmented
                            value={settings.timeFormat}
                            onChange={(v) => update('timeFormat', v)}
                            options={[{ value: '12h', label: '12-hour' }, { value: '24h', label: '24-hour' }]}
                        />
                    </Row>
                    <Row label="Auto-refresh live scores" hint="Keep live scorelines in sync automatically.">
                        <Switch checked={settings.autoRefresh} onChange={(v) => update('autoRefresh', v)} label="Auto-refresh live scores" />
                    </Row>
                </Card>

                <Card icon={<Bell className="h-5 w-5" />} title="Notifications">
                    <Row label="Match alerts" hint="Goals, wickets and final results.">
                        <Switch checked={settings.matchAlerts} onChange={(v) => update('matchAlerts', v)} label="Match alerts" />
                    </Row>
                    <Row label="News alerts" hint="Breaking stories and reports.">
                        <Switch checked={settings.newsAlerts} onChange={(v) => update('newsAlerts', v)} label="News alerts" />
                    </Row>
                </Card>

                <button type="button" onClick={reset} className="sm:hidden w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-[color:var(--border-subtle)] text-[11px] font-bold uppercase tracking-wider text-[color:var(--text-secondary)]">
                    <RefreshCw className="h-3.5 w-3.5" /> Reset to defaults
                </button>
            </div>
        </div>
    );
};