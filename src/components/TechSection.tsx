"use client";

import React, { useState, useEffect } from 'react';
import { ShieldCheck, Zap, Monitor, Sparkles, ArrowRight, Microscope, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';
import { contentService, TechItem, SectionHeader } from '@/services/contentService';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

const iconMap: Record<string, any> = { Monitor, ShieldCheck, Zap, Sparkles, Microscope, Activity };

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
          <span className="text-slate-400 italic font-serif">{parts[1]}</span>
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
    <section className="py-20 md:py-32 bg-white relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-50/50 -z-10 rounded-l-[120px] hidden lg:block" />
      
      <div className="max-w-[1440px] mx-auto px-6 md:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">
          
          {/* Left Content: Text & Cards */}
          <div className="lg:col-span-7 space-y-10 md:space-y-12">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-slate-50 border border-slate-100 text-slate-400 text-[10px] font-bold tracking-[0.3em] uppercase">
                <Activity size={14} className="text-blue-500" />
                {header.subtitle}
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-6xl font-bold text-slate-900 leading-[1.1] tracking-tight">
                {renderTitle(header.title)}
              </h2>
              <p className="text-base md:text-lg text-slate-500 max-w-xl leading-relaxed">
                We invest in the world's most advanced clinical tools to ensure your treatment is faster, safer, and more predictable than ever before.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
              {techs.slice(0, 4).map((tech, i) => {
                const Icon = iconMap[tech.icon] || Monitor;
                return (
                  <div 
                    key={tech.id} 
                    className={cn(
                      "group p-6 md:p-8 rounded-[32px] md:rounded-[40px] bg-white border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 relative overflow-hidden",
                      // Only stagger on desktop to avoid weird gaps on mobile
                      i % 2 !== 0 ? "lg:translate-y-8" : ""
                    )}
                  >
                    <div className={cn(
                      "w-12 h-12 md:w-14 md:h-14 rounded-2xl flex items-center justify-center mb-6 shadow-lg transition-transform duration-500 group-hover:scale-110",
                      tech.color
                    )}>
                      <Icon size={24} className="md:w-7 md:h-7" />
                    </div>
                    
                    <h3 className="text-lg md:text-xl font-bold text-slate-900 mb-2 md:mb-3">{tech.title}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed">{tech.desc}</p>
                  </div>
                );
              })}
            </div>

            <div className="pt-4 md:pt-8">
              <Button asChild variant="outline" className="w-full sm:w-auto rounded-full px-10 h-14 md:h-16 border-slate-200 text-slate-900 font-bold tracking-widest uppercase hover:bg-slate-900 hover:text-white transition-all group">
                <Link to="/gallery?tab=tech" className="flex items-center justify-center gap-3">
                  Explore Our Technology
                  <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-2" />
                </Link>
              </Button>
            </div>
          </div>

          {/* Right Content: Image */}
          <div className="lg:col-span-5 relative mt-8 lg:mt-0">
            <div className="relative aspect-[4/5] sm:aspect-square lg:aspect-[4/5] rounded-[40px] md:rounded-[80px] overflow-hidden shadow-2xl z-10">
              <img 
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800" 
                alt="Modern Dental Clinic" 
                className="w-full h-full object-cover" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent" />
            </div>

            {/* Floating Insight Card - Adjusted for mobile */}
            <div className="absolute -bottom-6 -right-4 sm:-bottom-10 sm:-left-10 lg:-left-20 bg-white p-6 md:p-8 rounded-[32px] md:rounded-[40px] shadow-2xl border border-slate-50 z-20 max-w-[220px] md:max-w-[280px]">
              <div className="flex items-center gap-3 md:gap-4 mb-3 md:mb-4">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl md:rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600">
                  <Microscope size={20} className="md:w-6 md:h-6" />
                </div>
                <div>
                  <p className="text-[8px] md:text-[10px] font-bold text-slate-400 uppercase tracking-widest">Clinical Edge</p>
                  <p className="text-xs md:text-sm font-bold text-slate-900">Precision Care</p>
                </div>
              </div>
              <p className="text-[10px] md:text-xs text-slate-500 leading-relaxed">
                Our 3D imaging allows for 0.1mm accuracy in implant placement and smile design.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechSection;