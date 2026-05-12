"use client";

import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const About = () => {
  const stats = [
    { label: 'Smile Designs', value: '5,000+' },
    { label: 'Years Experience', value: '15+' },
    { label: 'Patient Rating', value: '4.9/5' }
  ];

  return (
    <section id="the-clinic" className="py-24 lg:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-20">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-[1px] bg-slate-300"></div>
                <span className="text-xs font-bold tracking-[0.3em] text-slate-400 uppercase">Our Philosophy</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight leading-[1.2] max-w-md">
                A Different Kind <span className="text-slate-400 italic font-serif">of Experience.</span>
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed max-w-lg">
                We believe dentistry should be as comfortable as it is transformative. Our studio combines clinical excellence with a boutique, luxury environment designed to put you at ease.
              </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-8 py-8 border-y border-slate-100">
              {stats.map((stat) => (
                <div key={stat.label} className="space-y-1">
                  <div className="text-3xl font-bold text-slate-900">{stat.value}</div>
                  <div className="text-xs font-bold text-slate-400 uppercase tracking-widest">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              {['Bespoke treatment plans', 'State-of-the-art technology', 'Pain-free sedation options'].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="w-5 h-5 text-slate-900" />
                  <span className="text-slate-700 font-medium">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=1000" 
                alt="Modern Dental Studio" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-slate-50 rounded-3xl -z-10"></div>
            <div className="absolute -top-10 -right-10 w-64 h-64 bg-slate-50 rounded-full -z-10"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;