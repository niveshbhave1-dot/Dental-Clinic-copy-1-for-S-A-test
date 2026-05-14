"use client";

import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Smile, Shield, Sparkles, Zap, HeartPulse, Microscope } from 'lucide-react';
import { contentService, Service, SectionHeader } from '@/services/contentService';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

const iconMap: Record<string, any> = { Smile, Shield, Sparkles, Zap, HeartPulse, Microscope };

const Services = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [header, setHeader] = useState<SectionHeader>({ title: '', subtitle: '' });

  useEffect(() => {
    setServices(contentService.getServices());
    setHeader(contentService.getServicesHeader());
  }, []);

  const renderTitle = (title: string) => {
    if (title.toLowerCase().includes('human touch')) {
      const main = title.split(/human touch/i)[0].replace(/[.]$/, '').trim();
      return (
        <>
          {main} <br />
          <span className="text-slate-400 italic font-serif">Human Touch.</span>
        </>
      );
    }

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
    <section id="services" className="py-24 md:py-32 bg-white">
      <div className="w-full mx-auto px-6 md:px-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-500 text-[10px] font-bold tracking-[0.2em] uppercase">
              {header.subtitle}
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight leading-[1.1]">
              {renderTitle(header.title)}
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => {
            const Icon = iconMap[service.icon] || Smile;
            const isLarge = service.size === 'lg' || idx === 0;
            
            return (
              <div 
                key={service.id} 
                className={cn(
                  "group relative rounded-[40px] overflow-hidden border border-slate-100 transition-all duration-700 hover:shadow-2xl hover:-translate-y-1",
                  isLarge ? "md:col-span-2 lg:col-span-2 h-[400px] lg:h-[500px]" : "h-[400px] lg:h-[500px]"
                )}
              >
                {/* Background Image with Overlay */}
                <div className="absolute inset-0 z-0">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />
                </div>

                {/* Content */}
                <div className="relative z-10 h-full p-8 lg:p-12 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div className={cn(
                      "w-14 h-14 rounded-2xl flex items-center justify-center shadow-xl backdrop-blur-md border border-white/20",
                      service.color || "bg-white/10 text-white"
                    )}>
                      <Icon className="h-7 w-7" />
                    </div>
                    <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-4 group-hover:translate-x-0">
                      <ArrowUpRight size={20} />
                    </div>
                  </div>

                  <div className="space-y-4 max-w-md">
                    <h3 className="text-3xl font-bold text-white tracking-tight">
                      {service.title}
                    </h3>
                    <p className="text-slate-300 leading-relaxed text-base">
                      {service.desc}
                    </p>
                    <div className="pt-4">
                      <span className="text-[10px] font-bold text-white uppercase tracking-[0.3em] border-b border-white/30 pb-1 group-hover:border-white transition-colors">
                        Explore Treatment
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-20 flex justify-center">
          <Button asChild variant="outline" className="rounded-full px-10 h-16 border-slate-200 text-slate-900 font-bold tracking-widest uppercase hover:bg-slate-900 hover:text-white transition-all group shadow-sm hover:shadow-xl hover:-translate-y-1">
            <Link to="/gallery?tab=services" className="flex items-center gap-3">
              View All Treatments
              <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Services;