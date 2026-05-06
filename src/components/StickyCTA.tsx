"use client";

import React, { useState, useEffect } from 'react';
import { MessageCircle, Phone, Calendar } from 'lucide-react';
import { cn } from '@/lib/utils';

const StickyCTA = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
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

  return (
    <>
      {/* Desktop Floating Group */}
      <div className={cn(
        "fixed bottom-8 right-8 z-50 hidden md:flex flex-col gap-4 transition-all duration-500 ease-out",
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10 pointer-events-none"
      )}>
        <a
          href="tel:+919876543210"
          className="w-14 h-14 bg-white text-slate-900 rounded-full shadow-2xl flex items-center justify-center hover:bg-slate-50 transition-all hover:scale-110 border border-slate-100 group"
          aria-label="Call Us"
        >
          <Phone size={24} />
          <span className="absolute right-full mr-4 bg-slate-900 text-white px-4 py-2 rounded-lg text-[10px] font-bold tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            Call Studio
          </span>
        </a>
        <a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noopener noreferrer"
          className="w-14 h-14 bg-slate-900 text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-slate-800 transition-all hover:scale-110 group"
          aria-label="WhatsApp Us"
        >
          <MessageCircle size={24} />
          <span className="absolute right-full mr-4 bg-slate-900 text-white px-4 py-2 rounded-lg text-[10px] font-bold tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
            WhatsApp Chat
          </span>
        </a>
      </div>

      {/* Mobile Bottom Bar - High Conversion */}
      <div className={cn(
        "fixed bottom-0 left-0 right-0 z-50 md:hidden bg-white/80 backdrop-blur-xl border-t border-slate-100 p-4 transition-all duration-500 ease-out flex gap-3",
        isVisible ? "translate-y-0" : "translate-y-full"
      )}>
        <a
          href="tel:+919876543210"
          className="flex-1 bg-slate-100 text-slate-900 h-14 rounded-2xl flex items-center justify-center gap-3 font-bold text-xs tracking-widest uppercase active:scale-95 transition-transform"
        >
          <Phone size={18} />
          Call
        </a>
        <a
          href="https://wa.me/919876543210"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-[1.5] bg-slate-900 text-white h-14 rounded-2xl flex items-center justify-center gap-3 font-bold text-xs tracking-widest uppercase active:scale-95 transition-transform shadow-lg shadow-slate-200"
        >
          <MessageCircle size={18} />
          WhatsApp
        </a>
      </div>
    </>
  );
};

export default StickyCTA;