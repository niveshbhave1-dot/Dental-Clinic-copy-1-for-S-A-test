"use client";

import React, { useState, useEffect } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { contentService, Lead } from '@/services/contentService';
import { showSuccess } from '@/utils/toast';
import { Phone, Mail, Calendar, CheckCircle2, Clock, Wand2, MessageSquare } from 'lucide-react';

const LeadsManager = () => {
  const [leads, setLeads] = useState<Lead[]>([]);

  useEffect(() => {
    setLeads(contentService.getLeads());
  }, []);

  const handleStatusChange = (id: string, status: Lead['status']) => {
    contentService.updateLeadStatus(id, status);
    setLeads(contentService.getLeads());
    showSuccess(`Lead marked as ${status}.`);
  };

  return (
    <AdminLayout>
      <div className="space-y-10">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Leads Inbox</h1>
            <p className="text-slate-500">Manage patient inquiries, newsletter signups, and discovery results.</p>
          </div>
          <div className="bg-white px-4 py-2 rounded-xl border border-slate-100 text-xs font-bold text-slate-400 uppercase tracking-widest">
            {leads.length} Total Leads
          </div>
        </div>

        <div className="space-y-4">
          {leads.map((lead) => (
            <div key={lead.id} className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm hover:shadow-md transition-all">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                <div className="space-y-4 flex-1">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      {lead.type === 'discovery' ? <Wand2 size={18} className="text-amber-500" /> : 
                       lead.type === 'newsletter' ? <Mail size={18} className="text-blue-500" /> : 
                       <MessageSquare size={18} className="text-slate-400" />}
                      <h3 className="text-xl font-bold text-slate-900">{lead.name}</h3>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
                      lead.status === 'new' ? 'bg-amber-100 text-amber-600' : 
                      lead.status === 'contacted' ? 'bg-blue-100 text-blue-600' : 
                      'bg-emerald-100 text-emerald-600'
                    }`}>
                      {lead.status}
                    </span>
                  </div>
                  
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="flex items-center gap-3 text-slate-500 text-sm">
                      <Phone size={16} />
                      {lead.phone}
                    </div>
                    <div className="flex items-center gap-3 text-slate-500 text-sm">
                      <Calendar size={16} />
                      {new Date(lead.createdAt).toLocaleDateString()}
                    </div>
                  </div>

                  <div className="p-4 bg-slate-50 rounded-2xl">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Source / Service</p>
                    <p className="text-slate-900 font-medium">{lead.service}</p>
                    
                    {lead.message && (
                      <>
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-3 mb-1">Message</p>
                        <p className="text-slate-600 text-sm italic">"{lead.message}"</p>
                      </>
                    )}

                    {lead.answers && lead.answers.length > 0 && (
                      <div className="mt-4 space-y-3 border-t border-slate-200 pt-4">
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Questionnaire Results</p>
                        {lead.answers.map((ans, i) => (
                          <div key={i} className="space-y-1">
                            <p className="text-xs text-slate-500 font-medium">Q: {ans.question}</p>
                            <p className="text-sm text-slate-900 font-bold">A: {ans.answer}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex lg:flex-col gap-3">
                  <button 
                    onClick={() => handleStatusChange(lead.id, 'contacted')}
                    className="flex-1 lg:w-40 h-12 rounded-xl border border-slate-200 text-slate-600 text-xs font-bold uppercase tracking-widest hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
                  >
                    <Clock size={14} />
                    Contacted
                  </button>
                  <button 
                    onClick={() => handleStatusChange(lead.id, 'completed')}
                    className="flex-1 lg:w-40 h-12 rounded-xl bg-slate-900 text-white text-xs font-bold uppercase tracking-widest hover:bg-slate-800 transition-all flex items-center justify-center gap-2"
                  >
                    <CheckCircle2 size={14} />
                    Complete
                  </button>
                </div>
              </div>
            </div>
          ))}

          {leads.length === 0 && (
            <div className="text-center py-24 bg-white rounded-[40px] border border-dashed border-slate-200">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="text-slate-300" size={24} />
              </div>
              <h3 className="text-lg font-bold text-slate-900">Inbox is empty</h3>
              <p className="text-slate-500">New inquiries will appear here.</p>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
};

export default LeadsManager;