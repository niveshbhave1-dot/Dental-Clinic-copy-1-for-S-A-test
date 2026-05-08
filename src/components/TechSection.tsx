"use client";

import React, { useState, useEffect } from 'react';
import { ShieldCheck, Zap, Monitor, Sparkles, ArrowRight } from 'lucide-react';
import { contentService, TechItem, ClinicSettings } from '@/services/contentService';
import { Link } from 'react-router-dom';

const iconMap: Record<string, any> = { Monitor, ShieldCheck, Zap, Sparkles };

const TechSection = () => {
  const [techs, setTechs] = useState<TechItem[]>([]);
  const [settings, setSettings] = useState<ClinicSettings | null>(null);

  useEffect(() => {
    setTechs(contentService.getTech());
    setSettings(contentService.getSettings());
  }, []);

  if (!settings) return null;

  return (
    <section className="py-24 md:py-32 bg-white relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-full bg-slate-50/50 -z-10 rounded-l-[100px]" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-20">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="space-y-12">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-100 text-slate-500 text-[10px] font-bold tracking-[0.2em] uppercase">
                The Clinical Edge
              </div>
              <h2 className="text-5xl lg:text-7xl font-bold text-slate-900 leading-[1.1] tracking-tight">
                {settings.techTitle}
              </h2>
              <p className="text-xl text-slate-600 leading-relaxed max-w-xl">
                {settings.techSubtitle}
              </p>
            </div>
            
            <div className="grid sm:grid-cols-2 gap-6">
              {techs.map((tech, i) => {
                const Icon = iconMap[tech.icon] || Monitor;
                return (
                  <div key={i} className="group p-8 rounded-[32px] bg-white border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-500">
                    <div className="w-12 h-12 rounded-2xl bg-slate-50 text-slate-900 flex items-center justify-center mb-6 group-hover:bg-slate-900 group-hover:text-white transition-all">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-bold text-slate-900 mb-2">{tech.title}</h3>
                    <p className="text-sm text-slate-500 leading-relaxed">{tech.desc}</p>
                  </div>
                );
              })}
            </div>

            <Link to="/gallery?tab=tech" className="group flex items-center gap-4 text-sm font-bold text-slate-900 tracking-widest uppercase">
              Explore Our Technology
              <div className="w-10 h-10 rounded-full border border-slate-200 flex items-center justify-center transition-all group-hover:bg-slate-900 group-hover:text-white">
                <ArrowRight size={18} />
              </div>
            </Link>
          </div>

          <div className="relative">
            <div className="relative aspect-[4/5] rounded-[60px] overflow-hidden shadow-2xl z-10">
              <img src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800" alt="Modern Clinic" className="w-full h-full object-cover" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechSection;