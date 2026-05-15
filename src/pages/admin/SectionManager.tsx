"use client";

import React, { useState, useEffect } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { contentService, HeroContent, JourneyStep, JourneyCtaContent, AssessmentStep, AssessmentSuccessContent, AboutContent, SectionHeader, FooterContent, FAQItem, BookingFormContent } from '@/services/contentService';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { showSuccess } from '@/utils/toast';
import { Layout, Map, Wand2, Info, Plus, Trash2, Save, Stethoscope, Sparkles, Monitor, MessageSquare, Phone, LayoutPanelTop, CheckCircle2, HelpCircle, FormInput, Video, Image as ImageIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

const SectionManager = () => {
  const [activeTab, setActiveTab] = useState<'hero' | 'journey' | 'services' | 'results' | 'assessment' | 'tech' | 'about' | 'testimonials' | 'faq' | 'contact' | 'footer'>('hero');
  
  const [hero, setHero] = useState<HeroContent>(contentService.getHero());
  const [journey, setJourney] = useState<JourneyStep[]>(contentService.getJourney());
  const [journeyCta, setJourneyCta] = useState<JourneyCtaContent>(contentService.getJourneyCta());
  const [servicesHeader, setServicesHeader] = useState<SectionHeader>(contentService.getServicesHeader());
  const [casesHeader, setCasesHeader] = useState<SectionHeader>(contentService.getCasesHeader());
  const [assessment, setAssessment] = useState<AssessmentStep[]>(contentService.getAssessment());
  const [assessmentSuccess, setAssessmentSuccess] = useState<AssessmentSuccessContent>(contentService.getAssessmentSuccess());
  const [techHeader, setTechHeader] = useState<SectionHeader>(contentService.getTechHeader());
  const [about, setAbout] = useState<AboutContent>(contentService.getAbout());
  const [testimonialsHeader, setTestimonialsHeader] = useState<SectionHeader>(contentService.getTestimonialsHeader());
  const [faqsHeader, setFaqsHeader] = useState<SectionHeader>(contentService.getFAQsHeader());
  const [faqs, setFaqs] = useState<FAQItem[]>(contentService.getFAQs());
  const [contactHeader, setContactHeader] = useState<SectionHeader>(contentService.getContactHeader());
  const [bookingForm, setBookingForm] = useState<BookingFormContent>(contentService.getBookingForm());
  const [footer, setFooter] = useState<FooterContent>(contentService.getFooter());

  const handleSaveHero = () => { contentService.saveHero(hero); showSuccess("Hero section updated."); };
  const handleSaveJourney = () => { 
    contentService.saveJourney(journey); 
    contentService.saveJourneyCta(journeyCta);
    showSuccess("Journey section updated."); 
  };
  const handleSaveServicesHeader = () => { contentService.saveServicesHeader(servicesHeader); showSuccess("Services header updated."); };
  const handleSaveCasesHeader = () => { contentService.saveCasesHeader(casesHeader); showSuccess("Results header updated."); };
  const handleSaveAssessment = () => { 
    contentService.saveAssessment(assessment); 
    contentService.saveAssessmentSuccess(assessmentSuccess);
    showSuccess("Assessment updated."); 
  };
  const handleSaveTechHeader = () => { contentService.saveTechHeader(techHeader); showSuccess("Technology header updated."); };
  const handleSaveAbout = () => { contentService.saveAbout(about); showSuccess("About section updated."); };
  const handleSaveTestimonialsHeader = () => { contentService.saveTestimonialsHeader(testimonialsHeader); showSuccess("Testimonials header updated."); };
  const handleSaveFAQs = () => { 
    contentService.saveFAQsHeader(faqsHeader);
    contentService.saveFAQs(faqs);
    showSuccess("FAQ section updated."); 
  };
  const handleSaveContact = () => { 
    contentService.saveContactHeader(contactHeader); 
    contentService.saveBookingForm(bookingForm);
    showSuccess("Contact section updated."); 
  };
  const handleSaveFooter = () => { contentService.saveFooter(footer); showSuccess("Footer content updated."); };

  return (
    <AdminLayout>
      <div className="space-y-10">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Homepage Sections</h1>
          <p className="text-slate-500">Manage the content and structure of your homepage.</p>
        </div>

        <div className="flex gap-4 border-b border-slate-200 overflow-x-auto no-scrollbar">
          {[
            { id: 'hero', label: 'Hero', icon: Layout },
            { id: 'journey', label: 'Journey', icon: Map },
            { id: 'services', label: 'Services', icon: Stethoscope },
            { id: 'results', label: 'Results', icon: Sparkles },
            { id: 'assessment', label: 'Discovery', icon: Wand2 },
            { id: 'tech', label: 'Technology', icon: Monitor },
            { id: 'about', label: 'About', icon: Info },
            { id: 'testimonials', label: 'Voices', icon: MessageSquare },
            { id: 'faq', label: 'FAQ', icon: HelpCircle },
            { id: 'contact', label: 'Contact', icon: Phone },
            { id: 'footer', label: 'Footer', icon: LayoutPanelTop }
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

        {activeTab === 'hero' && (
          <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm space-y-8 animate-in fade-in duration-500">
            <div className="grid gap-8">
              <div className="space-y-6">
                <div className="flex items-center justify-between p-6 bg-slate-50 rounded-2xl border border-slate-100">
                  <div className="flex items-center gap-4">
                    <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", hero.hasVideo ? "bg-slate-900 text-white" : "bg-white text-slate-400 border border-slate-200")}>
                      {hero.hasVideo ? <Video size={24} /> : <ImageIcon size={24} />}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900">Hero Media Mode</h4>
                      <p className="text-xs text-slate-500">{hero.hasVideo ? "Video with cover image" : "Static image only"}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <Label htmlFor="hero-video-toggle" className="text-xs font-bold uppercase tracking-widest text-slate-500">Enable Video</Label>
                    <Switch 
                      id="hero-video-toggle" 
                      checked={hero.hasVideo} 
                      onCheckedChange={(checked) => setHero({...hero, hasVideo: checked})} 
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Main Title</label>
                    <Input value={hero.title} onChange={(e) => setHero({...hero, title: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Subtitle</label>
                    <Textarea value={hero.subtitle} onChange={(e) => setHero({...hero, subtitle: e.target.value})} />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Primary CTA</label>
                    <Input value={hero.ctaText} onChange={(e) => setHero({...hero, ctaText: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Secondary CTA</label>
                    <Input value={hero.secondaryCtaText} onChange={(e) => setHero({...hero, secondaryCtaText: e.target.value})} />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">{hero.hasVideo ? "Video Cover Image URL" : "Hero Image URL"}</label>
                    <Input value={hero.image} onChange={(e) => setHero({...hero, image: e.target.value})} />
                  </div>
                  {hero.hasVideo && (
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">YouTube Video URL</label>
                      <Input value={hero.videoUrl} onChange={(e) => setHero({...hero, videoUrl: e.target.value})} placeholder="https://www.youtube.com/watch?v=..." />
                    </div>
                  )}
                </div>
              </div>
            </div>
            <Button onClick={handleSaveHero} className="bg-slate-900 h-12 px-8 rounded-xl"><Save className="mr-2" size={18} /> Save Hero</Button>
          </div>
        )}

        {activeTab === 'journey' && (
          <div className="space-y-10 animate-in fade-in duration-500">
            <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm space-y-8">
              <div className="flex items-center gap-3 pb-6 border-b border-slate-100">
                <Sparkles className="text-slate-400" size={20} />
                <h3 className="text-xl font-bold">Conversion Footer</h3>
              </div>
              <div className="grid gap-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Badge Text</label>
                    <Input value={journeyCta.badge} onChange={(e) => setJourneyCta({...journeyCta, badge: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Button Text</label>
                    <Input value={journeyCta.buttonText} onChange={(e) => setJourneyCta({...journeyCta, buttonText: e.target.value})} />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Title</label>
                  <Input value={journeyCta.title} onChange={(e) => setJourneyCta({...journeyCta, title: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Description</label>
                  <Textarea value={journeyCta.description} onChange={(e) => setJourneyCta({...journeyCta, description: e.target.value})} />
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold text-slate-900">Journey Steps</h3>
                <Button onClick={() => setJourney([...journey, { id: Math.random().toString(), title: '', desc: '', image: '' }])} variant="outline" className="h-10 rounded-xl"><Plus className="mr-2" size={16} /> Add Step</Button>
              </div>
              {journey.map((step, index) => (
                <div key={step.id} className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm space-y-6">
                  <div className="flex justify-between items-center">
                    <h3 className="font-bold text-slate-900">Step 0{index + 1}</h3>
                    <Button variant="ghost" size="sm" className="text-rose-500" onClick={() => setJourney(journey.filter(s => s.id !== step.id))}><Trash2 size={16} /></Button>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <Input value={step.title} onChange={(e) => { const n = [...journey]; n[index].title = e.target.value; setJourney(n); }} placeholder="Title" />
                      <Textarea value={step.desc} onChange={(e) => { const n = [...journey]; n[index].desc = e.target.value; setJourney(n); }} placeholder="Description" />
                    </div>
                    <Input value={step.image} onChange={(e) => { const n = [...journey]; n[index].image = e.target.value; setJourney(n); }} placeholder="Image URL" />
                  </div>
                </div>
              ))}
            </div>
            
            <Button onClick={handleSaveJourney} className="bg-slate-900 h-12 px-8 rounded-xl"><Save className="mr-2" size={18} /> Save Journey Section</Button>
          </div>
        )}

        {activeTab === 'assessment' && (
          <div className="space-y-10 animate-in fade-in duration-500">
            <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm space-y-8">
              <div className="flex items-center gap-3 pb-6 border-b border-slate-100">
                <CheckCircle2 className="text-emerald-500" size={20} />
                <h3 className="text-xl font-bold">Success Screen Content</h3>
              </div>
              <div className="grid gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Success Title</label>
                  <Input value={assessmentSuccess.title} onChange={(e) => setAssessmentSuccess({...assessmentSuccess, title: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Success Description</label>
                  <Textarea value={assessmentSuccess.description} onChange={(e) => setAssessmentSuccess({...assessmentSuccess, description: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Button Text</label>
                  <Input value={assessmentSuccess.buttonText} onChange={(e) => setAssessmentSuccess({...assessmentSuccess, buttonText: e.target.value})} />
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold text-slate-900">Questionnaire Steps</h3>
                <Button onClick={() => setAssessment([...assessment, { id: Math.random().toString(), question: '', options: [] }])} variant="outline" className="h-10 rounded-xl"><Plus className="mr-2" size={16} /> Add Question</Button>
              </div>
              {assessment.map((step, index) => (
                <div key={step.id} className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm space-y-6">
                  <div className="flex justify-between items-center">
                    <h3 className="font-bold text-slate-900">Question 0{index + 1}</h3>
                    <Button variant="ghost" size="sm" className="text-rose-500" onClick={() => setAssessment(assessment.filter(s => s.id !== step.id))}><Trash2 size={16} /></Button>
                  </div>
                  <div className="space-y-4">
                    <Input value={step.question} onChange={(e) => { const n = [...assessment]; n[index].question = e.target.value; setAssessment(n); }} placeholder="Question" />
                    <Input value={step.options.join(', ')} onChange={(e) => { const n = [...assessment]; n[index].options = e.target.value.split(',').map(o => o.trim()); setAssessment(n); }} placeholder="Options (comma separated)" />
                  </div>
                </div>
              ))}
            </div>
            
            <Button onClick={handleSaveAssessment} className="bg-slate-900 h-12 px-8 rounded-xl"><Save className="mr-2" size={18} /> Save Discovery Settings</Button>
          </div>
        )}

        {activeTab === 'faq' && (
          <div className="space-y-10 animate-in fade-in duration-500">
            <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm space-y-8">
              <div className="grid gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Section Title</label>
                  <Input value={faqsHeader.title} onChange={(e) => setFaqsHeader({...faqsHeader, title: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Section Subtitle</label>
                  <Input value={faqsHeader.subtitle} onChange={(e) => setFaqsHeader({...faqsHeader, subtitle: e.target.value})} />
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold text-slate-900">Questions & Answers</h3>
                <Button onClick={() => setFaqs([...faqs, { id: Math.random().toString(), question: '', answer: '' }])} variant="outline" className="h-10 rounded-xl"><Plus className="mr-2" size={16} /> Add FAQ</Button>
              </div>
              {faqs.map((faq, index) => (
                <div key={faq.id} className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm space-y-6">
                  <div className="flex justify-between items-center">
                    <h3 className="font-bold text-slate-900">FAQ 0{index + 1}</h3>
                    <Button variant="ghost" size="sm" className="text-rose-500" onClick={() => setFaqs(faqs.filter(f => f.id !== faq.id))}><Trash2 size={16} /></Button>
                  </div>
                  <div className="space-y-4">
                    <Input value={faq.question} onChange={(e) => { const n = [...faqs]; n[index].question = e.target.value; setFaqs(n); }} placeholder="Question" />
                    <Textarea value={faq.answer} onChange={(e) => { const n = [...faqs]; n[index].answer = e.target.value; setFaqs(n); }} placeholder="Answer" />
                  </div>
                </div>
              ))}
            </div>
            
            <Button onClick={handleSaveFAQs} className="bg-slate-900 h-12 px-8 rounded-xl"><Save className="mr-2" size={18} /> Save FAQ Section</Button>
          </div>
        )}

        {activeTab === 'contact' && (
          <div className="space-y-10 animate-in fade-in duration-500">
            <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm space-y-8">
              <div className="flex items-center gap-3 pb-6 border-b border-slate-100">
                <Phone className="text-slate-400" size={20} />
                <h3 className="text-xl font-bold">Section Header</h3>
              </div>
              <div className="grid gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Section Title</label>
                  <Input value={contactHeader.title} onChange={(e) => setContactHeader({...contactHeader, title: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Section Subtitle</label>
                  <Input value={contactHeader.subtitle} onChange={(e) => setContactHeader({...contactHeader, subtitle: e.target.value})} />
                </div>
              </div>
            </div>

            <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm space-y-8">
              <div className="flex items-center gap-3 pb-6 border-b border-slate-100">
                <FormInput className="text-slate-400" size={20} />
                <h3 className="text-xl font-bold">Appointment Booking Form</h3>
              </div>
              <div className="grid gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Form Badge Text</label>
                  <Input value={bookingForm.badge} onChange={(e) => setBookingForm({...bookingForm, badge: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Form Title</label>
                  <Input value={bookingForm.title} onChange={(e) => setBookingForm({...bookingForm, title: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Form Description</label>
                  <Textarea value={bookingForm.description} onChange={(e) => setBookingForm({...bookingForm, description: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Submit Button Text</label>
                  <Input value={bookingForm.buttonText} onChange={(e) => setBookingForm({...bookingForm, buttonText: e.target.value})} />
                </div>
              </div>
            </div>

            <Button onClick={handleSaveContact} className="bg-slate-900 h-12 px-8 rounded-xl"><Save className="mr-2" size={18} /> Save Contact Section</Button>
          </div>
        )}

        {activeTab === 'footer' && (
          <div className="bg-white p-8 rounded-[32px] border border-slate-200 shadow-sm space-y-8 animate-in fade-in duration-500">
            <div className="grid gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Footer Description</label>
                <Textarea value={footer.description} onChange={(e) => setFooter({...footer, description: e.target.value})} />
              </div>
              <div className="grid sm:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Instagram URL</label>
                  <Input value={footer.instagram} onChange={(e) => setFooter({...footer, instagram: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Facebook URL</label>
                  <Input value={footer.facebook} onChange={(e) => setFooter({...footer, facebook: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">LinkedIn URL</label>
                  <Input value={footer.linkedin} onChange={(e) => setFooter({...footer, linkedin: e.target.value})} />
                </div>
              </div>
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Newsletter Title</label>
                  <Input value={footer.newsletterTitle} onChange={(e) => setFooter({...footer, newsletterTitle: e.target.value})} />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Newsletter Description</label>
                  <Input value={footer.newsletterDesc} onChange={(e) => setFooter({...footer, newsletterDesc: e.target.value})} />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Copyright Text</label>
                <Input value={footer.copyright} onChange={(e) => setFooter({...footer, copyright: e.target.value})} />
              </div>
              
              <div className="space-y-4">
                <div className="flex justify-between items-center">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">Quick Links</label>
                  <Button variant="ghost" size="sm" onClick={() => setFooter({...footer, links: [...footer.links, { label: '', href: '#' }]})}>
                    <Plus size={14} className="mr-1" /> Add Link
                  </Button>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  {footer.links.map((link, i) => (
                    <div key={i} className="flex gap-2">
                      <Input value={link.label} onChange={(e) => {
                        const newLinks = [...footer.links];
                        newLinks[i].label = e.target.value;
                        setFooter({...footer, links: newLinks});
                      }} placeholder="Label" />
                      <Button variant="ghost" size="sm" className="text-rose-500" onClick={() => {
                        const newLinks = footer.links.filter((_, idx) => idx !== i);
                        setFooter({...footer, links: newLinks});
                      }}><Trash2 size={14} /></Button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <Button onClick={handleSaveFooter} className="bg-slate-900 h-12 px-8 rounded-xl"><Save className="mr-2" size={18} /> Save Footer Content</Button>
          </div>
        )}
      </div>
    </AdminLayout>
  );
};

export default SectionManager;