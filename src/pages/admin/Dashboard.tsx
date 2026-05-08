"use client";

import React from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { contentService } from '@/services/contentService';
import { Users, Stethoscope, TrendingUp, MessageSquare, Sparkles, Camera, Settings, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const leads = contentService.getLeads();
  const services = contentService.getServices();
  const cases = contentService.getCases();
  const newLeads = leads.filter(l => l.status === 'new').length;

  const stats = [
    { label: 'Total Leads', value: leads.length, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'New Inquiries', value: newLeads, icon: MessageSquare, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Active Services', value: services.length, icon: Stethoscope, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Case Studies', value: cases.length, icon: Sparkles, color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  const quickLinks = [
    { name: 'Manage Services', path: '/admin/services', icon: Stethoscope },
    { name: 'Case Studies', path: '/admin/cases', icon: Sparkles },
    { name: 'Studio Gallery', path: '/admin/gallery', icon: Camera },
    { name: 'Clinic Settings', path: '/admin/settings', icon: Settings },
  ];

  return (
    <AdminLayout>
      <div className="space-y-10">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Studio Overview</h1>
            <p className="text-slate-500">Welcome back. Here's your clinic's performance at a glance.</p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-600 rounded-xl text-xs font-bold uppercase tracking-widest">
            <Shield size={14} />
            System Secure
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm">
              <div className={`w-12 h-12 ${stat.bg} ${stat.color} rounded-2xl flex items-center justify-center mb-6`}>
                <stat.icon size={24} />
              </div>
              <p className="text-slate-500 text-xs font-bold uppercase tracking-widest mb-1">{stat.label}</p>
              <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-bold">Recent Leads</h3>
              <Link to="/admin/leads" className="text-xs font-bold text-slate-400 hover:text-slate-900 uppercase tracking-widest">View All</Link>
            </div>
            <div className="space-y-4">
              {leads.slice(0, 5).map((lead) => (
                <div key={lead.id} className="flex items-center justify-between p-5 rounded-2xl bg-slate-50 hover:bg-slate-100 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-slate-400 font-bold">
                      {lead.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">{lead.name}</p>
                      <p className="text-xs text-slate-500">{lead.service}</p>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                    lead.status === 'new' ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600'
                  }`}>
                    {lead.status}
                  </span>
                </div>
              ))}
              {leads.length === 0 && <p className="text-slate-400 text-center py-12">No leads yet.</p>}
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-slate-900 p-8 rounded-[32px] text-white relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-xl font-bold mb-4">Quick Actions</h3>
                <div className="grid gap-3">
                  {quickLinks.map((link) => (
                    <Link 
                      key={link.path} 
                      to={link.path}
                      className="flex items-center gap-3 p-4 rounded-2xl bg-white/5 hover:bg-white/10 transition-all text-sm font-medium"
                    >
                      <link.icon size={18} className="text-slate-400" />
                      {link.name}
                    </Link>
                  ))}
                </div>
              </div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/5 rounded-full blur-3xl" />
            </div>

            <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm">
              <h3 className="text-lg font-bold mb-4">System Status</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-slate-500">Storage Usage</span>
                  <span className="font-bold">12%</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="w-[12%] h-full bg-slate-900" />
                </div>
                <p className="text-[10px] text-slate-400 leading-relaxed">
                  Your site is currently optimized and running on the latest version of the Dental CMS.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Dashboard;