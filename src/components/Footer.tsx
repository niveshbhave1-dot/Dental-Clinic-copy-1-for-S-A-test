"use client";

import React, { useEffect, useState } from 'react';
import { Stethoscope, Instagram, Facebook, Linkedin, Mail, Phone, ArrowRight, Lock, ChevronUp, Sparkles } from 'lucide-react';
import { contentService, ClinicSettings, FooterContent } from '@/services/contentService';
import { showSuccess, showError } from '@/utils/toast';
import { Link } from 'react-router-dom';

const Footer = () => {
  const [settings, setSettings] = useState<ClinicSettings | null>(null);
  const [footer, setFooter] = useState<FooterContent | null>(null);
  const [email, setEmail] = useState('');

  useEffect(() => {
    setSettings(contentService.getSettings());
    setFooter(contentService.getFooter());
  }, []);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !email.includes('@')) { showError("Please enter a valid email address."); return; }
    contentService.addNewsletterLead(email);
    showSuccess("Thank you for subscribing!");
    setEmail('');
  };

  if (!settings || !footer) return null;

  const renderTitle = (title: string) => {
    const parts = title.split('.');
    if (parts.length > 1 && parts[1].trim()) {
      return (
        <>
          {parts[0]}. <br />
          <span className="text-slate-400 italic font-serif">{parts[1].trim()}</span>
        </>
      );
    }
    return title;
  };

  return (
    <footer className="bg-[#0A0C10] text-white pt-32 pb-12 overflow-hidden relative">
      {/* Decorative background glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-blue-500/5 blur-[120px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-20 relative z-10">
        {/* Creative CTA Section */}
        <div className="mb-32 relative">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-8 space-y-8">
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold text-blue-400 tracking-[0.3em] uppercase backdrop-blur-sm">
                <Sparkles size={14} className="animate-pulse" />
                {footer.ctaTag}
              </div>
              <h2 className="text-5xl sm:text-6xl lg:text-8xl font-bold tracking-tight text-white leading-[0.95]">
                {renderTitle(footer.ctaTitle)}
              </h2>
              <p className="text-slate-400 text-lg lg:text-xl leading-relaxed max-w-xl">
                {footer.ctaDesc}
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <a 
                href={footer.ctaButtonLink} 
                className="group relative bg-white text-slate-950 w-full lg:w-auto px-12 py-10 rounded-[40px] font-bold text-sm tracking-widest uppercase flex flex-col items-center justify-center gap-4 hover:bg-blue-50 transition-all shadow-2xl shadow-white/5 active:scale-[0.98] overflow-hidden"
              >
                <span className="relative z-10">{footer.ctaButtonText}</span>
                <div className="w-12 h-12 rounded-full bg-slate-950 text-white flex items-center justify-center group-hover:scale-110 transition-transform">
                  <ArrowRight size={20} />
                </div>
                {/* Subtle button glow */}
                <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </a>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 lg:gap-12 mb-24 pt-24 border-t border-white/5">
          <div className="lg:col-span-4 space-y-10">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-xl">
                <Stethoscope className="h-6 w-6 text-slate-950" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-white leading-none tracking-tight">{settings.name.toUpperCase()}</span>
                <span className="text-[10px] font-bold text-slate-500 tracking-[0.3em] uppercase mt-1">{settings.tagline}</span>
              </div>
            </div>
            <p className="text-slate-400 leading-relaxed text-lg max-w-sm">{footer.description}</p>
            <div className="flex gap-4">
              {[
                { icon: Instagram, href: footer.instagram },
                { icon: Facebook, href: footer.facebook },
                { icon: Linkedin, href: footer.linkedin }
              ].map((social, i) => (
                <a key={i} href={social.href} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:bg-white hover:text-slate-950 hover:border-white transition-all">
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 lg:ml-auto">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-500 mb-10">Treatments</h4>
            <ul className="space-y-5">
              {footer.links.map((link, i) => (
                <li key={i}>
                  <a href={link.href} className="text-slate-400 hover:text-white transition-colors font-medium text-sm flex items-center group">
                    <span className="w-0 group-hover:w-3 h-px bg-blue-400 mr-0 group-hover:mr-3 transition-all duration-300" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-500 mb-10">Connect</h4>
            <ul className="space-y-8">
              <li className="group">
                <p className="text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-2">Direct Line</p>
                <a href={`tel:${settings.phone}`} className="text-white font-bold text-xl hover:text-blue-400 transition-colors block">{settings.phone}</a>
              </li>
              <li className="group">
                <p className="text-[10px] font-bold text-slate-600 uppercase tracking-widest mb-2">Email Studio</p>
                <a href={`mailto:${settings.email}`} className="text-white font-bold text-xl hover:text-blue-400 transition-colors block">{settings.email}</a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-10">
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-slate-500 mb-4">{footer.newsletterTitle}</h4>
              <p className="text-slate-400 text-sm leading-relaxed">{footer.newsletterDesc}</p>
            </div>
            <form onSubmit={handleNewsletter} className="relative group">
              <input 
                type="email" 
                placeholder="Email address" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 focus:ring-2 focus:ring-blue-500/20 outline-none text-white text-sm transition-all placeholder:text-slate-600" 
                required 
              />
              <button type="submit" className="absolute right-2 top-2 bottom-2 bg-white text-slate-950 px-6 rounded-xl font-bold hover:bg-blue-50 transition-colors text-[10px] uppercase tracking-widest">Join</button>
            </form>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-8">
            <p className="text-slate-600 text-xs font-medium">© {new Date().getFullYear()} {settings.name}. {footer.copyright}</p>
            <Link to="/admin/login" className="inline-flex items-center gap-2 text-[10px] font-bold text-slate-700 hover:text-white transition-colors uppercase tracking-[0.3em]"><Lock size={10} /> Staff Portal</Link>
          </div>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
            className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-500 hover:bg-white hover:text-slate-950 hover:shadow-2xl hover:shadow-white/10 transition-all"
          >
            <ChevronUp size={20} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;