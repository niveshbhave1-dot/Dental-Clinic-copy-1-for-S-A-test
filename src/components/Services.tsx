"use client";

import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Smile, Shield, Sparkles, Zap, HeartPulse, Microscope } from 'lucide-react';
import { contentService, Service } from '@/services/contentService';
import { Link } from 'react-router-dom';

const iconMap: Record<string, any> = {
  Smile, Shield, Sparkles, Zap, HeartPulse, Microscope
};

const Services = () => {
  const [services, setServices] = useState<Service[]>([]);

  useEffect(() => {
    setServices(contentService.getServices());
  }, []);

  return (
    <section id="services" className="py-24 md:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-20">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-500 text-[10px] font-bold tracking-[0.2em] uppercase">
              Our Expertise
            </div>
            <h2 className="text-4xl lg:text-6xl font-bold text-slate-900 tracking-tight leading-[1.1]">
              Modern Care, <br />
              <span className="text-slate-400">Human Touch.</span>
            </h2>
          </div>
          <p className="text-lg text-slate-500 max-w-md leading-relaxed">
            We combine world-class technology with a gentle, patient-first philosophy to deliver results that look and feel natural.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:auto-rows-[320px]">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon] || Smile;
            return (
              <div 
                key={service.id}
                className={`group relative rounded-[40px] overflow-hidden bg-slate-50 transition-all duration-700 hover:shadow-2xl hover:shadow-slate-200 ${
                  service.size === 'lg' ? 'lg:row-span-2' : ''
                }`}
              >
                <div className="absolute inset-0 z-0">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-40 group-hover:opacity-60"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-white/80 to-transparent" />
                </div>

                <div className="relative z-10 h-full p-10 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div className={`w-12 h-12 rounded-2xl ${service.color} text-white flex items-center justify-center shadow-lg shadow-current/20`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <div className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center bg-white/50 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-500 -translate-y-2 group-hover:translate-y-0">
                      <ArrowUpRight size={18} className="text-slate-900" />
                    </div>
                  </div>

                  <div className="space-y-3">
                    <h3 className="text-2xl font-bold text-slate-900">{service.title}</h3>
                    <p className="text-slate-600 leading-relaxed text-sm lg:text-base">
                      {service.desc}
                    </p>
                  </div>
                </div>
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-slate-900/5 rounded-[40px] transition-colors pointer-events-none" />
              </div>
            );
          })}
        </div>

        <div className="mt-16 flex justify-center">
          <Link to="/gallery?tab=services" className="group flex items-center gap-4 text-sm font-bold text-slate-900 tracking-widest uppercase">
            View All Treatments
            <div className="w-12 h-12 rounded-full bg-slate-900 text-white flex items-center justify-center transition-transform group-hover:translate-x-2">
              <ArrowUpRight size={20} />
            </div>
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Services;