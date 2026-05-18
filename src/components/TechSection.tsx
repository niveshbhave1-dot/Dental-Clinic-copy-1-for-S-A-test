"use client";

import React, { useState, useEffect } from 'react';
import { ShieldCheck, Zap, Monitor, Sparkles, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { contentService, TechItem, SectionHeader } from '@/services/contentService';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import Section from './Section';

const iconMap: Record<string, any> = { Monitor, ShieldCheck, Zap, Sparkles };

const TechSection = () => {
  const [techs, setTechs] = useState<TechItem[]>([]);
  const [header, setHeader] = useState<SectionHeader | null>(null);

  useEffect(() => {
    setTechs(contentService.getTech());
    setHeader(contentService.getTechHeader());
  }, []);

  if (!header) return null;

  const renderTitle = (title: string) => {
    const parts = title.split('.');
    if (parts.length > 1 && parts[1].trim()) {
      return (
        <>
          {parts[0]} <br />
          <span className="text-slate-400 italic font-serif">{parts[1].trim()}</span>
        </>
      );
    }
    return title;
  };

  return (
    <Section id="tech" className="bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-50/50 -z-10 rounded-l-[100px]" />
      <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
        <div className="space-y-12">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-500 text-[10px] font-bold tracking-[0.2em] uppercase">
              {header.subtitle}
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 leading-[1.1] tracking-tight">
              {renderTitle(header.title)}
            </h2>
            {header.description && <p className="text-slate-500 text-lg leading-relaxed max-w-lg">{header.description}</p>}
          </div>
          
          <div className="grid sm:grid-cols-2 gap-6">
            {techs.length > 0 ? techs.slice(0, 4).map((tech) => {
              const Icon = iconMap[tech.icon] || Monitor;
              return (
                <div key={tech.id} className="group p-8 rounded-[32px] bg-white border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500">
                  <div className={cn("w-12 h-12 rounded-2xl flex items-center justify-center mb-6", tech.color)}><Icon size={24} /></div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{tech.title}</h3>
                  <p className="text-sm text-slate-500 leading-relaxed">{tech.desc}</p>
                </div>
              );
            }) : (
              <div className="col-span-full p-12 border-2 border-dashed border-slate-100 rounded-[32px] text-center">
                <p className="text-slate-400 font-medium">No technology items added yet.</p>
                <Link to="/admin/tech" className="text-slate-900 font-bold text-sm underline mt-2 inline-block">Add Items in Admin</Link>
              </div>
            )}
          </div>

          {header.ctaText && (
            <Button asChild variant="outline" className="rounded-full px-10 h-16 border-slate-200 text-slate-900 font-bold tracking-widest uppercase hover:bg-slate-900 hover:text-white transition-all group shadow-sm hover:shadow-xl hover:-translate-y-1">
              <Link to={header.ctaLink || "/portfolio?tab=tech"} className="flex items-center gap-3">
                {header.ctaText}
                <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-2" />
              </Link>
            </Button>
          )}
        </div>

        <div className="relative">
          <div className="relative aspect-[4/5] rounded-[60px] overflow-hidden shadow-2xl z-10">
            <img src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800" alt="Modern Dental Clinic" className="w-full h-full object-cover" />
          </div>
        </div>
      </div>
    </Section>
  );
};

export default TechSection;