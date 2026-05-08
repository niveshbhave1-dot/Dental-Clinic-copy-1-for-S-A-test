"use client";

// Types
export interface SiteConfig {
  clinicName: string;
  tagline: string;
  phone: string;
  email: string;
  address: string;
  heroTitle: string;
  heroSubtitle: string;
  primaryColor: string;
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
  desc: string;
  before: string;
  after: string;
  detailedDesc: string;
  duration: string;
  procedure: string[];
}

export interface GalleryImage {
  id: string;
  url: string;
  caption: string;
  category: string;
}

// Initial Data
const DEFAULT_CONFIG: SiteConfig = {
  clinicName: "The Dental Studio",
  tagline: "Dental Excellence",
  phone: "+91 98765 43210",
  email: "care@thedentalstudio.com",
  address: "Suite 402, Medical Plaza, Hyderabad",
  heroTitle: "A Smile That Feels Like You.",
  heroSubtitle: "Expert cosmetic dentistry designed to enhance your natural beauty. We focus on texture, light, and personality.",
  primaryColor: "#0f172a"
};

const INITIAL_SERVICES: Service[] = [
  {
    id: '1',
    title: "Smile Design",
    desc: "See your new smile in 3D before we even touch a tooth. No surprises, just predictable beauty.",
    icon: "Smile",
    image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=600",
    size: "lg",
    color: "bg-blue-500"
  },
  {
    id: '2',
    title: "Natural Veneers",
    desc: "Ultra-thin ceramics that mimic real enamel texture.",
    icon: "Shield",
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=600",
    size: "sm",
    color: "bg-slate-900"
  },
  {
    id: '3',
    title: "Gentle Implants",
    desc: "Computer-guided precision for faster healing.",
    icon: "Sparkles",
    image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=600",
    size: "sm",
    color: "bg-emerald-500"
  }
];

const INITIAL_CASES: CaseStudy[] = [
  {
    id: '1',
    title: "Full Mouth Rehabilitation",
    category: "Restorative",
    desc: "A comprehensive approach to restoring both function and natural aesthetics.",
    before: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800",
    after: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800",
    detailedDesc: "This patient presented with multiple missing teeth and severe wear. We utilized a combination of implants and porcelain crowns to restore full function and a youthful appearance.",
    duration: "4 Months",
    procedure: ["Digital Smile Design", "Guided Implant Placement", "Custom Zirconia Crowns"]
  },
  {
    id: '2',
    title: "Signature Porcelain Veneers",
    category: "Cosmetic",
    desc: "Hand-crafted ceramics designed to match natural tooth texture.",
    before: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800",
    after: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800",
    detailedDesc: "The goal was to correct minor crowding and discoloration. We used 8 ultra-thin porcelain veneers to create a brighter, more symmetrical smile while preserving natural tooth structure.",
    duration: "2 Weeks",
    procedure: ["Minimal Prep Veneers", "Shade Matching", "Digital Mockup"]
  }
];

const KEYS = {
  CONFIG: 'ds_config',
  SERVICES: 'ds_services',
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

  // Config
  getConfig: () => contentService.getData<SiteConfig>(KEYS.CONFIG, DEFAULT_CONFIG),
  saveConfig: (config: SiteConfig) => contentService.setData(KEYS.CONFIG, config),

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
    const newLead: Lead = {
      ...lead,
      id: Math.random().toString(36).substr(2, 9),
      status: 'new',
      createdAt: new Date().toISOString()
    };
    leads.unshift(newLead);
    contentService.setData(KEYS.LEADS, leads);
  },
  updateLeadStatus: (id: string, status: Lead['status']) => {
    const leads = contentService.getLeads();
    const index = leads.findIndex(l => l.id === id);
    if (index > -1) {
      leads[index].status = status;
      contentService.setData(KEYS.LEADS, leads);
    }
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
  }
};