"use client";

import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authService, UserProfile } from '@/services/authService';
import { supabase } from '@/lib/supabase';

const ProtectedRoute = ({ children, requiredRole }: { children: React.ReactNode, requiredRole?: 'owner' | 'admin' }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState<UserProfile | null>(null);

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session) {
        navigate('/admin/login');
        return;
      }

      const userProfile = await authService.getUserProfile(session.user.id);
      
      if (!userProfile || userProfile.status === 'revoked') {
        await authService.signOut();
        navigate('/admin/login');
        return;
      }

      if (requiredRole && userProfile.role !== requiredRole && userProfile.role !== 'owner') {
        navigate('/admin/dashboard');
        return;
      }

      setProfile(userProfile);
      setLoading(false);
    };

    checkAuth();
  }, [navigate, requiredRole]);

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-slate-900 border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return <>{children}</>;
};

export default ProtectedRoute;