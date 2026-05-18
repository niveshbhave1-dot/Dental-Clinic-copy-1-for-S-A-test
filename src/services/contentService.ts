"use client";

// Types
export interface SectionHeader {
  title: string;
  subtitle: string;
  description?: string;
  ctaText?: string;
  ctaLink?: string;
}

export interface SectionConfig {
  id: string;
  name: string;
  isVisible: boolean;
  layout: 'default' | 'alternate' | 'compact';
  spacingTop: number;
  spacingBottom: number;
}

export interface SiteTheme {
  primaryColor: string;
  secondaryColor: string;
  accentColor: string;
  borderRadius: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
  horizontalPadding: number;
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
  showStickyCTA?: boolean;
  whatsappNotificationsEnabled: boolean;
  whatsappOwnerNumber: string;
  whatsappApiKey: string;
}

export interface NavbarContent {
  logoText: string;
  logoSubtext: string;
  logoImage?: string;
  ctaText: string;
  links: { label: string; href: string }[];
}

export interface HeroContent {
  tag: string;
  title: string;
  subtitle: string;
  image: string;
  ctaText: string;
  ctaLink: string;
  secondaryCtaText: string;
  secondaryCtaLink: string;
  hasVideo: boolean;
  videoUrl: string;
  statsTitle: string;
  statsSubtext: string;
}

export interface JourneyStep {
  id: string;
  title: string;
  desc: string;
  image: string;
}

export interface JourneyContent {
  tag: string;
  title: string;
  description: string;
  steps: JourneyStep[];
  ctaBadge: string;
  ctaTitle: string;
  ctaDescription: string;
  ctaButtonText: string;
  ctaButtonLink: string;
}

export interface AssessmentStep {
  id: string;
  question: string;
  options: string[];
}

export interface AssessmentContent {
  tag: string;
  title: string;
  description: string;
  steps: AssessmentStep[];
  successTitle: string;
  successDescription: string;
  successButtonText: string;
}

export interface AboutContent {
  tag: string;
  title: string;
  description: string;
  image1: string;
  image2: string;
  quote: string;
  quoteAuthor: string;
  features: { icon: string; text: string }[];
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
  ctaTag: string;
  ctaTitle: string;
  ctaDesc: string;
  ctaButtonText: string;
  ctaButtonLink: string;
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

export interface Doctor {
  id: string;
  name: string;
  role: string;
  qualifications: string;
  experience: string;
  bio: string;
  image: string;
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
  showStickyCTA: true,
  whatsappNotificationsEnabled: false,
  whatsappOwnerNumber: "",
  whatsappApiKey: ""
};

const DEFAULT_NAVBAR: NavbarContent = {
  logoText: "STUDIO",
  logoSubtext: "Dental Excellence",
  ctaText: "Book Your Visit",
  links: [
    { label: 'Services', href: '#services' },
    { label: 'The Clinic', href: '#about' },
    { label: 'Results', href: '#results' },
    { label: 'Contact', href: '#contact' }
  ]
};

const DEFAULT_HERO: HeroContent = {
  tag: "Now Accepting New Patients",
  title: "A Smile That. Feels Like You.",
  subtitle: "Expert cosmetic dentistry designed to enhance your natural beauty. We focus on texture, light, and personality.",
  image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800",
  ctaText: "Book Consultation",
  ctaLink: "#contact",
  secondaryCtaText: "View Portfolio",
  secondaryCtaLink: "/portfolio?tab=clinic",
  hasVideo: true,
  videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
  statsTitle: "500+ Happy Patients",
  statsSubtext: "Rated 4.9/5 on Google"
};

const DEFAULT_SERVICES: Service[] = [
  { id: '1', title: "Smile Design", desc: "A comprehensive approach to creating your perfect smile using digital mapping and custom veneers.", icon: "Sparkles", image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=600", size: 'lg', color: 'bg-amber-500/10 text-amber-600', expectations: ["Digital Preview", "Custom Craftsmanship", "Natural Results"] },
  { id: '2', title: "Dental Implants", desc: "Permanent, natural-looking replacements for missing teeth that restore both function and confidence.", icon: "Shield", image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=600", size: 'sm', color: 'bg-blue-500/10 text-blue-600', expectations: ["Titanium Strength", "Bone Preservation", "Lifetime Solution"] },
  { id: '3', title: "Invisalign", desc: "Straighten your teeth discreetly with clear, removable aligners tailored to your unique dental structure.", icon: "Heart", image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=600", size: 'sm', color: 'bg-rose-500/10 text-rose-600', expectations: ["Nearly Invisible", "Removable", "Predictable Results"] }
];

const DEFAULT_DOCTORS: Doctor[] = [
  { id: '1', name: "Dr. Ananya Sharma", role: "Lead Cosmetic Dentist", qualifications: "MDS (Prosthodontics), BDS", experience: "15+ Years Experience", bio: "Specializing in natural-looking veneers and full smile reconstructions with a focus on facial harmony and aesthetic precision.", image: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?auto=format&fit=crop&q=80&w=800" },
  { id: '2', name: "Dr. Rohan Malhotra", role: "Implant Specialist", qualifications: "MDS (Oral Surgery), BDS", experience: "12+ Years Experience", bio: "Expert in complex dental implants and bone grafting, dedicated to restoring function and confidence through advanced surgical techniques.", image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?auto=format&fit=crop&q=80&w=800" },
  { id: '3', name: "Dr. Vikram Mehta", role: "Orthodontist", qualifications: "MDS (Orthodontics), BDS", experience: "10+ Years Experience", bio: "Specialist in digital orthodontics and clear aligner therapy, helping patients achieve perfectly aligned smiles with minimal discomfort.", image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?auto=format&fit=crop&q=80&w=800" }
];

const DEFAULT_CASES: CaseStudy[] = [
  { id: '1', title: "Full Smile Makeover", category: "Cosmetic", shortDesc: "Complete transformation using 10 upper porcelain veneers.", longDesc: "Patient wanted to address discoloration and uneven edges. We used ultra-thin porcelain veneers to create a natural, bright smile.", before: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=600", after: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=600", duration: "2 Weeks", complexity: "Moderate" },
  { id: '2', title: "Gap Closure", category: "Orthodontics", shortDesc: "Closing a midline diastema with Invisalign.", longDesc: "Using a series of clear aligners, we closed the gap between the front teeth in just 6 months.", before: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=600", after: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=600", duration: "6 Months", complexity: "Simple" }
];

const DEFAULT_TECH: TechItem[] = [
  { id: '1', title: "3D Intraoral Scanner", desc: "No more messy impressions. We capture a precise digital map of your teeth in seconds.", icon: "Monitor", image: "", color: "bg-blue-500/10 text-blue-600" },
  { id: '2', title: "Digital Smile Design", desc: "See your results before we even start. We use software to plan your perfect smile.", icon: "Sparkles", image: "", color: "bg-amber-500/10 text-amber-600" }
];

const DEFAULT_TESTIMONIALS: Testimonial[] = [
  { id: '1', name: "Sarah Jenkins", role: "Patient", text: "The most comfortable dental experience I've ever had. My new smile looks so natural and I couldn't be happier with the results!", rating: 5, image: "https://i.pravatar.cc/150?u=sarah" },
  { id: '2', name: "Michael Chen", role: "Patient", text: "Professional, high-tech, and very caring. Highly recommend for anyone nervous about the dentist. They really take their time.", rating: 5, image: "https://i.pravatar.cc/150?u=michael" },
  { id: '3', name: "Elena Rodriguez", role: "Patient", text: "I traveled from out of state for my veneers and it was worth every mile. The attention to detail is simply unmatched.", rating: 5, image: "https://i.pravatar.cc/150?u=elena" },
  { id: '4', name: "David Thompson", role: "Patient", text: "The Invisalign process was so smooth. I finished my treatment 2 months early and my teeth look perfect.", rating: 5, image: "https://i.pravatar.cc/150?u=david" },
  { id: '5', name: "Jessica Wu", role: "Patient", text: "Finally found a dentist that understands aesthetics. They didn't just fix my teeth, they designed a smile that fits my face.", rating: 5, image: "https://i.pravatar.cc/150?u=jessica" },
  { id: '6', name: "Robert Miller", role: "Patient", text: "The technology here is incredible. Being able to see a 3D scan of my mouth instantly made the whole process so clear.", rating: 5, image: "https://i.pravatar.cc/150?u=robert" }
];

const DEFAULT_GALLERY: GalleryImage[] = [
  { id: 'g1', url: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800", caption: "Modern Treatment Suite", category: "Clinic" },
  { id: 'g2', url: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=800", caption: "Advanced Diagnostics", category: "Clinic" },
  { id: 'g3', url: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800", caption: "Patient Comfort Lounge", category: "Clinic" },
  { id: 'g4', url: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800", caption: "Sterilization Center", category: "Clinic" },
  { id: 'g5', url: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800", caption: "Consultation Room", category: "Clinic" },
  { id: 'g6', url: "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&q=80&w=800", caption: "Digital Lab", category: "Clinic" }
];

const DEFAULT_FAQS: FAQItem[] = [
  { id: '1', question: "How long does a smile makeover take?", answer: "Most smile makeovers can be completed in just 2-3 visits over a period of 2 weeks." },
  { id: '2', question: "Is cosmetic dentistry painful?", answer: "We use advanced numbing techniques and offer sedation options to ensure your treatment is completely pain-free." },
  { id: '3', question: "Do you offer payment plans or accept insurance?", answer: "Yes, we offer flexible interest-free payment plans and work with most major insurance providers to ensure your treatment is accessible." }
];

const DEFAULT_JOURNEY: JourneyContent = {
  tag: "The Patient Experience",
  title: "A Seamless Path to. Exceptional Dental Care.",
  description: "Regardless of your needs, we've refined our process to ensure your visit is comfortable, transparent, and tailored to your health goals.",
  steps: [
    { id: '1', title: "The Discovery", desc: "We listen to your goals and use 3D scans to show you what's possible.", image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=400" },
    { id: '2', title: "The Preview", desc: "Try on your new smile. We create a temporary version so you can see and feel the result.", image: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=400" },
    { id: '3', title: "The Reveal", desc: "Your custom-crafted smile is placed with precision. You leave with a look that is uniquely yours.", image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=400" }
  ],
  ctaBadge: "Book Your Visit",
  ctaTitle: "Ready to begin your transformation?",
  ctaDescription: "Schedule your initial consultation today and take the first step towards the smile you've always wanted.",
  ctaButtonText: "Start Your Journey",
  ctaButtonLink: "#contact"
};

const DEFAULT_ASSESSMENT: AssessmentContent = {
  tag: "Interactive Discovery",
  title: "Your Future. Smile Visualized.",
  description: "Take a moment to define your goals. Our specialists use these insights to craft a treatment plan as unique as your signature.",
  steps: [
    { id: '1', question: "What would you like to improve?", options: ["The color of my teeth", "The shape or alignment", "Replacing a missing tooth", "A complete makeover"] },
    { id: '2', question: "What is most important to you?", options: ["A natural look", "A bright 'Hollywood' look", "Fixing pain or function", "Speed of treatment"] },
    { id: '3', question: "How can we best help you today?", options: ["I'm ready to book a visit", "I want a price estimate", "I have a few questions first"] }
  ],
  successTitle: "Discovery Complete",
  successDescription: "We've analyzed your preferences. A patient coordinator will contact you within 24 hours.",
  successButtonText: "Return to Studio"
};

const DEFAULT_ABOUT: AboutContent = {
  tag: "The Clinic",
  title: "Expert Care. Personal Touch.",
  description: "We believe that great dentistry is built on trust. Our clinic is a space where you are heard, your concerns are validated, and your treatment is never rushed.",
  image1: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=400",
  image2: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=400",
  quote: "Our goal is to provide dentistry that is as beautiful as it is functional. We treat every patient with the same care we would give our own family.",
  quoteAuthor: "The Clinical Team",
  features: [
    { icon: "Star", text: "Personalized Attention" },
    { icon: "CheckCircle2", text: "Transparent Pricing" },
    { icon: "Shield", text: "Strict Hygiene Protocols" },
    { icon: "Heart", text: "Comfort-Focused" }
  ]
};

const DEFAULT_FOOTER: FooterContent = {
  ctaTag: "Limited Slots Available",
  ctaTitle: "Ready to transform your smile?",
  ctaDesc: "Join over 5,000+ happy patients who trust us with their dental health and aesthetics.",
  ctaButtonText: "Book Consultation",
  ctaButtonLink: "#contact",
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

const DEFAULT_THEME: SiteTheme = {
  primaryColor: "#0f172a",
  secondaryColor: "#64748b",
  accentColor: "#fbbf24",
  borderRadius: "xl",
  horizontalPadding: 3
};

const DEFAULT_SECTIONS: SectionConfig[] = [
  { id: 'hero', name: 'Hero', isVisible: true, layout: 'default', spacingTop: 0, spacingBottom: 5 },
  { id: 'journey', name: 'Journey', isVisible: true, layout: 'default', spacingTop: 5, spacingBottom: 5 },
  { id: 'services', name: 'Services', isVisible: true, layout: 'default', spacingTop: 5, spacingBottom: 5 },
  { id: 'results', name: 'Results', isVisible: true, layout: 'default', spacingTop: 5, spacingBottom: 5 },
  { id: 'assessment', name: 'Discovery', isVisible: true, layout: 'default', spacingTop: 5, spacingBottom: 5 },
  { id: 'doctors', name: 'Medical Team', isVisible: true, layout: 'default', spacingTop: 5, spacingBottom: 5 },
  { id: 'tech', name: 'Technology', isVisible: true, layout: 'default', spacingTop: 5, spacingBottom: 5 },
  { id: 'about', name: 'About', isVisible: true, layout: 'default', spacingTop: 5, spacingBottom: 5 },
  { id: 'testimonials', name: 'Voices', isVisible: true, layout: 'default', spacingTop: 5, spacingBottom: 5 },
  { id: 'faq', name: 'FAQ', isVisible: true, layout: 'default', spacingTop: 5, spacingBottom: 5 },
  { id: 'contact', name: 'Contact', isVisible: true, layout: 'default', spacingTop: 5, spacingBottom: 5 }
];

// Storage Keys
const KEYS = {
  SETTINGS: 'ds_settings',
  THEME: 'ds_theme',
  SECTIONS_CONFIG: 'ds_sections_config',
  VERSIONS: 'ds_versions',
  NAVBAR: 'ds_navbar',
  HERO: 'ds_hero',
  JOURNEY: 'ds_journey_v2',
  ASSESSMENT: 'ds_assessment_v2',
  ABOUT: 'ds_about_v2',
  SERVICES_HEADER: 'ds_services_header_v2',
  TECH_HEADER: 'ds_tech_header_v2',
  CASES_HEADER: 'ds_cases_header_v2',
  DOCTORS_HEADER: 'ds_doctors_header_v2',
  TESTIMONIALS_HEADER: 'ds_testimonials_header_v2',
  FAQS_HEADER: 'ds_faqs_header_v2',
  CONTACT_HEADER: 'ds_contact_header_v2',
  BOOKING_FORM: 'ds_booking_form',
  FOOTER: 'ds_footer_v2',
  SERVICES: 'ds_services',
  TECH: 'ds_tech',
  DOCTORS: 'ds_doctors',
  LEADS: 'ds_leads',
  CASES: 'ds_cases',
  GALLERY: 'ds_gallery',
  TESTIMONIALS: 'ds_testimonials',
  FAQS: 'ds_faqs'
};

export const contentService = {
  getData: <T>(key: string, initial: T): T => {
    if (typeof window === 'undefined') return initial;
    const saved = localStorage.getItem(key);
    if (!saved) return initial;
    try {
      const parsed = JSON.parse(saved);
      if (typeof parsed === 'object' && parsed !== null && Object.keys(parsed).length === 0) return initial;
      return parsed;
    } catch (e) {
      return initial;
    }
  },
  setData: <T>(key: string, data: T) => {
    localStorage.setItem(key, JSON.stringify(data));
  },

  // Theme & Layout
  getTheme: () => contentService.getData<SiteTheme>(KEYS.THEME, DEFAULT_THEME),
  saveTheme: (theme: SiteTheme) => contentService.setData(KEYS.THEME, theme),
  getSectionsConfig: () => contentService.getData<SectionConfig[]>(KEYS.SECTIONS_CONFIG, DEFAULT_SECTIONS),
  saveSectionsConfig: (config: SectionConfig[]) => contentService.setData(KEYS.SECTIONS_CONFIG, config),
  getVersions: () => contentService.getData<SiteVersion[]>(KEYS.VERSIONS, []),
  saveVersion: (name: string) => {
    const versions = contentService.getVersions();
    const newVersion: SiteVersion = {
      id: Math.random().toString(36).substr(2, 9),
      timestamp: new Date().toISOString(),
      name,
      data: { sections: contentService.getSectionsConfig(), theme: contentService.getTheme() }
    };
    versions.unshift(newVersion);
    contentService.setData(KEYS.VERSIONS, versions.slice(0, 10));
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

  // Global Settings
  getSettings: () => contentService.getData<ClinicSettings>(KEYS.SETTINGS, DEFAULT_SETTINGS),
  saveSettings: (settings: ClinicSettings) => contentService.setData(KEYS.SETTINGS, settings),

  // Navbar
  getNavbar: () => contentService.getData<NavbarContent>(KEYS.NAVBAR, DEFAULT_NAVBAR),
  saveNavbar: (navbar: NavbarContent) => contentService.setData(KEYS.NAVBAR, navbar),

  // Hero
  getHero: () => contentService.getData<HeroContent>(KEYS.HERO, DEFAULT_HERO),
  saveHero: (hero: HeroContent) => contentService.setData(KEYS.HERO, hero),

  // Journey
  getJourney: () => contentService.getData<JourneyContent>(KEYS.JOURNEY, DEFAULT_JOURNEY),
  saveJourney: (journey: JourneyContent) => contentService.setData(KEYS.JOURNEY, journey),

  // Assessment
  getAssessment: () => contentService.getData<AssessmentContent>(KEYS.ASSESSMENT, DEFAULT_ASSESSMENT),
  saveAssessment: (assessment: AssessmentContent) => contentService.setData(KEYS.ASSESSMENT, assessment),

  // About
  getAbout: () => contentService.getData<AboutContent>(KEYS.ABOUT, DEFAULT_ABOUT),
  saveAbout: (about: AboutContent) => contentService.setData(KEYS.ABOUT, about),

  // Section Headers
  getServicesHeader: () => contentService.getData<SectionHeader>(KEYS.SERVICES_HEADER, { title: "High Tech. Human Touch.", subtitle: "Our Expertise", description: "We combine clinical excellence with a warm, patient-focused approach.", ctaText: "View All Treatments", ctaLink: "/portfolio?tab=services" }),
  saveServicesHeader: (header: SectionHeader) => contentService.setData(KEYS.SERVICES_HEADER, header),
  
  getTechHeader: () => contentService.getData<SectionHeader>(KEYS.TECH_HEADER, { title: "Modern Standards. Proven Results.", subtitle: "The Clinical Edge", description: "Our studio is equipped with the latest dental technology for precise diagnostics and pain-free treatments.", ctaText: "Explore Our Tech", ctaLink: "/portfolio?tab=tech" }),
  saveTechHeader: (header: SectionHeader) => contentService.setData(KEYS.TECH_HEADER, header),
  
  getCasesHeader: () => contentService.getData<SectionHeader>(KEYS.CASES_HEADER, { title: "Artful Smiles. Proven Results.", subtitle: "Clinical Artistry", description: "See the real transformations we've achieved for our patients.", ctaText: "View All Case Studies", ctaLink: "/portfolio?tab=cases" }),
  saveCasesHeader: (header: SectionHeader) => contentService.setData(KEYS.CASES_HEADER, header),

  getDoctorsHeader: () => contentService.getData<SectionHeader>(KEYS.DOCTORS_HEADER, { title: "Clinical Excellence. Personal Care.", subtitle: "The Specialists", description: "Meet the dedicated professionals behind your transformation.", ctaText: "Meet Our Full Team", ctaLink: "/portfolio?tab=team" }),
  saveDoctorsHeader: (header: SectionHeader) => contentService.setData(KEYS.DOCTORS_HEADER, header),
  
  getTestimonialsHeader: () => contentService.getData<SectionHeader>(KEYS.TESTIMONIALS_HEADER, { title: "Patient Stories. Real Voices.", subtitle: "Patient Stories", description: "Hear from those who have experienced the Dental Studio difference.", ctaText: "Read Google Reviews", ctaLink: "https://google.com" }),
  saveTestimonialsHeader: (header: SectionHeader) => contentService.setData(KEYS.TESTIMONIALS_HEADER, header),
  
  getFAQsHeader: () => contentService.getData<SectionHeader>(KEYS.FAQS_HEADER, { title: "Common Questions. Clear Answers.", subtitle: "FAQ", description: "Everything you need to know before your first visit." }),
  saveFAQsHeader: (header: SectionHeader) => contentService.setData(KEYS.FAQS_HEADER, header),
  
  getContactHeader: () => contentService.getData<SectionHeader>(KEYS.CONTACT_HEADER, { title: "Your Best Smile. Starts Now.", subtitle: "Secure Your Slot", description: "Ready to begin? Contact us today to schedule your consultation." }),
  saveContactHeader: (header: SectionHeader) => contentService.setData(KEYS.CONTACT_HEADER, header),

  // Footer
  getFooter: () => contentService.getData<FooterContent>(KEYS.FOOTER, DEFAULT_FOOTER),
  saveFooter: (footer: FooterContent) => contentService.setData(KEYS.FOOTER, footer),

  // Booking Form
  getBookingForm: () => contentService.getData<BookingFormContent>(KEYS.BOOKING_FORM, { badge: "Priority Booking", title: "Request an Appointment", description: "We'll get back to you within 2 hours during business hours.", buttonText: "Confirm Request" }),
  saveBookingForm: (form: BookingFormContent) => contentService.setData(KEYS.BOOKING_FORM, form),

  // Collections
  getServices: () => contentService.getData<Service[]>(KEYS.SERVICES, DEFAULT_SERVICES),
  saveService: (service: Service) => {
    const items = contentService.getServices();
    const index = items.findIndex(i => i.id === service.id);
    if (index > -1) items[index] = service; else items.push(service);
    contentService.setData(KEYS.SERVICES, items);
  },
  deleteService: (id: string) => contentService.setData(KEYS.SERVICES, contentService.getServices().filter(i => i.id !== id)),

  getTech: () => contentService.getData<TechItem[]>(KEYS.TECH, DEFAULT_TECH),
  saveTech: (item: TechItem) => {
    const items = contentService.getTech();
    const index = items.findIndex(i => i.id === item.id);
    if (index > -1) items[index] = item; else items.push(item);
    contentService.setData(KEYS.TECH, items);
  },
  deleteTech: (id: string) => contentService.setData(KEYS.TECH, contentService.getTech().filter(i => i.id !== id)),

  getDoctors: () => contentService.getData<Doctor[]>(KEYS.DOCTORS, DEFAULT_DOCTORS),
  saveDoctor: (item: Doctor) => {
    const items = contentService.getDoctors();
    const index = items.findIndex(i => i.id === item.id);
    if (index > -1) items[index] = item; else items.push(item);
    contentService.setData(KEYS.DOCTORS, items);
  },
  deleteDoctor: (id: string) => contentService.setData(KEYS.DOCTORS, contentService.getDoctors().filter(i => i.id !== id)),

  getCases: () => contentService.getData<CaseStudy[]>(KEYS.CASES, DEFAULT_CASES),
  saveCase: (item: CaseStudy) => {
    const items = contentService.getCases();
    const index = items.findIndex(i => i.id === item.id);
    if (index > -1) items[index] = item; else items.push(item);
    contentService.setData(KEYS.CASES, items);
  },
  deleteCase: (id: string) => contentService.setData(KEYS.CASES, contentService.getCases().filter(i => i.id !== id)),

  getTestimonials: () => contentService.getData<Testimonial[]>(KEYS.TESTIMONIALS, DEFAULT_TESTIMONIALS),
  saveTestimonial: (item: Testimonial) => {
    const items = contentService.getTestimonials();
    const index = items.findIndex(i => i.id === item.id);
    if (index > -1) items[index] = item; else items.push(item);
    contentService.setData(KEYS.TESTIMONIALS, items);
  },
  deleteTestimonial: (id: string) => contentService.setData(KEYS.TESTIMONIALS, contentService.getTestimonials().filter(i => i.id !== id)),

  getFAQs: () => contentService.getData<FAQItem[]>(KEYS.FAQS, DEFAULT_FAQS),
  saveFAQs: (items: FAQItem[]) => contentService.setData(KEYS.FAQS, items),

  getGallery: () => contentService.getData<GalleryImage[]>(KEYS.GALLERY, DEFAULT_GALLERY),
  saveGalleryImage: (item: GalleryImage) => {
    const items = contentService.getGallery();
    const index = items.findIndex(i => i.id === item.id);
    if (index > -1) items[index] = item; else items.push(item);
    contentService.setData(KEYS.GALLERY, items);
  },
  deleteGalleryImage: (id: string) => contentService.setData(KEYS.GALLERY, contentService.getGallery().filter(i => i.id !== id)),

  // Leads
  getLeads: () => contentService.getData<Lead[]>(KEYS.LEADS, []),
  addLead: (lead: Omit<Lead, 'id' | 'status' | 'createdAt'>) => {
    const leads = contentService.getLeads();
    const newLead: Lead = { ...lead, id: Math.random().toString(36).substr(2, 9), status: 'new', createdAt: new Date().toISOString() };
    leads.unshift(newLead);
    contentService.setData(KEYS.LEADS, leads);
    contentService.sendWhatsAppNotification(`*New Appointment Request*\n\n*Name:* ${lead.name}\n*Phone:* ${lead.phone}\n*Service:* ${lead.service}`);
  },
  addNewsletterLead: (email: string) => {
    const leads = contentService.getLeads();
    leads.unshift({ id: Math.random().toString(36).substr(2, 9), name: 'Newsletter Subscriber', phone: 'N/A', service: 'Newsletter', message: `Email: ${email}`, status: 'new', createdAt: new Date().toISOString(), type: 'newsletter' });
    contentService.setData(KEYS.LEADS, leads);
    contentService.sendWhatsAppNotification(`*New Newsletter Signup*\n\n*Email:* ${email}`);
  },
  addDiscoveryLead: (contact: { name: string; phone: string }, answers: { question: string; answer: string }[]) => {
    const leads = contentService.getLeads();
    leads.unshift({ id: Math.random().toString(36).substr(2, 9), name: contact.name, phone: contact.phone, service: 'Smile Discovery', status: 'new', createdAt: new Date().toISOString(), type: 'discovery', answers });
    contentService.setData(KEYS.LEADS, leads);
    contentService.sendWhatsAppNotification(`*New Smile Discovery Result*\n\n*Name:* ${contact.name}\n*Phone:* ${contact.phone}`);
  },
  updateLeadStatus: (id: string, status: Lead['status']) => {
    const leads = contentService.getLeads();
    const index = leads.findIndex(l => l.id === id);
    if (index > -1) { leads[index].status = status; contentService.setData(KEYS.LEADS, leads); }
  },
  deleteLead: (id: string) => contentService.setData(KEYS.LEADS, contentService.getLeads().filter(l => l.id !== id)),
  deleteLeads: (ids: string[]) => contentService.setData(KEYS.LEADS, contentService.getLeads().filter(l => !ids.includes(l.id))),

  sendWhatsAppNotification: async (message: string) => {
    const settings = contentService.getSettings();
    if (!settings.whatsappNotificationsEnabled || !settings.whatsappOwnerNumber || !settings.whatsappApiKey) return;
    try {
      const url = `https://api.callmebot.com/whatsapp.php?phone=${settings.whatsappOwnerNumber}&text=${encodeURIComponent(message)}&apikey=${settings.whatsappApiKey}`;
      await fetch(url, { mode: 'no-cors' });
    } catch (error) { console.error("WhatsApp notification failed:", error); }
  }
};