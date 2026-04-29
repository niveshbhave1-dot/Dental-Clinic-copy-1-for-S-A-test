"use client";

import React from 'react';
import { Stethoscope, Instagram, Facebook, Linkedin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1 md:col-span-1 space-y-6">
            <div className="flex items-center gap-2">
              <div className="bg-white p-2 rounded-xl">
                <Stethoscope className="h-6 w-6 text-slate-900" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-white leading-none">THE DENTAL</span>
                <span className="text-xs font-medium text-slate-400 tracking-widest">STUDIO</span>
              </div>
            </div>
            <p className="text-slate-400 leading-relaxed">
              Providing world-class dental care with a focus on aesthetics, function, and patient comfort.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-white hover:text-slate-900 transition-all">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Services</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#" className="hover:text-white transition-colors">Cosmetic Dentistry</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Dental Implants</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Orthodontics</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Pediatric Care</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-slate-400">
              <li><a href="#home" className="hover:text-white transition-colors">Home</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Services</a></li>
              <li><a href="#about" className="hover:text-white transition-colors">The Clinic</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Newsletter</h4>
            <p className="text-slate-400 mb-4 text-sm">Stay updated with dental health tips.</p>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-slate-800 border-none rounded-xl px-4 py-2 w-full focus:ring-1 focus:ring-white outline-none"
              />
              <button className="bg-white text-slate-900 font-bold px-4 py-2 rounded-xl hover:bg-slate-200 transition-colors">
                Go
              </button>
            </div>
          </div>
        </div>
        
        <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} The Dental Studio. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;