"use client";

import React, { useState, useEffect } from 'react';
import { Menu, X, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 py-4",
      scrolled ? "bg-white/80 backdrop-blur-xl border-b border-slate-100 py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="flex items-center gap-3 group cursor-pointer">
          <div className="w-10 h-10 bg-slate-900 flex items-center justify-center rounded-full transition-transform duration-500 group-hover:rotate-[360deg]">
            <span className="text-white font-serif text-xl">S</span>
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-bold tracking-[0.2em] text-slate-900 leading-none">STUDIO</span>
            <span className="text-[10px] font-medium text-slate-400 tracking-[0.4em] uppercase">Dental Excellence</span>
          </div>
        </div>
        
        <div className="hidden md:flex items-center gap-10">
          {['Services', 'The Clinic', 'Results', 'Contact'].map((item) => (
            <a 
              key={item} 
              href={`#${item.toLowerCase().replace(' ', '-')}`} 
              className="text-sm font-semibold text-slate-600 hover:text-slate-900 transition-colors tracking-widest uppercase"
            >
              {item}
            </a>
          ))}
          <Button className="bg-slate-900 hover:bg-slate-800 text-white rounded-full px-8 h-12 text-xs tracking-widest uppercase shadow-2xl shadow-slate-200">
            Book Your Visit
          </Button>
        </div>

        <button onClick={() => setIsOpen(!isOpen)} className="md:hidden text-slate-900">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-b border-slate-100 p-8 space-y-6 animate-in fade-in slide-in-from-top-4 duration-300">
          {['Services', 'The Clinic', 'Results', 'Contact'].map((item) => (
            <a key={item} href="#" className="block text-2xl font-bold text-slate-900" onClick={() => setIsOpen(false)}>{item}</a>
          ))}
          <Button className="w-full bg-slate-900 h-14 rounded-full text-lg">Book Appointment</Button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;