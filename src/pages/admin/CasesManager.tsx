"use client";

import React, { useState, useEffect } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { contentService, CaseStudy } from '@/services/contentService';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { showSuccess } from '@/utils/toast';
import { Plus, Trash2, Edit2, X } from 'lucide-react';

const CasesManager = () => {
  const [cases, setCases] = useState<CaseStudy[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentCase, setCurrentCase] = useState<Partial<CaseStudy>>({
    id: '', title: '', category: 'Cosmetic', shortDesc: '', longDesc: '', before: '', after: '', duration: '2 Weeks', complexity: 'Moderate'
  });

  useEffect(() => {
    setCases(contentService.getCases());
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const caseToSave = {
      ...currentCase,
      id: currentCase.id || Math.random().toString(36).substr(2, 9),
      longDesc: currentCase.longDesc || currentCase.shortDesc || '',
      duration: currentCase.duration || '2 Weeks',
      complexity: currentCase.complexity || 'Moderate'
    } as CaseStudy;
    
    contentService.saveCase(caseToSave);
    setCases(contentService.getCases());
    setIsEditing(false);
    showSuccess("Case study saved.");
  };

  const handleDelete = (id: string) => {
    if (confirm("Delete this case study?")) {
      contentService.deleteCase(id);
      setCases(contentService.getCases());
      showSuccess("Case study removed.");
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-10">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Case Studies</h1>
            <p className="text-slate-500">Manage before/after transformations.</p>
          </div>
          <Button onClick={() => { setCurrentCase({ id: '', title: '', category: 'Cosmetic', shortDesc: '', longDesc: '', before: '', after: '', duration: '2 Weeks', complexity: 'Moderate' }); setIsEditing(true); }} className="bg-slate-900 rounded-xl h-12 px-6">
            <Plus size={18} className="mr-2" /> Add Case
          </Button>
        </div>

        {isEditing && (
          <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-xl animate-in fade-in slide-in-from-top-4">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-bold">{currentCase.id ? 'Edit Case' : 'New Case Study'}</h3>
              <button onClick={() => setIsEditing(false)} className="text-slate-400 hover:text-slate-900"><X size={24} /></button>
            </div>
            <form onSubmit={handleSave} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Title</label>
                  <Input value={currentCase.title} onChange={(e) => setCurrentCase({...currentCase, title: e.target.value})} placeholder="e.g. Full Smile Makeover" required />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Category</label>
                  <Input value={currentCase.category} onChange={(e) => setCurrentCase({...currentCase, category: e.target.value})} placeholder="e.g. Cosmetic" required />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Before Image URL</label>
                  <Input value={currentCase.before} onChange={(e) => setCurrentCase({...currentCase, before: e.target.value})} placeholder="https://..." required />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">After Image URL</label>
                  <Input value={currentCase.after} onChange={(e) => setCurrentCase({...currentCase, after: e.target.value})} placeholder="https://..." required />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Description</label>
                <Textarea value={currentCase.shortDesc} onChange={(e) => setCurrentCase({...currentCase, shortDesc: e.target.value})} placeholder="Describe the transformation..." required />
              </div>
              <div className="flex gap-4">
                <Button type="submit" className="bg-slate-900 rounded-xl h-12 px-8">Save Case</Button>
                <Button type="button" variant="ghost" onClick={() => setIsEditing(false)} className="rounded-xl h-12">Cancel</Button>
              </div>
            </form>
          </div>
        )}

        <div className="grid sm:grid-cols-2 gap-8">
          {cases.map((item) => (
            <div key={item.id} className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm group">
              <div className="grid grid-cols-2 gap-2 rounded-2xl overflow-hidden mb-6 aspect-video">
                <img src={item.before} alt="Before" className="w-full h-full object-cover" />
                <img src={item.after} alt="After" className="w-full h-full object-cover" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
              <p className="text-sm text-slate-500 line-clamp-2 mb-6">{item.shortDesc}</p>
              <div className="flex gap-2">
                <button onClick={() => { setCurrentCase(item); setIsEditing(true); }} className="flex-1 h-10 rounded-xl border border-slate-100 text-slate-600 text-xs font-bold uppercase tracking-widest hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
                  <Edit2 size={14} /> Edit
                </button>
                <button onClick={() => handleDelete(item.id)} className="w-10 h-10 rounded-xl border border-slate-100 text-rose-500 hover:bg-rose-50 transition-all flex items-center justify-center">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
};

export default CasesManager;