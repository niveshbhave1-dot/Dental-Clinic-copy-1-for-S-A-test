"use client";

import React from 'react';
import { Stethoscope, Instagram, Facebook, Linkedin, Mail, Phone, MapPin, ArrowRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-slate-950 text-white pt-24 pb-12 overflow-hidden relative">
      {/* Decorative Background Element */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">
        {/* Top CTA Section */}
        <div className="relative group mb-24">
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 rounded-[32px] lg:rounded-[40px] blur-xl opacity-50 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-[32px] lg:rounded-[40px] p-8 lg:p-16 flex flex-col lg:flex-row items-center justify-between gap-10 lg:gap-12 overflow-hidden">
            {/* Decorative circles */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-blue-500/10 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl pointer-events-none" />
            
            <div className="max-w-xl text-center lg:text-left space-y-6 relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold text-blue-400 tracking-widest uppercase">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                </span>
                Limited Slots Available
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold tracking-tight text-white leading-[1.2] lg:leading-[1.1]">
                Ready to transform <br />
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300 italic font-serif">your smile?</span>
              </h2>
              <p className="text-slate-400 text-base sm:text-lg lg:text-xl leading-relaxed">
                Join over 5,000+ happy patients who trust us with their dental health and aesthetics. Your journey to a perfect smile starts here.
              </p>
            </div>
            
            <div className="relative z-10 flex flex-col items-center lg:items-end gap-4 w-full lg:w-auto">
              <button className="group relative bg-white text-slate-950 w-full lg:w-auto px-8 lg:px-12 py-5 lg:py-6 rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-blue-50 transition-all shadow-[0_0_40px_rgba(255,255,255,0.1)] hover:shadow-[0_0_50px_rgba(255,255,255,0.2)] active:scale-95">
                Book Your Consultation
                <ArrowRight className="group-hover:translate-x-2 transition-transform" />
              </button>
              <p className="text-[10px] sm:text-xs text-slate-500 font-medium">No credit card required for booking</p>
            </div>
          </div>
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