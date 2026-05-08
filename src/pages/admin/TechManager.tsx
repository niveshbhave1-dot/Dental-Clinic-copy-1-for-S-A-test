"use client";

import React, { useState, useEffect } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { contentService, TechItem } from '@/services/contentService';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { showSuccess, showError } from '@/utils/toast';
import { Plus, Trash2, Edit2, X, Monitor } from 'lucide-react';

const TechManager = () => {
  const [techs, setTechs] = useState<TechItem[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentTech, setCurrentTech] = useState<Partial<TechItem>>({
    id: '', title: '', desc: '', icon: 'Monitor', image: '', color: 'bg-blue-500/10 text-blue-600'
  });

  useEffect(() => {
    setTechs(contentService.getTech());
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentTech.title || !currentTech.desc) {
      showError("Please fill in all required fields.");
      return;
    }

    const techToSave = {
      ...currentTech,
      id: currentTech.id || Math.random().toString(36).substr(2, 9)
    } as TechItem;
    
    contentService.saveTech(techToSave);
    setTechs(contentService.getTech());
    setIsEditing(false);
    showSuccess("Technology item saved.");
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to remove this technology?")) {
      contentService.deleteTech(id);
      setTechs(contentService.getTech());
      showSuccess("Item removed.");
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-10">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Technology Manager</h1>
            <p className="text-slate-500">Manage the clinical tools and equipment shown on the site.</p>
          </div>
          <Button 
            onClick={() => {
              setCurrentTech({ id: '', title: '', desc: '', icon: 'Monitor', image: '', color: 'bg-blue-500/10 text-blue-600' });
              setIsEditing(true);
            }}
            className="bg-slate-900 rounded-xl h-12 px-6"
          >
            <Plus size={18} className="mr-2" />
            Add Technology
          </Button>
        </div>

        {isEditing && (
          <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-xl animate-in fade-in slide-in-from-top-4">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-bold">{currentTech.id ? 'Edit Technology' : 'New Technology'}</h3>
              <button onClick={() => setIsEditing(false)} className="text-slate-400 hover:text-slate-900">
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleSave} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Title</label>
                  <Input 
                    value={currentTech.title}
                    onChange={(e) => setCurrentTech({...currentTech, title: e.target.value})}
                    placeholder="e.g. 3D Intraoral Scanner"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Icon Name (Lucide)</label>
                  <Input 
                    value={currentTech.icon}
                    onChange={(e) => setCurrentTech({...currentTech, icon: e.target.value})}
                    placeholder="Monitor, ShieldCheck, Zap, Sparkles"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Description</label>
                <Textarea 
                  value={currentTech.desc}
                  onChange={(e) => setCurrentTech({...currentTech, desc: e.target.value})}
                  placeholder="Explain how this tech benefits the patient..."
                  required
                />
              </div>
              <div className="flex gap-4">
                <Button type="submit" className="bg-slate-900 rounded-xl h-12 px-8">Save Changes</Button>
                <Button type="button" variant="ghost" onClick={() => setIsEditing(false)} className="rounded-xl h-12">Cancel</Button>
              </div>
            </form>
          </div>
        )}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {techs.map((item) => (
            <div key={item.id} className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm group">
              <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center mb-6 text-slate-400">
                <Monitor size={24} />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">{item.title}</h3>
              <p className="text-sm text-slate-500 line-clamp-3 mb-6">{item.desc}</p>
              <div className="flex gap-2">
                <button 
                  onClick={() => {
                    setCurrentTech(item);
                    setIsEditing(true);
                  }}
                  className="flex-1 h-10 rounded-xl border border-slate-100 text-slate-600 text-xs font-bold uppercase tracking-widest hover:bg-slate-50 transition-all flex items-center justify-center gap-2"
                >
                  <Edit2 size={14} />
                  Edit
                </button>
                <button 
                  onClick={() => handleDelete(item.id)}
                  className="w-10 h-10 rounded-xl border border-slate-100 text-rose-500 hover:bg-rose-50 transition-all flex items-center justify-center"
                >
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

export default TechManager;