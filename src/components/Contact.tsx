"use client";

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Phone, Mail, MapPin, Clock, ArrowRight, Sparkles } from 'lucide-react';
import { showSuccess } from '@/utils/toast';
import { contentService, SectionHeader, ClinicSettings } from '@/services/contentService';

const Contact = () => {
  const [header, setHeader] = useState<SectionHeader>({ title: '', subtitle: '' });
  const [settings, setSettings] = useState<ClinicSettings | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: 'General Checkup',
    message: ''
  });

  useEffect(() => {
    setHeader(contentService.getContactHeader());
    setSettings(contentService.getSettings());
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    contentService.addLead(formData);
    showSuccess("Appointment request sent! We will call you to confirm.");
    setFormData({ name: '', phone: '', service: 'General Checkup', message: '' });
  };

  const renderTitle = (title: string) => {
    const parts = title.split('.');
    if (parts.length > 1 && parts[1].trim()) {
      return (
        <div className="space-y-2">
          <span className="block">{parts[0]}</span>
          <span className="text-slate-400 italic font-serif block relative">
            {parts[1]}
            <span className="absolute -bottom-2 left-0 w-12 h-1 bg-slate-100 rounded-full" />
          </span>
        </div>
      );
    }
    const lastSpaceIndex = title.lastIndexOf(' ');
    if (lastSpaceIndex !== -1) {
      return (
        <div className="space-y-2">
          <span className="block">{title.substring(0, lastSpaceIndex)}</span>
          <span className="text-slate-400 italic font-serif block relative">
            {title.substring(lastSpaceIndex + 1)}
            <span className="absolute -bottom-2 left-0 w-12 h-1 bg-slate-100 rounded-full" />
          </span>
        </div>
      );
    }
    return title;
  };

  if (!settings) return null;

  return (
    <section id="contact" className="py-24 md:py-32 bg-white overflow-hidden">
      <div className="w-full mx-auto px-6 md:px-20">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          
          <div className="space-y-10 lg:space-y-12 lg:sticky lg:top-32">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 text-slate-400 text-[10px] font-bold tracking-[0.2em] uppercase border border-slate-100">
                {header.subtitle}
              </div>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight leading-[1.1]">
                {renderTitle(header.title)}
              </h2>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-8 pt-4">
              {[
                { icon: <Phone size={20} />, label: "Direct Line", value: settings.phone },
                { icon: <Mail size={20} />, label: "Email Support", value: settings.email },
                { icon: <MapPin size={20} />, label: "Our Studio", value: settings.address },
                { icon: <Clock size={20} />, label: "Working Hours", value: "Mon - Sat: 10 AM - 8 PM" }
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-5 group">
                  <div className="w-12 h-12 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-slate-900 group-hover:text-white transition-all duration-300 shrink-0">
                    {item.icon}
                  </div>
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold tracking-widest uppercase text-slate-400">{item.label}</p>
                    <p className="text-slate-900 font-medium text-base">{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative mt-8 lg:mt-0">
            <div className="bg-white rounded-[40px] p-8 sm:p-10 lg:p-14 border border-slate-100 shadow-[0_32px_64px_-12px_rgba(0,0,0,0.08)] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-slate-50 rounded-full -translate-y-1/2 translate-x-1/2 -z-10" />
              
              <div className="mb-12 space-y-3">
                <div className="flex items-center gap-2 text-emerald-500">
                  <Sparkles size={16} />
                  <span className="text-[10px] font-bold tracking-widest uppercase">Priority Booking</span>
                </div>
                <h3 className="text-3xl font-bold text-slate-900">Request an Appointment</h3>
                <p className="text-slate-500 text-sm leading-relaxed">We'll get back to you within 2 hours during business hours to finalize your visit.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid sm:grid-cols-2 gap-8">
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase ml-1">Full Name</label>
                    <Input 
                      placeholder="John Doe" 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="bg-slate-50 border-transparent h-14 rounded-2xl focus:bg-white focus:border-slate-200 focus:ring-0 text-base px-6 transition-all" 
                      required 
                    />
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase ml-1">Phone Number</label>
                    <Input 
                      placeholder="+91 ..." 
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="bg-slate-50 border-transparent h-14 rounded-2xl focus:bg-white focus:border-slate-200 focus:ring-0 text-base px-6 transition-all" 
                      required 
                    />
                  </div>
                </div>
                
                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase ml-1">Preferred Service</label>
                  <div className="relative">
                    <select 
                      value={formData.service}
                      onChange={(e) => setFormData({...formData, service: e.target.value})}
                      className="w-full h-14 rounded-2xl border-transparent bg-slate-50 px-6 text-base text-slate-600 focus:bg-white focus:border-slate-200 focus:ring-0 outline-none appearance-none cursor-pointer transition-all"
                    >
                      <option>General Checkup</option>
                      <option>Smile Makeover</option>
                      <option>Dental Implants</option>
                      <option>Invisalign</option>
                      <option>Other</option>
                    </select>
                    <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                      <ArrowRight size={16} className="rotate-90" />
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase ml-1">Message (Optional)</label>
                  <Textarea 
                    placeholder="Tell us about your dental concerns..." 
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="bg-slate-50 border-transparent min-h-[140px] rounded-2xl focus:bg-white focus:border-slate-200 focus:ring-0 text-base p-6 transition-all resize-none" 
                  />
                </div>

                <Button type="submit" className="w-full bg-slate-900 hover:bg-slate-800 text-white rounded-2xl h-16 text-sm font-bold tracking-widest uppercase transition-all hover:scale-[1.02] active:scale-95 group shadow-xl shadow-slate-200">
                  Confirm Request
                  <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" size={18} />
                </Button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;