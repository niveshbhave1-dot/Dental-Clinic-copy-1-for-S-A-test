"use client";

import React, { useState, useEffect } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { 
  contentService, 
  HeroContent,
  AboutContent,
  SectionHeader,
  JourneyStep,
  JourneyCtaContent,
  AssessmentStep,
  AssessmentSuccessContent,
  FAQItem,
  BookingFormContent
} from '@/services/contentService';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { showSuccess } from '@/utils/toast';
import { 
  Type, 
  Sparkles, 
  Stethoscope, 
  ImageIcon, 
  Wand2, 
  Maximize, 
  FileText, 
  MessageSquare, 
  HelpCircle, 
  Phone,
  ChevronRight,
  Plus,
  Trash2,
  Video,
  Save
} from 'lucide-react';
import { cn } from '@/lib/utils';

const HomepageContent = () => {
  const [activeSection, setActiveSection] = useState('hero');
  
  // Content States
  const [hero, setHero] = useState<HeroContent | null>(null);
  const [journey, setJourney] = useState<JourneyStep[]>([]);
  const [journeyCta, setJourneyCta] = useState<JourneyCtaContent | null>(null);
  const [servicesHeader, setServicesHeader] = useState<SectionHeader | null>(null);
  const [casesHeader, setCasesHeader] = useState<SectionHeader | null>(null);
  const [assessment, setAssessment] = useState<AssessmentStep[]>([]);
  const [assessmentSuccess, setAssessmentSuccess] = useState<AssessmentSuccessContent | null>(null);
  const [techHeader, setTechHeader] = useState<SectionHeader | null>(null);
  const [about, setAbout] = useState<AboutContent | null>(null);
  const [testimonialsHeader, setTestimonialsHeader] = useState<SectionHeader | null>(null);
  const [faqs, setFaqs] = useState<FAQItem[]>([]);
  const [faqHeader, setFaqHeader] = useState<SectionHeader | null>(null);
  const [contactHeader, setContactHeader] = useState<SectionHeader | null>(null);
  const [bookingForm, setBookingForm] = useState<BookingFormContent | null>(null);

  useEffect(() => {
    setHero(contentService.getHero());
    setJourney(contentService.getJourney());
    setJourneyCta(contentService.getJourneyCta());
    setServicesHeader(contentService.getServicesHeader());
    setCasesHeader(contentService.getCasesHeader());
    setAssessment(contentService.getAssessment());
    setAssessmentSuccess(contentService.getAssessmentSuccess());
    setTechHeader(contentService.getTechHeader());
    setAbout(contentService.getAbout());
    setTestimonialsHeader(contentService.getTestimonialsHeader());
    setFaqs(contentService.getFAQs());
    setFaqHeader(contentService.getFAQsHeader());
    setContactHeader(contentService.getContactHeader());
    setBookingForm(contentService.getBookingForm());
  }, []);

  const handleSave = () => {
    if (hero) contentService.saveHero(hero);
    contentService.saveJourney(journey);
    if (journeyCta) contentService.saveJourneyCta(journeyCta);
    if (servicesHeader) contentService.saveServicesHeader(servicesHeader);
    if (casesHeader) contentService.saveCasesHeader(casesHeader);
    contentService.saveAssessment(assessment);
    if (assessmentSuccess) contentService.saveAssessmentSuccess(assessmentSuccess);
    if (techHeader) contentService.saveTechHeader(techHeader);
    if (about) contentService.saveAbout(about);
    if (testimonialsHeader) contentService.saveTestimonialsHeader(testimonialsHeader);
    contentService.saveFAQs(faqs);
    if (faqHeader) contentService.saveFAQsHeader(faqHeader);
    if (contactHeader) contentService.saveContactHeader(contactHeader);
    if (bookingForm) contentService.saveBookingForm(bookingForm);

    showSuccess("Homepage content updated successfully.");
  };

  const menuItems = [
    { id: 'hero', label: 'Hero Banner', icon: Type },
    { id: 'journey', label: 'Patient Journey', icon: Sparkles },
    { id: 'services', label: 'Services Header', icon: Stethoscope },
    { id: 'results', label: 'Results Header', icon: ImageIcon },
    { id: 'discovery', label: 'Smile Discovery', icon: Wand2 },
    { id: 'tech', label: 'Tech Header', icon: Maximize },
    { id: 'about', label: 'About Content', icon: FileText },
    { id: 'testimonials', label: 'Voices Header', icon: MessageSquare },
    { id: 'faq', label: 'FAQ Manager', icon: HelpCircle },
    { id: 'contact', label: 'Contact & Booking', icon: Phone },
  ];

  return (
    <AdminLayout>
      <div className="space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Homepage Content</h1>
            <p className="text-slate-500">Manage the text, images, and specific features of each section.</p>
          </div>
          <Button onClick={handleSave} className="bg-slate-900 rounded-xl h-12 px-8 shadow-xl shadow-slate-200">
            <Save size={18} className="mr-2" /> Save All Content
          </Button>
        </div>

        <div className="flex flex-col lg:flex-row gap-10">
          {/* Sidebar Navigation */}
          <aside className="w-full lg:w-64 shrink-0">
            <div className="bg-white rounded-[32px] border border-slate-100 p-4 space-y-1 shadow-sm sticky top-12">
              {menuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveSection(item.id)}
                  className={cn(
                    "w-full flex items-center justify-between px-4 py-3 rounded-2xl text-sm font-bold transition-all group",
                    activeSection === item.id ? "bg-slate-900 text-white shadow-lg shadow-slate-200" : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                  )}
                >
                  <div className="flex items-center gap-3"><item.icon size={18} />{item.label}</div>
                  {activeSection === item.id && <ChevronRight size={14} />}
                </button>
              ))}
            </div>
          </aside>

          {/* Editor Area */}
          <div className="flex-1 space-y-8">
            {/* HERO EDITOR */}
            {activeSection === 'hero' && hero && (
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

            {/* JOURNEY EDITOR */}
            {activeSection === 'journey' && journeyCta && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-8">
                  <h3 className="text-xl font-bold pb-6 border-b border-slate-100">Journey Steps</h3>
                  <div className="grid gap-8">
                    {journey.map((step, index) => (
                      <div key={step.id} className="p-6 bg-slate-50 rounded-[32px] border border-slate-100 space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Step 0{index + 1}</span>
                        </div>
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Title</label>
                            <Input value={step.title} onChange={(e) => {
                              const newJourney = [...journey];
                              newJourney[index].title = e.target.value;
                              setJourney(newJourney);
                            }} />
                          </div>
                          <div className="space-y-2">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Image URL</label>
                            <Input value={step.image} onChange={(e) => {
                              const newJourney = [...journey];
                              newJourney[index].image = e.target.value;
                              setJourney(newJourney);
                            }} />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Description</label>
                          <Textarea value={step.desc} onChange={(e) => {
                            const newJourney = [...journey];
                            newJourney[index].desc = e.target.value;
                            setJourney(newJourney);
                          }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-8">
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
              </div>
            )}

            {/* DISCOVERY EDITOR */}
            {activeSection === 'discovery' && assessmentSuccess && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-8">
                  <div className="flex items-center justify-between pb-6 border-b border-slate-100">
                    <h3 className="text-xl font-bold">Discovery Questions</h3>
                    <Button onClick={() => setAssessment([...assessment, { id: Math.random().toString(36).substr(2, 9), question: 'New Question', options: ['Option 1', 'Option 2'] }])} variant="outline" className="rounded-xl h-10">
                      <Plus size={16} className="mr-2" /> Add Question
                    </Button>
                  </div>
                  <div className="grid gap-8">
                    {assessment.map((step, index) => (
                      <div key={step.id} className="p-6 bg-slate-50 rounded-[32px] border border-slate-100 space-y-6">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Question 0{index + 1}</span>
                          <button onClick={() => setAssessment(assessment.filter(s => s.id !== step.id))} className="text-rose-500 hover:text-rose-700"><Trash2 size={18} /></button>
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Question Text</label>
                          <Input value={step.question} onChange={(e) => {
                            const newA = [...assessment];
                            newA[index].question = e.target.value;
                            setAssessment(newA);
                          }} />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Options (Comma separated)</label>
                          <Input value={step.options.join(', ')} onChange={(e) => {
                            const newA = [...assessment];
                            newA[index].options = e.target.value.split(',').map(s => s.trim());
                            setAssessment(newA);
                          }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-8">
                  <h3 className="text-xl font-bold pb-6 border-b border-slate-100">Success Message</h3>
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
              </div>
            )}

            {/* FAQ EDITOR */}
            {activeSection === 'faq' && faqHeader && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-8">
                  <h3 className="text-xl font-bold pb-6 border-b border-slate-100">FAQ Header</h3>
                  <div className="grid sm:grid-cols-2 gap-6">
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

                <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-8">
                  <div className="flex items-center justify-between pb-6 border-b border-slate-100">
                    <h3 className="text-xl font-bold">FAQ Items</h3>
                    <Button onClick={() => setFaqs([...faqs, { id: Math.random().toString(36).substr(2, 9), question: 'New Question', answer: 'New Answer' }])} variant="outline" className="rounded-xl h-10">
                      <Plus size={16} className="mr-2" /> Add FAQ
                    </Button>
                  </div>
                  <div className="grid gap-6">
                    {faqs.map((faq, index) => (
                      <div key={faq.id} className="p-6 bg-slate-50 rounded-[32px] border border-slate-100 space-y-4">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">FAQ 0{index + 1}</span>
                          <button onClick={() => setFaqs(faqs.filter(f => f.id !== faq.id))} className="text-rose-500 hover:text-rose-700"><Trash2 size={18} /></button>
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Question</label>
                          <Input value={faq.question} onChange={(e) => {
                            const newF = [...faqs];
                            newF[index].question = e.target.value;
                            setFaqs(newF);
                          }} />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Answer</label>
                          <Textarea value={faq.answer} onChange={(e) => {
                            const newF = [...faqs];
                            newF[index].answer = e.target.value;
                            setFaqs(newF);
                          }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* ABOUT EDITOR */}
            {activeSection === 'about' && about && (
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

            {/* SECTION HEADERS EDITOR */}
            {(activeSection === 'services' || activeSection === 'results' || activeSection === 'tech' || activeSection === 'testimonials' || activeSection === 'contact') && (
              <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-12 animate-in fade-in slide-in-from-right-4">
                {activeSection === 'services' && servicesHeader && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold pb-6 border-b border-slate-100">Services Header</h3>
                    <div className="grid sm:grid-cols-2 gap-6">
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

                {activeSection === 'results' && casesHeader && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold pb-6 border-b border-slate-100">Results Header</h3>
                    <div className="grid sm:grid-cols-2 gap-6">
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

                {activeSection === 'tech' && techHeader && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold pb-6 border-b border-slate-100">Technology Header</h3>
                    <div className="grid sm:grid-cols-2 gap-6">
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

                {activeSection === 'testimonials' && testimonialsHeader && (
                  <div className="space-y-6">
                    <h3 className="text-xl font-bold pb-6 border-b border-slate-100">Voices Header</h3>
                    <div className="grid sm:grid-cols-2 gap-6">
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

                {activeSection === 'contact' && contactHeader && bookingForm && (
                  <div className="space-y-12">
                    <div className="space-y-6">
                      <h3 className="text-xl font-bold pb-6 border-b border-slate-100">Contact Header</h3>
                      <div className="grid sm:grid-cols-2 gap-6">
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
                    <div className="space-y-6">
                      <h3 className="text-xl font-bold pb-6 border-b border-slate-100">Booking Form Details</h3>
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
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </AdminLayout>
  );
};

export default HomepageContent;