"use client";

import React, { useState, useEffect } from 'react';
import { Menu, X, Globe } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { contentService, NavbarContent } from '@/services/contentService';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [content, setContent] = useState<NavbarContent | null>(null);

  useEffect(() => {
    setContent(contentService.getNavbar());
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!content) return null;

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 lg:px-20 md:px-10 py-4",
      scrolled ? "bg-white/80 backdrop-blur-xl border-b border-slate-100 py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <a href="/" className="flex items-center gap-3 group cursor-pointer shrink-0">
          {content.logoImage ? (
            <img src={content.logoImage} alt="Logo" className="h-10 w-auto object-contain" />
          ) : (
            <>
              <div className="w-10 h-10 bg-slate-900 flex items-center justify-center rounded-full transition-transform duration-500 group-hover:rotate-[360deg]">
                <span className="text-white font-serif text-xl">{content.logoText.charAt(0)}</span>
              </div>
              <div className="flex flex-col">
                <span className="text-lg font-bold tracking-[0.2em] text-slate-900 leading-none">{content.logoText}</span>
                <span className="text-[10px] font-medium text-slate-400 tracking-[0.4em] uppercase">{content.logoSubtext}</span>
              </div>
            </>
          )}
        </a>
        
        <div className="hidden lg:flex items-center gap-6 xl:gap-10">
          {content.links.map((item) => (
            <a 
              key={item.label} 
              href={item.href} 
              className="text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors tracking-widest uppercase whitespace-nowrap"
            >
              {item.label}
            </a>
          ))}
          <Button asChild className="bg-slate-900 hover:bg-slate-800 text-white rounded-full px-6 xl:px-8 h-12 text-xs tracking-widest uppercase shadow-2xl shadow-slate-200">
            <a href="#contact">{content.ctaText}</a>
          </Button>
        </div>

        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="lg:hidden text-slate-900 p-2"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-b border-slate-100 p-8 space-y-6 animate-in fade-in slide-in-from-top-4 duration-300 shadow-xl lg:hidden">
          {content.links.map((item) => (
            <a 
              key={item.label} 
              href={item.href} 
              className="block text-2xl font-bold text-slate-900" 
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <Button asChild className="w-full bg-slate-900 h-14 rounded-full text-lg">
            <a href="#contact" onClick={() => setIsOpen(false)}>{content.ctaText}</a>
          </Button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;