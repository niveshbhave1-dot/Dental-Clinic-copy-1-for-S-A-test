"use client";

import React, { useState, useEffect } from 'react';
import { Stethoscope, Sparkles, Shield, Heart, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { contentService, Service, SectionHeader } from '@/services/contentService';
import { cn } from '@/lib/utils';
import Section from './Section';

const iconMap: Record<string, any> = { Stethoscope, Sparkles, Shield, Heart };

const Services = () => {
  const [services, setServices] = useState<Service[]>([]);
  const [header, setHeader] = useState<SectionHeader | null>(null);

  useEffect(() => {
    setServices(contentService.getServices());
    setHeader(contentService.getServicesHeader());
  }, []);

  if (!header) return null;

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
    return title;
  };

  return (
    <Section id="services" className="bg-slate-50">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10 mb-16 md:mb-24">
        <div className="max-w-2xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white text-slate-500 text-[10px] font-bold tracking-[0.2em] uppercase border border-slate-100">
            {header.subtitle}
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-slate-900 tracking-tight leading-[1.1]">
            {renderTitle(header.title)}
          </h2>
          {header.description && <p className="text-lg text-slate-500 leading-relaxed">{header.description}</p>}
        </div>
        {header.ctaText && (
          <Link to={header.ctaLink || "/portfolio?tab=services"} className="hidden lg:flex group items-center gap-3 text-slate-900 font-bold tracking-widest uppercase text-sm hover:text-slate-600 transition-colors">
            {header.ctaText}
            <div className="w-10 h-10 rounded-full bg-white border border-slate-100 flex items-center justify-center group-hover:bg-slate-900 group-hover:text-white transition-all">
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {services.length > 0 ? services.map((service) => {
          const Icon = iconMap[service.icon] || Stethoscope;
          return (
            <div key={service.id} className="group bg-white p-10 rounded-[40px] border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500 flex flex-col">
              <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-8 transition-transform duration-500 group-hover:scale-110", service.color)}>
                <Icon size={28} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h3>
              <p className="text-slate-500 leading-relaxed mb-8 flex-1">{service.desc}</p>
              <Link to={`/portfolio?tab=services&id=${service.id}`} className="inline-flex items-center gap-2 text-slate-900 font-bold text-sm tracking-widest uppercase group/link">
                Learn More
                <ArrowRight size={16} className="transition-transform group-hover/link:translate-x-1" />
              </Link>
            </div>
          );
        }) : (
          <div className="col-span-full p-20 border-2 border-dashed border-slate-200 rounded-[40px] text-center bg-white/50">
            <p className="text-slate-400 font-medium text-lg">No services added yet.</p>
            <Link to="/admin/services" className="text-slate-900 font-bold underline mt-4 inline-block">Manage Services in Admin</Link>
          </div>
        )}
      </div>

      {header.ctaText && (
        <div className="mt-16 flex lg:hidden justify-center">
          <Link to={header.ctaLink || "/portfolio?tab=services"} className="group flex items-center gap-3 text-slate-900 font-bold tracking-widest uppercase text-sm hover:text-slate-600 transition-colors">
            {header.ctaText}
            <div className="w-12 h-12 rounded-full bg-white border border-slate-100 flex items-center justify-center group-hover:bg-slate-900 group-hover:text-white transition-all shadow-sm">
              <ArrowRight size={20} className="transition-transform group-hover:translate-x-1" />
            </div>
          </Link>
        </div>
      )}
    </Section>
  );
};

export default Services;