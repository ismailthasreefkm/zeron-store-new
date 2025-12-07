'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { getToken, storeToken, getUser, storeUser, isAuthenticated, authApi } from '@/lib/api';

interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (email: string, firstName: string, lastName: string, password: string, confirmPassword: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  checkAuth: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check authentication on mount
  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      setIsLoading(true);

      // Check if token exists
      if (!isAuthenticated()) {
        setUser(null);
        setIsLoading(false);
        return;
      }

      // Verify token with backend
      const response = await authApi.verify();

      if (response.success && response.data) {
        setUser(response.data);
        // Store user in localStorage
        storeUser(response.data);
      } else {
        // Token is invalid, clear it
        localStorage.removeItem('authToken');
        localStorage.removeItem('user');
        setUser(null);
      }
    } catch (error) {
      console.error('Auth check error:', error);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    try {
      setIsLoading(true);

      const response = await authApi.login({ email, password });

      if (response.success && response.data) {
        const { user: userData, token } = response.data;

        // Store token and user
        storeToken(token);
        storeUser(userData);
        setUser(userData);

        return { success: true };
      } else {
        return { success: false, error: response.error || 'Login failed' };
      }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Login failed',
      };
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (email: string, firstName: string, lastName: string, password: string, confirmPassword: string) => {
    try {
      setIsLoading(true);

      const response = await authApi.register({
        email,
        firstName,
        lastName,
        password,
        confirmPassword,
      });

      if (response.success && response.data) {
        const { user: userData, token } = response.data;

        // Store token and user
        storeToken(token);
        storeUser(userData);
        setUser(userData);

        return { success: true };
      } else {
        return { success: false, error: response.error || 'Registration failed' };
      }
    } catch (error) {
      return {
        success: false,
        error: error instanceof Error ? error.message : 'Registration failed',
      };
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    authApi.logout();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: user !== null,
        isLoading,
        login,
        register,
        logout,
        checkAuth,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
