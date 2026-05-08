"use client";

import React, { useState, useEffect } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { contentService, SiteConfig } from '@/services/contentService';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { showSuccess } from '@/utils/toast';
import { Save, Globe, Phone, Mail, MapPin, Palette } from 'lucide-react';

const SettingsManager = () => {
  const [config, setConfig] = useState<SiteConfig | null>(null);

  useEffect(() => {
    setConfig(contentService.getConfig());
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (config) {
      contentService.saveConfig(config);
      showSuccess("Site settings updated successfully.");
    }
  };

  if (!config) return null;

  return (
    <AdminLayout>
      <div className="space-y-10">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Site Settings</h1>
          <p className="text-slate-500">Manage your clinic's branding, contact info, and hero content.</p>
        </div>

        <form onSubmit={handleSave} className="space-y-8">
          {/* Branding */}
          <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm space-y-6">
            <div className="flex items-center gap-3 mb-2">
              <Globe className="text-slate-400" size={20} />
              <h3 className="text-xl font-bold">Branding</h3>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Clinic Name</label>
                <Input value={config.clinicName} onChange={(e) => setConfig({...config, clinicName: e.target.value})} required />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Tagline</label>
                <Input value={config.tagline} onChange={(e) => setConfig({...config, tagline: e.target.value})} required />
              </div>
            </div>
          </div>

          {/* Hero Section */}
          <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm space-y-6">
            <div className="flex items-center gap-3 mb-2">
              <Palette className="text-slate-400" size={20} />
              <h3 className="text-xl font-bold">Hero Section</h3>
            </div>
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Hero Title</label>
                <Input value={config.heroTitle} onChange={(e) => setConfig({...config, heroTitle: e.target.value})} required />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Hero Subtitle</label>
                <Textarea value={config.heroSubtitle} onChange={(e) => setConfig({...config, heroSubtitle: e.target.value})} required />
              </div>
            </div>
          </div>

          {/* Contact Info */}
          <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm space-y-6">
            <div className="flex items-center gap-3 mb-2">
              <Phone className="text-slate-400" size={20} />
              <h3 className="text-xl font-bold">Contact Information</h3>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Phone Number</label>
                <Input value={config.phone} onChange={(e) => setConfig({...config, phone: e.target.value})} required />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Email Address</label>
                <Input value={config.email} onChange={(e) => setConfig({...config, email: e.target.value})} required />
              </div>
              <div className="sm:col-span-2 space-y-2">
                <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Studio Address</label>
                <Input value={config.address} onChange={(e) => setConfig({...config, address: e.target.value})} required />
              </div>
            </div>
          </div>

          <div className="flex justify-end">
            <Button type="submit" className="bg-slate-900 rounded-xl h-14 px-10 font-bold text-lg shadow-xl shadow-slate-200">
              <Save size={20} className="mr-2" />
              Save All Settings
            </Button>
          </div>
        </form>
      </div>
    </AdminLayout>
  );
};

export default SettingsManager;