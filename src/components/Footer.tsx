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

  // Helper to render the title with a premium serif accent
  const renderPremiumTitle = (title: string) => {
    const parts = title.split('.');
    if (parts.length > 1) {
      return (
        <>
          {parts[0]}<span className="text-blue-400">.</span> <br />
          <span className="font-serif italic text-slate-400 font-light">{parts[1]}</span>
        </>
      );
    }
    return title;
  };

  return (
    <footer className="bg-[#050608] text-white pt-32 pb-12 overflow-hidden relative">
      {/* Ambient light effects for a premium feel */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-slate-800/20 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 relative z-10">
        {/* Signature CTA Section - Designed for Conversion */}
        <div className="mb-40">
          <div className="relative group">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
              <div className="space-y-10">
                <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/[0.03] border border-white/10 text-[10px] font-bold text-blue-400 tracking-[0.4em] uppercase backdrop-blur-md">
                  <Sparkles size={14} className="animate-pulse" />
                  {footer.ctaTag}
                </div>
                <h2 className="text-5xl sm:text-6xl lg:text-8xl font-bold tracking-tighter leading-[0.9] text-white">
                  {renderPremiumTitle(footer.ctaTitle)}
                </h2>
                <p className="text-slate-400 text-lg lg:text-xl leading-relaxed max-w-md font-light">
                  {footer.ctaDesc}
                </p>
              </div>

              <div className="flex lg:justify-end">
                <a 
                  href={footer.ctaButtonLink} 
                  className="group relative flex flex-col items-center justify-center w-full sm:w-80 aspect-square rounded-full border border-white/10 bg-white/[0.02] hover:bg-white hover:text-slate-950 transition-all duration-700 ease-out overflow-hidden shadow-2xl"
                >
                  <div className="relative z-10 flex flex-col items-center gap-4">
                    <span className="text-[11px] font-bold tracking-[0.5em] uppercase opacity-60 group-hover:opacity-100 transition-opacity">Begin Your</span>
                    <span className="text-2xl font-bold tracking-tight">{footer.ctaButtonText}</span>
                    <div className="w-12 h-12 rounded-full border border-current flex items-center justify-center mt-4 group-hover:scale-110 transition-transform duration-500">
                      <ArrowRight size={20} />
                    </div>
                  </div>
                  {/* Animated background for the button */}
                  <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Main Footer Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-20 lg:gap-12 mb-32 pt-24 border-t border-white/5">
          <div className="lg:col-span-4 space-y-12">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-white rounded-[22px] flex items-center justify-center shadow-2xl shadow-white/10">
                <Stethoscope className="h-7 w-7 text-slate-950" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-bold text-white tracking-tighter leading-none">{settings.name.toUpperCase()}</span>
                <span className="text-[10px] font-bold text-slate-500 tracking-[0.3em] uppercase mt-1.5">{settings.tagline}</span>
              </div>
            </div>
            <p className="text-slate-400 leading-relaxed text-lg font-light max-w-sm">
              {footer.description}
            </p>
            <div className="flex gap-4">
              {[
                { icon: Instagram, href: footer.instagram },
                { icon: Facebook, href: footer.facebook },
                { icon: Linkedin, href: footer.linkedin }
              ].map((social, i) => (
                <a key={i} href={social.href} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-2xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-slate-500 hover:bg-white hover:text-slate-950 hover:border-white transition-all duration-500">
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 lg:ml-auto">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-slate-600 mb-10">Treatments</h4>
            <ul className="space-y-6">
              {footer.links.map((link, i) => (
                <li key={i}>
                  <a href={link.href} className="text-slate-400 hover:text-white transition-colors font-medium text-sm flex items-center group">
                    <span className="w-0 group-hover:w-4 h-px bg-blue-400 mr-0 group-hover:mr-3 transition-all duration-500" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-slate-600 mb-10">Connect</h4>
            <div className="space-y-10">
              <div className="group">
                <p className="text-[10px] font-bold text-slate-700 uppercase tracking-[0.3em] mb-3">Direct Line</p>
                <a href={`tel:${settings.phone}`} className="text-white font-bold text-xl hover:text-blue-400 transition-colors block tracking-tight">{settings.phone}</a>
              </div>
              <div className="group">
                <p className="text-[10px] font-bold text-slate-700 uppercase tracking-[0.3em] mb-3">Email Studio</p>
                <a href={`mailto:${settings.email}`} className="text-white font-bold text-xl hover:text-blue-400 transition-colors block tracking-tight">{settings.email}</a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-10">
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-[0.4em] text-slate-600 mb-4">{footer.newsletterTitle}</h4>
              <p className="text-slate-400 text-sm leading-relaxed font-light">{footer.newsletterDesc}</p>
            </div>
            <form onSubmit={handleNewsletter} className="relative group">
              <input 
                type="email" 
                placeholder="Email address" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                className="w-full bg-white/[0.03] border border-white/10 rounded-2xl px-6 py-5 focus:ring-1 focus:ring-blue-500/30 outline-none text-white text-sm transition-all placeholder:text-slate-700" 
                required 
              />
              <button type="submit" className="absolute right-2 top-2 bottom-2 bg-white text-slate-950 px-6 rounded-xl font-bold hover:bg-blue-50 transition-colors text-[10px] uppercase tracking-widest">Join</button>
            </form>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex flex-wrap justify-center md:justify-start items-center gap-x-8 gap-y-4">
            <p className="text-slate-600 text-[11px] font-medium tracking-wide">© {new Date().getFullYear()} {settings.name}. {footer.copyright}</p>
            <Link to="/admin/login" className="inline-flex items-center gap-2 text-[10px] font-bold text-slate-800 hover:text-white transition-colors uppercase tracking-[0.3em]"><Lock size={10} /> Staff Portal</Link>
          </div>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
            className="w-12 h-12 rounded-full bg-white/[0.03] border border-white/10 flex items-center justify-center text-slate-600 hover:bg-white hover:text-slate-950 hover:shadow-2xl hover:shadow-white/10 transition-all duration-500"
          >
            <ChevronUp size={20} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;