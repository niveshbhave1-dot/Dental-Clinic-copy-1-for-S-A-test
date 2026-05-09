"use client";

import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Stethoscope, Instagram, Facebook, Linkedin, Mail, Phone, MapPin, ArrowRight, Lock } from 'lucide-react';
import { contentService, ClinicSettings, FooterContent } from '@/services/contentService';

const Footer = () => {
  const [settings, setSettings] = useState<ClinicSettings | null>(null);
  const [footer, setFooter] = useState<FooterContent | null>(null);

  useEffect(() => {
    setSettings(contentService.getSettings());
    setFooter(contentService.getFooter());
  }, []);

  if (!settings || !footer) return null;

  return (
    <footer className="bg-slate-950 text-white pt-48 pb-24 md:pb-32 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 md:px-20 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-24 mb-48">
          <div className="space-y-12">
            <div className="flex items-center gap-4">
              <div className="bg-white p-3 rounded-full">
                <Stethoscope className="h-6 w-6 text-slate-950" />
              </div>
              <div className="flex flex-col">
                <span className="text-2xl font-heading text-white leading-none tracking-tight">{settings.name.toUpperCase()}</span>
                <span className="text-[9px] font-bold text-slate-500 tracking-[0.4em] uppercase mt-1">{settings.tagline}</span>
              </div>
            </div>
            <p className="text-slate-400 leading-relaxed text-xl font-light tracking-wide">
              {footer.description}
            </p>
            <div className="flex gap-6">
              {[Instagram, Facebook, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-14 h-14 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white hover:text-slate-950 transition-all duration-500">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-[11px] font-bold mb-12 text-slate-500 uppercase tracking-[0.4em]">Our Expertise</h4>
            <ul className="space-y-6">
              {['Cosmetic Dentistry', 'Dental Implants', 'Orthodontics', 'Pediatric Care', 'Teeth Whitening'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-lg font-light tracking-wide text-slate-400 hover:text-white transition-colors flex items-center group">
                    <span className="w-0 group-hover:w-6 h-[1px] bg-white mr-0 group-hover:mr-4 transition-all duration-500"></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[11px] font-bold mb-12 text-slate-500 uppercase tracking-[0.4em]">The Studio</h4>
            <ul className="space-y-10">
              {[
                { icon: Phone, label: "Call", value: settings.phone },
                { icon: Mail, label: "Email", value: settings.email },
                { icon: MapPin, label: "Visit", value: settings.address }
              ].map((item, i) => (
                <li key={i} className="flex gap-6">
                  <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                    <item.icon size={18} className="text-slate-400" />
                  </div>
                  <div>
                    <p className="text-[9px] font-bold text-slate-600 uppercase tracking-widest mb-1">{item.label}</p>
                    <p className="text-slate-200 font-medium text-lg">{item.value}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-12">
            <div>
              <h4 className="text-[11px] font-bold mb-6 text-slate-500 uppercase tracking-[0.4em]">{footer.newsletterTitle}</h4>
              <p className="text-slate-400 text-lg font-light tracking-wide leading-relaxed">{footer.newsletterDesc}</p>
            </div>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Email address" 
                className="w-full bg-white/5 border border-white/10 rounded-full px-8 py-6 focus:ring-2 focus:ring-white/20 outline-none transition-all text-white placeholder:text-slate-700"
              />
              <button className="absolute right-3 top-3 bottom-3 bg-white text-slate-950 px-8 rounded-full font-bold text-[10px] tracking-widest uppercase hover:bg-slate-200 transition-colors">
                Join
              </button>
            </div>
            <div className="pt-8">
              <Link to="/admin/login" className="inline-flex items-center gap-3 text-[10px] font-bold text-slate-700 hover:text-white transition-colors uppercase tracking-[0.3em]">
                <Lock size={12} />
                Staff Access
              </Link>
            </div>
          </div>
        </div>
        
        <div className="pt-16 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8 text-slate-600 text-[11px] font-bold tracking-[0.3em] uppercase">
          <p>© {new Date().getFullYear()} {settings.name}. {footer.copyright}</p>
          <div className="flex gap-12">
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;