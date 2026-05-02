"use client";

import React from 'react';
import { Stethoscope, Instagram, Facebook, Linkedin, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-white pt-24 pb-12 overflow-hidden relative">
      {/* Decorative Background Element */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Top CTA Section */}
        <div className="bg-white/5 border border-white/10 rounded-[40px] p-8 lg:p-16 mb-24 flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="max-w-xl text-center lg:text-left space-y-4">
            <h2 className="text-3xl lg:text-5xl font-bold tracking-tight">Ready to transform <br /><span className="text-slate-400 italic font-serif">your smile?</span></h2>
            <p className="text-slate-400 text-lg">Join over 5,000+ happy patients who trust us with their dental health and aesthetics.</p>
          </div>
          <button className="group bg-white text-slate-950 px-10 py-5 rounded-2xl font-bold flex items-center gap-3 hover:bg-slate-200 transition-all whitespace-nowrap">
            Book Your Consultation
            <ArrowRight className="group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          {/* Brand Section */}
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <div className="bg-white p-2.5 rounded-2xl">
                <Stethoscope className="h-6 w-6 text-slate-950" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-white leading-none tracking-tight">THE DENTAL</span>
                <span className="text-[10px] font-bold text-slate-500 tracking-[0.2em] uppercase">STUDIO</span>
              </div>
            </div>
            <p className="text-slate-400 leading-relaxed text-lg">
              Redefining the dental experience through art, science, and unparalleled patient care.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white hover:text-slate-950 transition-all duration-300">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-8 text-white">Our Services</h4>
            <ul className="space-y-4">
              {['Cosmetic Dentistry', 'Dental Implants', 'Orthodontics', 'Pediatric Care', 'Teeth Whitening'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-slate-400 hover:text-white transition-colors flex items-center group">
                    <span className="w-0 group-hover:w-4 h-[1px] bg-white mr-0 group-hover:mr-2 transition-all duration-300"></span>
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-8 text-white">Get in Touch</h4>
            <ul className="space-y-6">
              <li className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <Phone size={18} className="text-slate-400" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Call Us</p>
                  <p className="text-slate-200 font-medium">+91 98765 43210</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <Mail size={18} className="text-slate-400" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Email Us</p>
                  <p className="text-slate-200 font-medium">hello@dentalstudio.com</p>
                </div>
              </li>
              <li className="flex gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <MapPin size={18} className="text-slate-400" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Visit Us</p>
                  <p className="text-slate-200 font-medium">123 Luxury Lane, Jubilee Hills, Hyderabad</p>
                </div>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-8">
            <div>
              <h4 className="text-lg font-bold mb-4 text-white">Newsletter</h4>
              <p className="text-slate-400 text-sm leading-relaxed">Subscribe to receive dental health tips and exclusive studio updates.</p>
            </div>
            <div className="relative">
              <input 
                type="email" 
                placeholder="Your email address" 
                className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-white/20 outline-none transition-all text-white placeholder:text-slate-600"
              />
              <button className="absolute right-2 top-2 bottom-2 bg-white text-slate-950 px-4 rounded-xl font-bold hover:bg-slate-200 transition-colors">
                Join
              </button>
            </div>
          </div>
        </div>
        
        {/* Bottom Bar */}
        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 text-sm">
          <p>© {new Date().getFullYear()} The Dental Studio. Crafted for excellence.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;