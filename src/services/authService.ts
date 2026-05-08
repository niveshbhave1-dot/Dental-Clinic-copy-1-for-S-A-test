"use client";

const AUTH_KEY = 'dental_studio_auth';

export const authService = {
  login: (password: string): boolean => {
    // Simple demo password
    if (password === 'admin123') {
      localStorage.setItem(AUTH_KEY, 'true');
      return true;
    }
    return false;
  },
  logout: () => {
    localStorage.removeItem(AUTH_KEY);
  },
  isAuthenticated: (): boolean => {
    if (typeof window === 'undefined') return false;
    return localStorage.getItem(AUTH_KEY) === 'true';
  }
};