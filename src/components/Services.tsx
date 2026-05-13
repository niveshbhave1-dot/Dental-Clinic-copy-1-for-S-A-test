"use client";

import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Smile, Shield, Sparkles, Zap, HeartPulse, Microscope } from 'lucide-react';
import { contentService, Service, SectionHeader } from '@/services/contentService';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';

const iconMap: Record<string, any> = { Smile, Shield, Sparkles, Zap, HeartPulse, Microscope };

const Services = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [header, setHeader] = useState<SectionHeader>({ title: '', subtitle: '' });

  useEffect(() => {
    setServices(contentService.getServices());
    setHeader(contentService.getServicesHeader());
  }, []);

  const renderTitle = (title: string) => {
    // Handle specific split for "High Tech. Human Touch."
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:auto-rows-[320px]">
          {services.map((service) => {
            const Icon = iconMap[service.icon] || Smile;
            return (
              <div key={service.id} className={`group relative rounded-[40px] overflow-hidden bg-slate-50 transition-all duration-700 hover:shadow-2xl ${service.size === 'lg' ? 'lg:row-span-2' : ''}`}>
                <div className="absolute inset-0 z-0">
                  <img src={service.image} alt={service.title} className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-all duration-1000 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-transparent" />
                </div>
                <div className="relative z-10 h-full p-10 flex flex-col justify-between">
                  <div className={`w-12 h-12 rounded-2xl ${service.color} text-white flex items-center justify-center shadow-lg shadow-current/20`}><Icon className="h-6 w-6" /></div>
                  <div className="space-y-3">
                    <h3 className="text-2xl font-bold text-slate-900">{service.title}</h3>
                    <p className="text-slate-600 leading-relaxed text-sm">{service.desc}</p>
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