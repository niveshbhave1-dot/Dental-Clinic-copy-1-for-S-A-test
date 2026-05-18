"use client";

import React, { useState, useMemo } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { contentService } from '@/services/contentService';
import { Users, Stethoscope, TrendingUp, MessageSquare, Sparkles, Camera, Monitor, Calendar } from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { cn } from '@/lib/utils';

type TimeRange = 'day' | 'week' | 'month' | '6m' | 'year';

const Dashboard = () => {
  const leads = contentService.getLeads();
  const cases = contentService.getCases();
  const gallery = contentService.getGallery();
  const tech = contentService.getTech();
  const newLeads = leads.filter(l => l.status === 'new').length;

  const [timeRange, setTimeRange] = useState<TimeRange>('week');

  // Prepare dynamic chart data based on selected time range
  const chartData = useMemo(() => {
    const now = new Date();
    const data = [];
    
    if (timeRange === 'day') {
      // Last 24 hours, grouped by hour
      for (let i = 23; i >= 0; i--) {
        const d = new Date(now.getTime() - i * 60 * 60 * 1000);
        const label = d.toLocaleTimeString([], { hour: 'numeric' });
        const count = leads.filter(l => {
          const leadDate = new Date(l.createdAt);
          return leadDate.getHours() === d.getHours() && 
                 leadDate.getDate() === d.getDate() &&
                 leadDate.getMonth() === d.getMonth();
        }).length;
        data.push({ name: label, leads: count });
      }
    } else if (timeRange === 'week' || timeRange === 'month') {
      // Last 7 or 30 days, grouped by day
      const days = timeRange === 'week' ? 7 : 30;
      for (let i = days - 1; i >= 0; i--) {
        const d = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
        const label = d.toLocaleDateString([], { month: 'short', day: 'numeric' });
        const count = leads.filter(l => new Date(l.createdAt).toDateString() === d.toDateString()).length;
        data.push({ name: label, leads: count });
      }
    } else {
      // Last 6 or 12 months, grouped by month
      const months = timeRange === '6m' ? 6 : 12;
      for (let i = months - 1; i >= 0; i--) {
        const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
        const label = d.toLocaleDateString([], { month: 'short' });
        const count = leads.filter(l => {
          const leadDate = new Date(l.createdAt);
          return leadDate.getMonth() === d.getMonth() && leadDate.getFullYear() === d.getFullYear();
        }).length;
        data.push({ name: label, leads: count });
      }
    }
    return data;
  }, [leads, timeRange]);

  const stats = [
    { label: 'New Leads', value: newLeads, icon: MessageSquare, color: 'text-amber-600', bg: 'bg-amber-50' },
    { label: 'Case Studies', value: cases.length, icon: Sparkles, color: 'text-blue-600', bg: 'bg-blue-50' },
    { label: 'Gallery Photos', value: gallery.length, icon: Camera, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { label: 'Tech Items', value: tech.length, icon: Monitor, color: 'text-purple-600', bg: 'bg-purple-50' },
  ];

  const timeRangeOptions: { label: string; value: TimeRange }[] = [
    { label: 'Day', value: 'day' },
    { label: 'Week', value: 'week' },
    { label: 'Month', value: 'month' },
    { label: '6 Months', value: '6m' },
    { label: 'Year', value: 'year' },
  ];

  return (
    <AdminLayout>
      <div className="space-y-10">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Studio Overview</h1>
            <p className="text-slate-500">Welcome back. Your studio's digital presence at a glance.</p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-600 rounded-xl text-xs font-bold uppercase tracking-widest">
            <TrendingUp size={14} />
            Live Updates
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

        <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between mb-8 gap-6">
            <div>
              <h3 className="text-xl font-bold text-slate-900">Lead Trends</h3>
              <p className="text-sm text-slate-500">Inquiries received over the selected period.</p>
            </div>
            
            <div className="flex bg-slate-50 p-1 rounded-xl border border-slate-100 overflow-x-auto no-scrollbar">
              {timeRangeOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => setTimeRange(option.value)}
                  className={cn(
                    "px-4 py-2 rounded-lg text-[10px] font-bold uppercase tracking-widest transition-all whitespace-nowrap",
                    timeRange === option.value 
                      ? "bg-white text-slate-900 shadow-sm" 
                      : "text-slate-400 hover:text-slate-600"
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorLeads" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#0f172a" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#0f172a" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 600 }}
                  dy={10}
                  interval={timeRange === 'month' ? 4 : 0}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#94a3b8', fontSize: 10, fontWeight: 600 }}
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    borderRadius: '16px', 
                    border: '1px solid #f1f5f9',
                    boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
                    fontSize: '12px',
                    fontWeight: 'bold'
                  }}
                  cursor={{ stroke: '#0f172a', strokeWidth: 1, strokeDasharray: '4 4' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="leads" 
                  stroke="#0f172a" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorLeads)" 
                  animationDuration={1000}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold">Recent Leads</h3>
              <Calendar size={18} className="text-slate-300" />
            </div>
            <div className="space-y-4">
              {leads.slice(0, 5).map((lead) => (
                <div key={lead.id} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 hover:bg-slate-100 transition-colors">
                  <div>
                    <p className="font-bold text-slate-900">{lead.name}</p>
                    <p className="text-xs text-slate-500">{lead.service}</p>
                  </div>
                  <span className={cn(
                    "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest",
                    lead.status === 'new' ? 'bg-amber-100 text-amber-600' : 'bg-emerald-100 text-emerald-600'
                  )}>
                    {lead.status}
                  </span>
                </div>
              ))}
              {leads.length === 0 && (
                <div className="text-center py-12">
                  <MessageSquare className="mx-auto text-slate-200 mb-3" size={32} />
                  <p className="text-slate-400 text-sm">No leads yet.</p>
                </div>
              )}
            </div>
          </div>

          <div className="bg-slate-900 p-8 rounded-[32px] text-white relative overflow-hidden flex flex-col justify-center">
            <div className="relative z-10">
              <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center mb-6">
                <Sparkles className="text-amber-400" size={20} />
              </div>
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