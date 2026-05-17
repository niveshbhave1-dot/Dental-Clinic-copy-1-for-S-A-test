"use client";

import React, { useState, useEffect } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { 
  contentService, 
  SectionConfig, 
  SiteTheme, 
  SiteVersion,
  HeroContent,
  AboutContent,
  SectionHeader,
  JourneyCtaContent,
  AssessmentSuccessContent,
  BookingFormContent
} from '@/services/contentService';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Slider } from '@/components/ui/slider';
import { showSuccess } from '@/utils/toast';
import { 
  Layout, 
  Palette, 
  History, 
  Eye, 
  EyeOff, 
  ChevronUp, 
  ChevronDown, 
  Undo2, 
  Redo2, 
  Save, 
  RotateCcw,
  Maximize,
  Columns,
  Layers,
  Type,
  Image as ImageIcon,
  FileText,
  Sparkles,
  Video,
  Wand2,
  MessageSquare,
  ChevronRight,
  Stethoscope,
  HelpCircle,
  Phone
} from 'lucide-react';
import { cn } from '@/lib/utils';

const SectionManager = () => {
  const [activeTab, setActiveTab] = useState<'order' | 'content' | 'theme' | 'history'>('order');
  const [activeContentSection, setActiveContentSection] = useState<string>('hero');
  const [sections, setSections] = useState<SectionConfig[]>([]);
  const [theme, setTheme] = useState<SiteTheme | null>(null);
  const [versions, setVersions] = useState<SiteVersion[]>([]);
  
  // Content States
  const [hero, setHero] = useState<HeroContent | null>(null);
  const [about, setAbout] = useState<AboutContent | null>(null);
  const [servicesHeader, setServicesHeader] = useState<SectionHeader | null>(null);
  const [casesHeader, setCasesHeader] = useState<SectionHeader | null>(null);
  const [techHeader, setTechHeader] = useState<SectionHeader | null>(null);
  const [testimonialsHeader, setTestimonialsHeader] = useState<SectionHeader | null>(null);
  const [faqHeader, setFaqHeader] = useState<SectionHeader | null>(null);
  const [contactHeader, setContactHeader] = useState<SectionHeader | null>(null);
  const [journeyCta, setJourneyCta] = useState<JourneyCtaContent | null>(null);
  const [assessmentSuccess, setAssessmentSuccess] = useState<AssessmentSuccessContent | null>(null);
  const [bookingForm, setBookingForm] = useState<BookingFormContent | null>(null);

  // Undo/Redo Stacks
  const [history, setHistory] = useState<{ sections: SectionConfig[], theme: SiteTheme }[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);

  useEffect(() => {
    const s = contentService.getSectionsConfig();
    const t = contentService.getTheme();
    setSections(s);
    setTheme(t);
    setVersions(contentService.getVersions());
    
    // Load Content
    setHero(contentService.getHero());
    setAbout(contentService.getAbout());
    setServicesHeader(contentService.getServicesHeader());
    setCasesHeader(contentService.getCasesHeader());
    setTechHeader(contentService.getTechHeader());
    setTestimonialsHeader(contentService.getTestimonialsHeader());
    setFaqHeader(contentService.getFAQsHeader());
    setContactHeader(contentService.getContactHeader());
    setJourneyCta(contentService.getJourneyCta());
    setAssessmentSuccess(contentService.getAssessmentSuccess());
    setBookingForm(contentService.getBookingForm());

    // Initial history state
    setHistory([{ sections: s, theme: t }]);
    setHistoryIndex(0);
  }, []);

  const pushHistory = (newSections: SectionConfig[], newTheme: SiteTheme) => {
    const newHistory = history.slice(0, historyIndex + 1);
    newHistory.push({ sections: JSON.parse(JSON.stringify(newSections)), theme: JSON.parse(JSON.stringify(newTheme)) });
    setHistory(newHistory);
    setHistoryIndex(newHistory.length - 1);
  };

  const handleUndo = () => {
    if (historyIndex > 0) {
      const prev = history[historyIndex - 1];
      setSections(prev.sections);
      setTheme(prev.theme);
      setHistoryIndex(historyIndex - 1);
    }
  };

  const handleRedo = () => {
    if (historyIndex < history.length - 1) {
      const next = history[historyIndex + 1];
      setSections(next.sections);
      setTheme(next.theme);
      setHistoryIndex(historyIndex + 1);
    }
  };

  const saveAll = () => {
    contentService.saveSectionsConfig(sections);
    if (theme) contentService.saveTheme(theme);
    if (hero) contentService.saveHero(hero);
    if (about) contentService.saveAbout(about);
    if (servicesHeader) contentService.saveServicesHeader(servicesHeader);
    if (casesHeader) contentService.saveCasesHeader(casesHeader);
    if (techHeader) contentService.saveTechHeader(techHeader);
    if (testimonialsHeader) contentService.saveTestimonialsHeader(testimonialsHeader);
    if (faqHeader) contentService.saveFAQsHeader(faqHeader);
    if (contactHeader) contentService.saveContactHeader(contactHeader);
    if (journeyCta) contentService.saveJourneyCta(journeyCta);
    if (assessmentSuccess) contentService.saveAssessmentSuccess(assessmentSuccess);
    if (bookingForm) contentService.saveBookingForm(bookingForm);

    showSuccess("All website changes saved successfully.");
  };

  const handleCreateVersion = () => {
    const name = prompt("Enter a name for this version:", `Version ${new Date().toLocaleTimeString()}`);
    if (name) {
      contentService.saveVersion(name);
      setVersions(contentService.getVersions());
      showSuccess("Version snapshot created.");
    }
  };

  const handleRestoreVersion = (id: string) => {
    if (confirm("Restore this version? Current unsaved changes will be lost.")) {
      contentService.restoreVersion(id);
      window.location.reload();
    }
  };

  const moveSection = (index: number, direction: 'up' | 'down') => {
    const newSections = [...sections];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= newSections.length) return;
    
    [newSections[index], newSections[targetIndex]] = [newSections[targetIndex], newSections[index]];
    setSections(newSections);
    if (theme) pushHistory(newSections, theme);
  };

  const toggleVisibility = (id: string) => {
    const newSections = sections.map(s => s.id === id ? { ...s, isVisible: !s.isVisible } : s);
    setSections(newSections);
    if (theme) pushHistory(newSections, theme);
  };

  const updateLayout = (id: string, layout: SectionConfig['layout']) => {
    const newSections = sections.map(s => s.id === id ? { ...s, layout } : s);
    setSections(newSections);
    if (theme) pushHistory(newSections, theme);
  };

  if (!theme) return null;

  const contentTabs = [
    { id: 'hero', label: 'Hero Banner', icon: Type },
    { id: 'journey', label: 'Patient Journey', icon: Sparkles },
    { id: 'services', label: 'Services Header', icon: Stethoscope },
    { id: 'results', label: 'Results Header', icon: ImageIcon },
    { id: 'discovery', label: 'Discovery Success', icon: Wand2 },
    { id: 'tech', label: 'Tech Header', icon: Maximize },
    { id: 'about', label: 'About Content', icon: FileText },
    { id: 'testimonials', label: 'Voices Header', icon: MessageSquare },
    { id: 'faq', label: 'FAQ Header', icon: HelpCircle },
    { id: 'contact', label: 'Contact & Booking', icon: Phone },
  ];

  return (
    <AdminLayout>
      <div className="space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Homepage Manager</h1>
            <p className="text-slate-500">Manage your website's structure, content, and global aesthetics.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex bg-white border border-slate-200 rounded-xl p-1">
              <button onClick={handleUndo} disabled={historyIndex <= 0} className="p-2 hover:bg-slate-50 disabled:opacity-30 transition-all">
                <Undo2 size={20} />
              </button>
              <button onClick={handleRedo} disabled={historyIndex >= history.length - 1} className="p-2 hover:bg-slate-50 disabled:opacity-30 transition-all">
                <Redo2 size={20} />
              </button>
            </div>
            <Button onClick={saveAll} className="bg-slate-900 rounded-xl h-12 px-6">
              <Save size={18} className="mr-2" /> Save All Changes
            </Button>
          </div>
        </div>

        <div className="flex gap-4 border-b border-slate-200 overflow-x-auto no-scrollbar">
          {[
            { id: 'order', label: 'Structure', icon: Layers },
            { id: 'content', label: 'Section Content', icon: FileText },
            { id: 'theme', label: 'Global Theme', icon: Palette },
            { id: 'history', label: 'History', icon: History }
          ].map((tab) => (
            <button 
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={cn(
                "pb-4 px-4 flex items-center gap-2 text-sm font-bold uppercase tracking-widest transition-all relative whitespace-nowrap",
                activeTab === tab.id ? "text-slate-900" : "text-slate-500 hover:text-slate-700"
              )}
            >
              <tab.icon size={16} />
              {tab.label}
              {activeTab === tab.id && <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-900 rounded-t-full" />}
            </button>
          ))}
        </div>

        {activeTab === 'order' && (
          <div className="space-y-6 animate-in fade-in duration-500">
            <div className="grid gap-4">
              {sections.map((section, index) => (
                <div key={section.id} className={cn("bg-white p-6 rounded-[24px] border transition-all flex flex-col lg:flex-row lg:items-center justify-between gap-6", section.isVisible ? "border-slate-100 shadow-sm" : "border-slate-100 opacity-60 bg-slate-50/50")}>
                  <div className="flex items-center gap-6">
                    <div className="flex flex-col gap-1">
                      <button onClick={() => moveSection(index, 'up')} disabled={index === 0} className="p-1 hover:bg-slate-100 rounded disabled:opacity-20"><ChevronUp size={16} /></button>
                      <button onClick={() => moveSection(index, 'down')} disabled={index === sections.length - 1} className="p-1 hover:bg-slate-100 rounded disabled:opacity-20"><ChevronDown size={16} /></button>
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900 flex items-center gap-2">{section.name} {!section.isVisible && <span className="text-[10px] bg-slate-200 px-2 py-0.5 rounded uppercase">Hidden</span>}</h3>
                      <p className="text-xs text-slate-400">Section ID: {section.id}</p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Layout Style</label>
                      <div className="flex bg-slate-50 p-1 rounded-lg border border-slate-100">
                        {[{ id: 'default', icon: Layout }, { id: 'alternate', icon: Columns }, { id: 'compact', icon: Maximize }].map((l) => (
                          <button key={l.id} onClick={() => updateLayout(section.id, l.id as any)} className={cn("p-2 rounded-md transition-all", section.layout === l.id ? "bg-white shadow-sm text-slate-900" : "text-slate-400 hover:text-slate-600")} title={l.id}><l.icon size={16} /></button>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-2 min-w-[120px]">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Vertical Spacing</label>
                      <Slider value={[section.spacingBottom]} max={10} step={1} onValueChange={([val]) => {
                        const newSections = sections.map(s => s.id === section.id ? { ...s, spacingBottom: val, spacingTop: val } : s);
                        setSections(newSections);
                        pushHistory(newSections, theme);
                      }} />
                    </div>
                    <button onClick={() => toggleVisibility(section.id)} className={cn("w-12 h-12 rounded-xl flex items-center justify-center transition-all", section.isVisible ? "bg-emerald-50 text-emerald-600 hover:bg-emerald-100" : "bg-slate-100 text-slate-400 hover:bg-slate-200")}>
                      {section.isVisible ? <Eye size={20} /> : <EyeOff size={20} />}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'content' && (
          <div className="flex flex-col lg:flex-row gap-10 animate-in fade-in duration-500">
            {/* Sub-navigation Sidebar */}
            <aside className="w-full lg:w-64 shrink-0">
              <div className="bg-white rounded-[32px] border border-slate-100 p-4 space-y-1 shadow-sm">
                {contentTabs.map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveContentSection(tab.id)}
                    className={cn(
                      "w-full flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-bold transition-all group",
                      activeContentSection === tab.id ? "bg-slate-900 text-white shadow-lg shadow-slate-200" : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                    )}
                  >
                    <div className="flex items-center gap-3"><tab.icon size={18} />{tab.label}</div>
                    {activeContentSection === tab.id && <ChevronRight size={14} />}
                  </button>
                ))}
              </div>
            </aside>

            {/* Content Editor Area */}
            <div className="flex-1 space-y-8">
              {activeContentSection === 'hero' && hero && (
                <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-8 animate-in fade-in slide-in-from-right-4">
                  <div className="flex items-center justify-between pb-6 border-b border-slate-100">
                    <h3 className="text-xl font-bold">Hero Banner Settings</h3>
                    <div className="flex items-center gap-3 bg-slate-50 px-4 py-2 rounded-xl">
                      <Label htmlFor="hero-video" className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Video Background</Label>
                      <Switch id="hero-video" checked={hero.hasVideo} onCheckedChange={(checked) => setHero({...hero, hasVideo: checked})} />
                    </div>
                  </div>
                  <div className="grid gap-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Main Title</label>
                        <Input value={hero.title} onChange={(e) => setHero({...hero, title: e.target.value})} />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Hero Image URL</label>
                        <Input value={hero.image} onChange={(e) => setHero({...hero, image: e.target.value})} />
                      </div>
                    </div>
                    {hero.hasVideo && (
                      <div className="space-y-2 animate-in fade-in slide-in-from-top-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2"><Video size={12} /> YouTube Video URL</label>
                        <Input value={hero.videoUrl} onChange={(e) => setHero({...hero, videoUrl: e.target.value})} placeholder="https://www.youtube.com/watch?v=..." />
                      </div>
                    )}
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Subtitle</label>
                      <Textarea value={hero.subtitle} onChange={(e) => setHero({...hero, subtitle: e.target.value})} />
                    </div>
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Primary CTA Text</label>
                        <Input value={hero.ctaText} onChange={(e) => setHero({...hero, ctaText: e.target.value})} />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Secondary CTA Text</label>
                        <Input value={hero.secondaryCtaText} onChange={(e) => setHero({...hero, secondaryCtaText: e.target.value})} />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeContentSection === 'journey' && journeyCta && (
                <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-8 animate-in fade-in slide-in-from-right-4">
                  <h3 className="text-xl font-bold pb-6 border-b border-slate-100">Journey CTA Card</h3>
                  <div className="grid gap-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Badge Text</label>
                        <Input value={journeyCta.badge} onChange={(e) => setJourneyCta({...journeyCta, badge: e.target.value})} />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Button Text</label>
                        <Input value={journeyCta.buttonText} onChange={(e) => setJourneyCta({...journeyCta, buttonText: e.target.value})} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Title</label>
                      <Input value={journeyCta.title} onChange={(e) => setJourneyCta({...journeyCta, title: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Description</label>
                      <Textarea value={journeyCta.description} onChange={(e) => setJourneyCta({...journeyCta, description: e.target.value})} />
                    </div>
                  </div>
                </div>
              )}

              {activeContentSection === 'services' && servicesHeader && (
                <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-8 animate-in fade-in slide-in-from-right-4">
                  <h3 className="text-xl font-bold pb-6 border-b border-slate-100">Services Section Header</h3>
                  <div className="grid gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Title</label>
                      <Input value={servicesHeader.title} onChange={(e) => setServicesHeader({...servicesHeader, title: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Subtitle</label>
                      <Input value={servicesHeader.subtitle} onChange={(e) => setServicesHeader({...servicesHeader, subtitle: e.target.value})} />
                    </div>
                  </div>
                </div>
              )}

              {activeContentSection === 'results' && casesHeader && (
                <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-8 animate-in fade-in slide-in-from-right-4">
                  <h3 className="text-xl font-bold pb-6 border-b border-slate-100">Results Section Header</h3>
                  <div className="grid gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Title</label>
                      <Input value={casesHeader.title} onChange={(e) => setCasesHeader({...casesHeader, title: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Subtitle</label>
                      <Input value={casesHeader.subtitle} onChange={(e) => setCasesHeader({...casesHeader, subtitle: e.target.value})} />
                    </div>
                  </div>
                </div>
              )}

              {activeContentSection === 'discovery' && assessmentSuccess && (
                <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-8 animate-in fade-in slide-in-from-right-4">
                  <h3 className="text-xl font-bold pb-6 border-b border-slate-100">Discovery Success Message</h3>
                  <div className="grid gap-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Success Title</label>
                        <Input value={assessmentSuccess.title} onChange={(e) => setAssessmentSuccess({...assessmentSuccess, title: e.target.value})} />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Button Text</label>
                        <Input value={assessmentSuccess.buttonText} onChange={(e) => setAssessmentSuccess({...assessmentSuccess, buttonText: e.target.value})} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Success Description</label>
                      <Textarea value={assessmentSuccess.description} onChange={(e) => setAssessmentSuccess({...assessmentSuccess, description: e.target.value})} />
                    </div>
                  </div>
                </div>
              )}

              {activeContentSection === 'tech' && techHeader && (
                <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-8 animate-in fade-in slide-in-from-right-4">
                  <h3 className="text-xl font-bold pb-6 border-b border-slate-100">Technology Section Header</h3>
                  <div className="grid gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Title</label>
                      <Input value={techHeader.title} onChange={(e) => setTechHeader({...techHeader, title: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Subtitle</label>
                      <Input value={techHeader.subtitle} onChange={(e) => setTechHeader({...techHeader, subtitle: e.target.value})} />
                    </div>
                  </div>
                </div>
              )}

              {activeContentSection === 'about' && about && (
                <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-8 animate-in fade-in slide-in-from-right-4">
                  <h3 className="text-xl font-bold pb-6 border-b border-slate-100">About Section Content</h3>
                  <div className="grid gap-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Section Title</label>
                        <Input value={about.title} onChange={(e) => setAbout({...about, title: e.target.value})} />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Subtitle Badge</label>
                        <Input value={about.subtitle} onChange={(e) => setAbout({...about, subtitle: e.target.value})} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Main Description</label>
                      <Textarea value={about.description} onChange={(e) => setAbout({...about, description: e.target.value})} />
                    </div>
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Featured Quote</label>
                        <Input value={about.quote} onChange={(e) => setAbout({...about, quote: e.target.value})} />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Quote Author</label>
                        <Input value={about.quoteAuthor} onChange={(e) => setAbout({...about, quoteAuthor: e.target.value})} />
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeContentSection === 'testimonials' && testimonialsHeader && (
                <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-8 animate-in fade-in slide-in-from-right-4">
                  <h3 className="text-xl font-bold pb-6 border-b border-slate-100">Voices Section Header</h3>
                  <div className="grid gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Title</label>
                      <Input value={testimonialsHeader.title} onChange={(e) => setTestimonialsHeader({...testimonialsHeader, title: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Subtitle</label>
                      <Input value={testimonialsHeader.subtitle} onChange={(e) => setTestimonialsHeader({...testimonialsHeader, subtitle: e.target.value})} />
                    </div>
                  </div>
                </div>
              )}

              {activeContentSection === 'faq' && faqHeader && (
                <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-8 animate-in fade-in slide-in-from-right-4">
                  <h3 className="text-xl font-bold pb-6 border-b border-slate-100">FAQ Section Header</h3>
                  <div className="grid gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Title</label>
                      <Input value={faqHeader.title} onChange={(e) => setFaqHeader({...faqHeader, title: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Subtitle</label>
                      <Input value={faqHeader.subtitle} onChange={(e) => setFaqHeader({...faqHeader, subtitle: e.target.value})} />
                    </div>
                  </div>
                </div>
              )}

              {activeContentSection === 'contact' && contactHeader && bookingForm && (
                <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-12 animate-in fade-in slide-in-from-right-4">
                  <div className="space-y-8">
                    <h3 className="text-xl font-bold pb-6 border-b border-slate-100">Contact Section Header</h3>
                    <div className="grid gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Title</label>
                        <Input value={contactHeader.title} onChange={(e) => setContactHeader({...contactHeader, title: e.target.value})} />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Subtitle</label>
                        <Input value={contactHeader.subtitle} onChange={(e) => setContactHeader({...contactHeader, subtitle: e.target.value})} />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-8">
                    <h3 className="text-xl font-bold pb-6 border-b border-slate-100">Booking Form Details</h3>
                    <div className="grid gap-6">
                      <div className="grid sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Badge</label>
                          <Input value={bookingForm.badge} onChange={(e) => setBookingForm({...bookingForm, badge: e.target.value})} />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Button Text</label>
                          <Input value={bookingForm.buttonText} onChange={(e) => setBookingForm({...bookingForm, buttonText: e.target.value})} />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Title</label>
                        <Input value={bookingForm.title} onChange={(e) => setBookingForm({...bookingForm, title: e.target.value})} />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Description</label>
                        <Textarea value={bookingForm.description} onChange={(e) => setBookingForm({...bookingForm, description: e.target.value})} />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {activeTab === 'theme' && (
          <div className="space-y-8 animate-in fade-in duration-500">
            <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm space-y-10">
              <div className="grid sm:grid-cols-3 gap-8">
                <div className="space-y-4">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Primary Color</label>
                  <div className="flex items-center gap-4">
                    <input type="color" value={theme.primaryColor} onChange={(e) => {
                      const newTheme = { ...theme, primaryColor: e.target.value };
                      setTheme(newTheme);
                      pushHistory(sections, newTheme);
                    }} className="w-12 h-12 rounded-xl cursor-pointer border-none" />
                    <Input value={theme.primaryColor} onChange={(e) => setTheme({...theme, primaryColor: e.target.value})} className="font-mono" />
                  </div>
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Secondary Color</label>
                  <div className="flex items-center gap-4">
                    <input type="color" value={theme.secondaryColor} onChange={(e) => {
                      const newTheme = { ...theme, secondaryColor: e.target.value };
                      setTheme(newTheme);
                      pushHistory(sections, newTheme);
                    }} className="w-12 h-12 rounded-xl cursor-pointer border-none" />
                    <Input value={theme.secondaryColor} onChange={(e) => setTheme({...theme, secondaryColor: e.target.value})} className="font-mono" />
                  </div>
                </div>
                <div className="space-y-4">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Accent Color</label>
                  <div className="flex items-center gap-4">
                    <input type="color" value={theme.accentColor} onChange={(e) => {
                      const newTheme = { ...theme, accentColor: e.target.value };
                      setTheme(newTheme);
                      pushHistory(sections, newTheme);
                    }} className="w-12 h-12 rounded-xl cursor-pointer border-none" />
                    <Input value={theme.accentColor} onChange={(e) => setTheme({...theme, accentColor: e.target.value})} className="font-mono" />
                  </div>
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-12">
                <div className="space-y-6">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Global Border Radius</label>
                  <div className="grid grid-cols-3 gap-3">
                    {['none', 'sm', 'md', 'lg', 'xl', 'full'].map((r) => (
                      <button key={r} onClick={() => {
                        const newTheme = { ...theme, borderRadius: r as any };
                        setTheme(newTheme);
                        pushHistory(sections, newTheme);
                      }} className={cn("px-4 py-3 rounded-xl border text-xs font-bold uppercase tracking-widest transition-all", theme.borderRadius === r ? "bg-slate-900 text-white border-slate-900" : "bg-white text-slate-500 border-slate-100 hover:border-slate-200")}>{r}</button>
                    ))}
                  </div>
                </div>
                <div className="space-y-6">
                  <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Horizontal Padding (Container Width)</label>
                  <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 space-y-6">
                    <Slider value={[theme.horizontalPadding]} min={1} max={5} step={1} onValueChange={([val]) => {
                      const newTheme = { ...theme, horizontalPadding: val };
                      setTheme(newTheme);
                      pushHistory(sections, newTheme);
                    }} />
                    <div className="flex justify-between text-[10px] font-bold text-slate-400 uppercase tracking-widest"><span>Compact</span><span>Standard</span><span>Wide</span></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'history' && (
          <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex justify-between items-center">
              <h3 className="text-xl font-bold text-slate-900">Saved Snapshots</h3>
              <Button onClick={handleCreateVersion} variant="outline" className="rounded-xl h-10"><Save size={16} className="mr-2" /> Create Snapshot</Button>
            </div>
            <div className="grid gap-4">
              {versions.map((v) => (
                <div key={v.id} className="bg-white p-6 rounded-[24px] border border-slate-100 shadow-sm flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400"><History size={24} /></div>
                    <div><h4 className="font-bold text-slate-900">{v.name}</h4><p className="text-xs text-slate-400">{new Date(v.timestamp).toLocaleString()}</p></div>
                  </div>
                  <Button onClick={() => handleRestoreVersion(v.id)} variant="ghost" className="text-blue-600 hover:text-blue-700 hover:bg-blue-50 rounded-xl"><RotateCcw size={18} className="mr-2" /> Restore</Button>
                </div>
              ))}
              {versions.length === 0 && (
                <div className="text-center py-20 bg-white rounded-[32px] border border-dashed border-slate-200"><History className="mx-auto text-slate-200 mb-4" size={48} /><p className="text-slate-500">No snapshots saved yet.</p></div>
              )}
            </div>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default SectionManager;