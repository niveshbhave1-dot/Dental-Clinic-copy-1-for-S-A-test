"use client";

import React, { useState, useEffect } from 'react';
import { MessageCircle } from 'lucide-react';

const WhatsAppFAB = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      // Show button after scrolling 400px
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
    <a
      href="https://wa.me/919876543210"
      target="_blank"
      rel="noopener noreferrer"
      className={`fixed bottom-6 right-6 md:bottom-8 md:right-8 z-50 bg-slate-900 text-white p-4 md:p-5 rounded-full shadow-[0_20px_50px_rgba(0,0,0,0.3)] flex items-center justify-center group overflow-hidden transition-all duration-500 ease-out ${
        isVisible 
          ? 'opacity-100 translate-y-0 scale-100 pointer-events-auto' 
          : 'opacity-0 translate-y-10 scale-50 pointer-events-none'
      }`}
    >
      <div className="relative z-10 flex items-center">
        <MessageCircle size={24} className="md:w-6 md:h-6" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-3 transition-all duration-500 font-bold tracking-widest uppercase text-[10px] whitespace-nowrap">
          Priority Booking
        </span>
      </div>
      
      {/* Subtle pulse effect */}
      <span className="absolute inset-0 rounded-full bg-white/10 scale-0 group-hover:scale-150 transition-transform duration-700 ease-out" />
    </a>
  );
};

export default WhatsAppFAB;