"use client";

import React, { useEffect, useState } from 'react';
import { CheckCircle2, Heart, Shield, Star } from 'lucide-react';
import { contentService, AboutContent } from '@/services/contentService';

const About = () => {
  const [about, setAbout] = useState<AboutContent | null>(null);

  useEffect(() => {
    setAbout(contentService.getAbout());
  }, []);

  if (!about) return null;

  const renderTitle = (title: string) => {
    const parts = title.split('.');
    if (parts.length > 1 && parts[1].trim()) {
      return (
        <>
          {parts[0]} <br />
          <span className="text-slate-400 italic font-serif">{parts[1]}</span>
        </>
      );
    }
    const lastSpaceIndex = title.lastIndexOf(' ');
    if (lastSpaceIndex !== -1) {
      return (
        <>
          {title.substring(0, lastSpaceIndex)} <br />
          <span className="text-slate-400 italic font-serif">{title.substring(lastSpaceIndex + 1)}</span>
        </>
      );
    }
    return title;
  };

  return (
    <section id="the-clinic" className="py-24 md:py-32 bg-slate-50">
      <div className="max-w-[1440px] mx-auto px-6 md:px-20">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <img 
                  src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=400" 
                  alt="Clinic Interior" 
                  className="rounded-[32px] shadow-lg w-full h-64 object-cover"
                />
                <div className="bg-slate-900 p-8 rounded-[32px] text-white space-y-2">
                  <p className="text-xl font-bold">Patient-First</p>
                  <p className="text-slate-400 text-sm">Our core philosophy for over a decade.</p>
                </div>
              </div>
              <div className="space-y-4 pt-12">
                <div className="bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm space-y-2">
                  <Heart className="text-slate-900 h-8 w-8" />
                  <p className="text-xl font-bold text-slate-900">Gentle Care</p>
                  <p className="text-slate-500 text-sm">Designed for anxious patients.</p>
                </div>
                <img 
                  src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=400" 
                  alt="Doctor at work" 
                  className="rounded-[32px] shadow-lg w-full h-64 object-cover"
                />
              </div>
            </div>
          </div>

          <div className="space-y-10">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-slate-400 text-[10px] font-bold tracking-[0.2em] uppercase border border-slate-100">
                {about.subtitle}
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight leading-[1.1] max-w-xl">
                {renderTitle(about.title)}
              </h2>
              <p className="text-lg text-slate-600 leading-relaxed max-w-lg">
                {about.description}
              </p>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-6">
              {[
                { icon: <Star className="h-5 w-5" />, text: "Personalized Attention" },
                { icon: <CheckCircle2 className="h-5 w-5" />, text: "Transparent Pricing" },
                { icon: <Shield className="h-5 w-5" />, text: "Strict Hygiene Protocols" },
                { icon: <Heart className="h-5 w-5" />, text: "Comfort-Focused" }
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
                  "{about.quote}"
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center font-bold">
                    DR
                  </div>
                  <div>
                    <p className="font-bold">{about.quoteAuthor}</p>
                    <p className="text-sm text-slate-400">Lead Specialists</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;