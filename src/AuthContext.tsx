import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export interface User { id: number; name: string; }
interface AuthContextType { user: User | null; login: (name: string) => void; logout: () => void; }
const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  useEffect(() => {
    const saved = localStorage.getItem('auth_user');
    if (saved) setUser(JSON.parse(saved));
  }, []);
  const login = (name: string) => {
    const newUser = { id: Date.now(), name };
    setUser(newUser);
    localStorage.setItem('auth_user', JSON.stringify(newUser));
  };
  const logout = () => { setUser(null); localStorage.removeItem('auth_user'); };
  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
};
