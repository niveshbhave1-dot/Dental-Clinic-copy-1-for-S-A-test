"use client";

import React, { useState, useEffect } from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { cn } from '@/lib/utils';
import { contentService, ClinicSettings } from '@/services/contentService';

const StickyCTA = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [settings, setSettings] = useState<ClinicSettings | null>(null);

  useEffect(() => {
    setSettings(contentService.getSettings());
    
    const toggleVisibility = () => {
      if (window.scrollY > 400) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  if (!settings || settings.showStickyCTA === false) return null;

  const cleanPhone = settings.phone.replace(/\s/g, '');
  const whatsappUrl = `https://wa.me/${settings.whatsapp}`;

  return (
    <>
      {/* Desktop Floating Group */}
      <div className={cn(
        "fixed bottom-10 right-10 z-50 hidden md:flex flex-col gap-4 transition-all duration-700 ease-in-out",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-12 pointer-events-none"
      )}>
        <a
          href={`tel:${cleanPhone}`}
          className="w-16 h-16 bg-white text-slate-900 rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.1)] flex items-center justify-center hover:bg-slate-50 transition-all hover:scale-110 border border-slate-100 group relative"
          aria-label="Call Us"
        >
          <Phone size={24} />
          <span className="absolute right-full mr-4 bg-slate-900 text-white px-4 py-2 rounded-xl text-[10px] font-bold tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-all whitespace-nowrap pointer-events-none shadow-xl">
            Call Studio
          </span>
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="w-16 h-16 bg-slate-900 text-white rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.2)] flex items-center justify-center hover:bg-slate-800 transition-all hover:scale-110 group relative"
          aria-label="WhatsApp Us"
        >
          <MessageCircle size={24} />
          <span className="absolute right-full mr-4 bg-slate-900 text-white px-4 py-2 rounded-xl text-[10px] font-bold tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-all whitespace-nowrap pointer-events-none shadow-xl">
            WhatsApp Chat
          </span>
        </a>
      </div>

      {/* Mobile Bottom Bar */}
      <div className={cn(
        "fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white/90 backdrop-blur-2xl border-t border-slate-100 p-5 pb-8 transition-all duration-700 ease-in-out flex gap-4",
        isVisible ? "translate-y-0" : "translate-y-full"
      )}>
        <a
          href={`tel:${cleanPhone}`}
          className="flex-1 bg-slate-100 text-slate-900 h-14 rounded-2xl flex items-center justify-center gap-3 font-bold text-[10px] tracking-[0.2em] uppercase active:scale-95 transition-transform"
        >
          <Phone size={18} />
          Call
        </a>
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-[1.5] bg-slate-900 text-white h-14 rounded-2xl flex items-center justify-center gap-3 font-bold text-[10px] tracking-[0.2em] uppercase active:scale-95 transition-transform shadow-xl shadow-slate-200"
        >
          <MessageCircle size={18} />
          WhatsApp
        </a>
      </div>
    </>
  );
};

export default StickyCTA;