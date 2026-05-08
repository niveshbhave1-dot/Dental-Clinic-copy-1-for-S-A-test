"use client";

// Types
export interface ClinicSettings {
  name: string;
  tagline: string;
  phone: string;
  email: string;
  address: string;
  whatsapp: string;
  googleReviewsUrl: string;
}

export interface HeroContent {
  title: string;
  subtitle: string;
  image: string;
  ctaText: string;
  secondaryCtaText: string;
}

export interface JourneyStep {
  id: string;
  title: string;
  desc: string;
  image: string;
}

export interface AssessmentStep {
  id: string;
  question: string;
  options: string[];
}

export interface AboutContent {
  title: string;
  subtitle: string;
  description: string;
  features: { icon: string; text: string }[];
  quote: string;
  quoteAuthor: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
  image: string;
}

export interface Service {
  id: string;
  title: string;
  desc: string;
  icon: string;
  image: string;
  size: 'sm' | 'lg';
  color: string;
}

export interface TechItem {
  id: string;
  title: string;
  desc: string;
  icon: string;
  image: string;
  color: string;
}

export interface Lead {
  id: string;
  name: string;
  phone: string;
  service: string;
  message?: string;
  status: 'new' | 'contacted' | 'completed';
  createdAt: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  category: string;
  shortDesc: string;
  longDesc: string;
  before: string;
  after: string;
  duration: string;
  complexity: 'Simple' | 'Moderate' | 'Complex';
}

export interface GalleryImage {
  id: string;
  url: string;
  caption: string;
  category: string;
}

// Initial Data
const DEFAULT_SETTINGS: ClinicSettings = {
  name: "The Dental Studio",
  tagline: "Dental Excellence",
  phone: "+91 98765 43210",
  email: "care@thedentalstudio.com",
  address: "Suite 402, Medical Plaza, Hyderabad",
  whatsapp: "919876543210",
  googleReviewsUrl: "https://maps.google.com"
};

const DEFAULT_HERO: HeroContent = {
  title: "A Smile That Feels Like You.",
  subtitle: "Expert cosmetic dentistry designed to enhance your natural beauty. We focus on texture, light, and personality.",
  image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800",
  ctaText: "Book Consultation",
  secondaryCtaText: "View Gallery"
};

const INITIAL_JOURNEY: JourneyStep[] = [
  { id: '1', title: "The Discovery", desc: "We listen to your goals and use 3D scans to show you what's possible.", image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=400" },
  { id: '2', title: "The Preview", desc: "Try on your new smile. We create a temporary version so you can see and feel the result.", image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=400" },
  { id: '3', title: "The Reveal", desc: "Your custom-crafted smile is placed with precision. You leave with a look that is uniquely yours.", image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=400" }
];

const INITIAL_ASSESSMENT: AssessmentStep[] = [
  { id: '1', question: "What would you like to improve?", options: ["The color of my teeth", "The shape or alignment", "Replacing a missing tooth", "A complete makeover"] },
  { id: '2', question: "What is most important to you?", options: ["A natural look", "A bright 'Hollywood' look", "Fixing pain or function", "Speed of treatment"] },
  { id: '3', question: "How can we best help you today?", options: ["I'm ready to book a visit", "I want a price estimate", "I have a few questions first"] }
];

const DEFAULT_ABOUT: AboutContent = {
  title: "A Different Kind of Experience",
  subtitle: "The Clinic",
  description: "We believe that great dentistry is built on trust. Our clinic is a space where you are heard, your concerns are validated, and your treatment is never rushed.",
  features: [
    { icon: "Star", text: "Personalized Attention" },
    { icon: "CheckCircle2", text: "Transparent Pricing" },
    { icon: "Shield", text: "Strict Hygiene Protocols" },
    { icon: "Heart", text: "Comfort-Focused" }
  ],
  quote: "Our goal is to provide dentistry that is as beautiful as it is functional. We treat every patient with the same care we would give our own family.",
  quoteAuthor: "The Clinical Team"
};

const INITIAL_TESTIMONIALS: Testimonial[] = [
  { id: '1', name: "Ananya Sharma", role: "Fashion Designer", text: "I was terrified of dentists until I found The Dental Studio. The technology they use is mind-blowing.", rating: 5, image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150" },
  { id: '2', name: "Vikram Malhotra", role: "CEO, Tech Solutions", text: "The smile makeover changed how I present myself in boardrooms. It's not just dentistry; it's a confidence booster.", rating: 5, image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150&h=150" }
];

// Storage Keys
const KEYS = {
  SETTINGS: 'ds_settings',
  HERO: 'ds_hero',
  JOURNEY: 'ds_journey',
  ASSESSMENT: 'ds_assessment',
  ABOUT: 'ds_about',
  TESTIMONIALS: 'ds_testimonials',
  SERVICES: 'ds_services',
  TECH: 'ds_tech',
  LEADS: 'ds_leads',
  CASES: 'ds_cases',
  GALLERY: 'ds_gallery'
};

export const contentService = {
  getData: <T>(key: string, initial: T): T => {
    if (typeof window === 'undefined') return initial;
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : initial;
  },
  setData: <T>(key: string, data: T) => {
    localStorage.setItem(key, JSON.stringify(data));
  },

  // Settings
  getSettings: () => contentService.getData<ClinicSettings>(KEYS.SETTINGS, DEFAULT_SETTINGS),
  saveSettings: (settings: ClinicSettings) => contentService.setData(KEYS.SETTINGS, settings),

  // Hero
  getHero: () => contentService.getData<HeroContent>(KEYS.HERO, DEFAULT_HERO),
  saveHero: (hero: HeroContent) => contentService.setData(KEYS.HERO, hero),

  // Journey
  getJourney: () => contentService.getData<JourneyStep[]>(KEYS.JOURNEY, INITIAL_JOURNEY),
  saveJourney: (steps: JourneyStep[]) => contentService.setData(KEYS.JOURNEY, steps),

  // Assessment
  getAssessment: () => contentService.getData<AssessmentStep[]>(KEYS.ASSESSMENT, INITIAL_ASSESSMENT),
  saveAssessment: (steps: AssessmentStep[]) => contentService.setData(KEYS.ASSESSMENT, steps),

  // About
  getAbout: () => contentService.getData<AboutContent>(KEYS.ABOUT, DEFAULT_ABOUT),
  saveAbout: (about: AboutContent) => contentService.setData(KEYS.ABOUT, about),

  // Testimonials
  getTestimonials: () => contentService.getData<Testimonial[]>(KEYS.TESTIMONIALS, INITIAL_TESTIMONIALS),
  saveTestimonial: (testimonial: Testimonial) => {
    const items = contentService.getTestimonials();
    const index = items.findIndex(t => t.id === testimonial.id);
    if (index > -1) items[index] = testimonial;
    else items.push(testimonial);
    contentService.setData(KEYS.TESTIMONIALS, items);
  },
  deleteTestimonial: (id: string) => {
    const items = contentService.getTestimonials().filter(t => t.id !== id);
    contentService.setData(KEYS.TESTIMONIALS, items);
  },

  // Services, Tech, Leads, Cases, Gallery (Existing methods remain same)
  getServices: () => contentService.getData<Service[]>(KEYS.SERVICES, []),
  saveService: (service: Service) => {
    const services = contentService.getServices();
    const index = services.findIndex(s => s.id === service.id);
    if (index > -1) services[index] = service;
    else services.push(service);
    contentService.setData(KEYS.SERVICES, services);
  },
  deleteService: (id: string) => {
    const services = contentService.getServices().filter(s => s.id !== id);
    contentService.setData(KEYS.SERVICES, services);
  },
  getTech: () => contentService.getData<TechItem[]>(KEYS.TECH, []),
  saveTech: (item: TechItem) => {
    const tech = contentService.getTech();
    const index = tech.findIndex(t => t.id === item.id);
    if (index > -1) tech[index] = item;
    else tech.push(item);
    contentService.setData(KEYS.TECH, tech);
  },
  deleteTech: (id: string) => {
    const tech = contentService.getTech().filter(t => t.id !== id);
    contentService.setData(KEYS.TECH, tech);
  },
  getLeads: () => contentService.getData<Lead[]>(KEYS.LEADS, []),
  addLead: (lead: Omit<Lead, 'id' | 'status' | 'createdAt'>) => {
    const leads = contentService.getLeads();
    const newLead: Lead = { ...lead, id: Math.random().toString(36).substr(2, 9), status: 'new', createdAt: new Date().toISOString() };
    leads.unshift(newLead);
    contentService.setData(KEYS.LEADS, leads);
  },
  updateLeadStatus: (id: string, status: Lead['status']) => {
    const leads = contentService.getLeads();
    const index = leads.findIndex(l => l.id === id);
    if (index > -1) { leads[index].status = status; contentService.setData(KEYS.LEADS, leads); }
  },
  getCases: () => contentService.getData<CaseStudy[]>(KEYS.CASES, []),
  saveCase: (caseStudy: CaseStudy) => {
    const cases = contentService.getCases();
    const index = cases.findIndex(c => c.id === caseStudy.id);
    if (index > -1) cases[index] = caseStudy;
    else cases.push(caseStudy);
    contentService.setData(KEYS.CASES, cases);
  },
  deleteCase: (id: string) => {
    const cases = contentService.getCases().filter(c => c.id !== id);
    contentService.setData(KEYS.CASES, cases);
  },
  getGallery: () => contentService.getData<GalleryImage[]>(KEYS.GALLERY, []),
  saveGalleryImage: (image: GalleryImage) => {
    const gallery = contentService.getGallery();
    const index = gallery.findIndex(g => g.id === image.id);
    if (index > -1) gallery[index] = image;
    else gallery.push(image);
    contentService.setData(KEYS.GALLERY, gallery);
  },
  deleteGalleryImage: (id: string) => {
    const gallery = contentService.getGallery().filter(g => g.id !== id);
    contentService.setData(KEYS.GALLERY, gallery);
  }
};