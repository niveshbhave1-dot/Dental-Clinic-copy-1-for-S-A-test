"use client";

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { authService } from '@/services/authService';
import { showError, showSuccess } from '@/utils/toast';
import { Lock, ArrowLeft, Mail, Chrome } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    const { error } = await authService.signIn(email, password);
    
    if (error) {
      showError(error.message);
    } else {
      showSuccess("Welcome back.");
      navigate('/admin/dashboard');
    }
    setLoading(false);
  };

  const handleGoogleLogin = async () => {
    const { error } = await authService.signInWithGoogle();
    if (error) showError(error.message);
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
          <p className="text-slate-500">Sign in to manage your studio.</p>
        </div>

        <div className="bg-white p-8 rounded-[32px] shadow-xl shadow-slate-200 border border-slate-100 space-y-6">
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase ml-1">Email Address</label>
              <Input 
                type="email" 
                placeholder="name@studio.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-14 rounded-xl border-slate-200 focus:ring-slate-900"
                required
              />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase ml-1">Password</label>
                <Link to="/admin/forgot-password" size="sm" className="text-[10px] font-bold text-blue-600 uppercase tracking-widest hover:underline">Forgot?</Link>
              </div>
              <Input 
                type="password" 
                placeholder="••••••••" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="h-14 rounded-xl border-slate-200 focus:ring-slate-900"
                required
              />
            </div>
            <Button type="submit" disabled={loading} className="w-full h-14 bg-slate-900 hover:bg-slate-800 rounded-xl font-bold text-lg">
              {loading ? "Signing in..." : "Sign In"}
            </Button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-slate-100"></span></div>
            <div className="relative flex justify-center text-[10px] uppercase tracking-widest font-bold"><span className="bg-white px-4 text-slate-400">Or continue with</span></div>
          </div>

          <Button onClick={handleGoogleLogin} variant="outline" className="w-full h-14 rounded-xl border-slate-200 font-bold flex items-center justify-center gap-3">
            <Chrome size={20} /> Google Account
          </Button>

          <p className="text-center text-xs text-slate-500">
            Don't have an account? <Link to="/admin/signup" className="text-blue-600 font-bold hover:underline">Sign up</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;