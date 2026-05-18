"use client";

import React, { useState, useEffect } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { contentService, Doctor } from '@/services/contentService';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { showSuccess } from '@/utils/toast';
import { Plus, Trash2, Edit2, X, UserRound } from 'lucide-react';

const DoctorsManager = () => {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [current, setCurrent] = useState<Partial<Doctor>>({
    id: '', name: '', role: '', qualifications: '', experience: '', bio: '', image: ''
  });

  useEffect(() => {
    setDoctors(contentService.getDoctors());
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const toSave = {
      ...current,
      id: current.id || Math.random().toString(36).substr(2, 9)
    } as Doctor;
    
    contentService.saveDoctor(toSave);
    setDoctors(contentService.getDoctors());
    setIsEditing(false);
    showSuccess("Doctor profile saved.");
  };

  const handleDelete = (id: string) => {
    if (confirm("Remove this doctor from the team?")) {
      contentService.deleteDoctor(id);
      setDoctors(contentService.getDoctors());
      showSuccess("Doctor removed.");
    }
  };

  return (
    <AdminLayout>
      <div className="space-y-10">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Medical Team</h1>
            <p className="text-slate-500">Manage the specialists and doctors shown on the site.</p>
          </div>
          <Button 
            onClick={() => {
              setCurrent({ id: '', name: '', role: '', qualifications: '', experience: '', bio: '', image: '' });
              setIsEditing(true);
            }}
            className="bg-slate-900 rounded-xl h-12 px-6"
          >
            <Plus size={18} className="mr-2" />
            Add Doctor
          </Button>
        </div>

        {isEditing && (
          <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-xl animate-in fade-in slide-in-from-top-4">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-xl font-bold">{current.id ? 'Edit Doctor' : 'New Doctor Profile'}</h3>
              <button onClick={() => setIsEditing(false)} className="text-slate-400 hover:text-slate-900">
                <X size={24} />
              </button>
            </div>
            <form onSubmit={handleSave} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Full Name</label>
                  <Input value={current.name} onChange={(e) => setCurrent({...current, name: e.target.value})} placeholder="e.g. Dr. Sarah Mitchell" required />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Role / Specialty</label>
                  <Input value={current.role} onChange={(e) => setCurrent({...current, role: e.target.value})} placeholder="e.g. Lead Cosmetic Dentist" required />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Qualifications</label>
                  <Input value={current.qualifications} onChange={(e) => setCurrent({...current, qualifications: e.target.value})} placeholder="e.g. DDS, Master of Aesthetic Dentistry" required />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Experience</label>
                  <Input value={current.experience} onChange={(e) => setCurrent({...current, experience: e.target.value})} placeholder="e.g. 12+ Years Experience" required />
                </div>
                <div className="space-y-2 col-span-full">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Photo URL</label>
                  <Input value={current.image} onChange={(e) => setCurrent({...current, image: e.target.value})} placeholder="https://..." required />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Short Bio</label>
                <Textarea value={current.bio} onChange={(e) => setCurrent({...current, bio: e.target.value})} placeholder="Briefly describe their expertise..." required />
              </div>
              <div className="flex gap-4">
                <Button type="submit" className="bg-slate-900 rounded-xl h-12 px-8">Save Profile</Button>
                <Button type="button" variant="ghost" onClick={() => setIsEditing(false)} className="rounded-xl h-12">Cancel</Button>
              </div>
            </form>
          </div>
        )}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {doctors.map((item) => (
            <div key={item.id} className="bg-white p-6 rounded-[32px] border border-slate-100 shadow-sm group">
              <div className="aspect-[4/5] rounded-2xl overflow-hidden mb-6">
                <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-1">{item.name}</h3>
              <p className="text-xs text-blue-600 font-bold uppercase tracking-widest mb-4">{item.role}</p>
              <p className="text-sm text-slate-500 line-clamp-2 mb-6">{item.bio}</p>
              <div className="flex gap-2">
                <button 
                  onClick={() => {
                    setCurrent(item);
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
          {doctors.length === 0 && (
            <div className="col-span-full text-center py-24 bg-white rounded-[40px] border border-dashed border-slate-200">
              <UserRound className="mx-auto text-slate-200 mb-4" size={48} />
              <h3 className="text-lg font-bold text-slate-900">No doctors added</h3>
              <p className="text-slate-500">Start building your medical team profile.</p>
            </div>
          )}
        </div>
      </div>
    </AdminLayout>
  );
};

export default DoctorsManager;