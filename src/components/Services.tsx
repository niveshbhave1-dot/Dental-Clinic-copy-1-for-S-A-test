"use client";

import React, { useState, useEffect } from 'react';
import { ArrowRight, Smile, Shield, Sparkles, Zap, HeartPulse, Microscope } from 'lucide-react';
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
    <section id="services" className="py-32 md:py-48 bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-20">
        
        {/* Section Header */}
        <div className="grid lg:grid-cols-12 gap-12 mb-32">
          <div className="lg:col-span-8 space-y-8">
            <div className="flex items-center gap-4">
              <div className="h-[1px] w-12 bg-slate-300" />
              <span className="text-[10px] font-bold tracking-[0.5em] uppercase text-slate-400">
                {header.subtitle}
              </span>
            </div>
            <h2 className="text-6xl lg:text-[100px] font-medium text-[#1A1A1A] leading-[0.9] tracking-[-0.04em] font-serif">
              {displayTitle}
            </h2>
          </div>
          <div className="lg:col-span-4 flex items-end lg:justify-end">
            <Link to="/gallery?tab=services" className="group flex items-center gap-4 text-[10px] font-bold tracking-[0.4em] uppercase text-slate-900">
              View All Treatments
              <div className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center group-hover:bg-black group-hover:text-white transition-all">
                <ArrowRight size={18} />
              </div>
            </Link>
          </div>
        </div>

        {/* Staggered Grid */}
        <div className="space-y-32 lg:space-y-64">
          {services.map((service, i) => {
            const isEven = i % 2 === 0;
            return (
              <div key={service.id} className={`grid lg:grid-cols-12 gap-12 lg:gap-24 items-center ${isEven ? '' : 'lg:flex-row-reverse'}`}>
                
                {/* Image Side */}
                <div className={`lg:col-span-7 relative ${isEven ? 'order-1' : 'lg:order-2'}`}>
                  <div className="aspect-[16/10] overflow-hidden shadow-2xl">
                    <img 
                      src={service.image} 
                      alt={service.title} 
                      className="w-full h-full object-cover hover:scale-105 transition-transform duration-1000" 
                    />
                  </div>
                  <div className={`absolute -bottom-12 ${isEven ? '-right-12' : '-left-12'} text-[120px] lg:text-[200px] font-serif font-bold text-slate-100 -z-10 leading-none select-none`}>
                    0{i + 1}
                  </div>
                </div>

                {/* Text Side */}
                <div className={`lg:col-span-5 space-y-8 ${isEven ? 'order-2' : 'lg:order-1'}`}>
                  <div className="space-y-4">
                    <h3 className="text-4xl lg:text-5xl font-medium text-[#1A1A1A] font-serif tracking-tight">
                      {service.title}
                    </h3>
                    <p className="text-lg text-slate-500 leading-relaxed font-light">
                      {service.desc}
                    </p>
                  </div>
                  <button className="text-[10px] font-bold tracking-[0.4em] uppercase text-slate-900 border-b border-slate-900 pb-2 hover:text-slate-500 hover:border-slate-500 transition-all">
                    Learn More
                  </button>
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