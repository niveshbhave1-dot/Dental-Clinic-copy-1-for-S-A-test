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

  const titleParts = about.title.split('.');

  return (
    <section id="the-clinic" className="py-48 lg:py-64 bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-6 md:px-20">
        <div className="grid lg:grid-cols-2 gap-32 lg:gap-48 items-center">
          <div className="relative">
            <div className="grid grid-cols-2 gap-12">
              <div className="space-y-12">
                <img 
                  src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=400" 
                  alt="Clinic Interior" 
                  className="rounded-[80px] shadow-2xl w-full h-96 object-cover"
                />
                <div className="bg-slate-900 p-14 rounded-[80px] text-white space-y-8">
                  <p className="text-4xl font-serif font-light">Patient-First</p>
                  <p className="text-slate-400 text-lg leading-relaxed font-light">Our core philosophy for over a decade.</p>
                </div>
              </div>
              <div className="space-y-12 pt-32">
                <div className="bg-white p-14 rounded-[80px] border border-slate-100 shadow-sm space-y-8">
                  <Heart className="text-slate-900 h-14 w-14" />
                  <p className="text-4xl font-serif font-light text-slate-900">Gentle Care</p>
                  <p className="text-slate-500 text-lg leading-relaxed font-light">Designed for anxious patients.</p>
                </div>
                <img 
                  src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=400" 
                  alt="Doctor at work" 
                  className="rounded-[80px] shadow-2xl w-full h-96 object-cover"
                />
              </div>
            </div>
          </div>

          <div className="space-y-20">
            <div className="space-y-12">
              <h2 className="text-7xl lg:text-[110px] font-serif font-light text-slate-900 tracking-tight leading-[0.85]">
                {titleParts[0]}
                {titleParts[1] && (
                  <>
                    <br />
                    <span className="text-slate-400 italic font-light block mt-8">{titleParts[1]}</span>
                  </>
                )}
              </h2>
              <p className="text-2xl text-slate-500 leading-relaxed font-light tracking-wide">
                {about.description}
              </p>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-10">
              {[
                { icon: <Star className="h-8 w-8" />, text: "Personalized Attention" },
                { icon: <CheckCircle2 className="h-8 w-8" />, text: "Transparent Pricing" },
                { icon: <Shield className="h-8 w-8" />, text: "Strict Hygiene Protocols" },
                { icon: <Heart className="h-8 w-8" />, text: "Comfort-Focused" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-8 p-10 bg-white rounded-[40px] border border-slate-100 shadow-sm">
                  <div className="text-slate-900">{item.icon}</div>
                  <span className="text-slate-700 font-medium text-lg tracking-wide">{item.text}</span>
                </div>
              ))}
            </div>

            <div className="p-16 bg-slate-900 rounded-[80px] text-white relative overflow-hidden shadow-2xl">
              <div className="relative z-10">
                <p className="text-3xl italic font-serif font-light mb-12 opacity-90 leading-relaxed">
                  "{about.quote}"
                </p>
                <div className="flex items-center gap-8">
                  <div className="w-20 h-20 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center font-serif text-3xl">
                    DR
                  </div>
                  <div>
                    <p className="font-serif text-2xl font-light">{about.quoteAuthor}</p>
                    <p className="text-[11px] font-bold text-slate-500 uppercase tracking-[0.4em]">Lead Specialists</p>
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