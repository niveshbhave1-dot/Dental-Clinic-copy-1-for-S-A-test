"use client";

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { authService } from '@/services/authService';
import { showError, showSuccess } from '@/utils/toast';
import { Lock, ArrowLeft } from 'lucide-react';

const Login = () => {
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (authService.login(password)) {
      showSuccess("Welcome back, Admin.");
      navigate('/admin/dashboard');
    } else {
      showError("Invalid credentials.");
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-4">
          <Link to="/" className="inline-flex items-center gap-2 text-slate-400 hover:text-slate-900 transition-colors text-xs font-bold uppercase tracking-widest mb-4">
            <ArrowLeft size={14} /> Back to Website
          </Link>
          <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center mx-auto shadow-xl">
            <Lock className="text-white" size={24} />
          </div>
          <h1 className="text-3xl font-bold text-slate-900">Staff Access</h1>
          <p className="text-slate-500">Enter your credentials to manage the studio.</p>
        </div>

        <div className="bg-white p-8 rounded-[32px] shadow-xl shadow-slate-200 border border-slate-100">
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase ml-1">Admin Password</label>
              <Input 
                type="password" 
                placeholder="••••••••" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-14 rounded-xl border-slate-200 focus:ring-slate-900"
                required
              />
            </div>
            <Button type="submit" className="w-full h-14 bg-slate-900 hover:bg-slate-800 rounded-xl font-bold text-lg">
              Sign In
            </Button>
          </form>
          <p className="mt-6 text-center text-xs text-slate-400">
            Demo Password: <span className="font-bold text-slate-600">admin123</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;