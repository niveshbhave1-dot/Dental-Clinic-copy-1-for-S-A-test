"use client";

import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { authService } from '@/services/authService';
import { showError, showSuccess } from '@/utils/toast';
import { UserPlus, ArrowLeft, Shield } from 'lucide-react';

const Signup = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [role, setRole] = useState<'staff' | 'owner'>('staff');
  const [secretKey, setSecretKey] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const { error } = await authService.signUp(email, password, fullName, role, secretKey);
      if (error) throw error;
      
      showSuccess("Account created! Please check your email to verify.");
      navigate('/admin/login');
    } catch (err: any) {
      showError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center space-y-4">
          <Link to="/admin/login" className="inline-flex items-center gap-2 text-slate-400 hover:text-slate-900 transition-colors text-xs font-bold uppercase tracking-widest mb-4">
            <ArrowLeft size={14} /> Back to Login
          </Link>
          <div className="w-16 h-16 bg-slate-900 rounded-2xl flex items-center justify-center mx-auto shadow-xl">
            <UserPlus className="text-white" size={24} />
          </div>
          <h1 className="text-3xl font-bold text-slate-900">Join the Studio</h1>
          <p className="text-slate-500">Create your staff account.</p>
        </div>

        <div className="bg-white p-8 rounded-[32px] shadow-xl shadow-slate-200 border border-slate-100">
          <form onSubmit={handleSignup} className="space-y-4">
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase ml-1">Full Name</label>
              <Input value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Dr. Jane Doe" className="h-14 rounded-xl" required />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase ml-1">Email Address</label>
              <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="jane@studio.com" className="h-14 rounded-xl" required />
            </div>
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase ml-1">Password</label>
              <Input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Min. 8 characters" className="h-14 rounded-xl" required />
            </div>
            
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase ml-1">Account Type</label>
              <div className="grid grid-cols-2 gap-2">
                <button type="button" onClick={() => setRole('staff')} className={`h-12 rounded-xl text-xs font-bold uppercase tracking-widest border transition-all ${role === 'staff' ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-500 border-slate-100'}`}>Staff</button>
                <button type="button" onClick={() => setRole('owner')} className={`h-12 rounded-xl text-xs font-bold uppercase tracking-widest border transition-all ${role === 'owner' ? 'bg-blue-600 text-white border-blue-600' : 'bg-white text-slate-500 border-slate-100'}`}>Owner</button>
              </div>
            </div>

            {role === 'owner' && (
              <div className="space-y-2 animate-in fade-in slide-in-from-top-2">
                <label className="text-[10px] font-bold text-blue-600 tracking-widest uppercase ml-1 flex items-center gap-2"><Shield size={12} /> Owner Secret Key</label>
                <Input type="password" value={secretKey} onChange={(e) => setSecretKey(e.target.value)} placeholder="Enter the master key" className="h-14 rounded-xl border-blue-100 focus:ring-blue-600" required />
              </div>
            )}

            <Button type="submit" disabled={loading} className="w-full h-14 bg-slate-900 hover:bg-slate-800 rounded-xl font-bold text-lg mt-4">
              {loading ? "Creating Account..." : "Create Account"}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Signup;