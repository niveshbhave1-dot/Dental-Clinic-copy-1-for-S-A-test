"use client";

import React from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { contentService } from '@/services/contentService';
import { Users, Stethoscope, TrendingUp, MessageSquare, Sparkles, Camera, Monitor, Plus, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const leads = contentService.getLeads();
  const services = contentService.getServices();
  const cases = contentService.getCases();
  const gallery = contentService.getGallery();
  const tech = contentService.getTech();
  const newLeads = leads.filter(l => l.status === 'new').length;

  const stats = [
    { label: 'New Leads', value: newLeads, icon: MessageSquare, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Case Studies', value: cases.length, icon: Sparkles, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Gallery Photos', value: gallery.length, icon: Camera, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Tech Items', value: tech.length, icon: Monitor, color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  const quickActions = [
    { label: 'Add Case Study', icon: Sparkles, path: '/admin/cases', color: 'bg-blue-500' },
    { label: 'Add Service', icon: Stethoscope, path: '/admin/services', color: 'bg-slate-900' },
    { label: 'Upload Photo', icon: Camera, path: '/admin/gallery', color: 'bg-emerald-500' },
    { label: 'Edit Sections', icon: Monitor, path: '/admin/sections', color: 'bg-amber-500' },
  ];

  return (
    <AdminLayout>
      <div className="space-y-10">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Studio Overview</h1>
            <p className="text-slate-500">Welcome back. Your studio's digital presence at a glance.</p>
          </div>
          <a href="/" target="_blank" className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors">
            View Live Site <ExternalLink size={14} />
          </a>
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

        <div className="space-y-6">
          <h3 className="text-xl font-bold text-slate-900">Quick Actions</h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action, i) => (
              <Link key={i} to={action.path} className="group bg-white p-6 rounded-[24px] border border-slate-100 shadow-sm hover:shadow-md transition-all flex flex-col items-center text-center gap-4">
                <div className={`w-10 h-10 ${action.color} text-white rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <action.icon size={20} />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-slate-600 group-hover:text-slate-900">{action.label}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold">Recent Leads</h3>
              <Link to="/admin/leads" className="text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-slate-900">View All</Link>
            </div>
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

          <div className="bg-slate-900 p-8 rounded-[32px] text-white relative overflow-hidden flex flex-col justify-center">
            <div className="relative z-10">
              <h3 className="text-xl font-bold mb-4">CMS Tip</h3>
              <p className="text-slate-400 leading-relaxed">
                Keep your portfolio fresh! Adding a new case study every month improves your search ranking and builds trust with new patients.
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