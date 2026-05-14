"use client";

import React, { useState, useEffect } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { contentService, Service } from '@/services/contentService';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { showSuccess } from '@/utils/toast';
import { Plus, Trash2, Edit2, X, Smile, Shield, Sparkles, Zap, HeartPulse, Microscope } from 'lucide-react';

const iconMap: Record<string, any> = { Smile, Shield, Sparkles, Zap, HeartPulse, Microscope };

const ServicesManager = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [currentService, setCurrentService] = useState<Partial<Service>>({
    id: '', title: '', desc: '', icon: 'Smile', image: '', size: 'sm', color: 'bg-slate-900', expectations: []
  });

  useEffect(() => {
    setServices(contentService.getServices());
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const serviceToSave = {
      ...currentService,
      id: currentService.id || Math.random().toString(36).substr(2, 9),
      expectations: currentService.expectations || []
    } as Service;
    
    contentService.saveService(serviceToSave);
    setServices(contentService.getServices());
    setIsEditing(false);
    showSuccess("Service saved successfully.");
  };

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this service?")) {
      contentService.deleteService(id);
      setServices(contentService.getServices());
      showSuccess("Service deleted.");
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-10">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Services Manager</h1>
            <p className="text-slate-500">Add or edit the treatments offered at the studio.</p>
          </div>
          <Button 
            onClick={() => {
              setCurrentService({ id: '', title: '', desc: '', icon: 'Smile', image: '', size: 'sm', color: 'bg-slate-900', expectations: [] });
              setIsEditing(true);
            }}
            className="bg-slate-900 rounded-xl h-12 px-6"
          >
            <Plus size={18} className="mr-2" />
            Add Service
          </Button>
        </div>

        {isEditing && (
          <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-xl animate-in fade-in slide-in-from-top-4">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-bold">{currentService.id ? 'Edit Service' : 'New Service'}</h3>
              <button onClick={() => setIsEditing(false)} className="text-slate-400 hover:text-slate-900">
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleSave} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Title</label>
                  <Input value={currentService.title} onChange={(e) => setCurrentService({...currentService, title: e.target.value})} placeholder="e.g. Smile Design" required />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Icon Name (Lucide)</label>
                  <Input value={currentService.icon} onChange={(e) => setCurrentService({...currentService, icon: e.target.value})} placeholder="Smile, Shield, Sparkles, Zap, etc." required />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Image URL</label>
                  <Input value={currentService.image} onChange={(e) => setCurrentService({...currentService, image: e.target.value})} placeholder="https://..." required />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Expectations (Comma separated)</label>
                  <Input 
                    value={currentService.expectations?.join(', ')} 
                    onChange={(e) => setCurrentService({...currentService, expectations: e.target.value.split(',').map(s => s.trim())})} 
                    placeholder="e.g. Pain-free, Fast results" 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Description</label>
                <Textarea value={currentService.desc} onChange={(e) => setCurrentService({...currentService, desc: e.target.value})} placeholder="Describe the treatment..." required />
              </div>
              <div className="flex gap-4">
                <Button type="submit" className="bg-slate-900 rounded-xl h-12 px-8">Save Changes</Button>
                <Button type="button" variant="ghost" onClick={() => setIsEditing(false)} className="rounded-xl h-12">Cancel</Button>
              </div>
            </form>
          </div>
        )}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const Icon = iconMap[service.icon] || Smile;
            return (
              <div key={service.id} className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm group">
                <div className="aspect-video rounded-2xl overflow-hidden mb-6 relative">
                  <img src={service.image} alt={service.title} className="w-full h-full object-cover" />
                  <div className="absolute top-4 left-4 w-10 h-10 bg-white/90 backdrop-blur-md rounded-xl flex items-center justify-center text-slate-900 shadow-lg">
                    <Icon size={20} />
                  </div>
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2">{service.title}</h3>
                <p className="text-sm text-slate-500 line-clamp-2 mb-6">{service.desc}</p>
                <div className="flex gap-2">
                  <button onClick={() => { setCurrentService(service); setIsEditing(true); }} className="flex-1 h-10 rounded-xl border border-slate-100 text-slate-600 text-xs font-bold uppercase tracking-widest hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
                    <Edit2 size={14} /> Edit
                  </button>
                  <button onClick={() => handleDelete(service.id)} className="w-10 h-10 rounded-xl border border-slate-100 text-rose-500 hover:bg-rose-50 transition-all flex items-center justify-center">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </AdminLayout>
  );
};

export default ServicesManager;