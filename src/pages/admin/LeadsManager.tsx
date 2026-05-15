"use client";

import React, { useState, useEffect, useMemo } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { contentService, Lead } from '@/services/contentService';
import { showSuccess } from '@/utils/toast';
import { Phone, Mail, Calendar, CheckCircle2, Clock, Wand2, MessageSquare, Search, Filter, Trash2, CheckSquare, Square, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const LeadsManager = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [selectedLeads, setSelectedLeads] = useState<string[]>([]);

  useEffect(() => {
    setLeads(contentService.getLeads());
  }, []);

  const filteredLeads = useMemo(() => {
    return leads.filter(lead => {
      const matchesSearch = 
        lead.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.phone.toLowerCase().includes(searchTerm.toLowerCase()) ||
        lead.service.toLowerCase().includes(searchTerm.toLowerCase());
      
      const matchesStatus = statusFilter === 'all' || lead.status === statusFilter;
      const matchesType = typeFilter === 'all' || (lead.type || 'appointment') === typeFilter;

      return matchesSearch && matchesStatus && matchesType;
    });
  }, [leads, searchTerm, statusFilter, typeFilter]);

  const handleStatusChange = (id: string, status: Lead['status']) => {
    contentService.updateLeadStatus(id, status);
    setLeads(contentService.getLeads());
    showSuccess(`Lead marked as ${status}.`);
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this lead?")) {
      contentService.deleteLead(id);
      setLeads(contentService.getLeads());
      setSelectedLeads(prev => prev.filter(item => item !== id));
      showSuccess("Lead deleted.");
    }
  };

  const handleBulkDelete = () => {
    if (confirm(`Delete ${selectedLeads.length} selected leads?`)) {
      contentService.deleteLeads(selectedLeads);
      setLeads(contentService.getLeads());
      setSelectedLeads([]);
      showSuccess("Selected leads deleted.");
    }
  };

  const toggleSelect = (id: string) => {
    setSelectedLeads(prev => 
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedLeads.length === filteredLeads.length) {
      setSelectedLeads([]);
    } else {
      setSelectedLeads(filteredLeads.map(l => l.id));
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Leads Inbox</h1>
            <p className="text-slate-500">Manage patient inquiries, newsletter signups, and discovery results.</p>
          </div>
          <div className="flex items-center gap-3">
            {selectedLeads.length > 0 && (
              <Button 
                variant="destructive" 
                onClick={handleBulkDelete}
                className="rounded-xl h-12 px-6 animate-in fade-in slide-in-from-right-4"
              >
                <Trash2 size={18} className="mr-2" />
                Delete ({selectedLeads.length})
              </Button>
            )}
            <div className="bg-white px-4 py-2 rounded-xl border border-slate-100 text-xs font-bold text-slate-400 uppercase tracking-widest">
              {filteredLeads.length} Leads Found
            </div>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm space-y-6">
          <div className="grid md:grid-cols-3 gap-4">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <Input 
                placeholder="Search by name, phone, or service..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-12 h-12 rounded-xl border-slate-100 focus:ring-slate-900"
              />
            </div>
            <div className="relative">
              <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <select 
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="w-full h-12 pl-12 pr-4 rounded-xl border border-slate-100 bg-white text-sm font-medium text-slate-600 outline-none focus:ring-2 focus:ring-slate-900 appearance-none"
              >
                <option value="all">All Statuses</option>
                <option value="new">New</option>
                <option value="contacted">Contacted</option>
                <option value="completed">Completed</option>
              </select>
            </div>
            <div className="relative">
              <Filter className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <select 
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="w-full h-12 pl-12 pr-4 rounded-xl border border-slate-100 bg-white text-sm font-medium text-slate-600 outline-none focus:ring-2 focus:ring-slate-900 appearance-none"
              >
                <option value="all">All Types</option>
                <option value="appointment">Appointments</option>
                <option value="discovery">Discovery</option>
                <option value="newsletter">Newsletter</option>
              </select>
            </div>
          </div>

          {filteredLeads.length > 0 && (
            <div className="flex items-center gap-2 pt-2">
              <button 
                onClick={toggleSelectAll}
                className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest hover:text-slate-900 transition-colors"
              >
                {selectedLeads.length === filteredLeads.length ? <CheckSquare size={16} className="text-slate-900" /> : <Square size={16} />}
                {selectedLeads.length === filteredLeads.length ? 'Deselect All' : 'Select All Visible'}
              </button>
            </div>
          )}
        </div>

        <div className="space-y-4">
          {filteredLeads.map((lead) => (
            <div 
              key={lead.id} 
              className={cn(
                "bg-white p-8 rounded-[32px] border transition-all relative group",
                selectedLeads.includes(lead.id) ? "border-slate-900 shadow-md" : "border-slate-100 shadow-sm hover:shadow-md"
              )}
            >
              <button 
                onClick={() => toggleSelect(lead.id)}
                className="absolute top-8 left-4 -translate-x-full opacity-0 group-hover:opacity-100 group-hover:translate-x-0 transition-all p-2 text-slate-300 hover:text-slate-900"
              >
                {selectedLeads.includes(lead.id) ? <CheckSquare size={20} className="text-slate-900" /> : <Square size={20} />}
              </button>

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
                  <button 
                    onClick={() => handleDelete(lead.id)}
                    className="flex-1 lg:w-40 h-12 rounded-xl border border-rose-100 text-rose-500 text-xs font-bold uppercase tracking-widest hover:bg-rose-50 transition-all flex items-center justify-center gap-2"
                  >
                    <Trash2 size={14} />
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}

          {filteredLeads.length === 0 && (
            <div className="text-center py-24 bg-white rounded-[40px] border border-dashed border-slate-200">
              <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-4">
                <Search className="text-slate-300" size={24} />
              </div>
              <h3 className="text-lg font-bold text-slate-900">No leads found</h3>
              <p className="text-slate-500">Try adjusting your search or filters.</p>
              {(searchTerm || statusFilter !== 'all' || typeFilter !== 'all') && (
                <Button 
                  variant="ghost" 
                  onClick={() => { setSearchTerm(''); setStatusFilter('all'); setTypeFilter('all'); }}
                  className="mt-4 text-slate-900 font-bold"
                >
                  Clear All Filters
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
};

export default LeadsManager;