"use client";

// Types
export interface ClinicSettings {
  name: string;
  tagline: string;
  heroTitle: string;
  heroSubtitle: string;
  phone: string;
  email: string;
  address: string;
  whatsapp: string;
}

export interface SectionContent {
  id: string;
  title: string;
  subtitle: string;
  description?: string;
  ctaText?: string;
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

export interface TechItem {
  id: string;
  title: string;
  desc: string;
  icon: string;
  color: string;
}

export interface GalleryImage {
  id: string;
  url: string;
  caption: string;
  category: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
  image: string;
}

// Initial Data
const DEFAULT_SETTINGS: ClinicSettings = {
  name: "The Dental Studio",
  tagline: "Dental Excellence",
  heroTitle: "A Smile That Feels Like You.",
  heroSubtitle: "Expert cosmetic dentistry designed to enhance your natural beauty. We focus on texture, light, and personality.",
  phone: "+91 98765 43210",
  email: "care@thedentalstudio.com",
  address: "Suite 402, Medical Plaza, Hyderabad",
  whatsapp: "919876543210"
};

const INITIAL_SECTIONS: SectionContent[] = [
  { id: 'services', title: 'Modern Care, Human Touch.', subtitle: 'Our Expertise', description: 'We combine world-class technology with a gentle, patient-first philosophy.' },
  { id: 'cases', title: 'Real Results. Proven Transformations.', subtitle: 'Clinical Artistry', description: 'Every smile we create is a balance of clinical precision and artistic vision.' },
  { id: 'tech', title: 'Modern Standards. Proven Results.', subtitle: 'The Clinical Edge', description: 'Technology is only as good as the hands that use it.' },
  { id: 'testimonials', title: 'Voices of Transformation.', subtitle: 'Patient Stories', description: 'Our patients travel from across the country for the unique experience.' }
];

const INITIAL_SERVICES: Service[] = [
  { id: '1', title: "Smile Design", desc: "See your new smile in 3D before we even touch a tooth.", icon: "Smile", image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=600", size: "lg", color: "bg-blue-500" },
  { id: '2', title: "Natural Veneers", desc: "Ultra-thin ceramics that mimic real enamel texture.", icon: "Shield", image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=600", size: "sm", color: "bg-slate-900" },
  { id: '3', title: "Gentle Implants", desc: "Computer-guided precision for faster healing.", icon: "Sparkles", image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=600", size: "sm", color: "bg-emerald-500" }
];

const INITIAL_CASES: CaseStudy[] = [
  {
    id: '1',
    title: "Full Mouth Rehabilitation",
    category: "Restorative",
    shortDesc: "A comprehensive approach to restoring both function and natural aesthetics.",
    longDesc: "This patient presented with multiple missing teeth and severe wear. We utilized digital smile design to plan a full mouth reconstruction using a combination of zirconia crowns and dental implants. The result restored 100% chewing function and a youthful appearance.",
    before: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800",
    after: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800",
    duration: "4 Months",
    complexity: "Complex"
  },
  {
    id: '2',
    title: "Signature Porcelain Veneers",
    category: "Cosmetic",
    shortDesc: "Hand-crafted ceramics designed to match natural tooth texture.",
    longDesc: "A smile makeover using 10 hand-layered porcelain veneers. We focused on creating a natural 'imperfection' that mimics real teeth, avoiding the artificial white look.",
    before: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800",
    after: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800",
    duration: "2 Weeks",
    complexity: "Moderate"
  }
];

const INITIAL_TECH: TechItem[] = [
  { id: '1', title: "Digital Diagnostics", desc: "High-definition imaging for complete transparency.", icon: "Monitor", color: "bg-blue-500/10 text-blue-600" },
  { id: '2', title: "Hospital-Grade Safety", desc: "Sterilization protocols that exceed standards.", icon: "ShieldCheck", color: "bg-emerald-500/10 text-emerald-600" }
];

const INITIAL_TESTIMONIALS: Testimonial[] = [
  { id: '1', name: "Ananya Sharma", role: "Fashion Designer", text: "I was terrified of dentists until I found The Dental Studio. Truly a different world of care.", rating: 5, image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150" }
];

// Storage Keys
const KEYS = {
  SETTINGS: 'ds_settings',
  SECTIONS: 'ds_sections',
  SERVICES: 'ds_services',
  LEADS: 'ds_leads',
  CASES: 'ds_cases',
  TECH: 'ds_tech',
  GALLERY: 'ds_gallery',
  TESTIMONIALS: 'ds_testimonials'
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

  // Settings & Sections
  getSettings: () => contentService.getData<ClinicSettings>(KEYS.SETTINGS, DEFAULT_SETTINGS),
  saveSettings: (settings: ClinicSettings) => contentService.setData(KEYS.SETTINGS, settings),
  getSections: () => contentService.getData<SectionContent[]>(KEYS.SECTIONS, INITIAL_SECTIONS),
  saveSection: (section: SectionContent) => {
    const sections = contentService.getSections();
    const index = sections.findIndex(s => s.id === section.id);
    if (index > -1) sections[index] = section;
    contentService.setData(KEYS.SECTIONS, sections);
  },

  // Services
  getServices: () => contentService.getData<Service[]>(KEYS.SERVICES, INITIAL_SERVICES),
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

  // Leads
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

  // Cases
  getCases: () => contentService.getData<CaseStudy[]>(KEYS.CASES, INITIAL_CASES),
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

  // Tech
  getTech: () => contentService.getData<TechItem[]>(KEYS.TECH, INITIAL_TECH),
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

  // Gallery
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
  },

  // Testimonials
  getTestimonials: () => contentService.getData<Testimonial[]>(KEYS.TESTIMONIALS, INITIAL_TESTIMONIALS),
  saveTestimonial: (testimonial: Testimonial) => {
    const testimonials = contentService.getTestimonials();
    const index = testimonials.findIndex(t => t.id === testimonial.id);
    if (index > -1) testimonials[index] = testimonial;
    else testimonials.push(testimonial);
    contentService.setData(KEYS.TESTIMONIALS, testimonials);
  },
  deleteTestimonial: (id: string) => {
    const testimonials = contentService.getTestimonials().filter(t => t.id !== id);
    contentService.setData(KEYS.TESTIMONIALS, testimonials);
  }
};