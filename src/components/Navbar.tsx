"use client";

import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { contentService, ClinicSettings } from '@/services/contentService';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [settings, setSettings] = useState<ClinicSettings | null>(null);

  useEffect(() => {
    setSettings(contentService.getSettings());
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!settings) return null;

  const logoInitial = settings.name.charAt(0).toUpperCase();

  const navbarStyles = {
    glass: scrolled ? "bg-white/80 backdrop-blur-xl border-b border-slate-100 py-3" : "bg-transparent",
    solid: scrolled ? "bg-white border-b border-slate-100 py-3" : "bg-white py-4",
    transparent: scrolled ? "bg-slate-900/90 backdrop-blur-xl text-white py-3" : "bg-transparent text-white"
  };

  const containerWidth = settings.navbarWidth === 'contained' ? "max-w-7xl mx-auto" : "w-full";

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 lg:px-20 md:px-10 py-4",
      navbarStyles[settings.navbarStyle || 'glass']
    )}>
      <div className={cn("flex justify-between items-center", containerWidth)}>
        <a href="/" className="flex items-center gap-3 group cursor-pointer shrink-0">
          {settings.logoType === 'image' && settings.logoImage ? (
            <img src={settings.logoImage} alt={settings.name} className="h-10 w-auto object-contain" />
          ) : (
            <div className="w-10 h-10 bg-slate-900 flex items-center justify-center rounded-full transition-transform duration-500 group-hover:rotate-[360deg]">
              <span className="text-white font-serif text-xl">{logoInitial}</span>
            </div>
          )}
          <div className="flex flex-col">
            <span className={cn(
              "text-lg font-bold tracking-[0.2em] leading-none uppercase",
              settings.navbarStyle === 'transparent' && !scrolled ? "text-white" : "text-slate-900"
            )}>
              {settings.name}
            </span>
            <span className="text-[10px] font-medium text-slate-400 tracking-[0.4em] uppercase">{settings.tagline}</span>
          </div>
        </a>
        
        <div className="hidden lg:flex items-center gap-6 xl:gap-10">
          {settings.navLinks.map((item) => (
            <a 
              key={item.name} 
              href={item.href} 
              className={cn(
                "text-sm font-semibold transition-colors tracking-widest uppercase whitespace-nowrap",
                settings.navbarStyle === 'transparent' && !scrolled ? "text-white/80 hover:text-white" : "text-slate-600 hover:text-slate-900"
              )}
            >
              {item.name}
            </a>
          ))}
          <Button asChild className={cn(
            "rounded-full px-6 xl:px-8 h-12 text-xs tracking-widest uppercase shadow-2xl",
            settings.navbarStyle === 'transparent' && !scrolled ? "bg-white text-slate-900 hover:bg-slate-100" : "bg-slate-900 hover:bg-slate-800 text-white shadow-slate-200"
          )}>
            <a href="#contact">{settings.ctaText}</a>
          </Button>
        </div>

        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className={cn(
            "lg:hidden p-2",
            settings.navbarStyle === 'transparent' && !scrolled ? "text-white" : "text-slate-900"
          )}
          aria-label={isOpen ? "Close menu" : "Open menu"}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-b border-slate-100 p-8 space-y-6 animate-in fade-in slide-in-from-top-4 duration-300 shadow-xl lg:hidden">
          {settings.navLinks.map((item) => (
            <a 
              key={item.name} 
              href={item.href} 
              className="block text-2xl font-bold text-slate-900" 
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </a>
          ))}
          <Button asChild className="w-full bg-slate-900 h-14 rounded-full text-lg">
            <a href="#contact" onClick={() => setIsOpen(false)}>{settings.ctaText}</a>
          </Button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;