"use client";

import React, { useState, useEffect } from 'react';
import { ShieldCheck, Zap, Monitor, Sparkles, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { contentService, TechItem, SectionHeader } from '@/services/contentService';
import { cn } from '@/lib/utils';

const iconMap: Record<string, any> = { Monitor, ShieldCheck, Zap, Sparkles };

const TechSection = () => {
  const [techs, setTechs] = useState<TechItem[]>([]);
  const [header, setHeader] = useState<SectionHeader>({ title: '', subtitle: '' });

  useEffect(() => {
    setTechs(contentService.getTech());
    setHeader(contentService.getTechHeader());
  }, []);

  const titleParts = header.title.split('.');

  return (
    <section className="py-48 lg:py-64 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-50/50 -z-10 rounded-l-[100px]" />
      <div className="max-w-7xl mx-auto px-6 md:px-20">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="space-y-16">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-100 text-slate-500 text-[10px] font-bold tracking-[0.3em] uppercase">
                {header.subtitle}
              </div>
              <h2 className="text-7xl lg:text-[110px] font-heading text-slate-900 leading-[0.9] tracking-tight">
                {titleParts[0]}
                {titleParts[1] && (
                  <>
                    <br />
                    <span className="text-slate-400 italic font-serif font-light block mt-8">{titleParts[1]}</span>
                  </>
                )}
              </h2>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-8">
              {techs.slice(0, 4).map((tech) => {
                const Icon = iconMap[tech.icon] || Monitor;
                return (
                  <div key={tech.id} className="group p-10 rounded-[40px] bg-white border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500">
                    <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-8", tech.color)}><Icon size={28} /></div>
                    <h3 className="text-xl font-heading text-slate-900 mb-4">{tech.title}</h3>
                    <p className="text-base text-slate-500 leading-relaxed font-light tracking-wide">{tech.desc}</p>
                  </div>
                );
              })}
            </div>

            <Link to="/gallery?tab=tech" className="group flex items-center gap-6 text-[11px] font-bold text-slate-900 tracking-[0.4em] uppercase">
              Explore Our Technology
              <div className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center transition-all group-hover:bg-slate-900 group-hover:text-white group-hover:border-slate-900"><ArrowRight size={20} /></div>
            </Link>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/5] rounded-[100px] overflow-hidden shadow-2xl z-10">
              <img src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800" alt="Modern Dental Clinic" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechSection;