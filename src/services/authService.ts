"use client";

const AUTH_KEY = 'ds_auth_session';
const USERS_KEY = 'ds_users';
const OWNER_KEY_SETTING = 'ds_owner_secret';

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'owner' | 'admin' | 'staff';
  status: 'active' | 'revoked';
  lastLogin: string;
}

export const authService = {
  // Initialize default owner if none exists
  init: () => {
    if (typeof window === 'undefined') return;
    if (!localStorage.getItem(OWNER_KEY_SETTING)) {
      localStorage.setItem(OWNER_KEY_SETTING, 'admin123'); // Default secret
    }
    if (!localStorage.getItem(USERS_KEY)) {
      const defaultOwner: User = {
        id: '1',
        email: 'owner@studio.com',
        name: 'Studio Owner',
        role: 'owner',
        status: 'active',
        lastLogin: new Date().toISOString()
      };
      localStorage.setItem(USERS_KEY, JSON.stringify([defaultOwner]));
    }
  },

  login: (password: string): boolean => {
    const secret = localStorage.getItem(OWNER_KEY_SETTING);
    if (password === secret) {
      const session = {
        authenticated: true,
        role: 'owner',
        user: 'Studio Owner',
        expiry: Date.now() + (1000 * 60 * 60 * 24) // 24h
      };
      localStorage.setItem(AUTH_KEY, JSON.stringify(session));
      return true;
    }
    return false;
  },

  logout: () => {
    localStorage.removeItem(AUTH_KEY);
  },

  isAuthenticated: (): boolean => {
    if (typeof window === 'undefined') return false;
    const sessionStr = localStorage.getItem(AUTH_KEY);
    if (!sessionStr) return false;
    const session = JSON.parse(sessionStr);
    return session.authenticated && session.expiry > Date.now();
  },

  getUserRole: (): string => {
    const sessionStr = localStorage.getItem(AUTH_KEY);
    if (!sessionStr) return 'guest';
    return JSON.parse(sessionStr).role;
  },

  // Owner Secret Management
  getOwnerSecret: () => localStorage.getItem(OWNER_KEY_SETTING) || 'admin123',
  updateOwnerSecret: (newSecret: string) => {
    localStorage.setItem(OWNER_KEY_SETTING, newSecret);
  },

  // User Management (Simulated)
  getUsers: (): User[] => {
    const users = localStorage.getItem(USERS_KEY);
    return users ? JSON.parse(users) : [];
  },

  saveUser: (user: User) => {
    const users = authService.getUsers();
    const index = users.findIndex(u => u.id === user.id);
    if (index > -1) users[index] = user;
    else users.push(user);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  },

  deleteUser: (id: string) => {
    const users = authService.getUsers().filter(u => u.id !== id);
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
  }
};

// Run init
authService.init();