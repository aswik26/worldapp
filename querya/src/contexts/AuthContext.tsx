import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import type { User } from '@supabase/supabase-js';
import { supabase } from '../services/supabaseClient';
import type { UserRole } from '../types';

const SUPABASE_CONFIGURATION_ERROR =
  'Supabase is not configured. Add VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY to .env.local.';

const rolePermissions: Record<UserRole, readonly string[]> = {
  citizen: [],
  expert: [],
  admin: ['request:update_status'],
};

interface AuthContextValue {
  user: User | null;
  role: UserRole | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  error: string | null;
  signOut: () => Promise<void>;
  hasPermission: (permission: string) => boolean;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function isUserRole(value: unknown): value is UserRole {
  return value === 'citizen' || value === 'expert' || value === 'admin';
}

function getUserRole(user: User | null): UserRole | null {
  if (!user) return null;

  const trustedRole = user.app_metadata.role;
  if (isUserRole(trustedRole)) return trustedRole;

  // Signup lets users choose citizen or expert; admin must come from app metadata.
  return user.user_metadata.role === 'expert' ? 'expert' : 'citizen';
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(
    supabase ? null : SUPABASE_CONFIGURATION_ERROR
  );

  useEffect(() => {
    if (!supabase) {
      setIsLoading(false);
      return;
    }

    let active = true;
    let receivedAuthEvent = false;
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      receivedAuthEvent = true;
      if (!active) return;
      setUser(session?.user ?? null);
      setError(null);
      setIsLoading(false);
    });

    void supabase.auth.getSession().then(({ data, error: sessionError }) => {
      if (!active || receivedAuthEvent) return;
      if (sessionError) {
        setError(sessionError.message);
        setIsLoading(false);
        return;
      }

      setUser(data.session?.user ?? null);
      setError(null);
      setIsLoading(false);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  const signOut = useCallback(async () => {
    if (!supabase) throw new Error(SUPABASE_CONFIGURATION_ERROR);

    const { error: signOutError } = await supabase.auth.signOut();
    if (signOutError) throw signOutError;
  }, []);

  const role = getUserRole(user);
  const hasPermission = useCallback(
    (permission: string) =>
      role !== null && rolePermissions[role].includes(permission),
    [role]
  );

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      role,
      isAuthenticated: user !== null,
      isLoading,
      error,
      signOut,
      hasPermission,
    }),
    [user, role, isLoading, error, signOut, hasPermission]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider.');
  }
  return context;
}
