"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { MessageSquare, Phone, Mail, MapPin, Clock, ArrowRight } from 'lucide-react';
import { showSuccess } from '@/utils/toast';

const Contact = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showSuccess("Appointment request sent! We will call you to confirm.");
  };

  return (
    <section id="contact" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-20">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-20">
          {/* Left Column: Info & Concierge */}
          <div className="lg:col-span-5 space-y-12 lg:space-y-16">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-500 text-[10px] font-bold tracking-[0.2em] uppercase">
                Concierge Service
              </div>
              <h2 className="text-5xl lg:text-7xl font-bold text-slate-900 tracking-tight leading-[1.1]">
                Begin Your <br />
                <span className="text-slate-400 italic font-serif">Journey.</span>
              </h2>
              <p className="text-lg lg:text-xl text-slate-500 leading-relaxed">
                Whether you have a question or are ready to book, our team is here to provide a seamless experience.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-8 lg:gap-12">
              {[
                { icon: <Phone size={18} />, label: "Call Us", value: "+91 98765 43210" },
                { icon: <Mail size={18} />, label: "Email Us", value: "care@thedentalstudio.com" },
                { icon: <MapPin size={18} />, label: "Location", value: "Suite 402, Medical Plaza" },
                { icon: <Clock size={18} />, label: "Hours", value: "Mon - Sat: 10 AM - 8 PM" }
              ].map((item, i) => (
                <div key={i} className="space-y-2 group">
                  <div className="flex items-center gap-3 text-slate-400 group-hover:text-slate-900 transition-colors">
                    {item.icon}
                    <span className="text-[10px] font-bold tracking-widest uppercase">{item.label}</span>
                  </div>
                  <p className="text-slate-900 font-medium text-sm lg:text-base">{item.value}</p>
                </div>
              ))}
            </div>

            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-[32px] lg:rounded-[40px] blur opacity-10 group-hover:opacity-20 transition duration-1000" />
              <div className="relative p-8 lg:p-10 bg-emerald-50/50 rounded-[32px] lg:rounded-[40px] border border-emerald-100/50 flex flex-col sm:flex-row items-center gap-6 lg:gap-8">
                <div className="bg-emerald-500 w-14 h-14 lg:w-16 lg:h-16 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-emerald-500/20 shrink-0">
                  <MessageSquare className="w-6 h-6 lg:w-7 lg:h-7" />
                </div>
                <div className="flex-1 text-center sm:text-left space-y-1">
                  <h3 className="text-lg lg:text-xl font-bold text-emerald-900">WhatsApp Concierge</h3>
                  <p className="text-emerald-700/70 text-xs lg:text-sm">Instant booking and support via chat.</p>
                </div>
                <Button className="w-full sm:w-auto bg-emerald-600 hover:bg-emerald-700 text-white rounded-full px-8 h-12 lg:h-14 shadow-lg shadow-emerald-200 transition-all hover:scale-105">
                  Chat Now
                </Button>
              </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="lg:col-span-7">
            <div className="bg-slate-50 rounded-[40px] lg:rounded-[60px] p-8 lg:p-16 border border-slate-100 relative overflow-hidden">
              <div className="relative z-10">
                <div className="mb-10 lg:mb-12">
                  <h3 className="text-2xl lg:text-3xl font-bold text-slate-900 mb-2">Request a Visit</h3>
                  <p className="text-slate-500 text-sm lg:text-base">Fill out the form below and we'll handle the rest.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6 lg:space-y-8">
                  <div className="grid sm:grid-cols-2 gap-6 lg:gap-8">
                    <div className="space-y-2.5">
                      <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase ml-1">Full Name</label>
                      <Input 
                        placeholder="John Doe" 
                        className="bg-white border-transparent h-14 lg:h-16 rounded-2xl focus:ring-slate-900 shadow-sm text-base lg:text-lg px-6" 
                        required 
                      />
                    </div>
                    <div className="space-y-2.5">
                      <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase ml-1">Phone Number</label>
                      <Input 
                        placeholder="+91 ..." 
                        className="bg-white border-transparent h-14 lg:h-16 rounded-2xl focus:ring-slate-900 shadow-sm text-base lg:text-lg px-6" 
                        required 
                      />
                    </div>
                  </div>
                  
                  <div className="space-y-2.5">
                    <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase ml-1">Preferred Service</label>
                    <div className="relative">
                      <select className="w-full h-14 lg:h-16 rounded-2xl border-transparent bg-white px-6 text-base lg:text-lg text-slate-600 focus:ring-2 focus:ring-slate-900 outline-none shadow-sm appearance-none">
                        <option>General Checkup</option>
                        <option>Smile Makeover</option>
                        <option>Dental Implants</option>
                        <option>Invisalign</option>
                        <option>Other</option>
                      </select>
                      <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                        <ArrowRight size={18} className="rotate-90" />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2.5">
                    <label className="text-[10px] font-bold text-slate-400 tracking-widest uppercase ml-1">Message (Optional)</label>
                    <Textarea 
                      placeholder="Tell us about your dental concerns..." 
                      className="bg-white border-transparent min-h-[140px] lg:min-h-[160px] rounded-3xl focus:ring-slate-900 shadow-sm text-base lg:text-lg p-6" 
                    />
                  </div>

                  <Button type="submit" className="w-full bg-slate-900 hover:bg-slate-800 text-white rounded-full h-16 lg:h-20 text-lg lg:text-xl font-bold shadow-2xl shadow-slate-200 transition-all hover:scale-[1.02] active:scale-95 group">
                    Confirm Request
                    <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" size={20} />
                  </Button>
                </form>
              </div>

              {/* Decorative Background */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-slate-200/30 rounded-full blur-3xl -mr-32 -mt-32" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;