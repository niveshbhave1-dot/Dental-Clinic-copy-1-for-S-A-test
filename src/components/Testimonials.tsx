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

  const titleParts = header.title.split('.');

  return (
    <section className="py-48 lg:py-64 bg-[#FAF9F6] relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-20 relative z-10">
        <div className="flex flex-col items-center text-center mb-32 space-y-8">
          <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full bg-white shadow-sm border border-slate-100">
            <div className="flex gap-0.5">
              {[1, 2, 3, 4, 5].map((i) => (
                <Star key={i} size={14} className="fill-amber-400 text-amber-400" />
              ))}
            </div>
            <span className="text-[10px] font-bold text-slate-900 tracking-[0.3em] uppercase ml-2">4.9/5 Google Rating</span>
          </div>
          
          <h2 className="text-7xl lg:text-[110px] font-heading text-slate-900 tracking-tight leading-[0.9]">
            {titleParts[0]}
            {titleParts[1] && (
              <>
                <br />
                <span className="text-slate-400 italic font-serif font-light block mt-8">{titleParts[1]}</span>
              </>
            )}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16">
          {testimonials.slice(0, visibleCount).map((item, i) => (
            <div 
              key={item.id} 
              className="bg-white p-16 rounded-[60px] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 group animate-in fade-in slide-in-from-bottom-4"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <Quote className="text-slate-100 h-16 w-16 mb-10 group-hover:text-slate-200 transition-colors" />
              <p className="text-xl text-slate-600 leading-relaxed mb-12 italic font-light">"{item.text}"</p>
              <div className="flex items-center gap-6">
                <img src={item.image} alt={item.name} className="w-16 h-16 rounded-[24px] object-cover" />
                <div>
                  <p className="font-heading text-xl text-slate-900">{item.name}</p>
                  <p className="text-[10px] font-bold text-slate-400 tracking-[0.3em] uppercase mt-1">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-32 flex flex-col items-center gap-12">
          {visibleCount < testimonials.length && (
            <Button 
              onClick={showMore}
              variant="outline"
              className="rounded-full px-12 h-16 border-slate-200 text-slate-900 font-bold tracking-[0.3em] uppercase hover:bg-slate-900 hover:text-white transition-all"
            >
              <Plus className="mr-2 h-4 w-4" /> Load More Stories
            </Button>
          )}
          
          <a 
            href={settings?.googleReviewsUrl || "#"} 
            target="_blank" 
            rel="noopener noreferrer"
            className="group flex items-center gap-6 text-[11px] font-bold text-slate-900 tracking-[0.4em] uppercase"
          >
            Read all reviews on Google
            <div className="w-14 h-14 rounded-full bg-slate-900 text-white flex items-center justify-center transition-transform group-hover:translate-x-3">
              <ArrowRight size={24} />
            </div>
          </a>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;