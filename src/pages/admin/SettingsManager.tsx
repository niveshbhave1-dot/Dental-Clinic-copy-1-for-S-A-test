"use client";

import React, { useState, useEffect } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { contentService, ClinicSettings } from '@/services/contentService';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { showSuccess, showError } from '@/utils/toast';
import { Save, Globe, Phone, Mail, MapPin, Monitor } from 'lucide-react';

const SettingsManager = () => {
  const [settings, setSettings] = useState<ClinicSettings | null>(null);

  useEffect(() => {
    setSettings(contentService.getSettings());
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!settings) return;

    // Validation Feedback
    if (settings.heroTitle.length > 100) {
      showError("Hero Title is too long. Keep it under 100 characters for best design.");
      return;
    }

    contentService.saveSettings(settings);
    showSuccess("Clinic settings updated successfully.");
  };

  if (!settings) return null;

  return (
    <AdminLayout>
      <div className="space-y-10">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Studio Settings</h1>
          <p className="text-slate-500">Manage your clinic's public identity and homepage content.</p>
        </div>

        <form onSubmit={handleSave} className="space-y-8">
          {/* Hero Section */}
          <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm space-y-8">
            <div className="flex items-center gap-3 pb-6 border-b border-slate-100">
              <Globe className="text-slate-400" size={20} />
              <h3 className="text-xl font-bold">Hero Section</h3>
            </div>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Hero Title</label>
                <Input value={settings.heroTitle} onChange={(e) => setSettings({...settings, heroTitle: e.target.value})} />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Hero Subtitle</label>
                <Textarea value={settings.heroSubtitle} onChange={(e) => setSettings({...settings, heroSubtitle: e.target.value})} />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">CTA Button Text</label>
                <Input value={settings.heroCTA} onChange={(e) => setSettings({...settings, heroCTA: e.target.value})} />
              </div>
            </div>
          </div>

          {/* Tech Section */}
          <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm space-y-8">
            <div className="flex items-center gap-3 pb-6 border-b border-slate-100">
              <Monitor className="text-slate-400" size={20} />
              <h3 className="text-xl font-bold">Technology Section</h3>
            </div>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Section Title</label>
                <Input value={settings.techTitle} onChange={(e) => setSettings({...settings, techTitle: e.target.value})} />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Section Subtitle</label>
                <Textarea value={settings.techSubtitle} onChange={(e) => setSettings({...settings, techSubtitle: e.target.value})} />
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm space-y-8">
            <div className="flex items-center gap-3 pb-6 border-b border-slate-100">
              <Phone className="text-slate-400" size={20} />
              <h3 className="text-xl font-bold">Contact Information</h3>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Phone Number</label>
                <Input value={settings.phone} onChange={(e) => setSettings({...settings, phone: e.target.value})} />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Email Address</label>
                <Input value={settings.email} onChange={(e) => setSettings({...settings, email: e.target.value})} />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">WhatsApp Number</label>
                <Input value={settings.whatsapp} onChange={(e) => setSettings({...settings, whatsapp: e.target.value})} />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Address</label>
                <Input value={settings.address} onChange={(e) => setSettings({...settings, address: e.target.value})} />
              </div>
            </div>
          </div>

          <Button type="submit" className="bg-slate-900 h-14 px-10 rounded-2xl font-bold text-lg shadow-xl shadow-slate-200">
            <Save className="mr-2" size={20} /> Save All Changes
          </Button>
        </form>
      </div>
    </AdminLayout>
  );
};

export default SettingsManager;