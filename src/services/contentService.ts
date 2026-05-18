"use client";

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
  workingHours: string;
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
  private settings: ClinicSettings = {
    name: "Aura Dental",
    tagline: "Artistry in Dentistry",
    phone: "+91 98765 43210",
    email: "hello@auradental.com",
    address: "123 Design District, Mumbai, MH",
    workingHours: "Mon - Sat: 10 AM - 8 PM"
  };

  private contactHeader: SectionHeader = {
    title: "Let's Create Your. Perfect Smile",
    subtitle: "Get in Touch"
  };

  private bookingForm: BookingFormContent = {
    badge: "Priority Booking",
    title: "Request a Visit",
    description: "Fill out the form below and our team will reach out to schedule your consultation.",
    buttonText: "Send Request"
  };

  private footer: FooterContent = {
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
  };

  getSettings() { return this.settings; }
  getContactHeader() { return this.contactHeader; }
  getBookingForm() { return this.bookingForm; }
  getFooter() { return this.footer; }

  // Mock methods for leads
  getLeads() {
    const saved = localStorage.getItem('aura_leads');
    return saved ? JSON.parse(saved) : [];
  }

  addLead(lead: any) {
    const leads = this.getLeads();
    const newLead = { ...lead, id: Date.now(), status: 'new', createdAt: new Date().toISOString() };
    localStorage.setItem('aura_leads', JSON.stringify([newLead, ...leads]));
  }

  addNewsletterLead(email: string) {
    const leads = this.getLeads();
    const newLead = { email, name: 'Newsletter Sub', service: 'Newsletter', id: Date.now(), status: 'new', createdAt: new Date().toISOString() };
    localStorage.setItem('aura_leads', JSON.stringify([newLead, ...leads]));
  }

  // Mock methods for other content
  getCases() { return []; }
  getGallery() { return []; }
  getTech() { return []; }
  getHero() {
    return {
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
    };
  }
}

export const contentService = new ContentService();