"use client";

import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Smile, Shield, Sparkles, Zap, HeartPulse, Microscope } from 'lucide-react';
import { contentService, Service, SectionHeader } from '@/services/contentService';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import ServiceDetailModal from './ServiceDetailModal';

const iconMap: Record<string, any> = { Smile, Shield, Sparkles, Zap, HeartPulse, Microscope };

const Services = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [header, setHeader] = useState<SectionHeader>({ title: '', subtitle: '' });
  const [selectedService, setSelectedService] = useState<Service | null>(null);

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
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div className="max-w-2xl space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-500 text-[10px] font-bold tracking-[0.2em] uppercase">
              {header.subtitle}
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-slate-900 tracking-tight leading-[1.1]">
              {renderTitle(header.title)}
            </h2>
          </div>
          
          <div className="shrink-0">
            <Button asChild variant="outline" className="rounded-full px-8 h-14 border-slate-200 text-slate-900 font-bold tracking-widest uppercase hover:bg-slate-900 hover:text-white transition-all group shadow-sm">
              <Link to="/gallery?tab=services" className="flex items-center gap-3">
                View All Treatments
                <ArrowUpRight className="h-5 w-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </Link>
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {services.slice(0, 3).map((service) => {
            const Icon = iconMap[service.icon] || Smile;
            
            return (
              <div 
                key={service.id} 
                onClick={() => setSelectedService(service)}
                className="group relative rounded-[48px] overflow-hidden border border-slate-100 aspect-[4/5] transition-all duration-700 hover:shadow-2xl hover:-translate-y-2 cursor-pointer isolate"
              >
                <div className="absolute inset-0 z-0 overflow-hidden rounded-[48px]">
                  <img 
                    src={service.image} 
                    alt={service.title} 
                    className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-110" 
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/30 to-transparent" />
                </div>

                <div className="relative z-10 h-full p-10 flex flex-col justify-between">
                  <div className="flex justify-between items-start">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center shadow-xl backdrop-blur-md border border-white/20 bg-white/10 text-white">
                      <Icon className="h-7 w-7" />
                    </div>
                    <div className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-all duration-500 translate-x-4 group-hover:translate-x-0">
                      <ArrowUpRight size={20} />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-2xl font-bold text-white tracking-tight">
                      {service.title}
                    </h3>
                    <p className="text-slate-300 leading-relaxed text-sm line-clamp-3">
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
      </div>

      {selectedService && (
        <ServiceDetailModal 
          service={selectedService} 
          onClose={() => setSelectedService(null)} 
        />
      )}
    </section>
  );
};

export default Services;