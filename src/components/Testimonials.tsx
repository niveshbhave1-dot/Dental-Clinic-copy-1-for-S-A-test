"use client";

import React, { useEffect, useState } from 'react';
import { Star, Quote, ArrowRight, Plus } from 'lucide-react';
import { contentService, Testimonial, SectionHeader, ClinicSettings } from '@/services/contentService';
import { Button } from '@/components/ui/button';

const Testimonials = () => {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [header, setHeader] = useState<SectionHeader>({ title: '', subtitle: '' });
  const [settings, setSettings] = useState<ClinicSettings | null>(null);
  const [visibleCount, setVisibleCount] = useState(3);

  useEffect(() => {
    setTestimonials(contentService.getTestimonials());
    setHeader(contentService.getTestimonialsHeader());
    setSettings(contentService.getSettings());
  }, []);

  const showMore = () => {
    setVisibleCount(prev => Math.min(prev + 3, testimonials.length));
  };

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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.slice(0, visibleCount).map((item, i) => (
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

        <div className="mt-20 flex flex-col items-center gap-10">
          {visibleCount < testimonials.length && (
            <Button 
              onClick={showMore}
              variant="outline"
              className="rounded-full px-10 h-16 border-slate-200 text-slate-900 font-bold tracking-widest uppercase hover:bg-slate-900 hover:text-white transition-all shadow-sm hover:shadow-xl hover:-translate-y-1"
            >
              <Plus className="mr-2 h-5 w-5" /> Load More Stories
            </Button>
          )}
          
          <a 
            href={settings?.googleReviewsUrl || "#"} 
            target="_blank" 
            rel="noopener noreferrer"
            className="group flex items-center gap-5 text-sm font-bold text-slate-900 tracking-widest uppercase hover:text-slate-600 transition-all"
          >
            Read all reviews on Google
            <div className="w-14 h-14 rounded-full border border-slate-200 flex items-center justify-center transition-all group-hover:bg-slate-900 group-hover:text-white group-hover:border-slate-900 group-hover:shadow-xl group-hover:-translate-y-1">
              <ArrowRight size={22} className="transition-transform group-hover:translate-x-1" />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;