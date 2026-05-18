"use client";

import React, { useState, useEffect } from 'react';
import AdminLayout from '@/components/admin/AdminLayout';
import { 
  contentService, 
  HeroContent,
  AboutContent,
  SectionHeader,
  JourneyContent,
  AssessmentContent,
  FAQItem,
  BookingFormContent,
  NavbarContent,
  FooterContent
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
  Save,
  Navigation,
  Layout,
  Image as LucideImage,
  UserRound
} from 'lucide-react';
import { cn } from '@/lib/utils';

const HomepageContent = () => {
  const [activeSection, setActiveSection] = useState('navbar');
  
  // Content States
  const [navbar, setNavbar] = useState<NavbarContent | null>(null);
  const [hero, setHero] = useState<HeroContent | null>(null);
  const [journey, setJourney] = useState<JourneyContent | null>(null);
  const [servicesHeader, setServicesHeader] = useState<SectionHeader | null>(null);
  const [casesHeader, setCasesHeader] = useState<SectionHeader | null>(null);
  const [assessment, setAssessment] = useState<AssessmentContent | null>(null);
  const [doctorsHeader, setDoctorsHeader] = useState<SectionHeader | null>(null);
  const [techHeader, setTechHeader] = useState<SectionHeader | null>(null);
  const [about, setAbout] = useState<AboutContent | null>(null);
  const [testimonialsHeader, setTestimonialsHeader] = useState<SectionHeader | null>(null);
  const [faqs, setFaqs] = useState<FAQItem[]>([]);
  const [faqHeader, setFaqHeader] = useState<SectionHeader | null>(null);
  const [contactHeader, setContactHeader] = useState<SectionHeader | null>(null);
  const [bookingForm, setBookingForm] = useState<BookingFormContent | null>(null);
  const [footer, setFooter] = useState<FooterContent | null>(null);

  useEffect(() => {
    setNavbar(contentService.getNavbar());
    setHero(contentService.getHero());
    setJourney(contentService.getJourney());
    setServicesHeader(contentService.getServicesHeader());
    setCasesHeader(contentService.getCasesHeader());
    setAssessment(contentService.getAssessment());
    setDoctorsHeader(contentService.getDoctorsHeader());
    setTechHeader(contentService.getTechHeader());
    setAbout(contentService.getAbout());
    setTestimonialsHeader(contentService.getTestimonialsHeader());
    setFaqs(contentService.getFAQs());
    setFaqHeader(contentService.getFAQsHeader());
    setContactHeader(contentService.getContactHeader());
    setBookingForm(contentService.getBookingForm());
    setFooter(contentService.getFooter());
  }, []);

  const handleSave = () => {
    if (navbar) contentService.saveNavbar(navbar);
    if (hero) contentService.saveHero(hero);
    if (journey) contentService.saveJourney(journey);
    if (servicesHeader) contentService.saveServicesHeader(servicesHeader);
    if (casesHeader) contentService.saveCasesHeader(casesHeader);
    if (assessment) contentService.saveAssessment(assessment);
    if (doctorsHeader) contentService.saveDoctorsHeader(doctorsHeader);
    if (techHeader) contentService.saveTechHeader(techHeader);
    if (about) contentService.saveAbout(about);
    if (testimonialsHeader) contentService.saveTestimonialsHeader(testimonialsHeader);
    contentService.saveFAQs(faqs);
    if (faqHeader) contentService.saveFAQsHeader(faqHeader);
    if (contactHeader) contentService.saveContactHeader(contactHeader);
    if (bookingForm) contentService.saveBookingForm(bookingForm);
    if (footer) contentService.saveFooter(footer);

    showSuccess("Homepage content updated successfully.");
  };

  const menuItems = [
    { id: 'navbar', label: 'Navbar', icon: Navigation },
    { id: 'hero', label: 'Hero', icon: Type },
    { id: 'journey', label: 'Journey', icon: Sparkles },
    { id: 'services', label: 'Services', icon: Stethoscope },
    { id: 'results', label: 'Results', icon: ImageIcon },
    { id: 'discovery', label: 'Discovery', icon: Wand2 },
    { id: 'doctors', label: 'Team', icon: UserRound },
    { id: 'tech', label: 'Tech', icon: Maximize },
    { id: 'about', label: 'About', icon: FileText },
    { id: 'testimonials', label: 'Voices', icon: MessageSquare },
    { id: 'faq', label: 'FAQ', icon: HelpCircle },
    { id: 'contact', label: 'Contact', icon: Phone },
    { id: 'footer', label: 'Footer', icon: Layout },
  ];

  return (
    <AdminLayout>
      <div className="space-y-10">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Homepage Content</h1>
            <p className="text-slate-500">Manage every detail of your studio's digital presence.</p>
          </div>
          <Button onClick={handleSave} className="bg-slate-900 rounded-xl h-12 px-8 shadow-xl shadow-slate-200">
            <Save size={18} className="mr-2" /> Save All Content
          </Button>
        </div>

        <div className="flex flex-col lg:flex-row gap-10">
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

          <div className="flex-1 space-y-8">
            {/* NAVBAR EDITOR */}
            {activeSection === 'navbar' && navbar && (
              <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-8 animate-in fade-in slide-in-from-right-4">
                <h3 className="text-xl font-bold pb-6 border-b border-slate-100">Navigation Bar</h3>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Logo Text</label>
                    <Input value={navbar.logoText} onChange={(e) => setNavbar({...navbar, logoText: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Logo Subtext</label>
                    <Input value={navbar.logoSubtext} onChange={(e) => setNavbar({...navbar, logoSubtext: e.target.value})} />
                  </div>
                  <div className="space-y-2 col-span-full">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2"><LucideImage size={12} /> Logo Image URL (Optional)</label>
                    <Input value={navbar.logoImage} onChange={(e) => setNavbar({...navbar, logoImage: e.target.value})} placeholder="https://... (Leave empty to use text logo)" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">CTA Button Text</label>
                    <Input value={navbar.ctaText} onChange={(e) => setNavbar({...navbar, ctaText: e.target.value})} />
                  </div>
                </div>
              </div>
            )}

            {/* HERO EDITOR */}
            {activeSection === 'hero' && hero && (
              <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-8 animate-in fade-in slide-in-from-right-4">
                <div className="flex items-center justify-between pb-6 border-b border-slate-100">
                  <h3 className="text-xl font-bold">Hero Banner</h3>
                  <div className="flex items-center gap-3 bg-slate-50 px-4 py-2 rounded-xl">
                    <Label htmlFor="hero-video" className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Video Background</Label>
                    <Switch id="hero-video" checked={hero.hasVideo} onCheckedChange={(checked) => setHero({...hero, hasVideo: checked})} />
                  </div>
                </div>
                <div className="grid gap-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Tag Badge</label>
                      <Input value={hero.tag} onChange={(e) => setHero({...hero, tag: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Hero Image URL</label>
                      <Input value={hero.image} onChange={(e) => setHero({...hero, image: e.target.value})} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Main Title</label>
                    <Input value={hero.title} onChange={(e) => setHero({...hero, title: e.target.value})} />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Subtitle</label>
                    <Textarea value={hero.subtitle} onChange={(e) => setHero({...hero, subtitle: e.target.value})} />
                  </div>
                  {hero.hasVideo && (
                    <div className="space-y-2 animate-in fade-in slide-in-from-top-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest flex items-center gap-2"><Video size={12} /> YouTube Video URL</label>
                      <Input value={hero.videoUrl} onChange={(e) => setHero({...hero, videoUrl: e.target.value})} />
                    </div>
                  )}
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Primary CTA Text</label>
                      <Input value={hero.ctaText} onChange={(e) => setHero({...hero, ctaText: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Primary CTA Link</label>
                      <Input value={hero.ctaLink} onChange={(e) => setHero({...hero, ctaLink: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Secondary CTA Text</label>
                      <Input value={hero.secondaryCtaText} onChange={(e) => setHero({...hero, secondaryCtaText: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Secondary CTA Link</label>
                      <Input value={hero.secondaryCtaLink} onChange={(e) => setHero({...hero, secondaryCtaLink: e.target.value})} />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* JOURNEY EDITOR */}
            {activeSection === 'journey' && journey && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-8">
                  <h3 className="text-xl font-bold pb-6 border-b border-slate-100">Journey Header</h3>
                  <div className="grid gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Tag Badge</label>
                      <Input value={journey.tag} onChange={(e) => setJourney({...journey, tag: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Title</label>
                      <Input value={journey.title} onChange={(e) => setJourney({...journey, title: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Description</label>
                      <Textarea value={journey.description} onChange={(e) => setJourney({...journey, description: e.target.value})} />
                    </div>
                  </div>
                </div>

                <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-8">
                  <h3 className="text-xl font-bold pb-6 border-b border-slate-100">Journey Steps</h3>
                  <div className="grid gap-8">
                    {journey.steps.map((step, index) => (
                      <div key={step.id} className="p-6 bg-slate-50 rounded-[32px] border border-slate-100 space-y-4">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Step 0{index + 1}</span>
                        <div className="grid sm:grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Title</label>
                            <Input value={step.title} onChange={(e) => {
                              const newSteps = [...journey.steps];
                              newSteps[index].title = e.target.value;
                              setJourney({...journey, steps: newSteps});
                            }} />
                          </div>
                          <div className="space-y-2">
                            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Image URL</label>
                            <Input value={step.image} onChange={(e) => {
                              const newSteps = [...journey.steps];
                              newSteps[index].image = e.target.value;
                              setJourney({...journey, steps: newSteps});
                            }} />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Description</label>
                          <Textarea value={step.desc} onChange={(e) => {
                            const newSteps = [...journey.steps];
                            newSteps[index].desc = e.target.value;
                            setJourney({...journey, steps: newSteps});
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
                        <Input value={journey.ctaBadge} onChange={(e) => setJourney({...journey, ctaBadge: e.target.value})} />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Button Text</label>
                        <Input value={journey.ctaButtonText} onChange={(e) => setJourney({...journey, ctaButtonText: e.target.value})} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Title</label>
                      <Input value={journey.ctaTitle} onChange={(e) => setJourney({...journey, ctaTitle: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Description</label>
                      <Textarea value={journey.ctaDescription} onChange={(e) => setJourney({...journey, ctaDescription: e.target.value})} />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* DISCOVERY EDITOR */}
            {activeSection === 'discovery' && assessment && (
              <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
                <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-8">
                  <h3 className="text-xl font-bold pb-6 border-b border-slate-100">Discovery Header</h3>
                  <div className="grid gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Tag Badge</label>
                      <Input value={assessment.tag} onChange={(e) => setAssessment({...assessment, tag: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Title</label>
                      <Input value={assessment.title} onChange={(e) => setAssessment({...assessment, title: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Description</label>
                      <Textarea value={assessment.description} onChange={(e) => setAssessment({...assessment, description: e.target.value})} />
                    </div>
                  </div>
                </div>

                <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-8">
                  <div className="flex items-center justify-between pb-6 border-b border-slate-100">
                    <h3 className="text-xl font-bold">Discovery Questions</h3>
                    <Button onClick={() => setAssessment({...assessment, steps: [...assessment.steps, { id: Math.random().toString(36).substr(2, 9), question: 'New Question', options: ['Option 1', 'Option 2'] }]})} variant="outline" className="rounded-xl h-10">
                      <Plus size={16} className="mr-2" /> Add Question
                    </Button>
                  </div>
                  <div className="grid gap-8">
                    {assessment.steps.map((step, index) => (
                      <div key={step.id} className="p-6 bg-slate-50 rounded-[32px] border border-slate-100 space-y-6">
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Question 0{index + 1}</span>
                          <button onClick={() => setAssessment({...assessment, steps: assessment.steps.filter(s => s.id !== step.id)})} className="text-rose-500 hover:text-rose-700"><Trash2 size={18} /></button>
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Question Text</label>
                          <Input value={step.question} onChange={(e) => {
                            const newSteps = [...assessment.steps];
                            newSteps[index].question = e.target.value;
                            setAssessment({...assessment, steps: newSteps});
                          }} />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Options (Comma separated)</label>
                          <Input value={step.options.join(', ')} onChange={(e) => {
                            const newSteps = [...assessment.steps];
                            newSteps[index].options = e.target.value.split(',').map(s => s.trim());
                            setAssessment({...assessment, steps: newSteps});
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
                        <Input value={assessment.successTitle} onChange={(e) => setAssessment({...assessment, successTitle: e.target.value})} />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Button Text</label>
                        <Input value={assessment.successButtonText} onChange={(e) => setAssessment({...assessment, successButtonText: e.target.value})} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Success Description</label>
                      <Textarea value={assessment.successDescription} onChange={(e) => setAssessment({...assessment, successDescription: e.target.value})} />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ABOUT EDITOR */}
            {activeSection === 'about' && about && (
              <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-8 animate-in fade-in slide-in-from-right-4">
                <h3 className="text-xl font-bold pb-6 border-b border-slate-100">About Section</h3>
                <div className="grid gap-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Tag Badge</label>
                      <Input value={about.tag} onChange={(e) => setAbout({...about, tag: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Title</label>
                      <Input value={about.title} onChange={(e) => setAbout({...about, title: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Image 1 URL</label>
                      <Input value={about.image1} onChange={(e) => setAbout({...about, image1: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Image 2 URL</label>
                      <Input value={about.image2} onChange={(e) => setAbout({...about, image2: e.target.value})} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Description</label>
                    <Textarea value={about.description} onChange={(e) => setAbout({...about, description: e.target.value})} />
                  </div>
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Quote</label>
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

            {/* FOOTER EDITOR */}
            {activeSection === 'footer' && footer && (
              <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-8 animate-in fade-in slide-in-from-right-4">
                <h3 className="text-xl font-bold pb-6 border-b border-slate-100">Footer Content</h3>
                <div className="grid gap-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">CTA Tag</label>
                      <Input value={footer.ctaTag} onChange={(e) => setFooter({...footer, ctaTag: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">CTA Button Text</label>
                      <Input value={footer.ctaButtonText} onChange={(e) => setFooter({...footer, ctaButtonText: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">CTA Title</label>
                      <Input value={footer.ctaTitle} onChange={(e) => setFooter({...footer, ctaTitle: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">CTA Button Link</label>
                      <Input value={footer.ctaButtonLink} onChange={(e) => setFooter({...footer, ctaButtonLink: e.target.value})} />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">CTA Description</label>
                    <Textarea value={footer.ctaDesc} onChange={(e) => setFooter({...footer, ctaDesc: e.target.value})} />
                  </div>
                  <div className="grid sm:grid-cols-3 gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Instagram URL</label>
                      <Input value={footer.instagram} onChange={(e) => setFooter({...footer, instagram: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Facebook URL</label>
                      <Input value={footer.facebook} onChange={(e) => setFooter({...footer, facebook: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">LinkedIn URL</label>
                      <Input value={footer.linkedin} onChange={(e) => setFooter({...footer, linkedin: e.target.value})} />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* SECTION HEADERS EDITOR */}
            {(activeSection === 'services' || activeSection === 'results' || activeSection === 'doctors' || activeSection === 'tech' || activeSection === 'testimonials' || activeSection === 'faq' || activeSection === 'contact') && (
              <div className="bg-white p-8 rounded-[40px] border border-slate-100 shadow-sm space-y-8 animate-in fade-in slide-in-from-right-4">
                <h3 className="text-xl font-bold pb-6 border-b border-slate-100">Section Header & CTA</h3>
                {activeSection === 'services' && servicesHeader && (
                  <div className="grid gap-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Tag Badge</label>
                        <Input value={servicesHeader.subtitle} onChange={(e) => setServicesHeader({...servicesHeader, subtitle: e.target.value})} />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">CTA Text</label>
                        <Input value={servicesHeader.ctaText} onChange={(e) => setServicesHeader({...servicesHeader, ctaText: e.target.value})} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Title</label>
                      <Input value={servicesHeader.title} onChange={(e) => setServicesHeader({...servicesHeader, title: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Description</label>
                      <Textarea value={servicesHeader.description} onChange={(e) => setServicesHeader({...servicesHeader, description: e.target.value})} />
                    </div>
                  </div>
                )}
                {activeSection === 'results' && casesHeader && (
                  <div className="grid gap-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Tag Badge</label>
                        <Input value={casesHeader.subtitle} onChange={(e) => setCasesHeader({...casesHeader, subtitle: e.target.value})} />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">CTA Text</label>
                        <Input value={casesHeader.ctaText} onChange={(e) => setCasesHeader({...casesHeader, ctaText: e.target.value})} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Title</label>
                      <Input value={casesHeader.title} onChange={(e) => setCasesHeader({...casesHeader, title: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Description</label>
                      <Textarea value={casesHeader.description} onChange={(e) => setCasesHeader({...casesHeader, description: e.target.value})} />
                    </div>
                  </div>
                )}
                {activeSection === 'doctors' && doctorsHeader && (
                  <div className="grid gap-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Tag Badge</label>
                        <Input value={doctorsHeader.subtitle} onChange={(e) => setDoctorsHeader({...doctorsHeader, subtitle: e.target.value})} />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">CTA Text</label>
                        <Input value={doctorsHeader.ctaText} onChange={(e) => setDoctorsHeader({...doctorsHeader, ctaText: e.target.value})} />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">CTA Link</label>
                        <Input value={doctorsHeader.ctaLink} onChange={(e) => setDoctorsHeader({...doctorsHeader, ctaLink: e.target.value})} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Title</label>
                      <Input value={doctorsHeader.title} onChange={(e) => setDoctorsHeader({...doctorsHeader, title: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Description</label>
                      <Textarea value={doctorsHeader.description} onChange={(e) => setDoctorsHeader({...doctorsHeader, description: e.target.value})} />
                    </div>
                  </div>
                )}
                {activeSection === 'tech' && techHeader && (
                  <div className="grid gap-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Tag Badge</label>
                        <Input value={techHeader.subtitle} onChange={(e) => setTechHeader({...techHeader, subtitle: e.target.value})} />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">CTA Text</label>
                        <Input value={techHeader.ctaText} onChange={(e) => setTechHeader({...techHeader, ctaText: e.target.value})} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Title</label>
                      <Input value={techHeader.title} onChange={(e) => setTechHeader({...techHeader, title: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Description</label>
                      <Textarea value={techHeader.description} onChange={(e) => setTechHeader({...techHeader, description: e.target.value})} />
                    </div>
                  </div>
                )}
                {activeSection === 'testimonials' && testimonialsHeader && (
                  <div className="grid gap-6">
                    <div className="grid sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Tag Badge</label>
                        <Input value={testimonialsHeader.subtitle} onChange={(e) => setTestimonialsHeader({...testimonialsHeader, subtitle: e.target.value})} />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">CTA Text</label>
                        <Input value={testimonialsHeader.ctaText} onChange={(e) => setTestimonialsHeader({...testimonialsHeader, ctaText: e.target.value})} />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">CTA Link (Google Reviews)</label>
                        <Input value={testimonialsHeader.ctaLink} onChange={(e) => setTestimonialsHeader({...testimonialsHeader, ctaLink: e.target.value})} />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Title</label>
                      <Input value={testimonialsHeader.title} onChange={(e) => setTestimonialsHeader({...testimonialsHeader, title: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Description</label>
                      <Textarea value={testimonialsHeader.description} onChange={(e) => setTestimonialsHeader({...testimonialsHeader, description: e.target.value})} />
                    </div>
                  </div>
                )}
                {activeSection === 'faq' && faqHeader && (
                  <div className="grid gap-6">
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Tag Badge</label>
                      <Input value={faqHeader.subtitle} onChange={(e) => setFaqHeader({...faqHeader, subtitle: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Title</label>
                      <Input value={faqHeader.title} onChange={(e) => setFaqHeader({...faqHeader, title: e.target.value})} />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Description</label>
                      <Textarea value={faqHeader.description} onChange={(e) => setFaqHeader({...faqHeader, description: e.target.value})} />
                    </div>
                  </div>
                )}
                {activeSection === 'contact' && contactHeader && bookingForm && (
                  <div className="space-y-12">
                    <div className="grid gap-6">
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Tag Badge</label>
                        <Input value={contactHeader.subtitle} onChange={(e) => setContactHeader({...contactHeader, subtitle: e.target.value})} />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Title</label>
                        <Input value={contactHeader.title} onChange={(e) => setContactHeader({...contactHeader, title: e.target.value})} />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Description</label>
                        <Textarea value={contactHeader.description} onChange={(e) => setContactHeader({...contactHeader, description: e.target.value})} />
                      </div>
                    </div>
                    <div className="space-y-6 pt-8 border-t border-slate-100">
                      <h4 className="text-sm font-bold text-slate-900">Booking Form Details</h4>
                      <div className="grid sm:grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Form Badge</label>
                          <Input value={bookingForm.badge} onChange={(e) => setBookingForm({...bookingForm, badge: e.target.value})} />
                        </div>
                        <div className="space-y-2">
                          <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Button Text</label>
                          <Input value={bookingForm.buttonText} onChange={(e) => setBookingForm({...bookingForm, buttonText: e.target.value})} />
                        </div>
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Form Title</label>
                        <Input value={bookingForm.title} onChange={(e) => setBookingForm({...bookingForm, title: e.target.value})} />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Form Description</label>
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