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
    <footer className="bg-slate-950 text-white pt-24 pb-12 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 md:px-20 relative z-10">
        {/* Enhanced CTA Banner */}
        <div className="relative group mb-24">
          <div className="relative bg-gradient-to-br from-white/[0.08] to-transparent backdrop-blur-2xl border border-white/10 rounded-[40px] p-10 md:p-14 lg:p-16 flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-16 overflow-hidden">
            {/* Decorative background element */}
            <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none" />
            
            <div className="max-w-xl text-center lg:text-left space-y-6 relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold text-blue-400 tracking-[0.2em] uppercase">
                {footer.ctaTag}
              </div>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1]">
                {footer.ctaTitle}
              </h2>
              <p className="text-slate-400 text-base lg:text-lg leading-relaxed max-w-md mx-auto lg:mx-0">
                {footer.ctaDesc}
              </p>
            </div>

            <div className="relative z-10 w-full lg:w-auto">
              <a 
                href={footer.ctaButtonLink} 
                className="group relative bg-white text-slate-950 w-full sm:w-auto px-12 py-6 rounded-[24px] font-bold text-sm tracking-widest uppercase flex items-center justify-center gap-4 hover:bg-blue-50 transition-all shadow-[0_20px_50px_rgba(255,255,255,0.1)] active:scale-[0.98] overflow-hidden"
              >
                <span className="relative z-10">{footer.ctaButtonText}</span>
                <ArrowRight className="relative z-10 group-hover:translate-x-1 transition-transform" size={18} />
                {/* Subtle button glow effect */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
              </a>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16 mb-24">
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <div className="bg-white p-2.5 rounded-2xl"><Stethoscope className="h-6 w-6 text-slate-950" /></div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-white leading-none tracking-tight">{settings.name.toUpperCase()}</span>
                <span className="text-[10px] font-bold text-slate-500 tracking-[0.2em] uppercase">{settings.tagline}</span>
              </div>
            </div>
            <p className="text-slate-400 leading-relaxed text-base">{footer.description}</p>
            <div className="flex gap-4">
              <a href={footer.instagram} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white hover:text-slate-950 transition-all"><Instagram size={20} /></a>
              <a href={footer.facebook} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white hover:text-slate-950 transition-all"><Facebook size={20} /></a>
              <a href={footer.linkedin} target="_blank" rel="noreferrer" className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white hover:text-slate-950 transition-all"><Linkedin size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8 text-white">Our Services</h4>
            <ul className="space-y-4">
              {footer.links.map((link, i) => (
                <li key={i}><a href={link.href} className="text-slate-400 hover:text-white transition-colors flex items-center group text-sm"><span className="w-0 group-hover:w-4 h-[1px] bg-white mr-0 group-hover:mr-2 transition-all duration-300"></span>{link.label}</a></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-8 text-white">Get in Touch</h4>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0"><Phone size={18} className="text-slate-400" /></div>
                <div><p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Call Us</p><p className="text-slate-200 font-medium text-sm">{settings.phone}</p></div>
              </li>
              <li className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0"><Mail size={18} className="text-slate-400" /></div>
                <div><p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-1">Email Us</p><p className="text-slate-200 font-medium text-sm">{settings.email}</p></div>
              </li>
            </ul>
          </div>

          <div className="space-y-8">
            <div><h4 className="text-lg font-bold mb-4 text-white">{footer.newsletterTitle}</h4><p className="text-slate-400 text-sm leading-relaxed">{footer.newsletterDesc}</p></div>
            <form onSubmit={handleNewsletter} className="relative flex flex-col sm:flex-row gap-2">
              <input type="email" placeholder="Your email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-white/20 outline-none text-white text-sm" required />
              <button type="submit" className="sm:absolute sm:right-2 sm:top-2 sm:bottom-2 bg-white text-slate-950 px-6 py-4 sm:py-0 rounded-xl font-bold hover:bg-slate-200 transition-colors text-xs">Join</button>
            </form>
            <div className="pt-4"><Link to="/admin/login" className="inline-flex items-center gap-2 text-[10px] font-bold text-slate-600 hover:text-white transition-colors uppercase tracking-[0.2em]"><Lock size={10} /> Staff Login</Link></div>
          </div>
        </div>
        
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-slate-500 text-xs">© {new Date().getFullYear()} {settings.name}. {footer.copyright}</p>
          <button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white hover:text-slate-950 transition-all"><ChevronUp size={18} /></button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;