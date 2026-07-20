'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import type { User } from '@/lib/types';
import { MOCK_USER } from '@/lib/mockUserData';

type AuthContextValue = {
  user: User | null;
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ ok: boolean; error?: string }>;
  signUp: (data: { name: string; email: string; password: string }) => Promise<{ ok: boolean; error?: string }>;
  signInWithGoogle: () => Promise<{ ok: boolean; error?: string }>;
  requestPasswordReset: (email: string) => Promise<{ ok: boolean }>;
  signOut: () => void;
  updateProfile: (patch: Partial<User>) => void;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);
const STORAGE_KEY = 'pi3d.auth.user';

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    try {
      const raw = typeof window !== 'undefined' ? window.localStorage.getItem(STORAGE_KEY) : null;
      if (raw) setUser(JSON.parse(raw));
    } catch {
      /* ignore */
    }
    setLoading(false);
  }, []);

  const persist = useCallback((u: User | null) => {
    setUser(u);
    if (typeof window === 'undefined') return;
    if (u) window.localStorage.setItem(STORAGE_KEY, JSON.stringify(u));
    else window.localStorage.removeItem(STORAGE_KEY);
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      loading,
      signIn: async (email) => {
        await new Promise((r) => setTimeout(r, 700));
        if (!email.includes('@')) return { ok: false, error: 'Email inválido.' };
        persist({ ...MOCK_USER, email });
        return { ok: true };
      },
      signUp: async ({ name, email }) => {
        await new Promise((r) => setTimeout(r, 900));
        if (!email.includes('@')) return { ok: false, error: 'Email inválido.' };
        persist({ ...MOCK_USER, name, email });
        return { ok: true };
      },
      signInWithGoogle: async () => {
        await new Promise((r) => setTimeout(r, 900));
        persist({ ...MOCK_USER, name: 'Google User', email: MOCK_USER.email });
        return { ok: true };
      },
      requestPasswordReset: async () => {
        await new Promise((r) => setTimeout(r, 700));
        return { ok: true };
      },
      signOut: () => persist(null),
      updateProfile: (patch) => {
        if (!user) return;
        persist({ ...user, ...patch });
      },
    }),
    [user, loading, persist],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
