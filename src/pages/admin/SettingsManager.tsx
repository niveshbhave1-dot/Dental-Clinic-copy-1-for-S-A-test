"use client";

import React, { useState, useEffect } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { contentService, ClinicSettings } from '@/services/contentService';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { showSuccess, showError } from '@/utils/toast';
import { Save, Globe, Phone, Mail, MousePointer2, BellRing, ExternalLink } from 'lucide-react';

const SettingsManager = () => {
  const [settings, setSettings] = useState<ClinicSettings | null>(null);

  useEffect(() => {
    setSettings(contentService.getSettings());
  }, []);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (settings) {
      if (!settings.name || !settings.email) {
        showError("Clinic name and email are required.");
        return;
      }
      contentService.saveSettings(settings);
      showSuccess("Clinic settings updated successfully.");
    }
  };

  if (!settings) return null;

  return (
    <AdminLayout>
      <div className="space-y-10">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Studio Settings</h1>
          <p className="text-slate-500">Manage your clinic's public identity and global features.</p>
        </div>

        <form onSubmit={handleSave} className="space-y-8">
          <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm space-y-8">
            <div className="flex items-center gap-3 pb-6 border-b border-slate-100">
              <Globe className="text-slate-400" size={20} />
              <h3 className="text-xl font-bold">Brand Identity</h3>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Clinic Name</label>
                <Input value={settings.name} onChange={(e) => setSettings({...settings, name: e.target.value})} />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Tagline</label>
                <Input value={settings.tagline} onChange={(e) => setSettings({...settings, tagline: e.target.value})} />
              </div>
            </div>
          </div>

          <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm space-y-8">
            <div className="flex items-center justify-between pb-6 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <BellRing className="text-slate-400" size={20} />
                <h3 className="text-xl font-bold">Automated Notifications</h3>
              </div>
              <div className="flex items-center space-x-3 bg-slate-50 px-4 py-2 rounded-xl">
                <Label htmlFor="wa-notify" className="text-xs font-bold uppercase tracking-widest text-slate-500">WhatsApp Alerts</Label>
                <Switch 
                  id="wa-notify" 
                  checked={settings.whatsappNotificationsEnabled} 
                  onCheckedChange={(checked) => setSettings({...settings, whatsappNotificationsEnabled: checked})} 
                />
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 space-y-4">
                <p className="text-sm text-slate-600 leading-relaxed">
                  Receive instant WhatsApp messages whenever a new lead is received. This uses the free <strong>CallMeBot</strong> service.
                </p>
                <div className="flex items-center gap-2 text-xs font-bold text-blue-600 uppercase tracking-widest">
                  <a href="https://www.callmebot.com/blog/free-api-whatsapp-messages/" target="_blank" rel="noreferrer" className="flex items-center gap-1 hover:underline">
                    How to get your API Key <ExternalLink size={12} />
                  </a>
                </div>
              </div>

              {settings.whatsappNotificationsEnabled && (
                <div className="grid sm:grid-cols-2 gap-6 animate-in fade-in slide-in-from-top-2">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Owner WhatsApp Number</label>
                    <Input 
                      value={settings.whatsappOwnerNumber} 
                      onChange={(e) => setSettings({...settings, whatsappOwnerNumber: e.target.value})} 
                      placeholder="e.g. 919876543210"
                    />
                    <p className="text-[10px] text-slate-400">Include country code, no spaces or + sign.</p>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">CallMeBot API Key</label>
                    <Input 
                      value={settings.whatsappApiKey} 
                      onChange={(e) => setSettings({...settings, whatsappApiKey: e.target.value})} 
                      placeholder="Enter your key..."
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm space-y-8">
            <div className="flex items-center justify-between pb-6 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <MousePointer2 className="text-slate-400" size={20} />
                <h3 className="text-xl font-bold">Conversion Tools</h3>
              </div>
              <div className="flex items-center space-x-3 bg-slate-50 px-4 py-2 rounded-xl">
                <Label htmlFor="sticky-cta" className="text-xs font-bold uppercase tracking-widest text-slate-500">Sticky CTA</Label>
                <Switch 
                  id="sticky-cta" 
                  checked={settings.showStickyCTA} 
                  onCheckedChange={(checked) => setSettings({...settings, showStickyCTA: checked})} 
                />
              </div>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed">
              The Sticky CTA appears after scrolling and provides quick access to Phone and WhatsApp. 
              It uses the contact information provided below.
            </p>
          </div>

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
                <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">WhatsApp Number (Digits only)</label>
                <Input value={settings.whatsapp} onChange={(e) => setSettings({...settings, whatsapp: e.target.value})} placeholder="e.g. 919876543210" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Google Reviews URL</label>
                <Input value={settings.googleReviewsUrl} onChange={(e) => setSettings({...settings, googleReviewsUrl: e.target.value})} />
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