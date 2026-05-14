"use client";

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Stethoscope, Instagram, Facebook, Linkedin, Mail, Phone, MapPin, ArrowRight, Lock, ChevronUp } from 'lucide-react';
import { contentService, ClinicSettings, FooterContent } from '@/services/contentService';
import { showSuccess, showError } from '@/utils/toast';

const Footer = () => {
  const [settings, setSettings] = useState<ClinicSettings | null>(null);
  const [footer, setFooter] = useState<FooterContent | null>(null);
  const [email, setEmail] = useState('');

  useEffect(() => {
    setSettings(contentService.getSettings());
    setFooter(contentService.getFooter());
  }, []);

  const scrollToContact = (e: React.MouseEvent) => {
    e.preventDefault();
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) {
      showError("Please enter a valid email address.");
      return;
    }
    contentService.addNewsletterLead(email);
    showSuccess("Thank you for subscribing! You're on the list.");
    setEmail('');
  };

  if (!settings || !footer) return null;

  const renderCtaTitle = (title: string) => {
    if (title.toLowerCase().includes('your smile?')) {
      const main = title.split(/your smile?/i)[0].trim();
      return (
        <>
          <span className="block">{main}</span>
          <span className="block bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300 italic font-serif">your smile?</span>
        </>
      );
    }
    return title;
  };

  return (
    <footer className="bg-slate-950 text-white pt-24 pb-12 overflow-hidden relative">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-cyan-500/5 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-20 relative z-10">
        {/* CTA Section */}
        <div className="relative group mb-24">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-[32px] blur-xl opacity-50 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-[32px] p-8 md:p-12 lg:p-14 flex flex-col lg:flex-row items-center justify-between gap-8 lg:gap-12 overflow-hidden">
            <div className="absolute top-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl pointer-events-none" />
            
            <div className="max-w-xl text-center lg:text-left space-y-5 relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold text-blue-400 tracking-widest uppercase">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                </span>
                {footer.ctaSubtitle}
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
                {renderCtaTitle(footer.ctaTitle)}
              </h2>
              <p className="text-slate-400 text-base lg:text-lg leading-relaxed max-w-md mx-auto lg:mx-0">
                {footer.ctaDesc}
              </p>
            </div>
            
            <div className="relative z-10 flex flex-col items-center lg:items-end gap-4 w-full lg:w-auto">
              <button 
                onClick={scrollToContact}
                className="group relative bg-white text-slate-950 w-full sm:w-auto px-10 py-5 rounded-2xl font-bold text-base flex items-center justify-center gap-3 hover:bg-blue-50 transition-all shadow-[0_20px_50px_rgba(255,255,255,0.1)] hover:shadow-[0_20px_60px_rgba(59,130,246,0.2)] active:scale-95 border border-transparent hover:border-blue-200/50"
              >
                {footer.ctaButtonText}
                <ArrowRight className="group-hover:translate-x-1 transition-transform" size={18} />
              </button>
              <p className="text-[10px] text-slate-500 font-bold tracking-widest uppercase">No credit card required</p>
            </div>
          </div>
        </div>

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-24">
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <div className="bg-white p-2.5 rounded-2xl">
                <Stethoscope className="h-6 w-6 text-slate-950" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-white leading-none tracking-tight">{settings.name.toUpperCase()}</span>
                <span className="text-[10px] font-bold text-slate-500 tracking-[0.2em] uppercase">{settings.tagline}</span>
              </div>
            </div>
            <p className="text-slate-400 leading-relaxed text-base">
              {footer.description}
            </p>
            <div className="flex gap-4">
              {[
                { icon: <Instagram size={20} />, href: footer.instagram },
                { icon: <Facebook size={20} />, href: footer.facebook },
                { icon: <Linkedin size={20} />, href: footer.linkedin }
              ].map((social, i) => (
                <a key={i} href={social.href} target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white hover:text-slate-950 transition-all duration-300">
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8 text-white">Our Services</h4>
            <ul className="space-y-4">
              {footer.links.map((link, i) => (
                <li key={i}>
                  <a href={link.href} className="text-slate-400 hover:text-white transition-colors flex items-center group text-sm">
                    <span className="w-0 group-hover:w-4 h-[1px] bg-white mr-0 group-hover:mr-2 transition-all duration-300"></span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8 text-white">Get in Touch</h4>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <Phone size={18} className="text-slate-400" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Call Us</p>
                  <p className="text-slate-200 font-medium text-sm">{settings.phone}</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <Mail size={18} className="text-slate-400" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Email Us</p>
                  <p className="text-slate-200 font-medium text-sm">{settings.email}</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <MapPin size={18} className="text-slate-400" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Visit Us</p>
                  <p className="text-slate-200 font-medium text-sm leading-relaxed">{settings.address}</p>
                </div>
              </li>
            </ul>
          </div>

          <div className="space-y-8">
            <div>
              <h4 className="text-lg font-bold mb-4 text-white">{footer.newsletterTitle}</h4>
              <p className="text-slate-400 text-sm leading-relaxed">{footer.newsletterDesc}</p>
            </div>
            <form onSubmit={handleNewsletter} className="relative flex flex-col sm:flex-row gap-2">
              <input 
                type="email" 
                placeholder="Your email address" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-white/20 outline-none transition-all text-white placeholder:text-slate-600 text-sm"
                required
              />
              <button 
                type="submit"
                className="sm:absolute sm:right-2 sm:top-2 sm:bottom-2 bg-white text-slate-950 px-6 py-4 sm:py-0 rounded-xl font-bold hover:bg-slate-200 transition-colors text-xs whitespace-nowrap"
              >
                Join
              </button>
            </form>
            <div className="pt-4">
              <Link to="/admin/login" className="inline-flex items-center gap-2 text-[10px] font-bold text-slate-600 hover:text-white transition-colors uppercase tracking-[0.2em]">
                <Lock size={10} />
                Staff Login
              </Link>
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-col items-center md:items-start gap-2">
            <p className="text-slate-500 text-xs">© {new Date().getFullYear()} {settings.name}. {footer.copyright}</p>
          </div>
          
          <div className="flex items-center gap-8">
            <div className="flex gap-6 text-slate-500 text-xs">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Cookies</a>
            </div>
            <button 
              onClick={scrollToTop}
              className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white hover:text-slate-950 transition-all duration-300 group"
              aria-label="Back to top"
            >
              <ChevronUp size={18} className="group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;