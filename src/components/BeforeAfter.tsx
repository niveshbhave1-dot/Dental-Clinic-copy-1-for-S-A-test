"use client";

import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const BeforeAfter = () => {
  const header = {
    badge: "Smile Gallery",
    title: "Incredible.Transformations."
  };

  const cases = [
    {
      title: "Full Smile Makeover",
      description: "10 Porcelain Veneers",
      image: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?auto=format&fit=crop&q=80&w=800"
    },
    {
      title: "Natural Alignment",
      description: "Invisalign + Whitening",
      image: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?auto=format&fit=crop&q=80&w=800"
    }
  ];

  return (
    <section className="py-24 lg:py-32 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16 lg:mb-24">
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="w-12 h-[1px] bg-slate-300"></div>
              <span className="text-xs font-bold tracking-[0.3em] text-slate-400 uppercase">{header.badge}</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight leading-[1.2] max-w-md">
              {header.title.split('.')[0]} <span className="text-slate-400 italic font-serif">{header.title.split('.')[1] || 'Transformations.'}</span>
            </h2>
          </div>
          <Button variant="outline" className="rounded-full border-slate-200 hover:bg-slate-900 hover:text-white h-14 px-8 text-xs font-bold tracking-widest uppercase">
            View Full Gallery
          </Button>
        </div>

        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {cases.map((item, index) => (
            <div key={index} className="group cursor-pointer">
              <div className="relative aspect-[16/10] rounded-[2.5rem] overflow-hidden mb-8">
                <img 
                  src={item.image} 
                  alt={item.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-slate-900/20 group-hover:bg-slate-900/0 transition-colors duration-500"></div>
                <div className="absolute bottom-8 left-8 right-8 flex justify-between items-end">
                  <div className="bg-white/90 backdrop-blur-md p-6 rounded-2xl translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Case Study</div>
                    <div className="text-slate-900 font-bold">{item.title}</div>
                  </div>
                </div>
              </div>
              <div className="flex justify-between items-center px-4">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 mb-1">{item.title}</h3>
                  <p className="text-sm text-slate-500 font-medium">{item.description}</p>
                </div>
                <div className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center group-hover:bg-slate-900 group-hover:border-slate-900 transition-all duration-300">
                  <ArrowRight className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BeforeAfter;