"use client";

// Types
export interface SectionHeader {
  title: string;
  subtitle: string;
}

export interface SectionConfig {
  id: string;
  name: string;
  isVisible: boolean;
  layout: 'default' | 'alternate' | 'compact';
  spacingTop: number; // 0 to 10 scale
  spacingBottom: number; // 0 to 10 scale
}

export interface SiteTheme {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  borderRadius: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
  horizontalPadding: number; // 1 to 5 scale
}

export interface SiteVersion {
  id: string;
  timestamp: string;
  name: string;
  data: {
    sections: SectionConfig[];
    theme: SiteTheme;
  };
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
  whatsappNotificationsEnabled: boolean;
  whatsappOwnerNumber: string;
  whatsappApiKey: string;
}

export interface HeroContent {
  title: string;
  subtitle: string;
  image: string;
  ctaText: string;
  secondaryCtaText: string;
  hasVideo: boolean;
  videoUrl: string;
}

export interface JourneyStep {
  id: string;
  title: string;
  desc: string;
  image: string;
}

export interface JourneyCtaContent {
  badge: string;
  title: string;
  description: string;
  buttonText: string;
}

export interface AssessmentStep {
  id: string;
  question: string;
  options: string[];
}

export interface AssessmentSuccessContent {
  title: string;
  description: string;
  buttonText: string;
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

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface FooterContent {
  ctaTitle: string;
  ctaSubtitle: string;
  ctaDesc: string;
  ctaButtonText: string;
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
  expectations: string[];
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
  type?: 'appointment' | 'newsletter' | 'discovery';
  answers?: { question: string; answer: string }[];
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

export interface BookingFormContent {
  badge: string;
  title: string;
  description: string;
  buttonText: string;
}

// Initial Data
const DEFAULT_SETTINGS: ClinicSettings = {
  name: "The Dental Studio",
  tagline: "Dental Excellence",
  phone: "+91 98765 43210",
  email: "care@thedentalstudio.com",
  address: "Suite 402, Medical Plaza, Hyderabad",
  whatsapp: "919876543210",
  googleReviewsUrl: "https://maps.google.com",
  heroTitle: "A Smile That. Feels Like You.",
  heroSubtitle: "Expert cosmetic dentistry designed to enhance your natural beauty. We focus on texture, light, and personality.",
  showStickyCTA: true,
  whatsappNotificationsEnabled: false,
  whatsappOwnerNumber: "",
  whatsappApiKey: ""
};

const DEFAULT_THEME: SiteTheme = {
  primaryColor: "#0f172a", // Slate 900
  secondaryColor: "#64748b", // Slate 500
  accentColor: "#fbbf24", // Amber 400
  borderRadius: "xl",
  horizontalPadding: 3
};

const DEFAULT_SECTIONS: SectionConfig[] = [
  { id: 'hero', name: 'Hero', isVisible: true, layout: 'default', spacingTop: 0, spacingBottom: 5 },
  { id: 'journey', name: 'Journey', isVisible: true, layout: 'default', spacingTop: 5, spacingBottom: 5 },
  { id: 'services', name: 'Services', isVisible: true, layout: 'default', spacingTop: 5, spacingBottom: 5 },
  { id: 'results', name: 'Results', isVisible: true, layout: 'default', spacingTop: 5, spacingBottom: 5 },
  { id: 'assessment', name: 'Discovery', isVisible: true, layout: 'default', spacingTop: 5, spacingBottom: 5 },
  { id: 'tech', name: 'Technology', isVisible: true, layout: 'default', spacingTop: 5, spacingBottom: 5 },
  { id: 'about', name: 'About', isVisible: true, layout: 'default', spacingTop: 5, spacingBottom: 5 },
  { id: 'testimonials', name: 'Voices', isVisible: true, layout: 'default', spacingTop: 5, spacingBottom: 5 },
  { id: 'faq', name: 'FAQ', isVisible: true, layout: 'default', spacingTop: 5, spacingBottom: 5 },
  { id: 'contact', name: 'Contact', isVisible: true, layout: 'default', spacingTop: 5, spacingBottom: 5 }
];

const DEFAULT_HERO: HeroContent = {
  title: "A Smile That. Feels Like You.",
  subtitle: "Expert cosmetic dentistry designed to enhance your natural beauty. We focus on texture, light, and personality.",
  image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800",
  ctaText: "Book Consultation",
  secondaryCtaText: "View Gallery",
  hasVideo: true,
  videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
};

const INITIAL_JOURNEY: JourneyStep[] = [
  { id: '1', title: "The Discovery", desc: "We listen to your goals and use 3D scans to show you what's possible.", image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=400" },
  { id: '2', title: "The Preview", desc: "Try on your new smile. We create a temporary version so you can see and feel the result.", image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=400" },
  { id: '3', title: "The Reveal", desc: "Your custom-crafted smile is placed with precision. You leave with a look that is uniquely yours.", image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=400" }
];

const DEFAULT_JOURNEY_CTA: JourneyCtaContent = {
  badge: "Book Your Visit",
  title: "Ready to begin your transformation?",
  description: "Schedule your initial consultation today and take the first step towards the smile you've always wanted.",
  buttonText: "Start Your Journey"
};

const INITIAL_ASSESSMENT: AssessmentStep[] = [
  { id: '1', question: "What would you like to improve?", options: ["The color of my teeth", "The shape or alignment", "Replacing a missing tooth", "A complete makeover"] },
  { id: '2', question: "What is most important to you?", options: ["A natural look", "A bright 'Hollywood' look", "Fixing pain or function", "Speed of treatment"] },
  { id: '3', question: "How can we best help you today?", options: ["I'm ready to book a visit", "I want a price estimate", "I have a few questions first"] }
];

const DEFAULT_ASSESSMENT_SUCCESS: AssessmentSuccessContent = {
  title: "Discovery Complete",
  description: "We've analyzed your preferences. A patient coordinator will contact you within 24 hours.",
  buttonText: "Return to Studio"
};

const DEFAULT_ABOUT: AboutContent = {
  title: "Expert Care. Personal Touch.",
  subtitle: "The Clinic",
  description: "We believe that great dentistry is built on trust. Our clinic is a space where you are heard, your concerns are validated, and your treatment is never rushed.",
  quote: "Our goal is to provide dentistry that is as beautiful as it is functional. We treat every patient with the same care we would give our own family.",
  quoteAuthor: "The Clinical Team"
};

const INITIAL_TESTIMONIALS: Testimonial[] = [
  { id: '1', name: "Ananya Sharma", role: "Fashion Designer", text: "I was terrified of dentists until I found The Dental Studio. The technology they use is mind-blowing.", rating: 5, image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150" },
  { id: '2', name: "Vikram Malhotra", role: "CEO, Tech Solutions", text: "The smile makeover changed how I present myself in boardrooms. It's not just dentistry; it's a confidence booster.", rating: 5, image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150&h=150" },
  { id: '3', name: "Priya Reddy", role: "Architect", text: "The attention to detail is unparalleled. My veneers look so natural, even my friends couldn't tell!", rating: 5, image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150&h=150" },
  { id: '4', name: "Rahul Verma", role: "Software Engineer", text: "Pain-free treatment and a very professional team. Highly recommended for anyone with dental anxiety.", rating: 5, image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150&h=150" },
  { id: '5', name: "Sanya Gupta", role: "Influencer", text: "The best dental experience I've ever had. The studio feels more like a spa than a clinic.", rating: 5, image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150&h=150" },
  { id: '6', name: "Arjun Kapoor", role: "Entrepreneur", text: "Efficient, high-tech, and results that speak for themselves. My smile has never looked better.", rating: 5, image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150&h=150" }
];

const INITIAL_FAQS: FAQItem[] = [
  { id: '1', question: "How long do porcelain veneers last?", answer: "With proper care and regular checkups, porcelain veneers typically last between 10 to 15 years. They are highly durable and resistant to staining." },
  { id: '2', question: "Is the treatment painful?", answer: "We prioritize patient comfort. Most procedures are performed under local anesthesia, and we offer sedation options for anxious patients. Our goal is a completely pain-free experience." },
  { id: '3', question: "Do you offer flexible payment plans?", answer: "Yes, we partner with several healthcare financing providers to offer interest-free EMI options, making luxury dentistry accessible." }
];

const DEFAULT_FOOTER: FooterContent = {
  ctaTitle: "Ready to transform your smile?",
  ctaSubtitle: "Limited Slots Available",
  ctaDesc: "Join over 5,000+ happy patients who trust us with their dental health and aesthetics.",
  ctaButtonText: "Book Consultation",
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
  { id: '1', title: "Smile Design", desc: "See your new smile in 3D before we even touch a tooth. We use advanced digital mapping to ensure perfect symmetry and natural aesthetics.", icon: "Smile", image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=600", size: "lg", color: "bg-blue-500/20 text-blue-200", expectations: ['Personalized consultation', 'Advanced digital mapping', 'Pain-free procedure', 'Long-lasting results'] },
  { id: '2', title: "Natural Veneers", desc: "Ultra-thin ceramics that mimic real enamel texture. Our veneers are hand-crafted to match your unique facial features and personality.", icon: "Shield", image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=600", size: "sm", color: "bg-slate-500/20 text-slate-200", expectations: ['Hand-crafted ceramics', 'Natural enamel texture', 'Minimal tooth preparation', 'Stain-resistant finish'] },
  { id: '3', title: "Gentle Implants", desc: "Computer-guided precision for faster healing. We offer minimally invasive implant solutions that restore both function and confidence.", icon: "Sparkles", image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=600", size: "sm", color: "bg-emerald-500/20 text-emerald-200", expectations: ['Computer-guided placement', 'Minimally invasive', 'Natural-looking crowns', 'Lifetime durability'] }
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
    longDesc: "This patient presented with multiple missing teeth and severe wear. We utilized digital smile design to plan a full mouth reconstruction using a combination of zirconia crowns and dental implants.",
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
    longDesc: "A complete smile makeover using 10 porcelain veneers. The goal was to correct minor crowding and discoloration while maintaining a natural, non-artificial look.",
    before: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800",
    after: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800",
    duration: "2 Weeks",
    complexity: "Moderate"
  }
];

const INITIAL_GALLERY: GalleryImage[] = [
  { id: '1', url: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800", caption: "Modern Consultation Room", category: "Clinic" },
  { id: '2', url: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800", caption: "Advanced Sterilization Lab", category: "Clinic" },
  { id: '3', url: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800", caption: "Patient Comfort Lounge", category: "Clinic" },
  { id: '4', url: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800", caption: "Digital Imaging Suite", category: "Clinic" }
];

const DEFAULT_BOOKING_FORM: BookingFormContent = {
  badge: "Priority Booking",
  title: "Request an Appointment",
  description: "We'll get back to you within 2 hours during business hours to finalize your visit.",
  buttonText: "Confirm Request"
};

// Storage Keys
const KEYS = {
  SETTINGS: 'ds_settings',
  THEME: 'ds_theme',
  SECTIONS_CONFIG: 'ds_sections_config',
  VERSIONS: 'ds_versions',
  HERO: 'ds_hero',
  JOURNEY: 'ds_journey',
  JOURNEY_CTA: 'ds_journey_cta',
  ASSESSMENT: 'ds_assessment',
  ASSESSMENT_SUCCESS: 'ds_assessment_success',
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
  FAQS: 'ds_faqs',
  FAQS_HEADER: 'ds_faqs_header',
  CONTACT_HEADER: 'ds_contact_header',
  BOOKING_FORM: 'ds_booking_form',
  FOOTER: 'ds_footer'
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

  // Theme & Layout Config
  getTheme: () => contentService.getData<SiteTheme>(KEYS.THEME, DEFAULT_THEME),
  saveTheme: (theme: SiteTheme) => contentService.setData(KEYS.THEME, theme),
  
  getSectionsConfig: () => contentService.getData<SectionConfig[]>(KEYS.SECTIONS_CONFIG, DEFAULT_SECTIONS),
  saveSectionsConfig: (config: SectionConfig[]) => contentService.setData(KEYS.SECTIONS_CONFIG, config),

  // Version History
  getVersions: () => contentService.getData<SiteVersion[]>(KEYS.VERSIONS, []),
  saveVersion: (name: string) => {
    const versions = contentService.getVersions();
    const newVersion: SiteVersion = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString(),
      name,
      data: {
        sections: contentService.getSectionsConfig(),
        theme: contentService.getTheme()
      }
    };
    versions.unshift(newVersion);
    contentService.setData(KEYS.VERSIONS, versions.slice(0, 10)); // Keep last 10
    return newVersion;
  },
  restoreVersion: (id: string) => {
    const versions = contentService.getVersions();
    const version = versions.find(v => v.id === id);
    if (version) {
      contentService.saveSectionsConfig(version.data.sections);
      contentService.saveTheme(version.data.theme);
      return true;
    }
    return false;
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
  getJourneyCta: () => contentService.getData<JourneyCtaContent>(KEYS.JOURNEY_CTA, DEFAULT_JOURNEY_CTA),
  saveJourneyCta: (content: JourneyCtaContent) => contentService.setData(KEYS.JOURNEY_CTA, content),

  // Assessment
  getAssessment: () => contentService.getData<AssessmentStep[]>(KEYS.ASSESSMENT, INITIAL_ASSESSMENT),
  saveAssessment: (steps: AssessmentStep[]) => contentService.setData(KEYS.ASSESSMENT, steps),
  getAssessmentSuccess: () => contentService.getData<AssessmentSuccessContent>(KEYS.ASSESSMENT_SUCCESS, DEFAULT_ASSESSMENT_SUCCESS),
  saveAssessmentSuccess: (content: AssessmentSuccessContent) => contentService.setData(KEYS.ASSESSMENT_SUCCESS, content),

  // About
  getAbout: () => contentService.getData<AboutContent>(KEYS.ABOUT, DEFAULT_ABOUT),
  saveAbout: (about: AboutContent) => contentService.setData(KEYS.ABOUT, about),

  // Services
  getServicesHeader: () => contentService.getData<SectionHeader>(KEYS.SERVICES_HEADER, { title: "High Tech. Human Touch.", subtitle: "Our Expertise" }),
  saveServicesHeader: (header: SectionHeader) => contentService.setData(KEYS.SERVICES_HEADER, header),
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

  // Tech
  getTechHeader: () => contentService.getData<SectionHeader>(KEYS.TECH_HEADER, { title: "Modern Standards. Proven Results.", subtitle: "The Clinical Edge" }),
  saveTechHeader: (header: SectionHeader) => contentService.setData(KEYS.TECH_HEADER, header),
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

  // Cases
  getCasesHeader: () => contentService.getData<SectionHeader>(KEYS.CASES_HEADER, { title: "Artful Smiles. Proven Results.", subtitle: "Clinical Artistry" }),
  saveCasesHeader: (header: SectionHeader) => contentService.setData(KEYS.CASES_HEADER, header),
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

  // Testimonials
  getTestimonialsHeader: () => contentService.getData<SectionHeader>(KEYS.TESTIMONIALS_HEADER, { title: "Patient Stories. Real Voices.", subtitle: "Patient Stories" }),
  saveTestimonialsHeader: (header: SectionHeader) => contentService.setData(KEYS.TESTIMONIALS_HEADER, header),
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

  // FAQs
  getFAQsHeader: () => contentService.getData<SectionHeader>(KEYS.FAQS_HEADER, { title: "Common Questions. Clear Answers.", subtitle: "FAQ" }),
  saveFAQsHeader: (header: SectionHeader) => contentService.setData(KEYS.FAQS_HEADER, header),
  getFAQs: () => contentService.getData<FAQItem[]>(KEYS.FAQS, INITIAL_FAQS),
  saveFAQs: (faqs: FAQItem[]) => contentService.setData(KEYS.FAQS, faqs),

  // Contact
  getContactHeader: () => contentService.getData<SectionHeader>(KEYS.CONTACT_HEADER, { title: "Your Best Smile. Starts Now.", subtitle: "Secure Your Slot" }),
  saveContactHeader: (header: SectionHeader) => contentService.setData(KEYS.CONTACT_HEADER, header),
  getBookingForm: () => contentService.getData<BookingFormContent>(KEYS.BOOKING_FORM, DEFAULT_BOOKING_FORM),
  saveBookingForm: (form: BookingFormContent) => contentService.setData(KEYS.BOOKING_FORM, form),

  // Footer
  getFooter: () => contentService.getData<FooterContent>(KEYS.FOOTER, DEFAULT_FOOTER),
  saveFooter: (footer: FooterContent) => contentService.setData(KEYS.FOOTER, footer),

  // WhatsApp Notifications Helper
  sendWhatsAppNotification: async (message: string) => {
    const settings = contentService.getSettings();
    if (!settings.whatsappNotificationsEnabled || !settings.whatsappOwnerNumber || !settings.whatsappApiKey) return;

    try {
      const url = `https://api.callmebot.com/whatsapp.php?phone=${settings.whatsappOwnerNumber}&text=${encodeURIComponent(message)}&apikey=${settings.whatsappApiKey}`;
      await fetch(url, { mode: 'no-cors' });
    } catch (error) {
      console.error("WhatsApp notification failed:", error);
    }
  },

  // Leads
  getLeads: () => contentService.getData<Lead[]>(KEYS.LEADS, []),
  addLead: (lead: Omit<Lead, 'id' | 'status' | 'createdAt'>) => {
    const leads = contentService.getLeads();
    const newLead: Lead = { ...lead, id: Math.random().toString(36).substr(2, 9), status: 'new', createdAt: new Date().toISOString() };
    leads.unshift(newLead);
    contentService.setData(KEYS.LEADS, leads);

    const msg = `*New Appointment Request*\n\n*Name:* ${lead.name}\n*Phone:* ${lead.phone}\n*Service:* ${lead.service}\n*Message:* ${lead.message || 'N/A'}`;
    contentService.sendWhatsAppNotification(msg);
  },
  addNewsletterLead: (email: string) => {
    const leads = contentService.getLeads();
    const newLead: Lead = { 
      id: Math.random().toString(36).substr(2, 9), 
      name: 'Newsletter Subscriber',
      phone: 'N/A',
      service: 'Newsletter',
      message: `Email: ${email}`,
      status: 'new', 
      createdAt: new Date().toISOString(),
      type: 'newsletter'
    };
    leads.unshift(newLead);
    contentService.setData(KEYS.LEADS, leads);

    const msg = `*New Newsletter Signup*\n\n*Email:* ${email}`;
    contentService.sendWhatsAppNotification(msg);
  },
  addDiscoveryLead: (contact: { name: string; phone: string }, answers: { question: string; answer: string }[]) => {
    const leads = contentService.getLeads();
    const newLead: Lead = { 
      id: Math.random().toString(36).substr(2, 9), 
      name: contact.name,
      phone: contact.phone,
      service: 'Smile Discovery',
      status: 'new', 
      createdAt: new Date().toISOString(),
      type: 'discovery',
      answers
    };
    leads.unshift(newLead);
    contentService.setData(KEYS.LEADS, leads);

    const answersStr = answers.map(a => `• ${a.question}: ${a.answer}`).join('\n');
    const msg = `*New Smile Discovery Result*\n\n*Name:* ${contact.name}\n*Phone:* ${contact.phone}\n\n*Answers:*\n${answersStr}`;
    contentService.sendWhatsAppNotification(msg);
  },
  updateLeadStatus: (id: string, status: Lead['status']) => {
    const leads = contentService.getLeads();
    const index = leads.findIndex(l => l.id === id);
    if (index > -1) { leads[index].status = status; contentService.setData(KEYS.LEADS, leads); }
  },
  deleteLead: (id: string) => {
    const leads = contentService.getLeads().filter(l => l.id !== id);
    contentService.setData(KEYS.LEADS, leads);
  },
  deleteLeads: (ids: string[]) => {
    const leads = contentService.getLeads().filter(l => !ids.includes(l.id));
    contentService.setData(KEYS.LEADS, leads);
  },

  // Gallery
  getGallery: () => contentService.getData<GalleryImage[]>(KEYS.GALLERY, INITIAL_GALLERY),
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