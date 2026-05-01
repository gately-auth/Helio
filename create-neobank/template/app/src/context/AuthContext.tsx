import React, { createContext, useContext, useEffect, useState } from 'react';
import * as SecureStore from 'expo-secure-store';
import type { User, AuthSession } from '@/types';

interface AuthContextValue {
  isAuthenticated: boolean;
  user: User | null;
  login: (session: AuthSession) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue>({
  isAuthenticated: false,
  user: null,
  login: async () => {},
  logout: async () => {},
});

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Restore session on app start
    SecureStore.getItemAsync('auth_token').then(token => {
      if (token) {
        SecureStore.getItemAsync('auth_user').then(userJson => {
          if (userJson) {
            try {
              setUser(JSON.parse(userJson));
            } catch {}
          }
          setIsAuthenticated(true);
        });
      }
      setLoading(false);
    });
  }, []);

  const login = async (session: AuthSession) => {
    await SecureStore.setItemAsync('auth_token', session.token);
    if (session.user) {
      await SecureStore.setItemAsync('auth_user', JSON.stringify(session.user));
      setUser(session.user);
    } else {
      // Minimal user from email
      const minimalUser: User = {
        id: 'local',
        name: session.email.split('@')[0],
        email: session.email,
        kyc_status: 'verified',
        created_at: new Date().toISOString(),
      };
      await SecureStore.setItemAsync('auth_user', JSON.stringify(minimalUser));
      setUser(minimalUser);
    }
    setIsAuthenticated(true);
  };

  const logout = async () => {
    await SecureStore.deleteItemAsync('auth_token');
    await SecureStore.deleteItemAsync('auth_user');
    setUser(null);
    setIsAuthenticated(false);
  };

  if (loading) return null;

  return (
    <AuthContext.Provider value={{ isAuthenticated, user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
