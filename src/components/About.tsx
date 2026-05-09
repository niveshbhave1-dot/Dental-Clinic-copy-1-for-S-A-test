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
    <section id="the-clinic" className="py-32 lg:py-64 bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-6 md:px-20">
        <div className="grid lg:grid-cols-2 gap-32 lg:gap-48 items-center">
          <div className="relative">
            <div className="grid grid-cols-2 gap-10">
              <div className="space-y-10">
                <img 
                  src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=400" 
                  alt="Clinic Interior" 
                  className="rounded-[60px] shadow-2xl w-full h-80 object-cover"
                />
                <div className="bg-slate-900 p-12 rounded-[60px] text-white space-y-6">
                  <p className="text-3xl font-serif font-light">Patient-First</p>
                  <p className="text-slate-400 text-base leading-relaxed font-light">Our core philosophy for over a decade.</p>
                </div>
              </div>
              <div className="space-y-10 pt-24">
                <div className="bg-white p-12 rounded-[60px] border border-slate-100 shadow-sm space-y-6">
                  <Heart className="text-slate-900 h-12 w-12" />
                  <p className="text-3xl font-serif font-light text-slate-900">Gentle Care</p>
                  <p className="text-slate-500 text-base leading-relaxed font-light">Designed for anxious patients.</p>
                </div>
                <img 
                  src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=400" 
                  alt="Doctor at work" 
                  className="rounded-[60px] shadow-2xl w-full h-80 object-cover"
                />
              </div>
            </div>
          </div>

          <div className="space-y-16">
            <div className="space-y-10">
              <h2 className="text-6xl lg:text-[100px] font-serif font-light text-slate-900 tracking-tight leading-[0.9]">
                {titleParts[0]}
                {titleParts[1] && (
                  <>
                    <br />
                    <span className="text-slate-400 italic font-light block mt-6">{titleParts[1]}</span>
                  </>
                )}
              </h2>
              <p className="text-xl text-slate-500 leading-relaxed font-light tracking-wide">
                {about.description}
              </p>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-8">
              {[
                { icon: <Star className="h-6 w-6" />, text: "Personalized Attention" },
                { icon: <CheckCircle2 className="h-6 w-6" />, text: "Transparent Pricing" },
                { icon: <Shield className="h-6 w-6" />, text: "Strict Hygiene Protocols" },
                { icon: <Heart className="h-6 w-6" />, text: "Comfort-Focused" }
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-6 p-8 bg-white rounded-[32px] border border-slate-100 shadow-sm">
                  <div className="text-slate-900">{item.icon}</div>
                  <span className="text-slate-700 font-medium text-base tracking-wide">{item.text}</span>
                </div>
              ))}
            </div>

            <div className="p-12 bg-slate-900 rounded-[60px] text-white relative overflow-hidden shadow-2xl">
              <div className="relative z-10">
                <p className="text-2xl italic font-serif font-light mb-10 opacity-90 leading-relaxed">
                  "{about.quote}"
                </p>
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center font-serif text-2xl">
                    DR
                  </div>
                  <div>
                    <p className="font-serif text-xl font-light">{about.quoteAuthor}</p>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em]">Lead Specialists</p>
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