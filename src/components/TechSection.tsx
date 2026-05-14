"use client";

import React, { useState, useEffect } from 'react';
import { ShieldCheck, Zap, Monitor, Sparkles, ArrowRight, Cpu, Activity, Microscope } from 'lucide-react';
import { Link } from 'react-router-dom';
import { contentService, TechItem, SectionHeader } from '@/services/contentService';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const iconMap: Record<string, any> = { 
  Monitor, 
  ShieldCheck, 
  Zap, 
  Sparkles,
  Cpu,
  Activity,
  Microscope
};

const TechSection = () => {
  const [techs, setTechs] = useState<TechItem[]>([]);
  const [header, setHeader] = useState<SectionHeader>({ title: '', subtitle: '' });

  useEffect(() => {
    setTechs(contentService.getTech());
    setHeader(contentService.getTechHeader());
  }, []);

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
    const lastSpaceIndex = title.lastIndexOf(' ');
    if (lastSpaceIndex !== -1) {
      return (
        <>
          {title.substring(0, lastSpaceIndex)} <br />
          <span className="text-slate-400 italic font-serif">{title.substring(lastSpaceIndex + 1)}</span>
        </>
      );
    }
    return title;
  };

  return (
    <section className="py-24 md:py-32 bg-white relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-50/50 -z-10 rounded-l-[120px]" />
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-blue-50/50 rounded-full blur-3xl -z-10" />
      
      <div className="max-w-[1440px] mx-auto px-6 md:px-20">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          {/* Left Side: Visual Composition */}
          <div className="lg:col-span-5 relative">
            <div className="relative aspect-[4/5] rounded-[80px] overflow-hidden shadow-[0_40px_80px_-15px_rgba(0,0,0,0.1)] z-10">
              <img 
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800" 
                alt="Modern Dental Technology" 
                className="w-full h-full object-cover" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent" />
            </div>

            {/* Floating Tech Badge */}
            <div className="absolute -bottom-10 -right-10 bg-white p-8 rounded-[40px] shadow-2xl border border-slate-50 z-20 max-w-[260px] animate-in slide-in-from-bottom-8 duration-1000">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600">
                  <Activity size={24} className="animate-pulse" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Live Diagnostics</p>
                  <p className="text-sm font-bold text-slate-900">Precision Active</p>
                </div>
              </div>
              <div className="space-y-2">
                <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-500 w-[98%] rounded-full" />
                </div>
                <p className="text-[10px] text-slate-400 font-medium">99.9% Accuracy in 3D Mapping</p>
              </div>
            </div>

            {/* Decorative Circle */}
            <div className="absolute -top-12 -left-12 w-48 h-48 border border-slate-100 rounded-full -z-10" />
          </div>

          {/* Right Side: Content & Grid */}
          <div className="lg:col-span-7 space-y-12">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-slate-100 text-slate-500 text-[10px] font-bold tracking-[0.3em] uppercase">
                <Cpu size={14} className="text-blue-500" />
                {header.subtitle}
              </div>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 leading-[1.1] tracking-tight">
                {renderTitle(header.title)}
              </h2>
              <p className="text-lg text-slate-500 leading-relaxed max-w-xl">
                We invest in the world's most advanced clinical tools to ensure your treatment is faster, safer, and more predictable than ever before.
              </p>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-6">
              {techs.slice(0, 4).map((tech, i) => {
                const Icon = iconMap[tech.icon] || Monitor;
                return (
                  <div 
                    key={tech.id} 
                    className="group p-8 rounded-[40px] bg-white border border-slate-100 shadow-sm hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.05)] hover:-translate-y-1 transition-all duration-500"
                  >
                    <div className={cn(
                      "w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3", 
                      tech.color || "bg-slate-50 text-slate-900"
                    )}>
                      <Icon size={28} />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 mb-3">{tech.title}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed">{tech.desc}</p>
                  </div>
                );
              })}
            </div>

            <div className="pt-4">
              <Button asChild variant="outline" className="rounded-full px-10 h-16 border-slate-200 text-slate-900 font-bold tracking-widest uppercase hover:bg-slate-900 hover:text-white transition-all group shadow-sm hover:shadow-xl">
                <Link to="/gallery?tab=tech" className="flex items-center gap-3">
                  Explore Our Technology
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-2" />
                </Link>
              </Button>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default TechSection;