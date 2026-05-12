"use client";

// Types
export interface NavLink {
  name: string;
  href: string;
}

export interface SectionHeader {
  title: string;
  subtitle: string;
}

export interface ClinicSettings {
  name: string;
  tagline: string;
  phone: string;
  email: string;
  address: string;
  whatsapp: string;
  googleReviewsUrl: string;
  heroTitle?: string;
  heroSubtitle?: string;
  showStickyCTA?: boolean;
  navLinks: NavLink[];
  ctaText: string;
  logoType: 'text' | 'image';
  logoImage?: string;
  navbarStyle: 'glass' | 'solid' | 'transparent';
  navbarWidth: 'full' | 'contained';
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

export interface FooterContent {
  description: string;
  instagram: string;
  facebook: string;
  linkedin: string;
  newsletterTitle: string;
  newsletterDesc: string;
  copyright: string;
  links: { label: string; href: string }[];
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

// Storage Keys
const KEYS = {
  SETTINGS: 'ds_settings',
  HERO: 'ds_hero',
  JOURNEY: 'ds_journey',
  ASSESSMENT: 'ds_assessment',
  ABOUT: 'ds_about',
  SERVICES: 'ds_services',
  SERVICES_HEADER: 'ds_services_header',
  TECH: 'ds_tech',
  TECH_HEADER: 'ds_tech_header',
  LEADS: 'ds_leads',
  CASES: 'ds_cases',
  CASES_HEADER: 'ds_cases_header',
  GALLERY: 'ds_gallery',
  TESTIMONIALS: 'ds_testimonials',
  TESTIMONIALS_HEADER: 'ds_testimonials_header',
  CONTACT_HEADER: 'ds_contact_header',
  FOOTER: 'ds_footer'
};

// Initial Data
const DEFAULT_SETTINGS: ClinicSettings = {
  name: "STUDIO",
  tagline: "Dental Excellence",
  phone: "+91 98765 43210",
  email: "care@thedentalstudio.com",
  address: "Suite 402, Medical Plaza, Hyderabad",
  whatsapp: "919876543210",
  googleReviewsUrl: "https://maps.google.com",
  heroTitle: "A Smile That Feels Like You.",
  heroSubtitle: "Expert cosmetic dentistry designed to enhance your natural beauty.",
  showStickyCTA: true,
  ctaText: "Book Your Visit",
  navLinks: [
    { name: 'Services', href: '#services' },
    { name: 'The Clinic', href: '#the-clinic' },
    { name: 'Results', href: '#results' },
    { name: 'Contact', href: '#contact' }
  ],
  logoType: 'text',
  navbarStyle: 'glass',
  navbarWidth: 'contained'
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
  quote: "Our goal is to provide dentistry that is as beautiful as it is functional. We treat every patient with the same care we would give our own family.",
  quoteAuthor: "The Clinical Team"
};

const INITIAL_TESTIMONIALS: Testimonial[] = [
  { id: '1', name: "Ananya Sharma", role: "Fashion Designer", text: "I was terrified of dentists until I found The Dental Studio. The technology they use is mind-blowing.", rating: 5, image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150" },
  { id: '2', name: "Vikram Malhotra", role: "CEO, Tech Solutions", text: "The smile makeover changed how I present myself in boardrooms. It's not just dentistry; it's a confidence booster.", rating: 5, image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150&h=150" },
  { id: '3', name: "Priya Reddy", role: "Architect", text: "The attention to detail is unparalleled. My veneers look so natural, even my friends couldn't tell!", rating: 5, image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150&h=150" }
];

const DEFAULT_FOOTER: FooterContent = {
  description: "Redefining the dental experience through art, science, and unparalleled patient care.",
  instagram: "https://instagram.com",
  facebook: "https://facebook.com",
  linkedin: "https://linkedin.com",
  newsletterTitle: "Newsletter",
  newsletterDesc: "Subscribe to receive dental health tips and exclusive studio updates.",
  copyright: "Crafted for excellence.",
  links: [
    { label: "Cosmetic Dentistry", href: "#" },
    { label: "Dental Implants", href: "#" },
    { label: "Orthodontics", href: "#" },
    { label: "Pediatric Care", href: "#" },
    { label: "Teeth Whitening", href: "#" }
  ]
};

const INITIAL_SERVICES: Service[] = [
  { id: '1', title: "Smile Design", desc: "See your new smile in 3D before we even touch a tooth.", icon: "Smile", image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=600", size: "lg", color: "bg-blue-500" },
  { id: '2', title: "Natural Veneers", desc: "Ultra-thin ceramics that mimic real enamel texture.", icon: "Shield", image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=600", size: "sm", color: "bg-slate-900" },
  { id: '3', title: "Gentle Implants", desc: "Computer-guided precision for faster healing.", icon: "Sparkles", image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=600", size: "sm", color: "bg-emerald-500" }
];

const INITIAL_TECH: TechItem[] = [
  { id: '1', title: "Digital Diagnostics", desc: "High-definition imaging for complete transparency.", icon: "Monitor", image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=600", color: "bg-blue-500/10 text-blue-600" },
  { id: '2', title: "Hospital-Grade Safety", desc: "Sterilization protocols that exceed international standards.", icon: "ShieldCheck", image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=600", color: "bg-emerald-500/10 text-emerald-600" },
  { id: '3', title: "3D Smile Preview", desc: "Visualize your final results before starting treatment.", icon: "Zap", image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=600", color: "bg-amber-500/10 text-amber-600" }
];

const INITIAL_CASES: CaseStudy[] = [
  {
    id: '1',
    title: "Full Mouth Rehabilitation",
    category: "Restorative",
    shortDesc: "A comprehensive approach to restoring both function and natural aesthetics.",
    longDesc: "This patient presented with multiple missing teeth and severe wear.",
    before: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800",
    after: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800",
    duration: "4 Months",
    complexity: "Complex"
  }
];

const INITIAL_GALLERY: GalleryImage[] = [
  { id: '1', url: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800", caption: "Modern Consultation Room", category: "Clinic" }
];

// Standalone helper functions to avoid any recursion or object reference issues
const _getData = <T>(key: string, initial: T): T => {
  if (typeof window === 'undefined') return initial;
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : initial;
  } catch (e) {
    console.error(`Error loading ${key} from localStorage:`, e);
    return initial;
  }
};

const _setData = <T>(key: string, data: T) => {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (e) {
    console.error(`Error saving ${key} to localStorage:`, e);
  }
};

export const contentService = {
  // Settings
  getSettings: () => _getData<ClinicSettings>(KEYS.SETTINGS, DEFAULT_SETTINGS),
  saveSettings: (settings: ClinicSettings) => _setData(KEYS.SETTINGS, settings),

  // Hero
  getHero: () => _getData<HeroContent>(KEYS.HERO, DEFAULT_HERO),
  saveHero: (hero: HeroContent) => _setData(KEYS.HERO, hero),

  // Journey
  getJourney: () => _getData<JourneyStep[]>(KEYS.JOURNEY, INITIAL_JOURNEY),
  saveJourney: (steps: JourneyStep[]) => _setData(KEYS.JOURNEY, steps),

  // Assessment
  getAssessment: () => _getData<AssessmentStep[]>(KEYS.ASSESSMENT, INITIAL_ASSESSMENT),
  saveAssessment: (steps: AssessmentStep[]) => _setData(KEYS.ASSESSMENT, steps),

  // About
  getAbout: () => _getData<AboutContent>(KEYS.ABOUT, DEFAULT_ABOUT),
  saveAbout: (about: AboutContent) => _setData(KEYS.ABOUT, about),

  // Services
  getServicesHeader: () => _getData<SectionHeader>(KEYS.SERVICES_HEADER, { title: "Modern Care, Human Touch.", subtitle: "Our Expertise" }),
  saveServicesHeader: (header: SectionHeader) => _setData(KEYS.SERVICES_HEADER, header),
  getServices: () => _getData<Service[]>(KEYS.SERVICES, INITIAL_SERVICES),
  saveService: (service: Service) => {
    const services = _getData<Service[]>(KEYS.SERVICES, INITIAL_SERVICES);
    const index = services.findIndex(s => s.id === service.id);
    if (index > -1) services[index] = service;
    else services.push(service);
    _setData(KEYS.SERVICES, services);
  },
  deleteService: (id: string) => {
    const services = _getData<Service[]>(KEYS.SERVICES, INITIAL_SERVICES).filter(s => s.id !== id);
    _setData(KEYS.SERVICES, services);
  },

  // Tech
  getTechHeader: () => _getData<SectionHeader>(KEYS.TECH_HEADER, { title: "Modern Standards. Proven Results.", subtitle: "The Clinical Edge" }),
  saveTechHeader: (header: SectionHeader) => _setData(KEYS.TECH_HEADER, header),
  getTech: () => _getData<TechItem[]>(KEYS.TECH, INITIAL_TECH),
  saveTech: (item: TechItem) => {
    const tech = _getData<TechItem[]>(KEYS.TECH, INITIAL_TECH);
    const index = tech.findIndex(t => t.id === item.id);
    if (index > -1) tech[index] = item;
    else tech.push(item);
    _setData(KEYS.TECH, tech);
  },
  deleteTech: (id: string) => {
    const tech = _getData<TechItem[]>(KEYS.TECH, INITIAL_TECH).filter(t => t.id !== id);
    _setData(KEYS.TECH, tech);
  },

  // Cases
  getCasesHeader: () => _getData<SectionHeader>(KEYS.CASES_HEADER, { title: "Real Results. Proven Transformations.", subtitle: "Clinical Artistry" }),
  saveCasesHeader: (header: SectionHeader) => _setData(KEYS.CASES_HEADER, header),
  getCases: () => _getData<CaseStudy[]>(KEYS.CASES, INITIAL_CASES),
  saveCase: (caseStudy: CaseStudy) => {
    const cases = _getData<CaseStudy[]>(KEYS.CASES, INITIAL_CASES);
    const index = cases.findIndex(c => c.id === caseStudy.id);
    if (index > -1) cases[index] = caseStudy;
    else cases.push(caseStudy);
    _setData(KEYS.CASES, cases);
  },
  deleteCase: (id: string) => {
    const cases = _getData<CaseStudy[]>(KEYS.CASES, INITIAL_CASES).filter(c => c.id !== id);
    _setData(KEYS.CASES, cases);
  },

  // Testimonials
  getTestimonialsHeader: () => _getData<SectionHeader>(KEYS.TESTIMONIALS_HEADER, { title: "Voices of Transformation.", subtitle: "Patient Stories" }),
  saveTestimonialsHeader: (header: SectionHeader) => _setData(KEYS.TESTIMONIALS_HEADER, header),
  getTestimonials: () => _getData<Testimonial[]>(KEYS.TESTIMONIALS, INITIAL_TESTIMONIALS),
  saveTestimonial: (testimonial: Testimonial) => {
    const items = _getData<Testimonial[]>(KEYS.TESTIMONIALS, INITIAL_TESTIMONIALS);
    const index = items.findIndex(t => t.id === testimonial.id);
    if (index > -1) items[index] = testimonial;
    else items.push(testimonial);
    _setData(KEYS.TESTIMONIALS, items);
  },
  deleteTestimonial: (id: string) => {
    const items = _getData<Testimonial[]>(KEYS.TESTIMONIALS, INITIAL_TESTIMONIALS).filter(t => t.id !== id);
    _setData(KEYS.TESTIMONIALS, items);
  },

  // Contact
  getContactHeader: () => _getData<SectionHeader>(KEYS.CONTACT_HEADER, { title: "Let's start your transformation.", subtitle: "Get in Touch" }),
  saveContactHeader: (header: SectionHeader) => _setData(KEYS.CONTACT_HEADER, header),

  // Footer
  getFooter: () => _getData<FooterContent>(KEYS.FOOTER, DEFAULT_FOOTER),
  saveFooter: (footer: FooterContent) => _setData(KEYS.FOOTER, footer),

  // Leads
  getLeads: () => _getData<Lead[]>(KEYS.LEADS, []),
  addLead: (lead: Omit<Lead, 'id' | 'status' | 'createdAt'>) => {
    const leads = _getData<Lead[]>(KEYS.LEADS, []);
    const newLead: Lead = { ...lead, id: Math.random().toString(36).substr(2, 9), status: 'new', createdAt: new Date().toISOString() };
    leads.unshift(newLead);
    _setData(KEYS.LEADS, leads);
  },
  updateLeadStatus: (id: string, status: Lead['status']) => {
    const leads = _getData<Lead[]>(KEYS.LEADS, []);
    const index = leads.findIndex(l => l.id === id);
    if (index > -1) { leads[index].status = status; _setData(KEYS.LEADS, leads); }
  },

  // Gallery
  getGallery: () => _getData<GalleryImage[]>(KEYS.GALLERY, INITIAL_GALLERY),
  saveGalleryImage: (image: GalleryImage) => {
    const gallery = _getData<GalleryImage[]>(KEYS.GALLERY, INITIAL_GALLERY);
    const index = gallery.findIndex(g => g.id === image.id);
    if (index > -1) gallery[index] = image;
    else gallery.push(image);
    _setData(KEYS.GALLERY, gallery);
  },
  deleteGalleryImage: (id: string) => {
    const gallery = _getData<GalleryImage[]>(KEYS.GALLERY, INITIAL_GALLERY).filter(g => g.id !== id);
    _setData(KEYS.GALLERY, gallery);
  }
};