// web/src/pages/Auth/Auth.tsx
// One page for both modes. Routes: /auth/signin -> <Auth mode="signin" />, /auth/signup -> <Auth mode="signup" />
import { useRef, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { Camera, Eye, EyeOff, Loader2, LogIn, UserPlus } from 'lucide-react';
import { fileToAvatar, getInitials, useAuth } from '../../context/AuthContext';

const inputCls =
    'w-full px-3.5 py-2.5 rounded-lg bg-[color:var(--bg-elevated)] border border-[color:var(--border-subtle)] text-sm font-medium ' +
    'text-[color:var(--text-primary)] placeholder-[color:var(--text-muted)] focus:outline-none focus:border-[color:var(--accent-live)] ' +
    'focus:bg-[color:var(--bg-surface)] focus:ring-2 focus:ring-[#E11D2E]/15 transition';
const labelCls = 'block mb-1.5 text-[10px] font-bold uppercase tracking-wider text-[color:var(--text-muted)]';

export const Auth = ({ mode }: { mode: 'signin' | 'signup' }) => {
    const isSignup = mode === 'signup';
    const { user, signIn, signUp } = useAuth();
    const navigate = useNavigate();
    const fileRef = useRef<HTMLInputElement>(null);

    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirm, setConfirm] = useState('');
    const [avatar, setAvatar] = useState<string | undefined>();
    const [showPw, setShowPw] = useState(false);
    const [error, setError] = useState('');
    const [busy, setBusy] = useState(false);

    if (user) return <Navigate to="/profile" replace />;

    const pickAvatar = async (file?: File) => {
        if (!file) return;
        try {
            setAvatar(await fileToAvatar(file));
            setError('');
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Could not use that image.');
        }
    };

    const submit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');

        if (!/^\S+@\S+\.\S+$/.test(email.trim())) return setError('Enter a valid email address.');
        if (isSignup) {
            if (!name.trim()) return setError('Please enter your name.');
            if (password.length < 6) return setError('Password must be at least 6 characters.');
            if (password !== confirm) return setError('Passwords do not match.');
        } else if (!password) {
            return setError('Enter your password.');
        }

        setBusy(true);
        const res = isSignup
            ? await signUp({ name, email, password, avatar })
            : await signIn({ email, password });
        setBusy(false);

        if (res.ok) navigate('/profile', { replace: true });
        else setError(res.error);
    };

    return (
        <div className="w-full min-h-[calc(100vh-56px)] bg-[color:var(--bg-primary)] text-[color:var(--text-primary)] flex items-start sm:items-center justify-center px-4 py-10">
            <div className="w-full max-w-md bg-[color:var(--bg-surface)] border border-[color:var(--border-subtle)] rounded-2xl shadow-[var(--shadow)] overflow-hidden">
                <div className="h-1 bg-[color:var(--accent-live)]" />

                {/* Tabs */}
                <div className="grid grid-cols-2 border-b border-[color:var(--border-subtle)]">
                    {(['signin', 'signup'] as const).map((m) => (
                        <Link
                            key={m}
                            to={`/auth/${m}`}
                            className={`py-3.5 text-center text-xs font-extrabold uppercase tracking-widest border-b-2 -mb-px transition-colors ${mode === m
                                ? 'border-[color:var(--accent-live)] text-[color:var(--accent-live)]'
                                : 'border-transparent text-[color:var(--text-muted)] hover:text-[color:var(--text-primary)]'
                                }`}
                        >
                            {m === 'signin' ? 'Sign In' : 'Sign Up'}
                        </Link>
                    ))}
                </div>

                <form onSubmit={submit} className="p-6 sm:p-8 space-y-5" noValidate>
                    <div>
                        <h1 className="text-2xl font-black uppercase tracking-tight">
                            {isSignup ? 'Create your account' : 'Welcome back'}
                        </h1>
                        <p className="mt-1 text-sm text-[color:var(--text-muted)]">
                            {isSignup
                                ? 'Your name, email and photo will show on your profile.'
                                : 'Sign in to see your profile and settings.'}
                        </p>
                    </div>

                    {isSignup && (
                        <div className="flex items-center gap-4">
                            <button
                                type="button"
                                onClick={() => fileRef.current?.click()}
                                aria-label="Upload profile photo"
                                className="group relative h-20 w-20 rounded-full overflow-hidden border-2 border-dashed border-[color:var(--border-strong)] hover:border-[color:var(--accent-live)] bg-[color:var(--bg-elevated)] flex items-center justify-center shrink-0 transition"
                            >
                                {avatar ? (
                                    <img src={avatar} alt="Profile preview" className="h-full w-full object-cover" />
                                ) : name.trim() ? (
                                    <span className="text-xl font-black text-[color:var(--text-muted)]">{getInitials(name)}</span>
                                ) : (
                                    <Camera className="h-6 w-6 text-[color:var(--text-muted)]" />
                                )}
                            </button>
                            <div className="text-xs text-[color:var(--text-muted)] leading-relaxed">
                                <p className="font-bold uppercase tracking-wider text-[color:var(--text-secondary)]">Profile photo</p>
                                <p>Optional. JPG or PNG.</p>
                                {avatar && (
                                    <button
                                        type="button"
                                        onClick={() => setAvatar(undefined)}
                                        className="mt-1 text-[color:var(--accent-live)] font-bold hover:underline"
                                    >
                                        Remove
                                    </button>
                                )}
                            </div>
                            <input
                                ref={fileRef}
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={(e) => {
                                    pickAvatar(e.target.files?.[0]);
                                    e.target.value = '';
                                }}
                            />
                        </div>
                    )}

                    {isSignup && (
                        <div>
                            <label className={labelCls} htmlFor="auth-name">Full name</label>
                            <input id="auth-name" className={inputCls} value={name} onChange={(e) => setName(e.target.value)} placeholder="Shakib Al Hasan" autoComplete="name" />
                        </div>
                    )}

                    <div>
                        <label className={labelCls} htmlFor="auth-email">Email</label>
                        <input id="auth-email" type="email" className={inputCls} value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@gmail.com" autoComplete="email" />
                    </div>

                    <div>
                        <label className={labelCls} htmlFor="auth-password">Password</label>
                        <div className="relative">
                            <input
                                id="auth-password"
                                type={showPw ? 'text' : 'password'}
                                className={inputCls + ' pr-11'}
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder={isSignup ? 'At least 6 characters' : 'Your password'}
                                autoComplete={isSignup ? 'new-password' : 'current-password'}
                            />
                            <button
                                type="button"
                                onClick={() => setShowPw((s) => !s)}
                                aria-label={showPw ? 'Hide password' : 'Show password'}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-[color:var(--text-muted)] hover:text-[color:var(--text-primary)]"
                            >
                                {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                            </button>
                        </div>
                    </div>

                    {isSignup && (
                        <div>
                            <label className={labelCls} htmlFor="auth-confirm">Confirm password</label>
                            <input id="auth-confirm" type={showPw ? 'text' : 'password'} className={inputCls} value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="Repeat password" autoComplete="new-password" />
                        </div>
                    )}

                    {error && (
                        <p role="alert" className="text-xs font-bold px-3.5 py-2.5 rounded-lg bg-[color:var(--accent-soft)] text-[color:var(--accent-live)] border border-[color:var(--accent-ring)]">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={busy}
                        className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[color:var(--accent-live)] hover:bg-[color:var(--accent-live-hover)] disabled:opacity-60 text-white text-xs font-extrabold uppercase tracking-wider transition-colors"
                    >
                        {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : isSignup ? <UserPlus className="h-4 w-4" /> : <LogIn className="h-4 w-4" />}
                        {isSignup ? 'Create account' : 'Sign in'}
                    </button>

                    <p className="text-center text-xs text-[color:var(--text-muted)]">
                        {isSignup ? 'Already have an account?' : "Don't have an account?"}{' '}
                        <Link to={isSignup ? '/auth/signin' : '/auth/signup'} className="font-bold text-[color:var(--accent-live)] hover:underline">
                            {isSignup ? 'Sign in' : 'Sign up'}
                        </Link>
                    </p>
                </form>
            </div>
        </div>
    );
};