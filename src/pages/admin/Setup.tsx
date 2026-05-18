"use client";

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { authService } from '@/services/authService';
import { showSuccess, showError } from '@/utils/toast';
import { ShieldCheck, Sparkles, Lock } from 'lucide-react';

const Setup = () => {
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (authService.isSetupComplete()) {
      navigate('/admin/login');
    }
  }, [navigate]);

  const handleSetup = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (password.length < 8) {
      showError("Password must be at least 8 characters long.");
      return;
    }

    if (password !== confirmPassword) {
      showError("Passwords do not match.");
      return;
    }

    authService.completeSetup(password);
    showSuccess("Setup complete! You can now log in.");
    navigate('/admin/login');
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-4">
          <div className="w-20 h-20 bg-slate-900 rounded-[24px] flex items-center justify-center mx-auto shadow-2xl shadow-slate-200 relative">
            <ShieldCheck className="text-white" size={32} />
            <div className="absolute -top-2 -right-2">
              <Sparkles className="text-amber-400 animate-pulse" size={24} />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Initial Studio Setup</h1>
          <p className="text-slate-500 leading-relaxed">
            Welcome to your new dashboard. Please create a secure master password to protect your studio's data.
          </p>
        </div>

        <div className="bg-white p-8 sm:p-10 rounded-[40px] shadow-xl shadow-slate-200 border border-slate-100">
          <form onSubmit={handleSetup} className="space-y-6">
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase ml-1">Master Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                  <Input 
                    type="password" 
                    placeholder="Create a strong password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="h-14 pl-12 rounded-2xl border-slate-100 focus:ring-slate-900 bg-slate-50/50"
                    required
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase ml-1">Confirm Password</label>
                <div className="relative">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300" size={18} />
                  <Input 
                    type="password" 
                    placeholder="Repeat your password" 
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    className="h-14 pl-12 rounded-2xl border-slate-100 focus:ring-slate-900 bg-slate-50/50"
                    required
                  />
                </div>
              </div>
            </div>

            <Button type="submit" className="w-full h-16 bg-slate-900 hover:bg-slate-800 rounded-2xl font-bold text-lg shadow-xl shadow-slate-200 transition-all active:scale-95">
              Complete Setup
            </Button>
          </form>
          
          <div className="mt-8 p-4 bg-amber-50 rounded-2xl border border-amber-100">
            <p className="text-[10px] text-amber-700 leading-relaxed font-medium">
              <strong>Note:</strong> This password is stored locally in this browser. If you use a different device, you will need to perform this setup again.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Setup;