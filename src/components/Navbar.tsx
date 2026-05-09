"use client";

import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const navLinks = [
  { name: 'Services', href: '#services' },
  { name: 'The Clinic', href: '#the-clinic' },
  { name: 'Results', href: '#results' },
  { name: 'Contact', href: '#contact' }
];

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
      "fixed top-0 left-0 right-0 z-50 transition-all duration-700 px-6 lg:px-20 py-6",
      scrolled ? "bg-white/80 backdrop-blur-xl border-b border-slate-100 py-4" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <a href="/" className="flex items-center gap-4 group">
          <div className="w-10 h-10 bg-slate-900 flex items-center justify-center rounded-full transition-transform duration-700 group-hover:rotate-[360deg]">
            <span className="text-white font-serif text-xl">S</span>
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-bold tracking-[0.3em] text-slate-900 leading-none font-heading">STUDIO</span>
            <span className="text-[9px] font-bold text-slate-400 tracking-[0.5em] uppercase">Dental Excellence</span>
          </div>
        </a>
        
        <div className="hidden lg:flex items-center gap-12">
          {navLinks.map((item) => (
            <a 
              key={item.name} 
              href={item.href} 
              className="text-[11px] font-bold text-slate-500 hover:text-slate-900 transition-colors tracking-[0.3em] uppercase"
            >
              {item.name}
            </a>
          ))}
          <Button asChild className="bg-slate-900 hover:bg-slate-800 text-white rounded-full px-10 h-14 text-[10px] font-bold tracking-[0.3em] uppercase shadow-2xl shadow-slate-200">
            <a href="#contact">Book Visit</a>
          </Button>
        </div>

        <button onClick={() => setIsOpen(!isOpen)} className="lg:hidden text-slate-900">
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 right-0 bg-white border-b border-slate-100 p-10 space-y-8 animate-in fade-in slide-in-from-top-4 duration-500 shadow-2xl lg:hidden">
          {navLinks.map((item) => (
            <a key={item.name} href={item.href} className="block text-3xl font-heading text-slate-900" onClick={() => setIsOpen(false)}>
              {item.name}
            </a>
          ))}
          <Button asChild className="w-full bg-slate-900 h-16 rounded-full text-lg font-heading">
            <a href="#contact" onClick={() => setIsOpen(false)}>Book Appointment</a>
          </Button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;