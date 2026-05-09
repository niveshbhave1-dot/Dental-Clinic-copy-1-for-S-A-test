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

  const displayTitle = header.title.replace('.', '');

  return (
    <section id="services" className="py-24 md:py-40 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-20">
        <div className="text-center mb-24 space-y-6">
          <div className="text-[10px] font-bold text-slate-400 tracking-[0.4em] uppercase">
            {header.subtitle}
          </div>
          <h2 className="text-5xl lg:text-8xl font-medium text-slate-900 leading-tight font-serif max-w-4xl mx-auto">
            {displayTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {services.map((service) => {
            const Icon = iconMap[service.icon] || Smile;
            return (
              <div key={service.id} className="group space-y-8">
                <div className="relative aspect-[4/5] rounded-[40px] overflow-hidden bg-slate-50">
                  <img src={service.image} alt={service.title} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/10 transition-colors" />
                  <div className="absolute bottom-8 right-8 w-14 h-14 rounded-full bg-white flex items-center justify-center shadow-xl translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
                    <ArrowUpRight size={24} className="text-slate-900" />
                  </div>
                </div>
                <div className="space-y-3 px-2">
                  <h3 className="text-2xl font-bold text-slate-900 tracking-tight">{service.title}</h3>
                  <p className="text-slate-500 leading-relaxed font-light">{service.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;