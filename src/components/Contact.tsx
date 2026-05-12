"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const Contact = () => {
  const header = {
    badge: "Get In Touch",
    title: "Start Your.Transformation."
  };

  return (
    <section id="contact" className="py-24 lg:py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-20">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24">
          <div className="space-y-12">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-12 h-[1px] bg-slate-300"></div>
                <span className="text-xs font-bold tracking-[0.3em] text-slate-400 uppercase">{header.badge}</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight leading-[1.2] max-w-md">
                {header.title.split('.')[0]} <span className="text-slate-400 italic font-serif">{header.title.split('.')[1] || 'transformation.'}</span>
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed max-w-md">
                Ready to achieve the smile you've always dreamed of? Contact us today to schedule your luxury consultation.
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                  <Phone className="w-5 h-5 text-slate-900" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Call Us</div>
                  <div className="text-slate-900 font-semibold">+91 98765 43210</div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                  <Mail className="w-5 h-5 text-slate-900" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Email Us</div>
                  <div className="text-slate-900 font-semibold">hello@thedentalstudio.com</div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                  <MapPin className="w-5 h-5 text-slate-900" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Visit Us</div>
                  <div className="text-slate-900 font-semibold">Jubilee Hills, Hyderabad</div>
                </div>
              </div>
              <div className="space-y-4">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-sm">
                  <Clock className="w-5 h-5 text-slate-900" />
                </div>
                <div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Hours</div>
                  <div className="text-slate-900 font-semibold">Mon - Sat: 10am - 8pm</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-8 lg:p-12 rounded-[2.5rem] shadow-2xl shadow-slate-200/50">
            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Full Name</label>
                  <Input placeholder="John Doe" className="h-14 rounded-2xl bg-slate-50 border-none focus-visible:ring-2 focus-visible:ring-slate-900" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Phone Number</label>
                  <Input placeholder="+91 00000 00000" className="h-14 rounded-2xl bg-slate-50 border-none focus-visible:ring-2 focus-visible:ring-slate-900" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">Email Address</label>
                <Input placeholder="john@example.com" className="h-14 rounded-2xl bg-slate-50 border-none focus-visible:ring-2 focus-visible:ring-slate-900" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-400 uppercase tracking-widest">How can we help?</label>
                <Textarea placeholder="Tell us about your smile goals..." className="min-h-[150px] rounded-2xl bg-slate-50 border-none focus-visible:ring-2 focus-visible:ring-slate-900 resize-none" />
              </div>
              <Button className="w-full h-16 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl text-sm font-bold tracking-[0.2em] uppercase transition-all duration-300">
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;