"use client";

import React from 'react';
import { CheckCircle2, Users, Clock, MapPin, Shield } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img 
                  src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=400" 
                  alt="Clinic Tech" 
                  className="rounded-[32px] shadow-lg w-full h-64 object-cover"
                />
                <div className="bg-slate-900 p-8 rounded-[32px] text-white space-y-2">
                  <p className="text-4xl font-bold">99%</p>
                  <p className="text-slate-400 text-sm">Patient Satisfaction Rate</p>
                </div>
              </div>
              <div className="space-y-4 pt-12">
                <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm space-y-2">
                  <Users className="text-slate-900 h-8 w-8" />
                  <p className="text-xl font-bold text-slate-900">Expert Team</p>
                  <p className="text-slate-500 text-sm">Specialists in every field</p>
                </div>
                <img 
                  src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=400" 
                  alt="Patient Care" 
                  className="rounded-[32px] shadow-lg w-full h-64 object-cover"
                />
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl font-bold text-slate-900 tracking-tight">Redefining the Dental Experience</h2>
              <p className="text-lg text-slate-600 leading-relaxed">
                At The Dental Studio, we believe a visit to the dentist should be something you look forward to. Our clinic is designed to provide a spa-like atmosphere where your comfort is our priority.
              </p>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                { icon: <Clock className="h-5 w-5" />, text: "Zero Wait Time Policy" },
                { icon: <CheckCircle2 className="h-5 w-5" />, text: "Painless Procedures" },
                { icon: <MapPin className="h-5 w-5" />, text: "Prime Location" },
                { icon: <Shield className="h-5 w-5" />, text: "Lifetime Warranty*" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 p-4 bg-white rounded-2xl border border-slate-100">
                  <div className="text-slate-900">{item.icon}</div>
                  <span className="text-slate-700 font-medium">{item.text}</span>
                </div>
              ))}
            </div>

            <div className="p-8 bg-slate-900 rounded-[32px] text-white relative overflow-hidden">
              <div className="relative z-10">
                <p className="text-lg italic mb-4 opacity-90">
                  "Our goal is to provide dentistry that is as beautiful as it is functional. We treat every patient like family."
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center font-bold">
                    DR
                  </div>
                  <div>
                    <p className="font-bold">Dr. Rohan & Team</p>
                    <p className="text-sm text-slate-400">Lead Prosthodontist</p>
                  </div>
                </div>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;