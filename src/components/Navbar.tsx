"use client";

import React from 'react';
import { Stethoscope, Menu, X, Phone } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-lg border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center gap-2">
            <div className="bg-slate-900 p-2 rounded-xl">
              <Stethoscope className="h-6 w-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-slate-900 leading-none">THE DENTAL</span>
              <span className="text-sm font-medium text-slate-500 tracking-widest">STUDIO</span>
            </div>
          </div>
          
          <div className="hidden md:flex items-center gap-8">
            <a href="#home" className="text-slate-600 hover:text-slate-900 transition-colors font-medium">Home</a>
            <a href="#services" className="text-slate-600 hover:text-slate-900 transition-colors font-medium">Services</a>
            <a href="#about" className="text-slate-600 hover:text-slate-900 transition-colors font-medium">The Clinic</a>
            <a href="#contact" className="text-slate-600 hover:text-slate-900 transition-colors font-medium">Contact</a>
            <div className="h-6 w-[1px] bg-slate-200 mx-2" />
            <Button className="bg-slate-900 hover:bg-slate-800 text-white rounded-full px-6 shadow-lg shadow-slate-200">
              Book Appointment
            </Button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-900">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-100 p-6 space-y-4 animate-in slide-in-from-top duration-300">
          <a href="#home" className="block text-lg font-medium text-slate-600" onClick={() => setIsOpen(false)}>Home</a>
          <a href="#services" className="block text-lg font-medium text-slate-600" onClick={() => setIsOpen(false)}>Services</a>
          <a href="#about" className="block text-lg font-medium text-slate-600" onClick={() => setIsOpen(false)}>The Clinic</a>
          <a href="#contact" className="block text-lg font-medium text-slate-600" onClick={() => setIsOpen(false)}>Contact</a>
          <Button className="w-full bg-slate-900 hover:bg-slate-800 text-white rounded-full h-12">
            Book Appointment
          </Button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;