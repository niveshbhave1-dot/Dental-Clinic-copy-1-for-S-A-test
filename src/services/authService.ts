"use client";

import { supabase } from '@/lib/supabase';
import { User as SupabaseUser } from '@supabase/supabase-js';

export interface UserProfile {
  id: string;
  email: string;
  full_name: string;
  role: 'owner' | 'admin' | 'staff';
  status: 'active' | 'revoked';
  last_login: string;
}

export const authService = {
  // Auth State
  getSession: async () => {
    const { data: { session } } = await supabase.auth.getSession();
    return session;
  },

  getUserProfile: async (userId: string): Promise<UserProfile | null> => {
    const { data, error } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single();
    
    if (error) return null;
    return data as UserProfile;
  },

  // Authentication
  signIn: async (email: string, password: string) => {
    return await supabase.auth.signInWithPassword({ email, password });
  },

  signInWithGoogle: async () => {
    return await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: window.location.origin + '/admin/dashboard'
      }
    });
  },

  signUp: async (email: string, password: string, fullName: string, role: string, secretKey?: string) => {
    // If trying to be an owner, verify the secret key first
    if (role === 'owner') {
      const { data: keyData } = await supabase
        .from('app_settings')
        .select('value')
        .eq('key', 'owner_secret_key')
        .single();
      
      if (!keyData || secretKey !== keyData.value) {
        throw new Error("Invalid Owner Secret Key.");
      }
    }

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          role: role
        }
      }
    });

    return { data, error };
  },

  signOut: async () => {
    await supabase.auth.signOut();
  },

  resetPassword: async (email: string) => {
    return await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: window.location.origin + '/admin/reset-password',
    });
  },

  // Owner Secret Key Management
  getOwnerSecret: async () => {
    const { data } = await supabase
      .from('app_settings')
      .select('value')
      .eq('key', 'owner_secret_key')
      .single();
    return data?.value || '';
  },

  updateOwnerSecret: async (newSecret: string) => {
    return await supabase
      .from('app_settings')
      .upsert({ key: 'owner_secret_key', value: newSecret });
  },

  // User Management (Owner Only)
  getUsers: async () => {
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .order('created_at', { ascending: false });
    return (data || []) as UserProfile[];
  },

  updateUserRole: async (userId: string, role: UserProfile['role']) => {
    return await supabase
      .from('profiles')
      .update({ role })
      .eq('id', userId);
  },

  deleteUser: async (userId: string) => {
    // In a real app, you'd use a Supabase Edge Function to delete from auth.users
    // For now, we mark as revoked in the profile
    return await supabase
      .from('profiles')
      .update({ status: 'revoked' })
      .eq('id', userId);
  }
};