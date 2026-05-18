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
    <footer className="bg-[#050608] text-white pt-24 pb-10 overflow-hidden relative">
      {/* Ambient light effects */}
      <div className="absolute top-0 left-1/4 w-72 h-72 bg-blue-600/5 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-slate-800/10 blur-[80px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-20 relative z-10">
        {/* Signature CTA Section */}
        <div className="mb-24 lg:mb-32">
          <div className="relative group">
            <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
              <div className="space-y-6 lg:space-y-8">
                <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/10 text-[9px] font-bold text-blue-400 tracking-[0.3em] uppercase backdrop-blur-md">
                  <Sparkles size={12} className="animate-pulse" />
                  {footer.ctaTag}
                </div>
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tighter leading-[1.05] text-white">
                  {renderPremiumTitle(footer.ctaTitle)}
                </h2>
                <p className="text-slate-400 text-base lg:text-lg leading-relaxed max-w-md font-light">
                  {footer.ctaDesc}
                </p>
              </div>

              <div className="flex lg:justify-end">
                <a 
                  href={footer.ctaButtonLink} 
                  className="group relative flex flex-col items-center justify-center w-full sm:w-64 lg:w-72 aspect-square rounded-full border border-white/10 bg-white/[0.02] hover:bg-white hover:text-slate-950 transition-all duration-500 ease-out overflow-hidden shadow-xl"
                >
                  <div className="relative z-10 flex flex-col items-center gap-3">
                    <span className="text-[10px] font-bold tracking-[0.4em] uppercase opacity-50 group-hover:opacity-100 transition-opacity">Begin Your</span>
                    <span className="text-xl lg:text-2xl font-bold tracking-tight">{footer.ctaButtonText}</span>
                    <div className="w-10 h-10 rounded-full border border-current flex items-center justify-center mt-2 group-hover:scale-110 transition-transform duration-500">
                      <ArrowRight size={18} />
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Main Footer Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8 mb-20 pt-20 border-t border-white/5">
          <div className="lg:col-span-4 space-y-8">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 bg-white rounded-2xl flex items-center justify-center shadow-lg">
                <Stethoscope className="h-5 w-5 text-slate-950" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-white tracking-tighter leading-none">{settings.name.toUpperCase()}</span>
                <span className="text-[9px] font-bold text-slate-500 tracking-[0.2em] uppercase mt-1">{settings.tagline}</span>
              </div>
            </div>
            <p className="text-slate-400 leading-relaxed text-base font-light max-w-xs">
              {footer.description}
            </p>
            <div className="flex gap-3">
              {[
                { icon: Instagram, href: footer.instagram },
                { icon: Facebook, href: footer.facebook },
                { icon: Linkedin, href: footer.linkedin }
              ].map((social, i) => (
                <a key={i} href={social.href} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center text-slate-500 hover:bg-white hover:text-slate-950 hover:border-white transition-all duration-300">
                  <social.icon size={16} />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 lg:ml-auto">
            <h4 className="text-[9px] font-bold uppercase tracking-[0.3em] text-slate-600 mb-8">Treatments</h4>
            <ul className="space-y-4">
              {footer.links.map((link, i) => (
                <li key={i}>
                  <a href={link.href} className="text-slate-400 hover:text-white transition-colors font-medium text-sm flex items-center group">
                    <span className="w-0 group-hover:w-3 h-px bg-blue-400 mr-0 group-hover:mr-2 transition-all duration-300" />
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-[9px] font-bold uppercase tracking-[0.3em] text-slate-600 mb-8">Connect</h4>
            <div className="space-y-8">
              <div className="group">
                <p className="text-[9px] font-bold text-slate-700 uppercase tracking-[0.2em] mb-2">Direct Line</p>
                <a href={`tel:${settings.phone}`} className="text-white font-bold text-lg hover:text-blue-400 transition-colors block tracking-tight">{settings.phone}</a>
              </div>
              <div className="group">
                <p className="text-[9px] font-bold text-slate-700 uppercase tracking-[0.2em] mb-2">Email Studio</p>
                <a href={`mailto:${settings.email}`} className="text-white font-bold text-lg hover:text-blue-400 transition-colors block tracking-tight">{settings.email}</a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3 space-y-8">
            <div>
              <h4 className="text-[9px] font-bold uppercase tracking-[0.3em] text-slate-600 mb-3">{footer.newsletterTitle}</h4>
              <p className="text-slate-400 text-xs leading-relaxed font-light">{footer.newsletterDesc}</p>
            </div>
            <form onSubmit={handleNewsletter} className="relative group">
              <input 
                type="email" 
                placeholder="Email address" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-5 py-4 focus:ring-1 focus:ring-blue-500/30 outline-none text-white text-xs transition-all placeholder:text-slate-700" 
                required 
              />
              <button type="submit" className="absolute right-1.5 top-1.5 bottom-1.5 bg-white text-slate-950 px-5 rounded-lg font-bold hover:bg-blue-50 transition-colors text-[9px] uppercase tracking-widest">Join</button>
            </form>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-wrap justify-center md:justify-start items-center gap-x-6 gap-y-3">
            <p className="text-slate-600 text-[10px] font-medium tracking-wide">© {new Date().getFullYear()} {settings.name}. {footer.copyright}</p>
            <Link to="/admin/login" className="inline-flex items-center gap-1.5 text-[9px] font-bold text-slate-800 hover:text-white transition-colors uppercase tracking-[0.2em]"><Lock size={9} /> Staff Portal</Link>
          </div>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
            className="w-10 h-10 rounded-full bg-white/[0.03] border border-white/10 flex items-center justify-center text-slate-600 hover:bg-white hover:text-slate-950 hover:shadow-lg transition-all duration-300"
          >
            <ChevronUp size={18} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;