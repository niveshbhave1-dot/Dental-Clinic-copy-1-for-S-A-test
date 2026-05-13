"use client";

import React, { useEffect, useState } from 'react';
import { Star, Quote, ArrowRight } from 'lucide-react';
import { contentService, Testimonial, SectionHeader, ClinicSettings } from '@/services/contentService';

const Testimonials = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [header, setHeader] = useState<SectionHeader>({ title: '', subtitle: '' });
  const [settings, setSettings] = useState<ClinicSettings | null>(null);

  useEffect(() => {
    setTestimonials(contentService.getTestimonials());
    setHeader(contentService.getTestimonialsHeader());
    setSettings(contentService.getSettings());
  }, []);

  const renderTitle = (title: string) => {
    const parts = title.split('.');
    if (parts.length > 1 && parts[1].trim()) {
      return (
        <>
          {parts[0]} <br />
          <span className="text-slate-400 italic font-serif text-[0.85em] block mt-1">{parts[1].trim()}</span>
        </>
      );
    }
    const lastSpaceIndex = title.lastIndexOf(' ');
    if (lastSpaceIndex !== -1) {
      return (
        <>
          {title.substring(0, lastSpaceIndex)} <br />
          <span className="text-slate-400 italic font-serif text-[0.85em] block mt-1">{title.substring(lastSpaceIndex + 1)}</span>
        </>
      );
    }
    return title;
  };

  return (
    <section className="py-24 md:py-32 bg-[#FAF9F6] relative overflow-hidden">
      <div className="w-full mx-auto px-6 md:px-20 relative z-10">
        <div className="flex flex-col items-center text-center mb-16 space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white shadow-sm border border-slate-100">
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="text-[10px] font-bold text-slate-900 tracking-widest uppercase ml-2">4.9/5 Google Rating</span>
          </div>
          
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight leading-[1.1]">
            {renderTitle(header.title)}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.slice(0, 6).map((item, i) => (
            <div 
              key={item.id} 
              className="bg-white p-10 rounded-[40px] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 group animate-in fade-in slide-in-from-bottom-4"
              style={{ animationDelay: `${i * 100}ms` }}
            >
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

        <div className="mt-20 flex flex-col items-center">
          <a 
            href={settings?.googleReviewsUrl || "#"} 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-10 py-5 bg-slate-900 text-white rounded-full font-bold text-sm tracking-widest uppercase hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 group"
          >
            Read all reviews on Google
            <ArrowRight size={18} className="ml-3 transition-transform group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;