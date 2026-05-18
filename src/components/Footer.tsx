"use client";

import React, { useEffect, useState } from 'react';
import { Stethoscope, Instagram, Facebook, Linkedin, Mail, Phone, ArrowRight, Lock, ChevronUp } from 'lucide-react';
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

  return (
    <footer className="bg-white border-t border-slate-100 pt-32 pb-12 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 md:px-20 relative z-10">
        {/* Refined CTA Section */}
        <div className="mb-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-50 border border-slate-100 text-[10px] font-bold text-slate-500 tracking-[0.2em] uppercase">
                {footer.ctaTag}
              </div>
              <h2 className="text-5xl lg:text-7xl font-bold tracking-tight text-slate-900 leading-[1.05]">
                {footer.ctaTitle}
              </h2>
              <p className="text-slate-500 text-lg lg:text-xl leading-relaxed max-w-md">
                {footer.ctaDesc}
              </p>
            </div>
            <div className="flex lg:justify-end">
              <a 
                href={footer.ctaButtonLink} 
                className="group relative bg-slate-900 text-white px-12 py-8 rounded-[32px] font-bold text-sm tracking-widest uppercase flex items-center gap-6 hover:bg-slate-800 transition-all shadow-2xl shadow-slate-200 active:scale-[0.98]"
              >
                {footer.ctaButtonText}
                <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white/20 transition-colors">
                  <ArrowRight size={20} />
                </div>
              </a>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 lg:gap-8 mb-24">
          <div className="lg:col-span-4 space-y-10">
            <div className="flex items-center gap-3">
              <div className="bg-slate-900 p-2.5 rounded-2xl"><Stethoscope className="h-6 w-6 text-white" /></div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-slate-900 leading-none tracking-tight">{settings.name.toUpperCase()}</span>
                <span className="text-[10px] font-bold text-slate-400 tracking-[0.2em] uppercase">{settings.tagline}</span>
              </div>
            </div>
            <p className="text-slate-500 leading-relaxed text-lg max-w-sm">{footer.description}</p>
            <div className="flex gap-3">
              {[
                { icon: Instagram, href: footer.instagram },
                { icon: Facebook, href: footer.facebook },
                { icon: Linkedin, href: footer.linkedin }
              ].map((social, i) => (
                <a key={i} href={social.href} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-600 hover:bg-slate-900 hover:text-white hover:border-slate-900 transition-all">
                  <social.icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2 lg:ml-auto">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 mb-8">Services</h4>
            <ul className="space-y-4">
              {footer.links.map((link, i) => (
                <li key={i}><a href={link.href} className="text-slate-600 hover:text-slate-900 transition-colors font-medium text-sm">{link.label}</a></li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 mb-8">Contact</h4>
            <ul className="space-y-6">
              <li className="group">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Call Us</p>
                <a href={`tel:${settings.phone}`} className="text-slate-900 font-bold text-lg hover:text-slate-600 transition-colors">{settings.phone}</a>
              </li>
              <li className="group">
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Email Us</p>
                <a href={`mailto:${settings.email}`} className="text-slate-900 font-bold text-lg hover:text-slate-600 transition-colors">{settings.email}</a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-8">
            <div>
              <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-400 mb-4">{footer.newsletterTitle}</h4>
              <p className="text-slate-500 text-sm leading-relaxed">{footer.newsletterDesc}</p>
            </div>
            <form onSubmit={handleNewsletter} className="relative">
              <input 
                type="email" 
                placeholder="Email address" 
                value={email} 
                onChange={(e) => setEmail(e.target.value)} 
                className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-slate-200 outline-none text-slate-900 text-sm transition-all" 
                required 
              />
              <button type="submit" className="absolute right-2 top-2 bottom-2 bg-slate-900 text-white px-6 rounded-xl font-bold hover:bg-slate-800 transition-colors text-[10px] uppercase tracking-widest">Join</button>
            </form>
          </div>
        </div>
        
        <div className="pt-12 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-8">
            <p className="text-slate-400 text-xs">© {new Date().getFullYear()} {settings.name}. {footer.copyright}</p>
            <Link to="/admin/login" className="inline-flex items-center gap-2 text-[10px] font-bold text-slate-300 hover:text-slate-900 transition-colors uppercase tracking-[0.2em]"><Lock size={10} /> Staff</Link>
          </div>
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="w-12 h-12 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-slate-400 hover:bg-white hover:text-slate-900 hover:shadow-lg transition-all"><ChevronUp size={20} /></button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;