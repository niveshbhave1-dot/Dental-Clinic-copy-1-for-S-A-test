"use client";

import React, { useEffect, useState } from 'react';
import { Star, Quote, CheckCircle2, ArrowRight } from 'lucide-react';
import { contentService, ClinicSettings } from '@/services/contentService';

const testimonials = [
  {
    name: "Ananya Sharma",
    role: "Fashion Designer",
    text: "I was terrified of dentists until I found The Dental Studio. The technology they use is mind-blowing, and I didn't feel a thing during my root canal.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150&h=150"
  },
  {
    name: "Vikram Malhotra",
    role: "CEO, Tech Solutions",
    text: "The smile makeover changed how I present myself in boardrooms. It's not just dentistry; it's a confidence booster. The attention to detail is unparalleled.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=150&h=150"
  },
  {
    name: "Dr. Priya Iyer",
    role: "Medical Professional",
    text: "As a doctor myself, I am very picky about sterilization and clinical standards. This clinic exceeds international protocols. Truly world-class facility.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150&h=150"
  }
];

const Testimonials = () => {
  const [settings, setSettings] = useState<ClinicSettings | null>(null);

  useEffect(() => {
    setSettings(contentService.getSettings());
  }, []);

  return (
    <section className="py-24 md:py-32 bg-[#FAF9F6] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-20 relative z-10">
        <div className="flex flex-col items-center text-center mb-16 space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-sm border border-slate-100">
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="text-[10px] font-bold text-slate-900 tracking-widest uppercase ml-2">4.9/5 Google Rating</span>
          </div>
          
          <h2 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-slate-900 tracking-tight leading-[1.1]">
            Voices of <br />
            <span className="text-slate-400 italic font-serif">Transformation.</span>
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item, i) => (
            <div key={i} className="bg-white p-10 rounded-[40px] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 group">
              <Quote className="text-slate-100 h-12 w-12 mb-6 group-hover:text-slate-200 transition-colors" />
              <p className="text-lg text-slate-600 leading-relaxed mb-8 italic">"{item.text}"</p>
              <div className="flex items-center gap-4">
                <img src={item.image} alt={item.name} className="w-12 h-12 rounded-2xl object-cover" />
                <div>
                  <p className="font-bold text-slate-900">{item.name}</p>
                  <p className="text-[10px] font-bold text-slate-400 tracking-widest uppercase">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 flex justify-center">
          <a 
            href={settings?.googleReviewsUrl || "#"} 
            target="_blank" 
            rel="noopener noreferrer"
            className="group flex items-center gap-4 text-sm font-bold text-slate-900 tracking-widest uppercase"
          >
            Read all 1,200+ reviews
            <div className="w-12 h-12 rounded-full bg-slate-900 text-white flex items-center justify-center transition-transform group-hover:translate-x-2">
              <ArrowRight size={20} />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;