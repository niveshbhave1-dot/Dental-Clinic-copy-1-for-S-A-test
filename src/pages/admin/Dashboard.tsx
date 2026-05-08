"use client";

import React from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { contentService } from '@/services/contentService';
import { Users, Stethoscope, TrendingUp, MessageSquare } from 'lucide-react';

const Dashboard = () => {
  const leads = contentService.getLeads();
  const services = contentService.getServices();
  const newLeads = leads.filter(l => l.status === 'new').length;

  const stats = [
    { label: 'Total Leads', value: leads.length, icon: Users, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'New Inquiries', value: newLeads, icon: MessageSquare, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Active Services', value: services.length, icon: Stethoscope, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Conversion Rate', value: '12%', icon: TrendingUp, color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  return (
    <AdminLayout>
      <div className="space-y-10">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Studio Overview</h1>
          <p className="text-slate-500">Welcome back. Here's what's happening today.</p>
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

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm">
            <h3 className="text-xl font-bold mb-6">Recent Leads</h3>
            <div className="space-y-4">
              {leads.slice(0, 5).map((lead) => (
                <div key={lead.id} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50">
                  <div>
                    <p className="font-bold text-slate-900">{lead.name}</p>
                    <p className="text-xs text-slate-500">{lead.service}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                    lead.status === 'new' ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600'
                  }`}>
                    {lead.status}
                  </span>
                </div>
              ))}
              {leads.length === 0 && <p className="text-slate-400 text-center py-8">No leads yet.</p>}
            </div>
          </div>

          <div className="bg-slate-900 p-8 rounded-[32px] text-white relative overflow-hidden">
            <div className="relative z-10">
              <h3 className="text-xl font-bold mb-4">Quick Tip</h3>
              <p className="text-slate-400 leading-relaxed">
                Responding to new leads within 2 hours increases conversion rates by up to 60%. Check your inbox regularly!
              </p>
            </div>
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/5 rounded-full blur-3xl" />
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default Dashboard;