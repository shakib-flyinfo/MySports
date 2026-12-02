// web/src/context/AuthContext.tsx
// Front-end-only auth (localStorage). Swap the bodies of signUp/signIn with real API calls later.
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type AuthUser = { id: string; name: string; email: string; avatar?: string };
type StoredUser = AuthUser & { passwordHash: string };
type Result = { ok: true } | { ok: false; error: string };

type AuthContextValue = {
    user: AuthUser | null;
    signUp: (input: { name: string; email: string; password: string; avatar?: string }) => Promise<Result>;
    signIn: (input: { email: string; password: string }) => Promise<Result>;
    signOut: () => void;
    updateProfile: (patch: { name?: string; avatar?: string | null }) => void;
};

const USERS_KEY = 'sp_users';
const SESSION_KEY = 'sp_session';

const read = <T,>(key: string, fallback: T): T => {
    try {
        const raw = localStorage.getItem(key);
        return raw ? (JSON.parse(raw) as T) : fallback;
    } catch {
        return fallback;
    }
};
const write = (key: string, value: unknown) => {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch {
        /* storage blocked or full */
    }
};

const hashPassword = async (email: string, password: string) => {
    const data = new TextEncoder().encode(`${email.toLowerCase()}::${password}`);
    const buf = await crypto.subtle.digest('SHA-256', data);
    return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, '0')).join('');
};

const toPublic = ({ passwordHash: _h, ...rest }: StoredUser): AuthUser => rest;

/** Resize an image file to a small square-ish JPEG data URL so it fits in localStorage. */
export const fileToAvatar = (file: File, size = 192): Promise<string> =>
    new Promise((resolve, reject) => {
        if (!file.type.startsWith('image/')) return reject(new Error('Please choose an image file.'));
        const reader = new FileReader();
        reader.onerror = () => reject(new Error('Could not read the image.'));
        reader.onload = () => {
            const img = new Image();
            img.onerror = () => reject(new Error('Could not load the image.'));
            img.onload = () => {
                const canvas = document.createElement('canvas');
                canvas.width = size;
                canvas.height = size;
                const ctx = canvas.getContext('2d');
                if (!ctx) return reject(new Error('Image processing is not supported.'));
                const side = Math.min(img.width, img.height);
                ctx.drawImage(img, (img.width - side) / 2, (img.height - side) / 2, side, side, 0, 0, size, size);
                resolve(canvas.toDataURL('image/jpeg', 0.85));
            };
            img.src = reader.result as string;
        };
        reader.readAsDataURL(file);
    });

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
    const [user, setUser] = useState<AuthUser | null>(() => {
        const session = read<{ id: string } | null>(SESSION_KEY, null);
        if (!session) return null;
        const found = read<StoredUser[]>(USERS_KEY, []).find((u) => u.id === session.id);
        return found ? toPublic(found) : null;
    });

    // keep tabs in sync
    useEffect(() => {
        const onStorage = (e: StorageEvent) => {
            if (e.key !== SESSION_KEY && e.key !== USERS_KEY) return;
            const session = read<{ id: string } | null>(SESSION_KEY, null);
            const found = session ? read<StoredUser[]>(USERS_KEY, []).find((u) => u.id === session.id) : null;
            setUser(found ? toPublic(found) : null);
        };
        window.addEventListener('storage', onStorage);
        return () => window.removeEventListener('storage', onStorage);
    }, []);

    const signUp: AuthContextValue['signUp'] = useCallback(async ({ name, email, password, avatar }) => {
        const cleanEmail = email.trim().toLowerCase();
        const users = read<StoredUser[]>(USERS_KEY, []);
        if (users.some((u) => u.email === cleanEmail)) {
            return { ok: false, error: 'An account with this email already exists.' };
        }
        const stored: StoredUser = {
            id: crypto.randomUUID(),
            name: name.trim(),
            email: cleanEmail,
            avatar,
            passwordHash: await hashPassword(cleanEmail, password),
        };
        write(USERS_KEY, [...users, stored]);
        write(SESSION_KEY, { id: stored.id });
        setUser(toPublic(stored));
        return { ok: true };
    }, []);

    const signIn: AuthContextValue['signIn'] = useCallback(async ({ email, password }) => {
        const cleanEmail = email.trim().toLowerCase();
        const found = read<StoredUser[]>(USERS_KEY, []).find((u) => u.email === cleanEmail);
        if (!found || found.passwordHash !== (await hashPassword(cleanEmail, password))) {
            return { ok: false, error: 'Incorrect email or password.' };
        }
        write(SESSION_KEY, { id: found.id });
        setUser(toPublic(found));
        return { ok: true };
    }, []);

    const signOut = useCallback(() => {
        try {
            localStorage.removeItem(SESSION_KEY);
        } catch {
            /* ignore */
        }
        setUser(null);
    }, []);

    const updateProfile: AuthContextValue['updateProfile'] = useCallback((patch) => {
        const session = read<{ id: string } | null>(SESSION_KEY, null);
        if (!session) return;
        const users = read<StoredUser[]>(USERS_KEY, []);
        let updated: StoredUser | null = null;
        const next = users.map((u) => {
            if (u.id !== session.id) return u;
            updated = {
                ...u,
                ...(patch.name !== undefined ? { name: patch.name.trim() || u.name } : {}),
                ...(patch.avatar !== undefined ? { avatar: patch.avatar || undefined } : {}),
            };
            return updated;
        });
        write(USERS_KEY, next);
        if (updated) setUser(toPublic(updated));
    }, []);

    const value = useMemo(() => ({ user, signUp, signIn, signOut, updateProfile }), [user, signUp, signIn, signOut, updateProfile]);
    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error('useAuth must be used inside <AuthProvider>');
    return ctx;
};

export const getInitials = (name: string) =>
    name.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0]?.toUpperCase()).join('') || 'U';