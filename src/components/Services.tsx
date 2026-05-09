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
    <section id="services" className="py-24 md:py-40 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-24 gap-8">
          <div className="max-w-3xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 text-slate-400 text-[10px] font-bold tracking-[0.3em] uppercase border border-slate-100">
              {header.subtitle}
            </div>
            <h2 className="text-5xl lg:text-8xl font-bold text-slate-900 tracking-[-0.04em] leading-[0.85]">
              {titleParts[0]}
              {titleParts[1] && (
                <>
                  <br />
                  <span className="text-slate-300 italic font-serif font-light tracking-normal block mt-2">{titleParts[1]}</span>
                </>
              )}
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:auto-rows-[380px]">
          {services.map((service) => {
            const Icon = iconMap[service.icon] || Smile;
            return (
              <div key={service.id} className={`group relative rounded-[48px] overflow-hidden bg-slate-50 transition-all duration-700 hover:shadow-2xl ${service.size === 'lg' ? 'lg:row-span-2' : ''}`}>
                <div className="absolute inset-0 z-0">
                  <img src={service.image} alt={service.title} className="w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-all duration-1000 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-white/90 to-transparent" />
                </div>
                <div className="relative z-10 h-full p-12 flex flex-col justify-between">
                  <div className={`w-14 h-14 rounded-2xl ${service.color} text-white flex items-center justify-center shadow-xl shadow-current/20`}><Icon className="h-7 w-7" /></div>
                  <div className="space-y-4">
                    <h3 className="text-3xl font-bold text-slate-900 tracking-tight">{service.title}</h3>
                    <p className="text-slate-500 leading-relaxed text-base font-light">{service.desc}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-24 flex justify-center">
          <Link to="/gallery?tab=services" className="group flex items-center gap-6 text-xs font-bold text-slate-900 tracking-[0.3em] uppercase">
            View All Treatments
            <div className="w-14 h-14 rounded-full bg-slate-900 text-white flex items-center justify-center transition-all group-hover:scale-110 group-hover:rotate-45"><ArrowUpRight size={24} /></div>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Services;