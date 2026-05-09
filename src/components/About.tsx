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
    <section id="the-clinic" className="py-32 md:py-48 bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-6 md:px-20">
        <div className="grid lg:grid-cols-2 gap-24 lg:gap-32 items-center">
          <div className="relative">
            <div className="grid grid-cols-2 gap-6">
              <div className="space-y-6">
                <img 
                  src="https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?auto=format&fit=crop&q=80&w=400" 
                  alt="Clinic Interior" 
                  className="rounded-[48px] shadow-xl w-full h-72 object-cover"
                />
                <div className="bg-slate-900 p-10 rounded-[48px] text-white space-y-4">
                  <p className="text-2xl font-heading">Patient-First</p>
                  <p className="text-slate-400 text-sm leading-relaxed">Our core philosophy for over a decade.</p>
                </div>
              </div>
              <div className="space-y-6 pt-16">
                <div className="bg-white p-10 rounded-[48px] border border-slate-100 shadow-sm space-y-4">
                  <Heart className="text-slate-900 h-10 w-10" />
                  <p className="text-2xl font-heading text-slate-900">Gentle Care</p>
                  <p className="text-slate-500 text-sm leading-relaxed">Designed for anxious patients.</p>
                </div>
                <img 
                  src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=400" 
                  alt="Doctor at work" 
                  className="rounded-[48px] shadow-xl w-full h-72 object-cover"
                />
              </div>
            </div>
          </div>

          <div className="space-y-12">
            <div className="space-y-8">
              <h2 className="text-4xl lg:text-7xl font-heading text-slate-900 tracking-tight leading-[1.1]">
                {titleParts[0]}
                {titleParts[1] && (
                  <>
                    <br />
                    <span className="text-slate-400 italic font-serif font-light block mt-4">{titleParts[1]}</span>
                  </>
                )}
              </h2>
              <p className="text-lg text-slate-500 leading-relaxed font-light tracking-wide">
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
                <div key={i} className="flex items-center gap-4 p-6 bg-white rounded-3xl border border-slate-100">
                  <div className="text-slate-900">{item.icon}</div>
                  <span className="text-slate-700 font-medium text-sm tracking-wide">{item.text}</span>
                </div>
              ))}
            </div>

            <div className="p-10 bg-slate-900 rounded-[48px] text-white relative overflow-hidden">
              <div className="relative z-10">
                <p className="text-xl italic font-serif font-light mb-6 opacity-90 leading-relaxed">
                  "{about.quote}"
                </p>
                <div className="flex items-center gap-5">
                  <div className="w-14 h-14 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center font-heading text-xl">
                    DR
                  </div>
                  <div>
                    <p className="font-heading text-lg">{about.quoteAuthor}</p>
                    <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.2em]">Lead Specialists</p>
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