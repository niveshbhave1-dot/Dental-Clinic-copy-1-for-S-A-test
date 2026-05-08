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
            {header.title.split('.')[0]} <br />
            <span className="text-slate-400 italic font-serif">{header.title.split('.')[1] || 'Transformation.'}</span>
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
            Read all reviews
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