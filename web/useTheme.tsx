import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type ThemeMode = 'light' | 'dark' | 'system';
export type Accent = 'red' | 'blue' | 'green' | 'violet' | 'orange';

const THEME_KEY = 'theme-mode';
const ACCENT_KEY = 'theme-accent';

function systemPrefersDark(): boolean {
    return typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches;
}

function read<T extends string>(key: string, fallback: T): T {
    try {
        return (localStorage.getItem(key) as T) || fallback;
    } catch {
        return fallback;
    }
}

/** html element e class / data attribute set kore (CSS token gulo eta dekhei bodlay) */
export function applyTheme(mode: ThemeMode, accent: Accent) {
    const root = document.documentElement;
    const dark = mode === 'dark' || (mode === 'system' && systemPrefersDark());
    root.classList.toggle('dark', dark);
    root.setAttribute('data-theme', dark ? 'dark' : 'light');
    root.setAttribute('data-accent', accent);
}

interface ThemeContextValue {
    mode: ThemeMode;
    accent: Accent;
    isDark: boolean;
    setMode: (m: ThemeMode) => void;
    setAccent: (a: Accent) => void;
    toggle: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
    const [mode, setMode] = useState<ThemeMode>(() => read<ThemeMode>(THEME_KEY, 'system'));
    const [accent, setAccent] = useState<Accent>(() => read<Accent>(ACCENT_KEY, 'red'));
    const [systemDark, setSystemDark] = useState<boolean>(() => systemPrefersDark());

    useEffect(() => {
        applyTheme(mode, accent);
        try {
            localStorage.setItem(THEME_KEY, mode);
            localStorage.setItem(ACCENT_KEY, accent);
        } catch {
            /* storage block thakle ignore */
        }
    }, [mode, accent, systemDark]);

    // system mode e OS theme bodlale live update
    useEffect(() => {
        const mq = window.matchMedia('(prefers-color-scheme: dark)');
        const onChange = () => setSystemDark(mq.matches);
        mq.addEventListener('change', onChange);
        return () => mq.removeEventListener('change', onChange);
    }, []);

    const isDark = mode === 'dark' || (mode === 'system' && systemDark);
    const toggle = useCallback(() => setMode(isDark ? 'light' : 'dark'), [isDark]);

    const value = useMemo(
        () => ({ mode, accent, isDark, setMode, setAccent, toggle }),
        [mode, accent, isDark, toggle],
    );

    return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): ThemeContextValue {
    const ctx = useContext(ThemeContext);
    if (!ctx) throw new Error('useTheme must be used inside <ThemeProvider>');
    return ctx;
}