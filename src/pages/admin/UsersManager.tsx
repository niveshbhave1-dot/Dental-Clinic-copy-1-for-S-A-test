"use client";

import React, { useState, useEffect } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { authService, User } from '@/services/authService';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { showSuccess, showError } from '@/utils/toast';
import { Plus, Trash2, Shield, UserPlus, Key, ShieldAlert, Mail, User as UserIcon, X, CheckCircle2, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

const UsersManager = () => {
  const [users, setUsers] = useState<User[]>([]);
  const [isAdding, setIsAdding] = useState(false);
  const [isChangingSecret, setIsChangingSecret] = useState(false);
  const [newSecret, setNewSecret] = useState('');
  const [newUser, setNewUser] = useState<Partial<User>>({
    email: '', name: '', role: 'staff'
  });

  const currentRole = authService.getUserRole();

  useEffect(() => {
    setUsers(authService.getUsers());
  }, []);

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    const user: User = {
      id: Math.random().toString(36).substr(2, 9),
      email: newUser.email!,
      name: newUser.name!,
      role: newUser.role as any,
      status: 'active',
      lastLogin: 'Never'
    };
    authService.saveUser(user);
    setUsers(authService.getUsers());
    setIsAdding(false);
    setNewUser({ email: '', name: '', role: 'staff' });
    showSuccess("Staff member added successfully.");
  };

  const handleUpdateSecret = (e: React.FormEvent) => {
    e.preventDefault();
    if (newSecret.length < 6) {
      showError("Secret key must be at least 6 characters.");
      return;
    }
    authService.updateOwnerSecret(newSecret);
    setIsChangingSecret(false);
    setNewSecret('');
    showSuccess("Owner Secret Key updated. Use this for future logins.");
  };

  const handleDeleteUser = (id: string) => {
    if (id === '1') {
      showError("Cannot delete the primary owner account.");
      return;
    }
    if (confirm("Revoke access for this user?")) {
      authService.deleteUser(id);
      setUsers(authService.getUsers());
      showSuccess("User access revoked.");
    }
  };

  if (currentRole !== 'owner') {
    return (
      <AdminLayout>
        <div className="flex flex-col items-center justify-center py-24 text-center space-y-6">
          <div className="w-20 h-20 bg-rose-50 text-rose-500 rounded-full flex items-center justify-center">
            <ShieldAlert size={40} />
          </div>
          <h1 className="text-2xl font-bold">Access Restricted</h1>
          <p className="text-slate-500 max-w-md">Only the Studio Owner can manage staff and authorization settings.</p>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Authorization & Staff</h1>
            <p className="text-slate-500">Manage who can access the studio's digital controls.</p>
          </div>
          <div className="flex gap-3">
            <Button onClick={() => setIsChangingSecret(true)} variant="outline" className="rounded-xl h-12 px-6 border-slate-200">
              <Key size={18} className="mr-2" /> Rotate Secret Key
            </Button>
            <Button onClick={() => setIsAdding(true)} className="bg-slate-900 rounded-xl h-12 px-6">
              <UserPlus size={18} className="mr-2" /> Add Staff
            </Button>
          </div>
        </div>

        {isChangingSecret && (
          <div className="bg-slate-900 p-8 rounded-[32px] text-white animate-in fade-in slide-in-from-top-4">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-3">
                <Shield className="text-blue-400" size={24} />
                <h3 className="text-xl font-bold">Update Owner Secret Key</h3>
              </div>
              <button onClick={() => setIsChangingSecret(false)} className="text-slate-400 hover:text-white"><X size={24} /></button>
            </div>
            <form onSubmit={handleUpdateSecret} className="flex flex-col sm:flex-row gap-4">
              <Input 
                type="password" 
                placeholder="Enter new secret key..." 
                value={newSecret}
                onChange={(e) => setNewSecret(e.target.value)}
                className="bg-white/10 border-white/10 text-white h-12 rounded-xl focus:ring-blue-500"
                required
              />
              <Button type="submit" className="bg-blue-500 hover:bg-blue-600 h-12 px-8 rounded-xl font-bold">
                Update Key
              </Button>
            </form>
            <p className="mt-4 text-xs text-slate-400">This key is required for all admin logins. Keep it safe.</p>
          </div>
        )}

        {isAdding && (
          <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-xl animate-in fade-in slide-in-from-top-4">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-bold">Add New Staff Member</h3>
              <button onClick={() => setIsAdding(false)} className="text-slate-400 hover:text-slate-900"><X size={24} /></button>
            </div>
            <form onSubmit={handleAddUser} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Full Name</label>
                  <Input value={newUser.name} onChange={(e) => setNewUser({...newUser, name: e.target.value})} placeholder="e.g. Dr. Sarah Smith" required />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Email Address</label>
                  <Input type="email" value={newUser.email} onChange={(e) => setNewUser({...newUser, email: e.target.value})} placeholder="sarah@studio.com" required />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Role & Permissions</label>
                <select 
                  value={newUser.role} 
                  onChange={(e) => setNewUser({...newUser, role: e.target.value as any})}
                  className="w-full h-12 px-4 rounded-xl border border-slate-200 bg-white text-sm outline-none focus:ring-2 focus:ring-slate-900"
                >
                  <option value="staff">Staff (View Only Leads)</option>
                  <option value="admin">Admin (Manage Content + Leads)</option>
                  <option value="owner">Owner (Full Access + Staff Management)</option>
                </select>
              </div>
              <div className="flex gap-4">
                <Button type="submit" className="bg-slate-900 rounded-xl h-12 px-8">Grant Access</Button>
                <Button type="button" variant="ghost" onClick={() => setIsAdding(false)} className="rounded-xl h-12">Cancel</Button>
              </div>
            </form>
          </div>
        )}

        <div className="grid gap-6">
          {users.map((user) => (
            <div key={user.id} className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-6">
              <div className="flex items-center gap-5">
                <div className={cn(
                  "w-14 h-14 rounded-2xl flex items-center justify-center",
                  user.role === 'owner' ? "bg-slate-900 text-white" : "bg-slate-50 text-slate-400"
                )}>
                  {user.role === 'owner' ? <Shield size={24} /> : <UserIcon size={24} />}
                </div>
                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="text-lg font-bold text-slate-900">{user.name}</h3>
                    <span className={cn(
                      "px-2 py-0.5 rounded-md text-[10px] font-bold uppercase tracking-widest",
                      user.role === 'owner' ? "bg-blue-100 text-blue-600" : "bg-slate-100 text-slate-500"
                    )}>
                      {user.role}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 mt-1">
                    <p className="text-sm text-slate-500 flex items-center gap-1"><Mail size={12} /> {user.email}</p>
                    <p className="text-sm text-slate-400 flex items-center gap-1"><Clock size={12} /> Last login: {user.lastLogin}</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex items-center gap-2 px-3 py-1.5 bg-emerald-50 text-emerald-600 rounded-lg text-[10px] font-bold uppercase tracking-widest">
                  <CheckCircle2 size={12} /> Active
                </div>
                {user.id !== '1' && (
                  <button 
                    onClick={() => handleDeleteUser(user.id)}
                    className="w-10 h-10 rounded-xl border border-rose-100 text-rose-500 hover:bg-rose-50 transition-all flex items-center justify-center"
                    title="Revoke Access"
                  >
                    <Trash2 size={18} />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="p-8 bg-blue-50 rounded-[32px] border border-blue-100">
          <h4 className="font-bold text-blue-900 mb-2">Demo Note</h4>
          <p className="text-sm text-blue-700 leading-relaxed">
            This is a simulated user management system for your theme demo. In a live production environment, this would be connected to a secure database (like Supabase or Firebase) to handle real-time authentication and encrypted passwords.
          </p>
        </div>
      </div>
    </AdminLayout>
  );
};

export default UsersManager;