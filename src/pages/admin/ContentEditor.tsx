"use client";

import React, { useState, useEffect } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { contentService, HeroContent, AboutContent, FooterContent, ClinicSettings } from '@/services/contentService';
import { Save, Layout, Info, Phone, Mail, Globe, Instagram, Facebook, Linkedin, Link as LinkIcon, Plus, Trash2 } from 'lucide-react';
import { showSuccess } from '@/utils/toast';
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const ContentEditor = () => {
  const [hero, setHero] = useState<HeroContent | null>(null);
  const [about, setAbout] = useState<AboutContent | null>(null);
  const [footer, setFooter] = useState<FooterContent | null>(null);
  const [settings, setSettings] = useState<ClinicSettings | null>(null);

  useEffect(() => {
    setHero(contentService.getHero());
    setAbout(contentService.getAbout());
    setFooter(contentService.getFooter());
    setSettings(contentService.getSettings());
  }, []);

  const handleSave = () => {
    if (hero) contentService.updateHero(hero);
    if (about) contentService.updateAbout(about);
    if (footer) contentService.updateFooter(footer);
    if (settings) contentService.updateSettings(settings);
    showSuccess("Content updated successfully!");
  };

  if (!hero || !about || !footer || !settings) return null;

  return (
    <AdminLayout>
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Content Editor</h1>
            <p className="text-slate-500">Manage your website's text and media.</p>
          </div>
          <button 
            onClick={handleSave}
            className="flex items-center gap-2 bg-slate-900 text-white px-6 py-3 rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-lg shadow-slate-200"
          >
            <Save size={18} />
            Save Changes
          </button>
        </div>

        <Tabs defaultValue="hero" className="w-full">
          <TabsList className="bg-slate-100 p-1 rounded-2xl mb-8">
            <TabsTrigger value="hero" className="rounded-xl px-6 py-2.5 data-[state=active]:bg-white data-[state=active]:shadow-sm">Hero</TabsTrigger>
            <TabsTrigger value="about" className="rounded-xl px-6 py-2.5 data-[state=active]:bg-white data-[state=active]:shadow-sm">About</TabsTrigger>
            <TabsTrigger value="footer" className="rounded-xl px-6 py-2.5 data-[state=active]:bg-white data-[state=active]:shadow-sm">Footer</TabsTrigger>
            <TabsTrigger value="settings" className="rounded-xl px-6 py-2.5 data-[state=active]:bg-white data-[state=active]:shadow-sm">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="hero" className="space-y-6">
            <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Tagline</label>
                  <input 
                    type="text" 
                    value={hero.tag} 
                    onChange={(e) => setHero({...hero, tag: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-slate-200 outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Title</label>
                  <input 
                    type="text" 
                    value={hero.title} 
                    onChange={(e) => setHero({...hero, title: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-slate-200 outline-none"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Subtitle</label>
                <textarea 
                  value={hero.subtitle} 
                  onChange={(e) => setHero({...hero, subtitle: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-slate-200 outline-none h-32"
                />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="footer" className="space-y-8">
            {/* CTA Section */}
            <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm space-y-6">
              <h3 className="text-lg font-bold flex items-center gap-2"><Layout size={20} className="text-slate-400" /> Footer CTA Banner</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400">CTA Tag</label>
                  <input 
                    type="text" 
                    value={footer.ctaTag} 
                    onChange={(e) => setFooter({...footer, ctaTag: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-slate-200 outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400">CTA Title</label>
                  <input 
                    type="text" 
                    value={footer.ctaTitle} 
                    onChange={(e) => setFooter({...footer, ctaTitle: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-slate-200 outline-none"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400">CTA Description</label>
                <textarea 
                  value={footer.ctaDesc} 
                  onChange={(e) => setFooter({...footer, ctaDesc: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-slate-200 outline-none h-24"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Button Text</label>
                  <input 
                    type="text" 
                    value={footer.ctaButtonText} 
                    onChange={(e) => setFooter({...footer, ctaButtonText: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-slate-200 outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Button Link</label>
                  <input 
                    type="text" 
                    value={footer.ctaButtonLink} 
                    onChange={(e) => setFooter({...footer, ctaButtonLink: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-slate-200 outline-none"
                  />
                </div>
              </div>
            </div>

            {/* General Info & Socials */}
            <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm space-y-6">
              <h3 className="text-lg font-bold flex items-center gap-2"><Info size={20} className="text-slate-400" /> General Information</h3>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Footer Description</label>
                <textarea 
                  value={footer.description} 
                  onChange={(e) => setFooter({...footer, description: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-slate-200 outline-none h-24"
                />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2"><Instagram size={12} /> Instagram</label>
                  <input 
                    type="text" 
                    value={footer.instagram} 
                    onChange={(e) => setFooter({...footer, instagram: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-slate-200 outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2"><Facebook size={12} /> Facebook</label>
                  <input 
                    type="text" 
                    value={footer.facebook} 
                    onChange={(e) => setFooter({...footer, facebook: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-slate-200 outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2"><Linkedin size={12} /> LinkedIn</label>
                  <input 
                    type="text" 
                    value={footer.linkedin} 
                    onChange={(e) => setFooter({...footer, linkedin: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-slate-200 outline-none"
                  />
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold flex items-center gap-2"><LinkIcon size={20} className="text-slate-400" /> Quick Links</h3>
                <button 
                  onClick={() => setFooter({...footer, links: [...footer.links, { label: 'New Link', href: '#' }]})}
                  className="flex items-center gap-2 text-xs font-bold text-slate-900 hover:text-slate-600 transition-colors"
                >
                  <Plus size={14} /> Add Link
                </button>
              </div>
              <div className="space-y-4">
                {footer.links.map((link, i) => (
                  <div key={i} className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-100">
                    <input 
                      type="text" 
                      value={link.label} 
                      onChange={(e) => {
                        const newLinks = [...footer.links];
                        newLinks[i].label = e.target.value;
                        setFooter({...footer, links: newLinks});
                      }}
                      className="flex-1 bg-white border border-slate-100 rounded-xl px-4 py-2 text-sm outline-none"
                      placeholder="Label"
                    />
                    <input 
                      type="text" 
                      value={link.href} 
                      onChange={(e) => {
                        const newLinks = [...footer.links];
                        newLinks[i].href = e.target.value;
                        setFooter({...footer, links: newLinks});
                      }}
                      className="flex-1 bg-white border border-slate-100 rounded-xl px-4 py-2 text-sm outline-none"
                      placeholder="URL"
                    />
                    <button 
                      onClick={() => {
                        const newLinks = footer.links.filter((_, index) => index !== i);
                        setFooter({...footer, links: newLinks});
                      }}
                      className="text-red-400 hover:text-red-600 transition-colors p-2"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Newsletter & Copyright */}
            <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm space-y-6">
              <h3 className="text-lg font-bold flex items-center gap-2"><Mail size={20} className="text-slate-400" /> Newsletter & Legal</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Newsletter Title</label>
                  <input 
                    type="text" 
                    value={footer.newsletterTitle} 
                    onChange={(e) => setFooter({...footer, newsletterTitle: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-slate-200 outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Copyright Text</label>
                  <input 
                    type="text" 
                    value={footer.copyright} 
                    onChange={(e) => setFooter({...footer, copyright: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-slate-200 outline-none"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Newsletter Description</label>
                <textarea 
                  value={footer.newsletterDesc} 
                  onChange={(e) => setFooter({...footer, newsletterDesc: e.target.value})}
                  className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-slate-200 outline-none h-24"
                />
              </div>
            </div>
          </TabsContent>

          <TabsContent value="settings" className="space-y-6">
            <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2"><Globe size={12} /> Clinic Name</label>
                  <input 
                    type="text" 
                    value={settings.name} 
                    onChange={(e) => setSettings({...settings, name: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-slate-200 outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Tagline</label>
                  <input 
                    type="text" 
                    value={settings.tagline} 
                    onChange={(e) => setSettings({...settings, tagline: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-slate-200 outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2"><Phone size={12} /> Phone</label>
                  <input 
                    type="text" 
                    value={settings.phone} 
                    onChange={(e) => setSettings({...settings, phone: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-slate-200 outline-none"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest text-slate-400 flex items-center gap-2"><Mail size={12} /> Email</label>
                  <input 
                    type="text" 
                    value={settings.email} 
                    onChange={(e) => setSettings({...settings, email: e.target.value})}
                    className="w-full bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 focus:ring-2 focus:ring-slate-200 outline-none"
                  />
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  );
};

export default ContentEditor;