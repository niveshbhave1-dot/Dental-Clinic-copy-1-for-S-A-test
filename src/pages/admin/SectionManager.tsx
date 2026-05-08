"use client";

import React, { useState, useEffect } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { contentService, HeroContent, JourneyStep, AssessmentStep, AboutContent } from '@/services/contentService';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { showSuccess } from '@/utils/toast';
import { Layout, Map, Wand2, Info, Plus, Trash2, Save } from 'lucide-react';
import { cn } from '@/lib/utils';

const SectionManager = () => {
  const [activeTab, setActiveTab] = useState<'hero' | 'journey' | 'assessment' | 'about'>('hero');
  
  // Hero State
  const [hero, setHero] = useState<HeroContent>(contentService.getHero());
  
  // Journey State
  const [journey, setJourney] = useState<JourneyStep[]>(contentService.getJourney());
  
  // Assessment State
  const [assessment, setAssessment] = useState<AssessmentStep[]>(contentService.getAssessment());
  
  // About State
  const [about, setAbout] = useState<AboutContent>(contentService.getAbout());

  const handleSaveHero = () => {
    contentService.saveHero(hero);
    showSuccess("Hero section updated.");
  };

  const handleSaveJourney = () => {
    contentService.saveJourney(journey);
    showSuccess("Journey steps updated.");
  };

  const handleSaveAssessment = () => {
    contentService.saveAssessment(assessment);
    showSuccess("Assessment steps updated.");
  };

  const handleSaveAbout = () => {
    contentService.saveAbout(about);
    showSuccess("About section updated.");
  };

  return (
    <AdminLayout>
      <div className="space-y-10">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Homepage Sections</h1>
          <p className="text-slate-500">Manage the content and structure of your homepage.</p>
        </div>

        <div className="flex gap-4 border-b border-slate-200 overflow-x-auto no-scrollbar">
          {[
            { id: 'hero', label: 'Hero Banner', icon: Layout },
            { id: 'journey', label: 'Your Experience', icon: Map },
            { id: 'assessment', label: 'Interactive Discovery', icon: Wand2 },
            { id: 'about', label: 'The Clinic', icon: Info }
          ].map((tab) => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "pb-4 px-4 flex items-center gap-2 text-sm font-bold uppercase tracking-widest transition-all relative whitespace-nowrap",
                activeTab === tab.id ? "text-slate-900" : "text-slate-400 hover:text-slate-600"
              )}
            >
              <tab.icon size={16} />
              {tab.label}
              {activeTab === tab.id && <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-900 rounded-t-full" />}
            </button>
          ))}
        </div>

        {/* Hero Section Manager */}
        {activeTab === 'hero' && (
          <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm space-y-8 animate-in fade-in duration-500">
            <div className="grid gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Main Title</label>
                <Input value={hero.title} onChange={(e) => setHero({...hero, title: e.target.value})} />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Subtitle</label>
                <Textarea value={hero.subtitle} onChange={(e) => setHero({...hero, subtitle: e.target.value})} />
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Primary CTA Text</label>
                  <Input value={hero.ctaText} onChange={(e) => setHero({...hero, ctaText: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Secondary CTA Text</label>
                  <Input value={hero.secondaryCtaText} onChange={(e) => setHero({...hero, secondaryCtaText: e.target.value})} />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Hero Image URL</label>
                <Input value={hero.image} onChange={(e) => setHero({...hero, image: e.target.value})} />
              </div>
            </div>
            <Button onClick={handleSaveHero} className="bg-slate-900 h-12 px-8 rounded-xl">
              <Save className="mr-2" size={18} /> Save Hero Changes
            </Button>
          </div>
        )}

        {/* Journey Section Manager */}
        {activeTab === 'journey' && (
          <div className="space-y-6 animate-in fade-in duration-500">
            {journey.map((step, index) => (
              <div key={step.id} className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="font-bold text-slate-900">Step 0{index + 1}</h3>
                  <Button variant="ghost" size="sm" className="text-rose-500" onClick={() => setJourney(journey.filter(s => s.id !== step.id))}>
                    <Trash2 size={16} />
                  </Button>
                </div>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Title</label>
                      <Input value={step.title} onChange={(e) => {
                        const newJourney = [...journey];
                        newJourney[index].title = e.target.value;
                        setJourney(newJourney);
                      }} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Description</label>
                      <Textarea value={step.desc} onChange={(e) => {
                        const newJourney = [...journey];
                        newJourney[index].desc = e.target.value;
                        setJourney(newJourney);
                      }} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Image URL</label>
                    <Input value={step.image} onChange={(e) => {
                      const newJourney = [...journey];
                      newJourney[index].image = e.target.value;
                      setJourney(newJourney);
                    }} />
                    <div className="aspect-video rounded-2xl overflow-hidden mt-2">
                      <img src={step.image} alt="" className="w-full h-full object-cover" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
            <div className="flex gap-4">
              <Button onClick={() => setJourney([...journey, { id: Math.random().toString(), title: '', desc: '', image: '' }])} variant="outline" className="h-12 rounded-xl">
                <Plus className="mr-2" size={18} /> Add Step
              </Button>
              <Button onClick={handleSaveJourney} className="bg-slate-900 h-12 px-8 rounded-xl">
                <Save className="mr-2" size={18} /> Save Journey
              </Button>
            </div>
          </div>
        )}

        {/* Assessment Section Manager */}
        {activeTab === 'assessment' && (
          <div className="space-y-6 animate-in fade-in duration-500">
            {assessment.map((step, index) => (
              <div key={step.id} className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm space-y-6">
                <div className="flex justify-between items-center">
                  <h3 className="font-bold text-slate-900">Question 0{index + 1}</h3>
                  <Button variant="ghost" size="sm" className="text-rose-500" onClick={() => setAssessment(assessment.filter(s => s.id !== step.id))}>
                    <Trash2 size={16} />
                  </Button>
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Question Text</label>
                    <Input value={step.question} onChange={(e) => {
                      const newAssessment = [...assessment];
                      newAssessment[index].question = e.target.value;
                      setAssessment(newAssessment);
                    }} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Options (Comma separated)</label>
                    <Input value={step.options.join(', ')} onChange={(e) => {
                      const newAssessment = [...assessment];
                      newAssessment[index].options = e.target.value.split(',').map(o => o.trim());
                      setAssessment(newAssessment);
                    }} />
                  </div>
                </div>
              </div>
            ))}
            <div className="flex gap-4">
              <Button onClick={() => setAssessment([...assessment, { id: Math.random().toString(), question: '', options: [] }])} variant="outline" className="h-12 rounded-xl">
                <Plus className="mr-2" size={18} /> Add Question
              </Button>
              <Button onClick={handleSaveAssessment} className="bg-slate-900 h-12 px-8 rounded-xl">
                <Save className="mr-2" size={18} /> Save Assessment
              </Button>
            </div>
          </div>
        )}

        {/* About Section Manager */}
        {activeTab === 'about' && (
          <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm space-y-8 animate-in fade-in duration-500">
            <div className="grid gap-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Section Title</label>
                  <Input value={about.title} onChange={(e) => setAbout({...about, title: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Subtitle</label>
                  <Input value={about.subtitle} onChange={(e) => setAbout({...about, subtitle: e.target.value})} />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Description</label>
                <Textarea value={about.description} onChange={(e) => setAbout({...about, description: e.target.value})} />
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Quote</label>
                  <Textarea value={about.quote} onChange={(e) => setAbout({...about, quote: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Quote Author</label>
                  <Input value={about.quoteAuthor} onChange={(e) => setAbout({...about, quoteAuthor: e.target.value})} />
                </div>
              </div>
            </div>
            <Button onClick={handleSaveAbout} className="bg-slate-900 h-12 px-8 rounded-xl">
              <Save className="mr-2" size={18} /> Save About Changes
            </Button>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default SectionManager;