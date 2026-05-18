"use client";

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
  order: number;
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
  name: string;
  timestamp: string;
  data: any;
}

export interface HeroContent {
  title: string;
  subtitle: string;
  tag: string;
  ctaText: string;
  ctaLink: string;
  secondaryCtaText: string;
  secondaryCtaLink: string;
  image: string;
  statsTitle: string;
  statsSubtext: string;
  hasVideo: boolean;
  videoUrl: string;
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

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface Service {
  id: string;
  title: string;
  desc: string;
  icon: string;
  image: string;
  color: string;
  expectations: string[];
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
  complexity: string;
}

export interface GalleryImage {
  id: string;
  url: string;
  caption: string;
  category: string;
}

export interface TechItem {
  id: string;
  title: string;
  desc: string;
  icon: string;
  color: string;
}

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email?: string;
  service: string;
  message?: string;
  status: 'new' | 'contacted' | 'completed';
  type: 'appointment' | 'discovery' | 'newsletter';
  createdAt: string;
  answers?: { question: string; answer: string }[];
}

export interface ClinicSettings {
  name: string;
  tagline: string;
  phone: string;
  email: string;
  address: string;
  workingHours: string;
  whatsapp: string;
  googleReviewsUrl: string;
  showStickyCTA: boolean;
  whatsappNotificationsEnabled: boolean;
  whatsappOwnerNumber: string;
  whatsappApiKey: string;
}

export interface NavbarContent {
  logoText: string;
  logoSubtext: string;
  logoImage: string;
  ctaText: string;
  links: { label: string; href: string }[];
}

export interface BookingFormContent {
  badge: string;
  title: string;
  description: string;
  buttonText: string;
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

class ContentService {
  private storageKey = 'ds_content_data';

  private defaultData = {
    settings: {
      name: "Aura Dental",
      tagline: "Artistry in Dentistry",
      phone: "+91 98765 43210",
      email: "hello@auradental.com",
      address: "123 Design District, Mumbai, MH",
      workingHours: "Mon - Sat: 10 AM - 8 PM",
      whatsapp: "919876543210",
      googleReviewsUrl: "https://google.com",
      showStickyCTA: true,
      whatsappNotificationsEnabled: false,
      whatsappOwnerNumber: "",
      whatsappApiKey: ""
    },
    theme: {
      primaryColor: "#0f172a",
      secondaryColor: "#f8fafc",
      accentColor: "#fbbf24",
      borderRadius: "xl",
      horizontalPadding: 3
    },
    sections: [
      { id: 'hero', name: 'Hero Banner', isVisible: true, order: 0, layout: 'default', spacingTop: 0, spacingBottom: 4 },
      { id: 'journey', name: 'Signature Journey', isVisible: true, order: 1, layout: 'default', spacingTop: 4, spacingBottom: 4 },
      { id: 'services', name: 'Treatments', isVisible: true, order: 2, layout: 'default', spacingTop: 4, spacingBottom: 4 },
      { id: 'results', name: 'Case Studies', isVisible: true, order: 3, layout: 'default', spacingTop: 4, spacingBottom: 4 },
      { id: 'assessment', name: 'Smile Discovery', isVisible: true, order: 4, layout: 'default', spacingTop: 4, spacingBottom: 4 },
      { id: 'tech', name: 'Technology', isVisible: true, order: 5, layout: 'default', spacingTop: 4, spacingBottom: 4 },
      { id: 'about', name: 'About Studio', isVisible: true, order: 6, layout: 'default', spacingTop: 4, spacingBottom: 4 },
      { id: 'testimonials', name: 'Patient Voices', isVisible: true, order: 7, layout: 'default', spacingTop: 4, spacingBottom: 4 },
      { id: 'faq', name: 'FAQ', isVisible: true, order: 8, layout: 'default', spacingTop: 4, spacingBottom: 4 },
      { id: 'contact', name: 'Contact', isVisible: true, order: 9, layout: 'default', spacingTop: 4, spacingBottom: 0 }
    ],
    navbar: {
      logoText: "AURA",
      logoSubtext: "DENTAL STUDIO",
      logoImage: "",
      ctaText: "Book Visit",
      links: [
        { label: "Journey", href: "#journey" },
        { label: "Treatments", href: "#services" },
        { label: "Results", href: "#results" },
        { label: "About", href: "#about" }
      ]
    },
    hero: {
      title: "The Art of. Modern Dentistry",
      subtitle: "Experience a new standard of dental care where technology meets artistry for a truly radiant smile.",
      tag: "Now Accepting New Patients",
      ctaText: "Book Appointment",
      ctaLink: "#contact",
      secondaryCtaText: "View Gallery",
      secondaryCtaLink: "/gallery",
      image: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80",
      statsTitle: "5000+",
      statsSubtext: "Happy Patients",
      hasVideo: true,
      videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
    },
    journey: {
      tag: "The Aura Experience",
      title: "Your Journey to. Perfection",
      description: "We've refined the dental experience into a seamless, three-step process designed for your comfort and results.",
      steps: [
        { id: '1', title: 'Discovery', desc: 'A comprehensive digital scan and consultation to map your unique smile goals.', image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=600' },
        { id: '2', title: 'Design', desc: 'Using 3D technology, we craft a preview of your new smile for your approval.', image: 'https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=600' },
        { id: '3', title: 'Delivery', desc: 'Precise, pain-free application of your custom restorations in a luxury setting.', image: 'https://images.unsplash.com/photo-1445527815219-ecbfec67492e?auto=format&fit=crop&q=80&w=600' }
      ],
      ctaBadge: "Start Today",
      ctaTitle: "Ready for your transformation?",
      ctaDescription: "Book your initial discovery session and see what's possible.",
      ctaButtonText: "Begin Journey",
      ctaButtonLink: "#contact"
    },
    servicesHeader: { title: "Curated. Treatments", subtitle: "Our Expertise", description: "Specialized care tailored to your unique dental needs." },
    casesHeader: { title: "Real. Transformations", subtitle: "Case Studies", description: "See the life-changing results we've achieved for our patients." },
    assessment: {
      tag: "Smile Discovery",
      title: "Find Your. Perfect Smile",
      description: "Answer a few questions to receive a personalized treatment recommendation.",
      steps: [
        { id: '1', question: "What is your primary goal?", options: ["Whiter Smile", "Straighter Teeth", "Replace Missing Teeth", "General Health"] },
        { id: '2', question: "How soon do you want results?", options: ["Immediately", "Within 6 Months", "No Rush"] }
      ],
      successTitle: "Discovery Complete",
      successDescription: "We've analyzed your goals. Our team will reach out with a custom plan.",
      successButtonText: "Back to Home"
    },
    techHeader: { title: "Precision. Technology", subtitle: "Clinical Excellence", description: "We invest in the world's most advanced dental tools for your comfort." },
    about: {
      tag: "The Studio",
      title: "Where Art Meets. Science",
      description: "Aura Dental is more than a clinic; it's a sanctuary for oral health and aesthetic excellence.",
      image1: "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=600",
      image2: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=600",
      quote: "Our mission is to redefine the dental experience through empathy and innovation.",
      quoteAuthor: "Dr. Julian Aura",
      features: [{ icon: "Star", text: "Award Winning" }, { icon: "Shield", text: "Safe & Sterile" }]
    },
    testimonialsHeader: { title: "Patient. Stories", subtitle: "5-Star Excellence", description: "Hear from those who have experienced the Aura difference.", ctaText: "Read Google Reviews", ctaLink: "https://google.com" },
    faqsHeader: { title: "Common. Questions", subtitle: "FAQ", description: "Everything you need to know about our studio and treatments." },
    contactHeader: { title: "Let's Create Your. Perfect Smile", subtitle: "Get in Touch" },
    bookingForm: {
      badge: "Priority Booking",
      title: "Request a Visit",
      description: "Fill out the form below and our team will reach out to schedule your consultation.",
      buttonText: "Send Request"
    },
    footer: {
      ctaTag: "Ready to Transform?",
      ctaTitle: "Start Your Journey to a Radiant Smile Today",
      ctaDesc: "Join hundreds of patients who have discovered the perfect blend of art and science in dental care.",
      ctaButtonText: "Book Consultation",
      ctaButtonLink: "#contact",
      description: "A boutique dental studio dedicated to the art of smile design and advanced restorative care.",
      instagram: "https://instagram.com",
      facebook: "https://facebook.com",
      linkedin: "https://linkedin.com",
      newsletterTitle: "Stay Inspired",
      newsletterDesc: "Get the latest updates on dental trends and studio news.",
      copyright: "All rights reserved.",
      links: [
        { label: "Smile Design", href: "#services" },
        { label: "Dental Implants", href: "#services" },
        { label: "Invisalign", href: "#services" },
        { label: "Oral Health", href: "#services" }
      ]
    },
    services: [
      { id: '1', title: 'Smile Design', desc: 'Custom veneers and bonding for a flawless look.', icon: 'Sparkles', image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=600', color: 'bg-amber-50 text-amber-600', expectations: ['Natural look', '2-3 visits'] }
    ],
    cases: [],
    gallery: [],
    tech: [],
    faqs: [
      { id: '1', question: "Is the treatment painful?", answer: "We use advanced numbing techniques to ensure a completely pain-free experience." }
    ],
    testimonials: [
      { id: '1', name: "Sarah J.", role: "Patient", text: "The best dental experience I've ever had. Truly luxury care.", rating: 5, image: "https://i.pravatar.cc/150?u=sarah" }
    ],
    leads: [],
    versions: []
  };

  private getData() {
    if (typeof window === 'undefined') return this.defaultData;
    const saved = localStorage.getItem(this.storageKey);
    if (!saved) {
      localStorage.setItem(this.storageKey, JSON.stringify(this.defaultData));
      return this.defaultData;
    }
    return JSON.parse(saved);
  }

  private saveData(data: any) {
    if (typeof window === 'undefined') return;
    localStorage.setItem(this.storageKey, JSON.stringify(data));
  }

  // Settings
  getSettings(): ClinicSettings { return this.getData().settings; }
  saveSettings(settings: ClinicSettings) {
    const data = this.getData();
    data.settings = settings;
    this.saveData(data);
  }

  // Theme
  getTheme(): SiteTheme { return this.getData().theme; }
  saveTheme(theme: SiteTheme) {
    const data = this.getData();
    data.theme = theme;
    this.saveData(data);
  }

  // Sections
  getSectionsConfig(): SectionConfig[] { return this.getData().sections; }
  saveSectionsConfig(sections: SectionConfig[]) {
    const data = this.getData();
    data.sections = sections;
    this.saveData(data);
  }

  // Navbar
  getNavbar(): NavbarContent { return this.getData().navbar; }
  saveNavbar(navbar: NavbarContent) {
    const data = this.getData();
    data.navbar = navbar;
    this.saveData(data);
  }

  // Hero
  getHero(): HeroContent { return this.getData().hero; }
  saveHero(hero: HeroContent) {
    const data = this.getData();
    data.hero = hero;
    this.saveData(data);
  }

  // Journey
  getJourney(): JourneyContent { return this.getData().journey; }
  saveJourney(journey: JourneyContent) {
    const data = this.getData();
    data.journey = journey;
    this.saveData(data);
  }

  // Headers
  getServicesHeader(): SectionHeader { return this.getData().servicesHeader; }
  saveServicesHeader(header: SectionHeader) {
    const data = this.getData();
    data.servicesHeader = header;
    this.saveData(data);
  }

  getCasesHeader(): SectionHeader { return this.getData().casesHeader; }
  saveCasesHeader(header: SectionHeader) {
    const data = this.getData();
    data.casesHeader = header;
    this.saveData(data);
  }

  getTechHeader(): SectionHeader { return this.getData().techHeader; }
  saveTechHeader(header: SectionHeader) {
    const data = this.getData();
    data.techHeader = header;
    this.saveData(data);
  }

  getTestimonialsHeader(): SectionHeader { return this.getData().testimonialsHeader; }
  saveTestimonialsHeader(header: SectionHeader) {
    const data = this.getData();
    data.testimonialsHeader = header;
    this.saveData(data);
  }

  getFAQsHeader(): SectionHeader { return this.getData().faqsHeader; }
  saveFAQsHeader(header: SectionHeader) {
    const data = this.getData();
    data.faqsHeader = header;
    this.saveData(data);
  }

  getContactHeader(): SectionHeader { return this.getData().contactHeader; }
  saveContactHeader(header: SectionHeader) {
    const data = this.getData();
    data.contactHeader = header;
    this.saveData(data);
  }

  // Assessment
  getAssessment(): AssessmentContent { return this.getData().assessment; }
  saveAssessment(assessment: AssessmentContent) {
    const data = this.getData();
    data.assessment = assessment;
    this.saveData(data);
  }

  // About
  getAbout(): AboutContent { return this.getData().about; }
  saveAbout(about: AboutContent) {
    const data = this.getData();
    data.about = about;
    this.saveData(data);
  }

  // Booking Form
  getBookingForm(): BookingFormContent { return this.getData().bookingForm; }
  saveBookingForm(form: BookingFormContent) {
    const data = this.getData();
    data.bookingForm = form;
    this.saveData(data);
  }

  // Footer
  getFooter(): FooterContent { return this.getData().footer; }
  saveFooter(footer: FooterContent) {
    const data = this.getData();
    data.footer = footer;
    this.saveData(data);
  }

  // Services
  getServices(): Service[] { return this.getData().services; }
  saveService(service: Service) {
    const data = this.getData();
    const index = data.services.findIndex((s: Service) => s.id === service.id);
    if (index > -1) data.services[index] = service;
    else data.services.push(service);
    this.saveData(data);
  }
  deleteService(id: string) {
    const data = this.getData();
    data.services = data.services.filter((s: Service) => s.id !== id);
    this.saveData(data);
  }

  // Cases
  getCases(): CaseStudy[] { return this.getData().cases; }
  saveCase(caseStudy: CaseStudy) {
    const data = this.getData();
    const index = data.cases.findIndex((c: CaseStudy) => c.id === caseStudy.id);
    if (index > -1) data.cases[index] = caseStudy;
    else data.cases.push(caseStudy);
    this.saveData(data);
  }
  deleteCase(id: string) {
    const data = this.getData();
    data.cases = data.cases.filter((c: CaseStudy) => c.id !== id);
    this.saveData(data);
  }

  // Gallery
  getGallery(): GalleryImage[] { return this.getData().gallery; }
  saveGalleryImage(image: GalleryImage) {
    const data = this.getData();
    data.gallery.push(image);
    this.saveData(data);
  }
  deleteGalleryImage(id: string) {
    const data = this.getData();
    data.gallery = data.gallery.filter((g: GalleryImage) => g.id !== id);
    this.saveData(data);
  }

  // Tech
  getTech(): TechItem[] { return this.getData().tech; }
  saveTech(tech: TechItem) {
    const data = this.getData();
    const index = data.tech.findIndex((t: TechItem) => t.id === tech.id);
    if (index > -1) data.tech[index] = tech;
    else data.tech.push(tech);
    this.saveData(data);
  }
  deleteTech(id: string) {
    const data = this.getData();
    data.tech = data.tech.filter((t: TechItem) => t.id !== id);
    this.saveData(data);
  }

  // FAQs
  getFAQs(): FAQItem[] { return this.getData().faqs; }
  saveFAQs(faqs: FAQItem[]) {
    const data = this.getData();
    data.faqs = faqs;
    this.saveData(data);
  }

  // Testimonials
  getTestimonials(): Testimonial[] { return this.getData().testimonials; }
  saveTestimonial(testimonial: Testimonial) {
    const data = this.getData();
    const index = data.testimonials.findIndex((t: Testimonial) => t.id === testimonial.id);
    if (index > -1) data.testimonials[index] = testimonial;
    else data.testimonials.push(testimonial);
    this.saveData(data);
  }
  deleteTestimonial(id: string) {
    const data = this.getData();
    data.testimonials = data.testimonials.filter((t: Testimonial) => t.id !== id);
    this.saveData(data);
  }

  // Leads
  getLeads(): Lead[] { return this.getData().leads; }
  addLead(lead: Partial<Lead>) {
    const data = this.getData();
    const newLead: Lead = {
      id: Math.random().toString(36).substr(2, 9),
      name: lead.name || 'Anonymous',
      phone: lead.phone || '',
      service: lead.service || 'General',
      status: 'new',
      type: 'appointment',
      createdAt: new Date().toISOString(),
      ...lead
    } as Lead;
    data.leads.unshift(newLead);
    this.saveData(data);
  }
  addDiscoveryLead(contact: { name: string; phone: string }, answers: { question: string; answer: string }[]) {
    this.addLead({ ...contact, answers, type: 'discovery', service: 'Smile Discovery' });
  }
  addNewsletterLead(email: string) {
    this.addLead({ email, name: 'Newsletter Subscriber', type: 'newsletter', service: 'Newsletter' });
  }
  updateLeadStatus(id: string, status: Lead['status']) {
    const data = this.getData();
    const lead = data.leads.find((l: Lead) => l.id === id);
    if (lead) lead.status = status;
    this.saveData(data);
  }
  deleteLead(id: string) {
    const data = this.getData();
    data.leads = data.leads.filter((l: Lead) => l.id !== id);
    this.saveData(data);
  }
  deleteLeads(ids: string[]) {
    const data = this.getData();
    data.leads = data.leads.filter((l: Lead) => !ids.includes(l.id));
    this.saveData(data);
  }

  // Versions
  getVersions(): SiteVersion[] { return this.getData().versions; }
  saveVersion(name: string) {
    const data = this.getData();
    const version: SiteVersion = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      timestamp: new Date().toISOString(),
      data: JSON.parse(JSON.stringify(data))
    };
    data.versions.unshift(version);
    this.saveData(data);
  }
  restoreVersion(id: string) {
    const data = this.getData();
    const version = data.versions.find((v: SiteVersion) => v.id === id);
    if (version) {
      const restoredData = { ...version.data, versions: data.versions };
      this.saveData(restoredData);
    }
  }
}

export const contentService = new ContentService();

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
  image: string;
}