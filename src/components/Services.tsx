"use client";

import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Smile, Shield, Sparkles, Zap, HeartPulse, Microscope } from 'lucide-react';
import { contentService, Service, SectionHeader } from '@/services/contentService';
import { Link } from 'react-router-dom';

const iconMap: Record<string, any> = { Smile, Shield, Sparkles, Zap, HeartPulse, Microscope };

const Services = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [header, setHeader] = useState<SectionHeader>({ title: '', subtitle: '' });

  useEffect(() => {
    setServices(contentService.getServices());
    setHeader(contentService.getServicesHeader());
  }, []);

  const titleParts = header.title.split('.');

  return (
    <section id="services" className="py-32 md:py-48 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-32 gap-12">
          <div className="max-w-3xl space-y-8">
            <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-slate-50 text-slate-400 text-[10px] font-bold tracking-[0.4em] uppercase border border-slate-100">
              {header.subtitle}
            </div>
            <h2 className="text-5xl lg:text-8xl font-heading text-slate-900 leading-[1.1] tracking-tight">
              {titleParts[0]}
              {titleParts[1] && (
                <>
                  <br />
                  <span className="text-slate-300 italic font-serif font-light tracking-normal block mt-4">{titleParts[1]}</span>
                </>
              )}
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 lg:auto-rows-[420px]">
          {services.map((service) => {
            const Icon = iconMap[service.icon] || Smile;
            return (
              <div key={service.id} className={`group relative rounded-[60px] overflow-hidden bg-slate-50 transition-all duration-1000 hover:shadow-3xl ${service.size === 'lg' ? 'lg:row-span-2' : ''}`}>
                <div className="absolute inset-0 z-0">
                  <img src={service.image} alt={service.title} className="w-full h-full object-cover opacity-30 group-hover:opacity-50 transition-all duration-1000 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-transparent" />
                </div>
                <div className="relative z-10 h-full p-14 flex flex-col justify-between">
                  <div className={`w-16 h-16 rounded-3xl ${service.color} text-white flex items-center justify-center shadow-2xl shadow-current/20`}><Icon className="h-8 w-8" /></div>
                  <div className="space-y-6">
                    <h3 className="text-3xl font-heading text-slate-900 tracking-tight">{service.title}</h3>
                    <p className="text-slate-500 leading-relaxed text-base font-light tracking-wide">{service.desc}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-32 flex justify-center">
          <Link to="/gallery?tab=services" className="group flex items-center gap-8 text-[10px] font-bold text-slate-900 tracking-[0.4em] uppercase">
            View All Treatments
            <div className="w-16 h-16 rounded-full bg-slate-900 text-white flex items-center justify-center transition-all group-hover:scale-110 group-hover:rotate-45"><ArrowUpRight size={24} /></div>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Services;