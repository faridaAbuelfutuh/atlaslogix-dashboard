import React, { createContext, useState, useEffect, type ReactNode } from 'react';
import type { AuthResponse, LoginCredentials } from '../types/auth';
import { login as performLogin } from '../services/auth';

interface AuthContextType {
  token: string | null;
  user: { userId: string; role: string; tenantId: string } | null;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => void;
  isAuthenticated: boolean;
    isLoading: boolean; 
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

interface AuthProviderProps {
  children: ReactNode;
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [token, setToken] = useState<string | null>(null);
  const [user, setUser] = useState<{ userId: string; role: string; tenantId: string } | null>(null);
  const [isLoading, setIsLoading] = useState(true); 
  useEffect(() => {
    const storedToken = localStorage.getItem('auth_token');
    const storedUser = localStorage.getItem('auth_user');
    console.log('Stored token:', storedToken);
    console.log('Stored user:', storedUser);
    if (storedToken && storedUser) {
      try {
        setToken(storedToken);
        setUser(JSON.parse(storedUser));
      } catch (e) {
        console.error("Failed to parse stored user data:", e);
        // Clear invalid data to prevent future errors
        localStorage.removeItem('auth_token');
        localStorage.removeItem('auth_user');
      }
    }
    setIsLoading(false);
  }, []);

  const login = async (credentials: LoginCredentials) => {
    const response: AuthResponse = await performLogin(credentials);
    console.log('Login response:', response);
        console.log('Login response:', response);

    localStorage.setItem('auth_token', response.token);
    localStorage.setItem('auth_user', JSON.stringify({
    userId: response.userId,
    role: response.role,
    tenantId: response.tenantId,
  }));
    setToken(response.token);
    setUser({
    userId: response.userId,
    role: response.role,
    tenantId: response.tenantId
  });
  };

  const logout = () => {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_user');
    setToken(null);
    setUser(null);
  };

  const isAuthenticated = !!token;

  return (
    <AuthContext.Provider value={{ token, user, login, logout, isAuthenticated, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};