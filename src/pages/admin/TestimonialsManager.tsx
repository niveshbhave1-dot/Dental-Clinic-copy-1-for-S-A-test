"use client";

import React, { useState, useEffect } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { contentService, Testimonial } from '@/services/contentService';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { showSuccess } from '@/utils/toast';
import { Plus, Trash2, Edit2, X, Star } from 'lucide-react';

const TestimonialsManager = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [current, setCurrent] = useState<Partial<Testimonial>>({
    id: '', name: '', role: '', text: '', rating: 5, image: ''
  });

  useEffect(() => {
    setTestimonials(contentService.getTestimonials());
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const toSave = {
      ...current,
      id: current.id || Math.random().toString(36).substr(2, 9)
    } as Testimonial;
    
    contentService.saveTestimonial(toSave);
    setTestimonials(contentService.getTestimonials());
    setIsEditing(false);
    showSuccess("Testimonial saved.");
  };

  const handleDelete = (id: string) => {
    if (confirm("Delete this testimonial?")) {
      contentService.deleteTestimonial(id);
      setTestimonials(contentService.getTestimonials());
      showSuccess("Testimonial removed.");
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-10">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Voices of Transformation</h1>
            <p className="text-slate-500">Manage patient testimonials and reviews.</p>
          </div>
          <Button onClick={() => { setCurrent({ id: '', name: '', role: '', text: '', rating: 5, image: '' }); setIsEditing(true); }} className="bg-slate-900 rounded-xl h-12 px-6">
            <Plus size={18} className="mr-2" /> Add Review
          </Button>
        </div>

        {isEditing && (
          <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-xl animate-in fade-in slide-in-from-top-4">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-bold">{current.id ? 'Edit Review' : 'New Review'}</h3>
              <button onClick={() => setIsEditing(false)} className="text-slate-400 hover:text-slate-900"><X size={24} /></button>
            </div>
            <form onSubmit={handleSave} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Patient Name</label>
                  <Input value={current.name} onChange={(e) => setCurrent({...current, name: e.target.value})} placeholder="e.g. John Doe" required />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Role/Title</label>
                  <Input value={current.role} onChange={(e) => setCurrent({...current, role: e.target.value})} placeholder="e.g. Patient" required />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Photo URL</label>
                  <Input value={current.image} onChange={(e) => setCurrent({...current, image: e.target.value})} placeholder="https://..." required />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Rating (1-5)</label>
                  <Input type="number" min="1" max="5" value={current.rating} onChange={(e) => setCurrent({...current, rating: parseInt(e.target.value)})} required />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Review Text</label>
                <Textarea value={current.text} onChange={(e) => setCurrent({...current, text: e.target.value})} placeholder="What did the patient say?" required />
              </div>
              <div className="flex gap-4">
                <Button type="submit" className="bg-slate-900 rounded-xl h-12 px-8">Save Review</Button>
                <Button type="button" variant="ghost" onClick={() => setIsEditing(false)} className="rounded-xl h-12">Cancel</Button>
              </div>
            </form>
          </div>
        )}

        <div className="grid sm:grid-cols-2 gap-8">
          {testimonials.map((item) => (
            <div key={item.id} className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm group">
              <div className="flex items-center gap-4 mb-6">
                <img src={item.image} alt={item.name} className="w-12 h-12 rounded-2xl object-cover" />
                <div>
                  <p className="font-bold text-slate-900">{item.name}</p>
                  <p className="text-xs text-slate-400">{item.role}</p>
                </div>
              </div>
              <p className="text-slate-600 italic mb-6 line-clamp-3">"{item.text}"</p>
              <div className="flex gap-2">
                <button onClick={() => { setCurrent(item); setIsEditing(true); }} className="flex-1 h-10 rounded-xl border border-slate-100 text-slate-600 text-xs font-bold uppercase tracking-widest hover:bg-slate-50 transition-all flex items-center justify-center gap-2">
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

export default TestimonialsManager;