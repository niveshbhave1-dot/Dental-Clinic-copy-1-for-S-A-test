"use client";

import React, { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Phone, Mail, MapPin, Clock, ArrowRight } from 'lucide-react';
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

  if (!settings) return null;

  const titleParts = header.title.split('.');

  return (
    <section id="contact" className="py-24 md:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-20">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          
          <div className="space-y-10 lg:space-y-12 lg:sticky lg:top-32">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 text-slate-400 text-[10px] font-bold tracking-[0.2em] uppercase border border-slate-100">
                {header.subtitle}
              </div>
              <h2 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-slate-900 tracking-tight leading-[1.1]">
                {titleParts[0]}
                {titleParts[1] && (
                  <>
                    <br />
                    <span className="text-slate-400 italic font-serif">{titleParts[1]}</span>
                  </>
                )}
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
            <div className="bg-slate-50 rounded-[32px] lg:rounded-[40px] p-6 sm:p-8 lg:p-12 border border-slate-100 shadow-sm">
              <div className="mb-10">
                <h3 className="text-2xl lg:text-3xl font-bold text-slate-900 mb-2">Request an Appointment</h3>
                <p className="text-slate-500 text-sm">We'll get back to you within 2 hours during business hours.</p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase ml-1">Full Name</label>
                    <Input 
                      placeholder="John Doe" 
                      value={formData.name}
                      onChange={(e) => setFormData({...formData, name: e.target.value})}
                      className="bg-white border-slate-200 h-14 rounded-xl focus:ring-slate-900 text-base px-5" 
                      required 
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase ml-1">Phone Number</label>
                    <Input 
                      placeholder="+91 ..." 
                      value={formData.phone}
                      onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      className="bg-white border-slate-200 h-14 rounded-xl focus:ring-slate-900 text-base px-5" 
                      required 
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase ml-1">Preferred Service</label>
                  <select 
                    value={formData.service}
                    onChange={(e) => setFormData({...formData, service: e.target.value})}
                    className="w-full h-14 rounded-xl border border-slate-200 bg-white px-5 text-base text-slate-600 focus:ring-2 focus:ring-slate-900 outline-none appearance-none cursor-pointer"
                  >
                    <option>General Checkup</option>
                    <option>Smile Makeover</option>
                    <option>Dental Implants</option>
                    <option>Invisalign</option>
                    <option>Other</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase ml-1">Message (Optional)</label>
                  <Textarea 
                    placeholder="Tell us about your dental concerns..." 
                    value={formData.message}
                    onChange={(e) => setFormData({...formData, message: e.target.value})}
                    className="bg-white border-slate-200 min-h-[120px] rounded-xl focus:ring-slate-900 text-base p-5" 
                  />
                </div>

                <Button type="submit" className="w-full bg-slate-900 hover:bg-slate-800 text-white rounded-xl h-16 text-lg font-bold transition-all hover:scale-[1.01] active:scale-95 group">
                  Confirm Request
                  <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" size={20} />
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