"use client";

import React, { useState, useEffect } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { contentService, ClinicSettings, NavLink } from '@/services/contentService';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { showSuccess, showError } from '@/utils/toast';
import { Save, Globe, Phone, Mail, MousePointer2, Menu as MenuIcon, Plus, Trash2 } from 'lucide-react';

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

  const addNavLink = () => {
    if (settings) {
      setSettings({
        ...settings,
        navLinks: [...settings.navLinks, { name: 'New Link', href: '#' }]
      });
    }
  };

  const removeNavLink = (index: number) => {
    if (settings) {
      const newLinks = [...settings.navLinks];
      newLinks.splice(index, 1);
      setSettings({ ...settings, navLinks: newLinks });
    }
  };

  const updateNavLink = (index: number, field: keyof NavLink, value: string) => {
    if (settings) {
      const newLinks = [...settings.navLinks];
      newLinks[index] = { ...newLinks[index], [field]: value };
      setSettings({ ...settings, navLinks: newLinks });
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
          {/* Brand Identity */}
          <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm space-y-8">
            <div className="flex items-center gap-3 pb-6 border-b border-slate-100">
              <Globe className="text-slate-400" size={20} />
              <h3 className="text-xl font-bold">Brand Identity</h3>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Clinic Name (Logo Text)</label>
                <Input value={settings.name} onChange={(e) => setSettings({...settings, name: e.target.value})} />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Tagline (Logo Subtext)</label>
                <Input value={settings.tagline} onChange={(e) => setSettings({...settings, tagline: e.target.value})} />
              </div>
            </div>
          </div>

          {/* Navigation Menu */}
          <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm space-y-8">
            <div className="flex items-center justify-between pb-6 border-b border-slate-100">
              <div className="flex items-center gap-3">
                <MenuIcon className="text-slate-400" size={20} />
                <h3 className="text-xl font-bold">Navigation Menu</h3>
              </div>
              <Button type="button" variant="outline" size="sm" onClick={addNavLink} className="rounded-xl">
                <Plus size={16} className="mr-2" /> Add Link
              </Button>
            </div>
            
            <div className="space-y-4">
              {settings.navLinks.map((link, index) => (
                <div key={index} className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl">
                  <div className="flex-1 grid grid-cols-2 gap-4">
                    <Input 
                      placeholder="Link Name" 
                      value={link.name} 
                      onChange={(e) => updateNavLink(index, 'name', e.target.value)}
                      className="bg-white"
                    />
                    <Input 
                      placeholder="URL (e.g. #services)" 
                      value={link.href} 
                      onChange={(e) => updateNavLink(index, 'href', e.target.value)}
                      className="bg-white"
                    />
                  </div>
                  <Button 
                    type="button" 
                    variant="ghost" 
                    size="icon" 
                    onClick={() => removeNavLink(index)}
                    className="text-red-500 hover:text-red-600 hover:bg-red-50"
                  >
                    <Trash2 size={18} />
                  </Button>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-slate-100">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Navbar Button Text</label>
                <Input value={settings.ctaText} onChange={(e) => setSettings({...settings, ctaText: e.target.value})} />
              </div>
            </div>
          </div>

          {/* Conversion Tools */}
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
            </p>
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