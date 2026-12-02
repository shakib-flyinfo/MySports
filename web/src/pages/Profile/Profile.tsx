// web/src/pages/Profile/Profile.tsx
import { useRef, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { Camera, Check, LogOut, Mail, Pencil, Settings, Trash2, X } from 'lucide-react';
import { fileToAvatar, getInitials, useAuth } from '../../context/AuthContext';

export const Profile = () => {
    const { user, updateProfile, signOut } = useAuth();
    const navigate = useNavigate();
    const fileRef = useRef<HTMLInputElement>(null);
    const [editing, setEditing] = useState(false);
    const [draftName, setDraftName] = useState('');
    const [error, setError] = useState('');

    if (!user) return <Navigate to="/auth/signin" replace />;

    const saveName = () => {
        if (!draftName.trim()) return setError('Name cannot be empty.');
        updateProfile({ name: draftName });
        setEditing(false);
        setError('');
    };

    const onPhoto = async (file?: File) => {
        if (!file) return;
        try {
            updateProfile({ avatar: await fileToAvatar(file) });
            setError('');
        } catch (e) {
            setError(e instanceof Error ? e.message : 'Could not use that image.');
        }
    };

    return (
        <div className="w-full min-h-screen bg-[color:var(--bg-primary)] text-[color:var(--text-primary)] pb-24 md:pb-16">
            {/* Banner */}
            <div className="relative h-40 sm:h-48 bg-[color:var(--bg-stage)] overflow-hidden">
                <div className="absolute -bottom-16 -right-10 w-72 h-72 bg-[#E11D2E]/20 blur-3xl rounded-full pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent" />
            </div>

            <div className="max-w-3xl mx-auto px-4 sm:px-6 -mt-14 sm:-mt-16 relative">
                <div className="bg-[color:var(--bg-surface)] border border-[color:var(--border-subtle)] rounded-2xl shadow-sm p-6 sm:p-8">
                    <div className="flex flex-col sm:flex-row sm:items-end gap-5">
                        {/* Avatar */}
                        <div className="relative -mt-16 sm:-mt-20 shrink-0 self-start">
                            <div className="h-28 w-28 sm:h-32 sm:w-32 rounded-full overflow-hidden ring-4 ring-[color:var(--bg-surface)] border border-[color:var(--border-subtle)] bg-[color:var(--accent-live)] flex items-center justify-center shadow-lg">
                                {user.avatar ? (
                                    <img src={user.avatar} alt={user.name} className="h-full w-full object-cover" />
                                ) : (
                                    <span className="text-4xl font-black text-white">{getInitials(user.name)}</span>
                                )}
                            </div>
                            <button
                                type="button"
                                onClick={() => fileRef.current?.click()}
                                aria-label="Change profile photo"
                                className="absolute bottom-1 right-1 h-9 w-9 rounded-full bg-[color:var(--bg-surface)] border border-[color:var(--border-strong)] text-[color:var(--text-secondary)] hover:text-[color:var(--accent-live)] hover:border-[color:var(--accent-live)] flex items-center justify-center shadow transition"
                            >
                                <Camera className="h-4 w-4" />
                            </button>
                            <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => { onPhoto(e.target.files?.[0]); e.target.value = ''; }} />
                        </div>

                        {/* Name + email */}
                        <div className="min-w-0 flex-1">
                            {editing ? (
                                <div className="flex items-center gap-2">
                                    <input
                                        autoFocus
                                        value={draftName}
                                        onChange={(e) => setDraftName(e.target.value)}
                                        onKeyDown={(e) => { if (e.key === 'Enter') saveName(); if (e.key === 'Escape') setEditing(false); }}
                                        className="min-w-0 flex-1 px-3 py-2 rounded-lg bg-[color:var(--bg-elevated)] border border-[color:var(--border-subtle)] focus:border-[color:var(--accent-live)] focus:outline-none text-lg font-black"
                                    />
                                    <button type="button" onClick={saveName} aria-label="Save name" className="h-9 w-9 rounded-lg bg-[color:var(--accent-live)] text-white flex items-center justify-center"><Check className="h-4 w-4" /></button>
                                    <button type="button" onClick={() => { setEditing(false); setError(''); }} aria-label="Cancel" className="h-9 w-9 rounded-lg border border-[color:var(--border-subtle)] text-[color:var(--text-secondary)] flex items-center justify-center"><X className="h-4 w-4" /></button>
                                </div>
                            ) : (
                                <div className="flex items-center gap-2">
                                    <h1 className="text-2xl sm:text-3xl font-black uppercase tracking-tight truncate">{user.name}</h1>
                                    <button type="button" onClick={() => { setDraftName(user.name); setEditing(true); }} aria-label="Edit name" className="text-[color:var(--text-muted)] hover:text-[color:var(--accent-live)] shrink-0"><Pencil className="h-4 w-4" /></button>
                                </div>
                            )}
                            <p className="mt-1.5 inline-flex items-center gap-2 text-sm text-[color:var(--text-muted)] break-all">
                                <Mail className="h-4 w-4 shrink-0 text-[color:var(--accent-live)]" />
                                {user.email}
                            </p>
                        </div>
                    </div>

                    {error && <p role="alert" className="mt-4 text-xs font-bold text-[color:var(--accent-live)]">{error}</p>}

                    {/* Details */}
                    <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="p-4 rounded-xl bg-[color:var(--bg-elevated)] border border-[color:var(--border-subtle)]">
                            <p className="text-[10px] font-bold uppercase tracking-wider text-[color:var(--text-muted)]">Name</p>
                            <p className="mt-1.5 text-sm font-bold">{user.name}</p>
                        </div>
                        <div className="p-4 rounded-xl bg-[color:var(--bg-elevated)] border border-[color:var(--border-subtle)]">
                            <p className="text-[10px] font-bold uppercase tracking-wider text-[color:var(--text-muted)]">Email</p>
                            <p className="mt-1.5 text-sm font-bold break-all">{user.email}</p>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-8 flex flex-wrap gap-3">
                        <Link to="/profile/settings" className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[color:var(--border-subtle)] bg-[color:var(--btn-secondary-bg)] hover:bg-[color:var(--btn-secondary-hover)] text-xs font-extrabold uppercase tracking-wider transition-colors">
                            <Settings className="h-4 w-4" /> Settings
                        </Link>
                        {user.avatar && (
                            <button type="button" onClick={() => updateProfile({ avatar: null })} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-[color:var(--border-subtle)] text-[color:var(--text-secondary)] hover:text-[color:var(--accent-live)] text-xs font-extrabold uppercase tracking-wider transition-colors">
                                <Trash2 className="h-4 w-4" /> Remove photo
                            </button>
                        )}
                        <button type="button" onClick={() => { signOut(); navigate('/auth/signin'); }} className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[color:var(--accent-live)] hover:bg-[color:var(--accent-live-hover)] text-white text-xs font-extrabold uppercase tracking-wider transition-colors">
                            <LogOut className="h-4 w-4" /> Sign out
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};